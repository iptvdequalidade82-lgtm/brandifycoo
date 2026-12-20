import { CardGallery, type GalleryItem } from "@/components/fx";
import ericDesktop from "@/assets/portfolio/ericpimentel-desktop.webp";
import bgDesktop from "@/assets/portfolio/brunagomes-desktop.webp";

/** Prints reais da página inicial de cada site (capturados em 20/12/2026). */
const projects: GalleryItem[] = [
  {
    id: "eric",
    image: ericDesktop,
    alt: "Página inicial do site do Dr. Eric Pimentel (abre o site em nova aba)",
    title: "Dr. Eric Pimentel",
    kicker: "Saúde · Site institucional",
    badge: "Projeto em parceria",
    href: "https://drericpimentel.com",
    external: true,
  },
  {
    id: "bgstore",
    image: bgDesktop,
    alt: "Página inicial da loja virtual BG Store (abre o site em nova aba)",
    title: "BG Store",
    kicker: "Moda · Loja virtual",
    badge: "Projeto em parceria",
    href: "https://usebgstore.com.br/",
    external: true,
  },
];

export default function WorkList() {
  return (
    <section id="trabalhos" className="v12-capsule v12-work" aria-labelledby="trabalhos-titulo">
      <div className="v12-wrap">
        <p className="v12-marker"><span className="v12-marker-letter" aria-hidden="true">C</span><span className="v12-marker-label">Trabalhos</span><span className="v12-marker-line" aria-hidden="true" /></p>
        <div className="v12-head">
          <h2 id="trabalhos-titulo">O TRABALHO<br /><em>FALA PRIMEIRO.</em></h2>
          <p>Telas reais de sites no ar, feitos em parceria com cada cliente.</p>
        </div>
        <CardGallery items={projects} label="Trabalhos da Brandify" ratio="16 / 11" slide={["86%", "50%", "50%"]} className="v12-gallery" />
      </div>
    </section>
  );
}
