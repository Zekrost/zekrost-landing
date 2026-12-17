import { html } from "@elurjs/core";
import type { SolutionVisualKey } from "../data/solutions.ts";

function InventoryVisual(cls: string, label: string) {
  return html`
    <svg class=${cls} viewBox="0 0 720 520" role="img" aria-label=${label}>
      <rect x="42" y="44" width="636" height="432" rx="24" fill="#FFFFFF" />
      <rect x="78" y="78" width="238" height="316" rx="16" fill="#191916" />
      <rect x="104" y="108" width="94" height="18" rx="4" fill="#F7F5EF" />
      <g fill="#242421" stroke="#585852" stroke-width="2">
        <rect x="104" y="152" width="54" height="42" rx="7" />
        <rect x="166" y="152" width="54" height="42" rx="7" />
        <rect x="228" y="152" width="54" height="42" rx="7" />
        <rect x="104" y="206" width="54" height="42" rx="7" />
        <rect x="166" y="206" width="54" height="42" rx="7" />
        <rect x="228" y="206" width="54" height="42" rx="7" />
        <rect x="104" y="260" width="54" height="42" rx="7" />
        <rect x="166" y="260" width="54" height="42" rx="7" />
        <rect x="228" y="260" width="54" height="42" rx="7" />
      </g>
      <rect x="166" y="206" width="54" height="42" rx="7" fill="#FF6B35" />
      <rect x="104" y="326" width="178" height="18" rx="4" fill="#585852" />
      <rect x="104" y="358" width="116" height="16" rx="4" fill="#FF6B35" />

      <rect x="346" y="78" width="296" height="156" rx="16" fill="#F7F5EF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="374" y="106" width="118" height="18" rx="4" fill="#191916" />
      <rect x="374" y="152" width="32" height="58" rx="6" fill="#D6D3CA" />
      <rect x="418" y="132" width="32" height="78" rx="6" fill="#91918A" />
      <rect x="462" y="112" width="32" height="98" rx="6" fill="#191916" />
      <rect x="506" y="170" width="32" height="40" rx="6" fill="#FF6B35" />
      <rect x="550" y="144" width="32" height="66" rx="6" fill="#D6D3CA" />
      <path d="M374 218h216" stroke="#D6D3CA" stroke-width="2" />

      <rect x="346" y="258" width="296" height="136" rx="16" fill="#FFFFFF" stroke="#D6D3CA" stroke-width="2" />
      <circle cx="382" cy="296" r="14" fill="#FF6B35" />
      <rect x="410" y="286" width="132" height="16" rx="4" fill="#191916" />
      <rect x="410" y="314" width="182" height="12" rx="4" fill="#D6D3CA" />
      <circle cx="382" cy="356" r="14" fill="#F7F5EF" stroke="#FF6B35" stroke-width="5" />
      <rect x="410" y="348" width="156" height="14" rx="4" fill="#585852" />
      <path d="M316 236h30M316 314h30" stroke="#FF6B35" stroke-width="7" stroke-linecap="round" />
      <path d="M197 394v42h162c30 0 30-42 60-42h116" fill="none" stroke="#FF6B35" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="197" cy="394" r="13" fill="#FF6B35" />
      <circle cx="535" cy="394" r="13" fill="#FFFFFF" stroke="#FF6B35" stroke-width="6" />
    </svg>
  `;
}

