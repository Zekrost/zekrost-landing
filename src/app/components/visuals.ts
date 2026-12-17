import { html } from "@elurjs/core";

export function HeroVisual(cls = "h-auto w-full", label = "Composición geométrica abstracta de planos en construcción") {
  return html`
    <svg class=${cls} viewBox="0 0 760 620" role="img" aria-label=${label}>
      <rect x="86" y="60" width="426" height="494" rx="28" fill="#191916" />
      <path d="M172 156 576 92 650 200 246 264Z" fill="#D6D3CA" />
      <path d="M142 234 546 170 620 278 216 342Z" fill="#FFFFFF" />
      <path d="M112 314 516 250 590 358 186 422Z" fill="#F7F5EF" />
      <path d="M82 394 486 330 560 438 156 502Z" fill="#242421" />
      <path d="M246 264 650 200 650 382 560 438 560 438 246 502Z" fill="#191916" opacity="0.16" />
      <path d="M150 462 270 382 364 410 508 232 604 190" fill="none" stroke="#FF6B35" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="150" cy="462" r="17" fill="#191916" stroke="#FF6B35" stroke-width="7" />
      <circle cx="270" cy="382" r="17" fill="#FFFFFF" stroke="#FF6B35" stroke-width="7" />
      <circle cx="364" cy="410" r="17" fill="#FFFFFF" stroke="#FF6B35" stroke-width="7" />
      <circle cx="508" cy="232" r="17" fill="#FFFFFF" stroke="#FF6B35" stroke-width="7" />
      <circle cx="604" cy="190" r="44" fill="#F7F5EF" />
      <circle cx="604" cy="190" r="20" fill="#FF6B35" />
      <rect x="122" y="532" width="198" height="18" rx="4" fill="#191916" />
      <rect x="344" y="532" width="74" height="18" rx="4" fill="#FF6B35" />
      <rect x="442" y="532" width="124" height="18" rx="4" fill="#D6D3CA" />
    </svg>
  `;
}

export function StudioVisual(cls = "h-auto w-full", label = "Ilustración conceptual de composición modular de una aplicación") {
  return html`
    <svg class=${cls} viewBox="0 0 760 560" role="img" aria-label=${label}>
      <rect x="32" y="42" width="696" height="456" rx="22" fill="#191916" />
      <rect x="32" y="42" width="696" height="48" rx="22" fill="#242421" />
      <circle cx="66" cy="66" r="7" fill="#585852" />
      <circle cx="88" cy="66" r="7" fill="#585852" />
      <circle cx="110" cy="66" r="7" fill="#FF6B35" />
      <rect x="60" y="112" width="132" height="350" rx="12" fill="#F7F5EF" />
      <rect x="80" y="138" width="72" height="14" rx="3" fill="#191916" />
      <rect x="80" y="174" width="90" height="42" rx="7" fill="#FFFFFF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="80" y="232" width="76" height="42" rx="7" fill="#FFFFFF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="80" y="290" width="92" height="42" rx="7" fill="#FF6B35" />
      <rect x="80" y="348" width="68" height="42" rx="7" fill="#FFFFFF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="216" y="112" width="338" height="350" rx="14" fill="#F7F5EF" />
      <rect x="244" y="140" width="282" height="300" rx="20" fill="#FFFFFF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="272" y="172" width="118" height="18" rx="4" fill="#191916" />
      <rect x="272" y="210" width="196" height="12" rx="3" fill="#D6D3CA" />
      <rect x="272" y="238" width="164" height="12" rx="3" fill="#D6D3CA" />
      <rect x="272" y="282" width="82" height="68" rx="10" fill="#F7F5EF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="374" y="282" width="82" height="68" rx="10" fill="#F7F5EF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="272" y="382" width="120" height="34" rx="8" fill="#191916" />
      <path d="M192 296c42 0 36-42 78-42" fill="none" stroke="#FF6B35" stroke-width="7" stroke-linecap="round" />
      <circle cx="192" cy="296" r="11" fill="#FF6B35" />
      <circle cx="270" cy="254" r="11" fill="#FFFFFF" stroke="#FF6B35" stroke-width="6" />
      <rect x="578" y="112" width="122" height="350" rx="12" fill="#FFFFFF" />
      <rect x="598" y="138" width="64" height="14" rx="3" fill="#191916" />
      <rect x="598" y="172" width="82" height="10" rx="3" fill="#D6D3CA" />
      <rect x="598" y="198" width="70" height="28" rx="6" fill="#F7F5EF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="598" y="246" width="70" height="28" rx="6" fill="#F7F5EF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="598" y="294" width="70" height="28" rx="6" fill="#F7F5EF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="598" y="362" width="82" height="30" rx="8" fill="#191916" />
      <rect x="598" y="410" width="58" height="14" rx="3" fill="#FF6B35" />
      <rect x="60" y="486" width="196" height="18" rx="4" fill="#242421" />
      <rect x="276" y="486" width="80" height="18" rx="4" fill="#FF6B35" />
      <rect x="376" y="486" width="150" height="18" rx="4" fill="#585852" />
    </svg>
  `;
}

