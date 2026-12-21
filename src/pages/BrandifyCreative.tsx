import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import markPoster from "@/assets/fx/brandmark3d-poster.webp";
import bgThumb from "@/assets/portfolio/brunagomes-desktop-720.webp";
import { BrandMark3D, PillArrowButton } from "@/components/fx";
import { generalContact, wa } from "./homeContact";
import "./BrandifyV14.css";
import "./BrandifyV15.css";
import "./BrandifyV16.css";
import "./BrandifyV18.css";

const marqueeMessages = [
  "Presença com personalidade",
  "Design com intenção",
  "Sites feitos para se destacar",
  "Criatividade que se vê",
  "Do conceito à publicação",
];

const HomeBelowFold = lazy(() => import("./HomeBelowFold"));
const BrandifyHalftoneFooter = lazy(() => import("@/components/BrandifyHalftoneFooter"));

export default function BrandifyCreative() {
  const [open, setOpen] = useState(false);
  const [belowReady, setBelowReady] = useState(false);
  const onBelowReady = useCallback(() => setBelowReady(true), []);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Menu do celular: Esc fecha e o foco volta para o botão.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const jump = () => {
      const hash = location.hash.slice(1);
      if (hash) document.getElementById(hash)?.scrollIntoView();
    };
    if (!belowReady) return;
    const timer = window.setTimeout(jump, 100);
    window.addEventListener("hashchange", jump);
    return () => { window.clearTimeout(timer); window.removeEventListener("hashchange", jump); };
  }, [belowReady]);

  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <div className="v14 v18">
      <main id="conteudo">
        <a href="#sobre" className="v14-skip">Ir para o conteúdo</a>
        <section id="inicio" className="v15-hero" aria-labelledby="v14-h1">
          <div className="v15-stage">
            <div className="v15-header-slot"><header className={stuck ? "v15-header is-stuck" : "v15-header"}>
              <a href="/#inicio" aria-label="Brandify — início" className="v15-logo">
                <img src="/brandify-mark-white.svg" alt="" width={20} height={26} />
                <span>brandify.</span>
              </a>
              <nav id="v14-menu" aria-label="Menu principal" className={open ? "v15-nav is-open" : "v15-nav"}>
                <a href="#sobre" onClick={close}>Estúdio</a>
                <a href="#servicos" onClick={close}>Serviços</a>
                <a href="#trabalhos" onClick={close}>Trabalhos</a>
                <a href="#pacotes" onClick={close}>Pacotes</a>
                <a className="v15-nav-contact" href={generalContact} data-wa="menu" target="_blank" rel="noopener noreferrer" onClick={close}>Vamos conversar</a>
              </nav>
              <PillArrowButton href={generalContact} data-wa="menu" variant="light" size="sm" target="_blank" rel="noopener noreferrer" className="v15-header-cta">Vamos conversar</PillArrowButton>
              <button ref={toggleRef} aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="v14-menu" type="button" className="v15-toggle" onClick={() => setOpen(!open)}>
                {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
              </button>
            </header></div>

            <div className="v15-brand">
              <p className="v15-word" aria-hidden="true">BRANDIFY</p>
              <BrandMark3D poster={markPoster} className="v15-mark" />
            </div>

            <div className="v15-foot">
              <div className="v15-copy">
                <h1 id="v14-h1">Sua marca não nasceu pra ser comum.</h1>
                <p>Sites, landing pages e lojas virtuais com design de verdade.</p>
                <PillArrowButton href={wa("hero")} data-wa="hero" variant="light" target="_blank" rel="noopener noreferrer">Começar um projeto</PillArrowButton>
              </div>
              {/* Padrão BOUNCE: um print real pequeno à direita, menor que a marca. Leva ao case. */}
              <a className="v15-case v18-herocase" href="#trabalhos" aria-label="Ver o case BG Store, loja virtual feita em parceria">
                <img src={bgThumb} width={720} height={450} alt="" loading="lazy" decoding="async" />
                <span>BG Store · Projeto em parceria</span>
              </a>
            </div>
          </div>
        </section>

        <div className="v14-marquee">
          <p className="sr-only">{marqueeMessages.join(". ") + "."}</p>
          <div className="v14-marquee-track" aria-hidden="true">
            {/* Duas metades idênticas; cada uma repete as frases 2x para ser mais larga que qualquer tela. */}
            {[0, 1].map((cycle) => (
              <div className="v14-marquee-loop" key={cycle}>
                {[...marqueeMessages, ...marqueeMessages].map((m, i) => <span key={i}>{m}</span>)}
              </div>
            ))}
          </div>
        </div>

        <Suspense fallback={<div className="v14-below-placeholder" aria-hidden="true" />}>
          <HomeBelowFold onReady={onBelowReady} />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <BrandifyHalftoneFooter />
      </Suspense>

    </div>
  );
}
