import { ArrowUpRight } from "lucide-react";
import bgDesktop from "@/assets/portfolio/brunagomes-desktop.webp";
import bgMobile from "@/assets/portfolio/brunagomes-mobile.webp";
import ericMobile from "@/assets/portfolio/ericpimentel-mobile.webp";
import phonePoster from "@/assets/fx/phone3d-poster.webp";
import { DeviceStage3D, Phone3D, PillArrowButton, Tilt3D, WordReveal } from "@/components/fx";
import { whatsappUrl } from "@/lib/whatsapp";

/**
 * Trabalhos (v18). BG Store (e-commerce) é o case principal: cartão grande e escuro, print do desktop com
 * tilt e o celular em 3D CSS por cima. Dr. Eric Pimentel é o secundário: celular 3D (pôster renderizado do
 * Phone3D, tilt em CSS; sem um 2º canvas WebGL na página). Prints reais da página inicial de cada site.
 */
export default function WorkList() {
  return (
    <section id="trabalhos" className="v14-section v18-work-section" aria-labelledby="trabalhos-titulo">
      <div className="v14-wrap">
        <div className="v18-head">
          <p className="v18-label">Trabalhos</p>
          <WordReveal as="h2" id="trabalhos-titulo" parts={["O trabalho", { em: "fala primeiro." }]} />
          <p className="v18-lead">Telas reais de sites no ar, feitos em parceria com cada cliente.</p>
        </div>
        <ul className="v18-work" aria-label="Trabalhos da Brandify">
          <li className="v18-case v18-case-main">
            <div className="v18-case-media">
              <Tilt3D max={5} scale={1.01} glare={false} radius={14} className="v18-case-desktop">
                <img src={bgDesktop} width={1280} height={800} alt="Página inicial da loja virtual BG Store no computador" loading="lazy" decoding="async" />
              </Tilt3D>
              <div className="v18-case-phone">
                <DeviceStage3D layout="phone" mobileSrc={bgMobile} mobileAlt="Loja virtual BG Store no celular" frame="dark" maxTilt={10} />
              </div>
            </div>
            <div className="v18-case-info">
              <p className="v18-case-kicker">Moda · Loja virtual · Projeto em parceria</p>
              <h3>BG Store</h3>
              <p>Loja virtual com vitrine, categorias, páginas de produto e compra.</p>
              <a className="v18-case-link" href="https://usebgstore.com.br/" target="_blank" rel="noopener noreferrer">Ver a loja no ar<span className="sr-only"> (abre em nova aba)</span> <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
          </li>
          <li className="v18-case v18-case-side">
            <div className="v18-case-media">
              <Phone3D cssOnly screenSrc={ericMobile} poster={phonePoster} alt="Site do Dr. Eric Pimentel no celular" className="v18-case-phone3d" />
            </div>
            <div className="v18-case-info">
              <p className="v18-case-kicker">Saúde · Site institucional · Projeto em parceria</p>
              <h3>Dr. Eric Pimentel</h3>
              <a className="v18-case-link" href="https://drericpimentel.com" target="_blank" rel="noopener noreferrer">Ver o site<span className="sr-only"> (abre em nova aba)</span> <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
          </li>
        </ul>
        <PillArrowButton href={whatsappUrl("portfolio")} data-wa="portfolio" variant="dark" target="_blank" rel="noopener noreferrer" className="v18-action">Quero um projeto assim</PillArrowButton>
      </div>
    </section>
  );
}