function FieldVisual(cls: string, label: string) {
  return html`
    <svg class=${cls} viewBox="0 0 720 520" role="img" aria-label=${label}>
      <rect x="42" y="44" width="636" height="432" rx="24" fill="#F7F5EF" />
      <rect x="78" y="94" width="184" height="272" rx="18" fill="#FFFFFF" stroke="#D6D3CA" stroke-width="2" />
      <path d="M104 310C142 264 138 208 168 176c28-30 62-34 70-66" fill="none" stroke="#D6D3CA" stroke-width="7" stroke-linecap="round" />
      <path d="M104 310C142 264 138 208 168 176" fill="none" stroke="#FF6B35" stroke-width="7" stroke-linecap="round" />
      <circle cx="104" cy="310" r="15" fill="#191916" />
      <circle cx="168" cy="176" r="15" fill="#FFFFFF" stroke="#FF6B35" stroke-width="7" />
      <circle cx="238" cy="110" r="15" fill="#FF6B35" />
      <rect x="102" y="344" width="112" height="12" rx="4" fill="#D6D3CA" />

      <rect x="292" y="72" width="164" height="356" rx="28" fill="#191916" />
      <rect x="306" y="94" width="136" height="312" rx="20" fill="#FFFFFF" />
      <rect x="326" y="116" width="76" height="15" rx="4" fill="#191916" />
      <rect x="326" y="148" width="96" height="52" rx="9" fill="#F7F5EF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="340" y="164" width="56" height="12" rx="3" fill="#191916" />
      <rect x="326" y="216" width="96" height="15" rx="4" fill="#585852" />
      <rect x="326" y="246" width="22" height="22" rx="5" fill="#FF6B35" />
      <path d="M332 257l5 5 9-11" fill="none" stroke="#191916" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      <rect x="358" y="250" width="64" height="12" rx="3" fill="#D6D3CA" />
      <rect x="326" y="284" width="22" height="22" rx="5" fill="#FFFFFF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="358" y="288" width="52" height="12" rx="3" fill="#D6D3CA" />
      <rect x="326" y="326" width="96" height="46" rx="8" fill="#191916" />
      <rect x="346" y="344" width="56" height="10" rx="3" fill="#F7F5EF" />

      <rect x="486" y="94" width="156" height="272" rx="18" fill="#FFFFFF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="512" y="122" width="88" height="16" rx="4" fill="#191916" />
      <circle cx="526" cy="176" r="10" fill="#FF6B35" />
      <rect x="548" y="168" width="64" height="12" rx="3" fill="#585852" />
      <circle cx="526" cy="222" r="10" fill="#F7F5EF" stroke="#FF6B35" stroke-width="5" />
      <rect x="548" y="214" width="74" height="12" rx="3" fill="#D6D3CA" />
      <circle cx="526" cy="268" r="10" fill="#191916" />
      <rect x="548" y="260" width="54" height="12" rx="3" fill="#D6D3CA" />
      <rect x="512" y="312" width="104" height="26" rx="8" fill="#191916" />
      <path d="M262 230h30M456 230h30" stroke="#FF6B35" stroke-width="7" stroke-linecap="round" />
      <rect x="96" y="412" width="156" height="16" rx="4" fill="#D6D3CA" />
      <rect x="286" y="444" width="170" height="16" rx="4" fill="#FF6B35" />
      <rect x="492" y="412" width="116" height="16" rx="4" fill="#D6D3CA" />
    </svg>
  `;
}

