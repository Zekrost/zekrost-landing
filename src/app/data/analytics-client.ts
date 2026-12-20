const ANALYTICS_EVENTS = new Set([
  "product_view",
  "cta_click",
  "interest_start",
  "whatsapp_click",
  "engineering_inquiry_click",
  "solution_view",
  "contact_start",
  "contact_success",
  "contact_error",
  "docs_click",
  "repository_click",
  "language_change",
]);

export type AnalyticsEvent =
  | "product_view"
  | "cta_click"
  | "interest_start"
  | "whatsapp_click"
  | "engineering_inquiry_click"
  | "solution_view"
  | "contact_start"
  | "contact_success"
  | "contact_error"
  | "docs_click"
  | "repository_click"
  | "language_change";

function cleanParams(params: Record<string, string | number | boolean | undefined>) {
  const clean: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) continue;
    if (/^(name|email|phone|message|token|secret|password|website)$/i.test(key)) continue;
    clean[key] = value;
  }
  return clean;
}

export function trackEvent(event: AnalyticsEvent, params: Record<string, string | number | boolean | undefined> = {}) {
  if (!ANALYTICS_EVENTS.has(event) || typeof window === "undefined") return;
  const payload = JSON.stringify({
    event,
    page: window.location.pathname,
    locale: document.documentElement.dataset.locale === "en" ? "en" : "es",
    params: cleanParams(params),
  });
  try {
    const blob = new Blob([payload], { type: "application/json" });
    if (navigator.sendBeacon?.("/api/analytics", blob)) return;
    void fetch("/api/analytics", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: payload,
      keepalive: true,
      credentials: "same-origin",
    }).catch(() => undefined);
  } catch {
    // Analytics must never interrupt the visitor's action.
  }
}

function queryArea(href: string) {
  try {
    const url = new URL(href, window.location.origin);
    return url.searchParams.get("interest") || url.searchParams.get("interes") || undefined;
  } catch {
    return undefined;
  }
}

export function inferLinkEvent(link: HTMLAnchorElement): { event: AnalyticsEvent; params: Record<string, string | number | boolean | undefined> } | null {
  const explicit = link.dataset.trackEvent as AnalyticsEvent | undefined;
  const area = link.dataset.trackArea || queryArea(link.href);
  if (explicit && ANALYTICS_EVENTS.has(explicit)) {
    return { event: explicit, params: { area, placement: link.dataset.trackPlacement } };
  }
  if (link.href.includes("wa.me/")) return { event: "whatsapp_click", params: { area, placement: link.dataset.trackPlacement } };
  if (link.hasAttribute("hreflang")) return { event: "language_change", params: { target: link.getAttribute("hreflang") || undefined } };
  if (/^https:\/\/(www\.)?elur\.dev\//.test(link.href)) return { event: "docs_click", params: { target: "elur-docs" } };
  if (link.href.startsWith("https://github.com/elurjs/elur-universal")) return { event: "repository_click", params: { target: "elur-universal" } };
  if (link.href.startsWith("https://github.com/elurjs/")) return { event: "repository_click", params: { target: "elur-core" } };
  if (link.href.startsWith("https://app.unpkg.com/@elurjs/universal")) return { event: "repository_click", params: { target: "elur-universal" } };
  if (area === "engineering") return { event: "engineering_inquiry_click", params: { area, placement: link.dataset.trackPlacement } };
  if (area === "studio" || area === "cloud") return { event: "interest_start", params: { area, placement: link.dataset.trackPlacement } };
  if (link.pathname?.match(/^\/(en\/)?products(\/|$)|^\/productos(\/|$)/)) {
    return { event: "product_view", params: { target: link.pathname, placement: link.dataset.trackPlacement } };
  }
  return null;
}

function installSolutionViewTracking() {
  let lastViewKey = "";
  const trackCurrentSolution = () => {
    const marker = document.querySelector<HTMLElement>("[data-solution-id]");
    const solution = marker?.dataset.solutionId;
    if (!solution) {
      lastViewKey = "";
      return;
    }
    const key = `${window.location.pathname}:${solution}`;
    if (key === lastViewKey) return;
    lastViewKey = key;
    trackEvent("solution_view", {
      solution,
      kind: marker?.dataset.solutionKind,
      placement: marker?.dataset.solutionPlacement || "detail",
    });
  };
  trackCurrentSolution();
  const onRendered = () => window.setTimeout(trackCurrentSolution, 0);
  document.addEventListener("elur:rendered", onRendered);
  return () => document.removeEventListener("elur:rendered", onRendered);
}

export function installDelegatedLinkTracking() {
  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0) return;
    const target = event.target instanceof Element ? event.target.closest("a[href]") : null;
    if (!(target instanceof HTMLAnchorElement)) return;
    const tracked = inferLinkEvent(target);
    if (tracked) trackEvent(tracked.event, tracked.params);
  };
  const removeSolutionTracking = installSolutionViewTracking();
  document.addEventListener("click", onClick, true);
  return () => {
    document.removeEventListener("click", onClick, true);
    removeSolutionTracking();
  };
}
