import { processContactSubmission } from "../../server/contact.ts";

export async function POST(request: Request) {
  const { response, json } = await processContactSubmission(request);
  if (!json) {
    const accept = request.headers.get("accept") || "";
    if (accept.includes("text/html")) {
      const payload = await response.clone().json().catch(() => null) as { ok?: boolean } | null;
      const referer = request.headers.get("referer") || new URL(request.url).origin + "/contacto/";
      const target = new URL(referer);
      target.searchParams.set(payload?.ok ? "contact" : "contact_error", payload?.ok ? "received" : "failed");
      return Response.redirect(target, 303);
    }
  }
  return response;
}
