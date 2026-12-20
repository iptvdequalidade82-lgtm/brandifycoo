import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import ericDesktop from "@/assets/portfolio/ericpimentel-desktop.webp";
import ericMobile from "@/assets/portfolio/ericpimentel-mobile.webp";
import forgeDesktop from "@/assets/portfolio/forgefit-desktop.webp";
import forgeMobile from "@/assets/portfolio/forgefit-mobile.webp";
import barberDesktop from "@/assets/portfolio/barber043-desktop.webp";
import barberMobile from "@/assets/portfolio/barber043-mobile.webp";
import "./WorkList.css";

/** Prints reais da página inicial de cada site (capturados em 20/12/2026). */
const projects = [
  { id: "eric", name: "Dr. Eric Pimentel", segment: "Saúde", kind: "Site institucional", url: "https://drericpimentel.com", desktop: ericDesktop, mobile: ericMobile },
  { id: "forge", name: "Forge Fit", segment: "Academia", kind: "Site e app de treino", url: "https://foorgefit.life/", desktop: forgeDesktop, mobile: forgeMobile },
  { id: "barber", name: "Barbearia 043", segment: "Barbearia", kind: "Site institucional", url: "https://barber043.lovable.app/", desktop: barberDesktop, mobile: barberMobile },
];

export default function WorkList() {
  const [active, setActive] = useState(0);

  return (
    <section id="trabalhos" className="bcv3-worklist" aria-labelledby="trabalhos-titulo">
      <div className="bcv3-container">
        <div className="bcv3-worklist-head">
          <h2 id="trabalhos-titulo">O TRABALHO<br /><em>FALA PRIMEIRO.</em></h2>
          <p>Telas reais de sites no ar, feitos em parceria com cada cliente.</p>
        </div>

        <div className="bcv3-worklist-grid">
          <ol className="bcv3-worklist-list">
            {projects.map((p, i) => (
              <li key={p.id} className={"bcv3-worklist-item" + (active === i ? " is-active" : "")}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <span className="bcv3-worklist-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <span className="bcv3-worklist-name">{p.name}</span>
                  <span className="bcv3-worklist-meta">{p.segment} · {p.kind}</span>
                  <ArrowUpRight className="bcv3-worklist-arrow" size={26} aria-hidden="true" />
                  <span className="sr-only"> (abre o site em nova aba)</span>
                </a>
                {/* Celular: o print fica logo abaixo da linha. */}
                <figure className="bcv3-worklist-inline">
                  <img src={p.desktop} width={1280} height={800} alt={"Página inicial do site " + p.name} loading="lazy" decoding="async" />
                  <figcaption>{p.segment} · Projeto em parceria</figcaption>
                </figure>
              </li>
            ))}
          </ol>

          {/* Desktop: prévia fixa na coluna direita, troca no hover e no foco do teclado. */}
          <div className="bcv3-worklist-preview" aria-hidden="true">
            {projects.map((p, i) => (
              <figure key={p.id} className={"bcv3-worklist-frame" + (active === i ? " is-active" : "")}>
                <img className="bcv3-worklist-desk" src={p.desktop} width={1280} height={800} alt="" loading="lazy" decoding="async" />
                <img className="bcv3-worklist-phone" src={p.mobile} width={600} height={1200} alt="" loading="lazy" decoding="async" />
                <figcaption>{p.name} · Projeto em parceria</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
