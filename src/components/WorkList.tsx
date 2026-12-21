import { ArrowUpRight } from "lucide-react";
import ericDesktop from "@/assets/portfolio/ericpimentel-desktop.webp";
import bgDesktop from "@/assets/portfolio/brunagomes-desktop.webp";
import bgMobile from "@/assets/portfolio/brunagomes-mobile.webp";

/**
 * Trabalhos. BG Store (e-commerce) é o case principal; Dr. Eric Pimentel fica como secundário.
 * Prints reais da página inicial de cada site.
 */
export default function WorkList() {
  return (
    <section id="trabalhos" className="v14-section v14-white" aria-labelledby="trabalhos-titulo">
      <div className="v14-wrap">
        <div className="v14-head">
          <p className="v16-label">Trabalhos</p>
          <h2 id="trabalhos-titulo">O trabalho fala primeiro.</h2>
          <p>Telas reais de sites no ar, feitos em parceria com cada cliente.</p>
        </div>
        <ul className="v14-work" aria-label="Trabalhos da Brandify">
          <li className="v14-case v14-case-main">
            <a href="https://usebgstore.com.br/" target="_blank" rel="noopener noreferrer">
              <div className="v14-case-media">
                <img className="v14-case-desktop" src={bgDesktop} width={1280} height={800} alt="Página inicial da loja virtual BG Store no computador (abre o site em nova aba)" loading="lazy" decoding="async" />
                <img className="v14-case-phone" src={bgMobile} width={600} height={1200} alt="" loading="lazy" decoding="async" />
              </div>
              <div className="v14-case-info">
                <h3>BG Store</h3>
                <p>Loja virtual de moda. Vitrine, categorias, páginas de produto e compra. Projeto em parceria.</p>
                <span className="v14-link">Ver a loja no ar <ArrowUpRight size={16} aria-hidden="true" /></span>
              </div>
            </a>
          </li>
          <li className="v14-case v14-case-side">
            <a href="https://drericpimentel.com" target="_blank" rel="noopener noreferrer">
              <div className="v14-case-media">
                <img className="v14-case-desktop" src={ericDesktop} width={1280} height={800} alt="Página inicial do site do Dr. Eric Pimentel (abre o site em nova aba)" loading="lazy" decoding="async" />
              </div>
              <div className="v14-case-info">
                <h3>Dr. Eric Pimentel</h3>
                <p>Site institucional na área da saúde. Projeto em parceria.</p>
                <span className="v14-link">Ver o site <ArrowUpRight size={16} aria-hidden="true" /></span>
              </div>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