function B2bVisual(cls: string, label: string) {
  return html`
    <svg class=${cls} viewBox="0 0 720 520" role="img" aria-label=${label}>
      <rect x="42" y="44" width="636" height="432" rx="24" fill="#FFFFFF" />
      <rect x="76" y="78" width="410" height="326" rx="18" fill="#F7F5EF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="76" y="78" width="410" height="46" rx="18" fill="#191916" />
      <circle cx="106" cy="101" r="6" fill="#73736B" />
      <circle cx="126" cy="101" r="6" fill="#73736B" />
      <circle cx="146" cy="101" r="6" fill="#FF6B35" />
      <rect x="102" y="148" width="148" height="18" rx="4" fill="#191916" />
      <rect x="326" y="144" width="126" height="26" rx="13" fill="#FFFFFF" stroke="#D6D3CA" stroke-width="2" />
      <g stroke="#D6D3CA" stroke-width="2">
        <rect x="102" y="198" width="96" height="86" rx="10" fill="#FFFFFF" />
        <rect x="216" y="198" width="96" height="86" rx="10" fill="#FFFFFF" />
        <rect x="330" y="198" width="96" height="86" rx="10" fill="#FFFFFF" />
      </g>
      <rect x="122" y="216" width="56" height="34" rx="6" fill="#D6D3CA" />
      <rect x="236" y="216" width="56" height="34" rx="6" fill="#91918A" />
      <rect x="350" y="216" width="56" height="34" rx="6" fill="#191916" />
      <rect x="122" y="262" width="42" height="9" rx="3" fill="#585852" />
      <rect x="236" y="262" width="42" height="9" rx="3" fill="#585852" />
      <rect x="350" y="262" width="42" height="9" rx="3" fill="#F7F5EF" />
      <rect x="102" y="312" width="324" height="54" rx="10" fill="#FFFFFF" stroke="#D6D3CA" stroke-width="2" />
      <circle cx="130" cy="339" r="12" fill="#FF6B35" />
      <rect x="154" y="326" width="124" height="12" rx="4" fill="#191916" />
      <rect x="154" y="348" width="182" height="9" rx="3" fill="#D6D3CA" />
      <rect x="348" y="326" width="54" height="26" rx="8" fill="#191916" />

      <rect x="510" y="116" width="132" height="250" rx="16" fill="#191916" />
      <rect x="532" y="144" width="72" height="16" rx="4" fill="#F7F5EF" />
      <rect x="532" y="184" width="88" height="12" rx="4" fill="#73736B" />
      <rect x="532" y="218" width="66" height="12" rx="4" fill="#73736B" />
      <rect x="532" y="254" width="88" height="34" rx="9" fill="#242421" stroke="#585852" stroke-width="2" />
      <rect x="546" y="266" width="38" height="10" rx="3" fill="#FF936C" />
      <rect x="532" y="312" width="58" height="28" rx="9" fill="#FF6B35" />
      <path d="M486 242h24" stroke="#FF6B35" stroke-width="7" stroke-linecap="round" />
      <path d="M264 404v32h114c30 0 30-34 60-34h128" fill="none" stroke="#FF6B35" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="264" cy="404" r="13" fill="#FFFFFF" stroke="#FF6B35" stroke-width="6" />
      <circle cx="566" cy="402" r="13" fill="#FF6B35" />
    </svg>
  `;
}

function WorkflowVisual(cls: string, label: string) {
  return html`
    <svg class=${cls} viewBox="0 0 720 520" role="img" aria-label=${label}>
      <rect x="42" y="44" width="636" height="432" rx="24" fill="#F7F5EF" />
      <rect x="78" y="82" width="188" height="284" rx="16" fill="#FFFFFF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="104" y="110" width="92" height="18" rx="4" fill="#191916" />
      <rect x="104" y="152" width="132" height="32" rx="8" fill="#F7F5EF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="104" y="202" width="132" height="32" rx="8" fill="#F7F5EF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="104" y="252" width="88" height="32" rx="8" fill="#F7F5EF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="104" y="314" width="92" height="30" rx="9" fill="#191916" />

      <path d="M266 224h54" stroke="#FF6B35" stroke-width="8" stroke-linecap="round" />
      <circle cx="356" cy="224" r="36" fill="#191916" />
      <path d="M340 224l12 12 22-26" fill="none" stroke="#FF6B35" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M392 224h42" stroke="#FF6B35" stroke-width="8" stroke-linecap="round" />
      <rect x="434" y="142" width="178" height="164" rx="16" fill="#FFFFFF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="462" y="170" width="82" height="16" rx="4" fill="#191916" />
      <circle cx="480" cy="220" r="11" fill="#FF6B35" />
      <rect x="504" y="213" width="68" height="11" rx="3" fill="#585852" />
      <circle cx="480" cy="258" r="11" fill="#F7F5EF" stroke="#FF6B35" stroke-width="5" />
      <rect x="504" y="251" width="84" height="11" rx="3" fill="#D6D3CA" />

      <path d="M172 366v44h150c32 0 32-46 64-46h226" fill="none" stroke="#D6D3CA" stroke-width="4" stroke-linecap="round" />
      <path d="M172 366v44h150c32 0 32-46 64-46h112" fill="none" stroke="#FF6B35" stroke-width="8" stroke-linecap="round" />
      <circle cx="172" cy="366" r="13" fill="#FFFFFF" stroke="#FF6B35" stroke-width="6" />
      <circle cx="498" cy="364" r="13" fill="#FF6B35" />
      <rect x="442" y="330" width="170" height="72" rx="14" fill="#191916" />
      <rect x="466" y="352" width="82" height="12" rx="4" fill="#F7F5EF" />
      <rect x="466" y="378" width="118" height="10" rx="3" fill="#73736B" />
    </svg>
  `;
}

