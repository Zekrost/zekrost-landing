import { html } from "@elurjs/core";

export function HeroVisual(cls = "h-auto w-full", label = "Composición geométrica abstracta de planos en construcción") {
  return html`
    <svg class=${cls} viewBox="0 0 720 640" role="img" aria-label=${label}>
      <rect x="82" y="58" width="414" height="506" rx="24" fill="#191916" />
      <polygon points="176 118 555 176 503 544 124 486" fill="#F7F5EF" />
      <polygon points="238 164 594 216 548 502 192 450" fill="#FFFFFF" />
      <polygon points="126 272 404 226 456 486 178 532" fill="#D6D3CA" />
      <polygon points="154 286 390 246 432 464 196 504" fill="#191916" />
      <circle cx="574" cy="162" r="82" fill="#F7F5EF" />
      <circle cx="574" cy="162" r="34" fill="#FF6B35" />
      <path d="M116 522 260 424 384 462 574 162" fill="none" stroke="#FF6B35" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="116" cy="522" r="16" fill="#191916" stroke="#FF6B35" stroke-width="7" />
      <circle cx="260" cy="424" r="16" fill="#FFFFFF" stroke="#FF6B35" stroke-width="7" />
      <circle cx="384" cy="462" r="16" fill="#FFFFFF" stroke="#FF6B35" stroke-width="7" />
      <rect x="72" y="552" width="226" height="18" rx="4" fill="#191916" />
      <rect x="322" y="552" width="70" height="18" rx="4" fill="#FF6B35" />
    </svg>
  `;
}

export function StudioVisual(cls = "h-auto w-full", label = "Ilustración conceptual de composición modular de una aplicación") {
  return html`
    <svg class=${cls} viewBox="0 0 640 500" role="img" aria-label=${label}>
      <rect x="24" y="40" width="420" height="344" rx="18" fill="#191916" />
      <rect x="66" y="84" width="142" height="116" rx="8" fill="#F7F5EF" />
      <rect x="228" y="84" width="142" height="116" rx="8" fill="#242421" stroke="#585852" stroke-width="2" />
      <rect x="66" y="224" width="304" height="92" rx="8" fill="#FFFFFF" />
      <rect x="104" y="252" width="124" height="16" rx="3" fill="#191916" />
      <rect x="104" y="282" width="206" height="12" rx="3" fill="#D6D3CA" />
      <rect x="410" y="142" width="186" height="282" rx="12" fill="#FFFFFF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="444" y="180" width="78" height="78" rx="6" fill="#FF6B35" />
      <rect x="444" y="292" width="110" height="18" rx="4" fill="#191916" />
      <rect x="444" y="330" width="88" height="14" rx="4" fill="#D6D3CA" />
      <rect x="444" y="360" width="118" height="14" rx="4" fill="#D6D3CA" />
      <path d="M370 156c42 0 42 74 82 74" fill="none" stroke="#FF6B35" stroke-width="7" stroke-linecap="round" />
      <circle cx="370" cy="156" r="12" fill="#FF6B35" />
      <circle cx="452" cy="230" r="12" fill="#FFFFFF" stroke="#FF6B35" stroke-width="6" />
    </svg>
  `;
}

export function CloudVisual(cls = "h-auto w-full", label = "Ilustración conceptual de publicación y continuidad operativa") {
  return html`
    <svg class=${cls} viewBox="0 0 640 500" role="img" aria-label=${label}>
      <rect x="88" y="58" width="464" height="384" rx="20" fill="#242421" />
      <circle cx="320" cy="250" r="142" fill="none" stroke="#585852" stroke-width="2" />
      <circle cx="320" cy="250" r="96" fill="none" stroke="#91918A" stroke-width="2" />
      <rect x="246" y="176" width="148" height="148" rx="12" fill="#F7F5EF" />
      <rect x="278" y="210" width="84" height="18" rx="4" fill="#191916" />
      <rect x="278" y="246" width="54" height="14" rx="4" fill="#D6D3CA" />
      <rect x="278" y="278" width="84" height="14" rx="4" fill="#D6D3CA" />
      <path d="M178 250a142 142 0 0 1 212-124" fill="none" stroke="#FF6B35" stroke-width="8" stroke-linecap="round" />
      <circle cx="390" cy="126" r="15" fill="#FF6B35" />
      <circle cx="178" cy="250" r="15" fill="#242421" stroke="#FF6B35" stroke-width="7" />
      <rect x="126" y="96" width="88" height="28" rx="14" fill="#191916" stroke="#363631" stroke-width="2" />
      <rect x="438" y="374" width="88" height="28" rx="14" fill="#191916" stroke="#363631" stroke-width="2" />
    </svg>
  `;
}

export function EngineeringVisual(cls = "h-auto w-full", label = "Composición editorial abstracta de arquitectura empresarial") {
  return html`
    <svg class=${cls} viewBox="0 0 640 500" role="img" aria-label=${label}>
      <rect x="36" y="64" width="260" height="330" rx="14" fill="#FFFFFF" />
      <rect x="82" y="112" width="168" height="34" rx="5" fill="#191916" />
      <rect x="82" y="178" width="118" height="18" rx="4" fill="#D6D3CA" />
      <rect x="82" y="218" width="160" height="18" rx="4" fill="#D6D3CA" />
      <rect x="82" y="282" width="82" height="82" rx="7" fill="#F7F5EF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="296" y="142" width="286" height="252" rx="14" fill="#191916" />
      <rect x="338" y="184" width="94" height="94" rx="7" fill="#F7F5EF" />
      <rect x="452" y="184" width="74" height="94" rx="7" fill="#242421" stroke="#585852" stroke-width="2" />
      <rect x="338" y="304" width="188" height="20" rx="4" fill="#BFBEBA" />
      <path d="M164 364h110c42 0 42-94 84-94h80" fill="none" stroke="#FF6B35" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="164" cy="364" r="14" fill="#FFFFFF" stroke="#FF6B35" stroke-width="7" />
      <circle cx="438" cy="270" r="14" fill="#FF6B35" />
    </svg>
  `;
}

export function OpenTechnologyVisual(cls = "h-auto w-full", label = "Composición geométrica de tecnología abierta") {
  return html`
    <svg class=${cls} viewBox="0 0 640 420" role="img" aria-label=${label}>
      <rect x="42" y="48" width="556" height="322" rx="18" fill="#FFFFFF" />
      <rect x="92" y="102" width="132" height="132" rx="8" fill="#191916" />
      <rect x="254" y="102" width="132" height="132" rx="8" fill="#F7F5EF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="416" y="102" width="132" height="132" rx="8" fill="#242421" />
      <path d="M158 284h324" stroke="#D6D3CA" stroke-width="2" stroke-linecap="round" />
      <path d="M158 284h164" stroke="#FF6B35" stroke-width="7" stroke-linecap="round" />
      <circle cx="158" cy="284" r="13" fill="#FF6B35" />
      <circle cx="322" cy="284" r="13" fill="#FFFFFF" stroke="#FF6B35" stroke-width="6" />
      <circle cx="482" cy="284" r="13" fill="#191916" />
    </svg>
  `;
}
