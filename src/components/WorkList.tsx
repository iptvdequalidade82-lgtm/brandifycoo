import { ArrowUpRight } from "lucide-react";
import ericDesktop from "@/assets/portfolio/ericpimentel-desktop.webp";
import bgDesktop from "@/assets/portfolio/brunagomes-desktop.webp";
import bgMobile from "@/assets/portfolio/brunagomes-mobile.webp";

/**
 * C — Trabalhos. BG Store (e-commerce) é o case principal; Dr. Eric Pimentel fica como secundário.
 * Prints reais da página inicial de cada site (capturados em 20/12/2026).
 */
export default function WorkList() {
  return (
    <section id="trabalhos" className="v12-capsule v12-work" aria-labelledby="trabalhos-titulo">
      <div className="v12-wrap">
        <p className="v12-marker"><span className="v12-marker-letter" aria-hidden="true">C</span><span className="v12-marker-label">Trabalhos</span><span className="v12-marker-line" aria-hidden="true" /></p>
        <div className="v12-head">
          <h2 id="trabalhos-titulo">O TRABALHO<br /><em>FALA PRIMEIRO.</em></h2>
          <p>Telas reais de sites no ar, feitos em parceria com cada cliente.</p>
        </div>

        <ul className="v13-work-grid" aria-label="Trabalhos da Brandify">
          <li className="v13-case v13-case-main">
            <a href="https://usebgstore.com.br/" target="_blank" rel="noopener noreferrer" className="v13-case-link">
              <div className="v13-case-media">
                <img className="v13-case-desktop" src={bgDesktop} width={1280} height={800} alt="Página inicial da loja virtual BG Store no computador (abre o site em nova aba)" loading="lazy" decoding="async" />
                <figure className="v13-case-phone" aria-hidden="true">
                  <img src={bgMobile} width={600} height={1200} alt="" loading="lazy" decoding="async" />
                </figure>
              </div>
              <div className="v13-case-info">
                <p className="v13-case-kicker">Moda · Loja virtual · Projeto em parceria</p>
                <h3>BG STORE</h3>
                <p className="v13-case-text">Loja virtual com vitrine, categorias, páginas de produto e compra.</p>
                <span className="v13-case-cta">Ver a loja no ar <span className="v12-round-arrow" aria-hidden="true"><ArrowUpRight size={20} /></span></span>
              </div>
            </a>
          </li>
          <li className="v13-case v13-case-side">
            <a href="https://drericpimentel.com" target="_blank" rel="noopener noreferrer" className="v13-case-link">
              <div className="v13-case-media">
                <img className="v13-case-desktop" src={ericDesktop} width={1280} height={800} alt="Página inicial do site do Dr. Eric Pimentel (abre o site em nova aba)" loading="lazy" decoding="async" />
              </div>
              <div className="v13-case-info">
                <p className="v13-case-kicker">Saúde · Site institucional · Projeto em parceria</p>
                <h3>DR. ERIC PIMENTEL</h3>
                <span className="v13-case-cta">Ver o site <span className="v12-round-arrow" aria-hidden="true"><ArrowUpRight size={20} /></span></span>
              </div>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