function IntegrationVisual(cls: string, label: string) {
  return html`
    <svg class=${cls} viewBox="0 0 720 520" role="img" aria-label=${label}>
      <rect x="42" y="44" width="636" height="432" rx="24" fill="#FFFFFF" />
      <rect x="86" y="86" width="154" height="104" rx="14" fill="#F7F5EF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="112" y="116" width="74" height="15" rx="4" fill="#191916" />
      <rect x="112" y="150" width="96" height="11" rx="3" fill="#91918A" />
      <rect x="86" y="330" width="154" height="104" rx="14" fill="#F7F5EF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="112" y="360" width="74" height="15" rx="4" fill="#191916" />
      <rect x="112" y="394" width="96" height="11" rx="3" fill="#91918A" />
      <rect x="480" y="86" width="154" height="104" rx="14" fill="#191916" />
      <rect x="506" y="116" width="74" height="15" rx="4" fill="#F7F5EF" />
      <rect x="506" y="150" width="96" height="11" rx="3" fill="#73736B" />
      <rect x="480" y="330" width="154" height="104" rx="14" fill="#191916" />
      <rect x="506" y="360" width="74" height="15" rx="4" fill="#F7F5EF" />
      <rect x="506" y="394" width="96" height="11" rx="3" fill="#73736B" />

      <circle cx="360" cy="260" r="82" fill="#F7F5EF" stroke="#D6D3CA" stroke-width="2" />
      <circle cx="360" cy="260" r="48" fill="#FFFFFF" stroke="#FF6B35" stroke-width="5" />
      <rect x="326" y="246" width="68" height="12" rx="4" fill="#191916" />
      <rect x="338" y="272" width="44" height="10" rx="3" fill="#91918A" />
      <path d="M240 138h74M240 382h74M406 138h74M406 382h74M163 190v140M557 190v140" fill="none" stroke="#D6D3CA" stroke-width="4" stroke-linecap="round" />
      <path d="M240 138h74M240 382h74" fill="none" stroke="#FF6B35" stroke-width="8" stroke-linecap="round" />
      <circle cx="240" cy="138" r="12" fill="#FFFFFF" stroke="#FF6B35" stroke-width="6" />
      <circle cx="240" cy="382" r="12" fill="#FFFFFF" stroke="#FF6B35" stroke-width="6" />
      <circle cx="480" cy="138" r="12" fill="#FF6B35" />
      <circle cx="480" cy="382" r="12" fill="#FF6B35" />

      <rect x="286" y="420" width="148" height="30" rx="15" fill="#191916" />
      <rect x="306" y="430" width="62" height="10" rx="3" fill="#FF936C" />
      <path d="M360 342v78" stroke="#FF6B35" stroke-width="7" stroke-linecap="round" />
    </svg>
  `;
}