export function CloudVisual(cls = "h-auto w-full", label = "Ilustración conceptual de publicación y continuidad operativa") {
  return html`
    <svg class=${cls} viewBox="0 0 720 540" role="img" aria-label=${label}>
      <rect x="70" y="44" width="580" height="452" rx="24" fill="#242421" />
      <circle cx="360" cy="270" r="166" fill="none" stroke="#585852" stroke-width="2" />
      <circle cx="360" cy="270" r="112" fill="none" stroke="#91918A" stroke-width="2" />
      <circle cx="360" cy="270" r="58" fill="#F7F5EF" />
      <rect x="326" y="238" width="68" height="16" rx="4" fill="#191916" />
      <rect x="338" y="270" width="44" height="12" rx="3" fill="#D6D3CA" />
      <rect x="318" y="298" width="84" height="12" rx="3" fill="#D6D3CA" />
      <path d="M194 270a166 166 0 0 1 248-144" fill="none" stroke="#FF6B35" stroke-width="9" stroke-linecap="round" />
      <path d="M526 270a166 166 0 0 1-248 144" fill="none" stroke="#FF936C" stroke-width="9" stroke-linecap="round" />
      <circle cx="442" cy="126" r="18" fill="#FF6B35" />
      <circle cx="194" cy="270" r="18" fill="#242421" stroke="#FF6B35" stroke-width="8" />
      <circle cx="526" cy="270" r="18" fill="#F7F5EF" stroke="#FF936C" stroke-width="8" />
      <circle cx="278" cy="414" r="18" fill="#242421" stroke="#FF936C" stroke-width="8" />
      <rect x="112" y="104" width="104" height="34" rx="17" fill="#191916" stroke="#363631" stroke-width="2" />
      <rect x="504" y="402" width="104" height="34" rx="17" fill="#191916" stroke="#363631" stroke-width="2" />
      <rect x="122" y="116" width="54" height="10" rx="3" fill="#BFBEBA" />
      <rect x="526" y="414" width="54" height="10" rx="3" fill="#BFBEBA" />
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

export function UniversalRuntimeVisual(cls = "h-auto w-full", label = "Diagrama conceptual de ejecución portable y hosts nativos") {
  return html`
    <svg class=${cls} viewBox="0 0 720 520" role="img" aria-label=${label}>
      <rect x="54" y="52" width="612" height="414" rx="22" fill="#FFFFFF" />
      <rect x="104" y="92" width="512" height="74" rx="12" fill="#191916" />
      <rect x="132" y="120" width="150" height="18" rx="4" fill="#F7F5EF" />
      <rect x="442" y="116" width="74" height="26" rx="13" fill="#FF6B35" />
      <rect x="104" y="190" width="352" height="74" rx="12" fill="#F7F5EF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="132" y="218" width="186" height="18" rx="4" fill="#191916" />
      <rect x="104" y="288" width="512" height="74" rx="12" fill="#F7F5EF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="132" y="316" width="238" height="18" rx="4" fill="#191916" />
      <path d="M360 166v24M360 264v24" stroke="#FF6B35" stroke-width="7" stroke-linecap="round" />
      <path d="M456 227h58c28 0 28 88 0 88h-58" fill="none" stroke="#D6D3CA" stroke-width="3" />
      <rect x="104" y="392" width="82" height="44" rx="10" fill="#191916" />
      <rect x="210" y="392" width="82" height="44" rx="10" fill="#242421" />
      <rect x="316" y="392" width="82" height="44" rx="10" fill="#F7F5EF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="422" y="392" width="82" height="44" rx="10" fill="#242421" />
      <rect x="528" y="392" width="82" height="44" rx="10" fill="#191916" />
      <path d="M145 362v30M251 362v30M357 362v30M463 362v30M569 362v30" stroke="#FF6B35" stroke-width="5" stroke-linecap="round" />
    </svg>
  `;
}

export function FormaComponentsVisual(cls = "h-auto w-full", label = "Composición conceptual de tokens, componentes y temas de interfaz") {
  return html`
    <svg class=${cls} viewBox="0 0 720 520" role="img" aria-label=${label}>
      <rect x="54" y="50" width="612" height="420" rx="22" fill="#F7F5EF" />
      <rect x="92" y="88" width="150" height="150" rx="14" fill="#191916" />
      <circle cx="132" cy="128" r="18" fill="#FF6B35" />
      <circle cx="176" cy="128" r="18" fill="#FF936C" />
      <circle cx="220" cy="128" r="18" fill="#F7F5EF" />
      <rect x="120" y="172" width="94" height="14" rx="4" fill="#BFBEBA" />
      <rect x="120" y="200" width="66" height="14" rx="4" fill="#585852" />
      <rect x="270" y="88" width="354" height="150" rx="14" fill="#FFFFFF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="300" y="120" width="138" height="20" rx="5" fill="#191916" />
      <rect x="300" y="162" width="220" height="12" rx="4" fill="#D6D3CA" />
      <rect x="300" y="194" width="106" height="28" rx="8" fill="#191916" />
      <rect x="424" y="194" width="84" height="28" rx="8" fill="#F7F5EF" stroke="#A3320C" stroke-width="2" />
      <rect x="92" y="266" width="250" height="166" rx="14" fill="#FFFFFF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="122" y="300" width="96" height="96" rx="12" fill="#F7F5EF" stroke="#D6D3CA" stroke-width="2" />
      <path d="M145 348l18 18 36-42" fill="none" stroke="#FF6B35" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
      <rect x="374" y="266" width="250" height="166" rx="14" fill="#191916" />
      <rect x="404" y="300" width="96" height="96" rx="12" fill="#242421" stroke="#585852" stroke-width="2" />
      <path d="M427 348l18 18 36-42" fill="none" stroke="#FF936C" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
      <rect x="528" y="306" width="58" height="14" rx="4" fill="#BFBEBA" />
      <rect x="528" y="338" width="42" height="14" rx="4" fill="#585852" />
    </svg>
  `;
}

export function PreflightCheckVisual(cls = "h-auto w-full", label = "Comparación conceptual de un problema detectado y su corrección antes de publicar") {
  return html`
    <svg class=${cls} viewBox="0 0 720 520" role="img" aria-label=${label}>
      <rect x="48" y="58" width="288" height="390" rx="18" fill="#FFFFFF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="82" y="96" width="140" height="20" rx="5" fill="#191916" />
      <rect x="82" y="142" width="260" height="72" rx="10" fill="#F7F5EF" stroke="#A3320C" stroke-width="3" />
      <rect x="104" y="166" width="180" height="14" rx="4" fill="#A3320C" />
      <rect x="82" y="238" width="190" height="54" rx="10" fill="#F7F5EF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="82" y="316" width="230" height="54" rx="10" fill="#F7F5EF" stroke="#D6D3CA" stroke-width="2" />
      <path d="M288 128l42 72h-84Z" fill="#FF6B35" />
      <rect x="284" y="150" width="8" height="24" rx="4" fill="#191916" />
      <circle cx="288" cy="184" r="4" fill="#191916" />
      <rect x="384" y="58" width="288" height="390" rx="18" fill="#191916" />
      <rect x="418" y="96" width="140" height="20" rx="5" fill="#F7F5EF" />
      <rect x="418" y="142" width="204" height="72" rx="10" fill="#242421" stroke="#585852" stroke-width="2" />
      <rect x="440" y="166" width="130" height="14" rx="4" fill="#BFBEBA" />
      <rect x="418" y="238" width="166" height="54" rx="10" fill="#242421" stroke="#585852" stroke-width="2" />
      <rect x="418" y="316" width="190" height="54" rx="10" fill="#242421" stroke="#585852" stroke-width="2" />
      <circle cx="622" cy="392" r="28" fill="#FF6B35" />
      <path d="M609 392l10 10 20-24" fill="none" stroke="#191916" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M336 238h48" stroke="#FF6B35" stroke-width="8" stroke-linecap="round" />
      <path d="M360 214v48" stroke="#FF6B35" stroke-width="8" stroke-linecap="round" />
    </svg>
  `;
}

export function EngineeringSystemsVisual(cls = "h-auto w-full", label = "Composición conceptual de sistemas empresariales conectados") {
  return html`
    <svg class=${cls} viewBox="0 0 720 520" role="img" aria-label=${label}>
      <rect x="58" y="58" width="604" height="404" rx="22" fill="#242421" />
      <rect x="104" y="104" width="188" height="126" rx="14" fill="#F7F5EF" />
      <rect x="132" y="136" width="88" height="18" rx="4" fill="#191916" />
      <rect x="132" y="174" width="116" height="12" rx="4" fill="#91918A" />
      <rect x="428" y="104" width="188" height="126" rx="14" fill="#191916" stroke="#585852" stroke-width="2" />
      <rect x="456" y="136" width="88" height="18" rx="4" fill="#F7F5EF" />
      <rect x="456" y="174" width="116" height="12" rx="4" fill="#73736B" />
      <rect x="266" y="286" width="188" height="126" rx="14" fill="#F7F5EF" />
      <rect x="294" y="318" width="88" height="18" rx="4" fill="#191916" />
      <rect x="294" y="356" width="116" height="12" rx="4" fill="#91918A" />
      <path d="M292 166h136M198 230l82 56M522 230l-82 56" fill="none" stroke="#FF6B35" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="360" cy="166" r="18" fill="#FF6B35" />
      <circle cx="360" cy="286" r="18" fill="#F7F5EF" stroke="#FF6B35" stroke-width="8" />
      <rect x="112" y="420" width="130" height="16" rx="4" fill="#585852" />
      <rect x="270" y="420" width="82" height="16" rx="4" fill="#FF6B35" />
      <rect x="380" y="420" width="164" height="16" rx="4" fill="#585852" />
    </svg>
  `;
}