function DocumentsVisual(cls: string, label: string) {
  return html`
    <svg class=${cls} viewBox="0 0 720 520" role="img" aria-label=${label}>
      <rect x="42" y="44" width="636" height="432" rx="24" fill="#F7F5EF" />
      <g transform="rotate(-4 150 245)">
        <rect x="86" y="104" width="150" height="250" rx="12" fill="#FFFFFF" stroke="#D6D3CA" stroke-width="2" />
        <rect x="112" y="136" width="72" height="16" rx="4" fill="#191916" />
        <rect x="112" y="176" width="96" height="10" rx="3" fill="#D6D3CA" />
        <rect x="112" y="202" width="84" height="10" rx="3" fill="#D6D3CA" />
        <rect x="112" y="246" width="98" height="72" rx="8" fill="#F7F5EF" stroke="#D6D3CA" stroke-width="2" />
      </g>
      <g transform="rotate(5 190 265)">
        <rect x="126" y="132" width="150" height="250" rx="12" fill="#FFFFFF" stroke="#D6D3CA" stroke-width="2" />
        <rect x="152" y="164" width="72" height="16" rx="4" fill="#191916" />
        <rect x="152" y="204" width="96" height="10" rx="3" fill="#D6D3CA" />
        <rect x="152" y="230" width="84" height="10" rx="3" fill="#D6D3CA" />
      </g>

      <path d="M282 246h44" stroke="#FF6B35" stroke-width="8" stroke-linecap="round" />
      <rect x="326" y="120" width="142" height="252" rx="16" fill="#191916" />
      <rect x="352" y="150" width="74" height="16" rx="4" fill="#F7F5EF" />
      <rect x="352" y="194" width="90" height="34" rx="8" fill="#242421" stroke="#585852" stroke-width="2" />
      <rect x="364" y="206" width="46" height="10" rx="3" fill="#FF936C" />
      <rect x="352" y="246" width="90" height="34" rx="8" fill="#242421" stroke="#585852" stroke-width="2" />
      <rect x="364" y="258" width="58" height="10" rx="3" fill="#BFBEBA" />
      <rect x="352" y="298" width="90" height="34" rx="8" fill="#242421" stroke="#585852" stroke-width="2" />
      <rect x="364" y="310" width="38" height="10" rx="3" fill="#BFBEBA" />

      <path d="M468 246h44" stroke="#FF6B35" stroke-width="8" stroke-linecap="round" />
      <rect x="512" y="118" width="130" height="120" rx="16" fill="#FFFFFF" stroke="#D6D3CA" stroke-width="2" />
      <circle cx="546" cy="164" r="20" fill="#FF6B35" />
      <path d="M536 164l8 8 15-18" fill="none" stroke="#191916" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
      <rect x="574" y="150" width="44" height="12" rx="4" fill="#191916" />
      <rect x="574" y="176" width="52" height="10" rx="3" fill="#D6D3CA" />
      <rect x="512" y="266" width="130" height="106" rx="16" fill="#FFFFFF" stroke="#D6D3CA" stroke-width="2" />
      <rect x="538" y="294" width="78" height="14" rx="4" fill="#191916" />
      <rect x="538" y="326" width="58" height="10" rx="3" fill="#D6D3CA" />
      <path d="M577 372v34h-176c-28 0-28 38-56 38H180" fill="none" stroke="#D6D3CA" stroke-width="4" stroke-linecap="round" />
      <path d="M577 372v34h-76" fill="none" stroke="#FF6B35" stroke-width="8" stroke-linecap="round" />
      <circle cx="577" cy="372" r="12" fill="#FF6B35" />
    </svg>
  `;
}

export function SolutionVisual(key: SolutionVisualKey, cls = "h-auto w-full", label = "Composición conceptual de solución empresarial") {
  if (key === "inventory") return InventoryVisual(cls, label);
  if (key === "field") return FieldVisual(cls, label);
  if (key === "b2b") return B2bVisual(cls, label);
  if (key === "workflow") return WorkflowVisual(cls, label);
  if (key === "integration") return IntegrationVisual(cls, label);
  return DocumentsVisual(cls, label);
}
