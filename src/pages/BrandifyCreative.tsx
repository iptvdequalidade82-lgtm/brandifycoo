import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import bgDesktop from "@/assets/portfolio/brunagomes-desktop.webp";
import markPoster from "@/assets/fx/brandmark3d-poster.webp";
import { BrandMark3D, PillArrowButton } from "@/components/fx";
import { generalContact } from "./homeContact";
import "./BrandifyV14.css";
import "./BrandifyV15.css";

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
  const [showFloating, setShowFloating] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const heroCtaRef = useRef<HTMLAnchorElement | HTMLButtonElement>(null);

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

  // Botão flutuante: aparece depois que o CTA do hero sai da tela e some no contato final e no rodapé.
  useEffect(() => {
    const cta = heroCtaRef.current;
    const ends = [document.getElementById("contato"), document.querySelector(".v14 > .hwf-root")].filter(Boolean) as Element[];
    if (!cta || !("IntersectionObserver" in window)) return;
    const seen = new Map<Element, boolean>();
    const update = () => {
      const ctaVisible = seen.get(cta) ?? true;
      const ctaAbove = cta.getBoundingClientRect().bottom < 0;
      const endVisible = ends.some((el) => seen.get(el));
      setShowFloating(!ctaVisible && ctaAbove && !endVisible);
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => seen.set(entry.target, entry.isIntersecting));
      update();
    });
    [cta, ...ends].forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [belowReady]);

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
    <div className="v14">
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
                <a className="v15-nav-contact" href={generalContact} target="_blank" rel="noopener noreferrer" onClick={close}>Vamos conversar</a>
              </nav>
              <PillArrowButton href={generalContact} variant="light" size="sm" target="_blank" rel="noopener noreferrer" className="v15-header-cta">Vamos conversar</PillArrowButton>
              <button ref={toggleRef} aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="v14-menu" type="button" className="v15-toggle" onClick={() => setOpen(!open)}>
                {open ? <X size={22} /> : <Menu size={22} />}
              </button>
            </header></div>

            <div className="v15-brand">
              <p className="v15-word" aria-hidden="true">BRANDIFY</p>
              <BrandMark3D poster={markPoster} className="v15-mark" />
            </div>

            <div className="v15-foot">
              <div className="v15-copy">
                <h1 id="v14-h1">Sua marca não nasceu pra ser comum.</h1>
                <p>Criamos sites, landing pages e lojas virtuais com design de verdade.</p>
                <PillArrowButton ref={heroCtaRef} href={generalContact} variant="light" target="_blank" rel="noopener noreferrer">Começar um projeto</PillArrowButton>
              </div>
              <a className="v15-case" href="#trabalhos">
                <img src={bgDesktop} width={1280} height={800} alt="Página inicial da loja virtual BG Store" decoding="async" />
                <span>BG Store · Projeto em parceria</span>
              </a>
            </div>
          </div>
        </section>

        <div className="v14-marquee">
          <p className="sr-only">{marqueeMessages.join(". ") + "."}</p>
          <div className="v14-marquee-track" aria-hidden="true">
            {[0, 1].map((cycle) => (
              <div className="v14-marquee-loop" key={cycle}>
                {marqueeMessages.map((m) => <span key={m}>{m}</span>)}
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

      <a
        className={"v14-floating" + (showFloating ? " is-visible" : "")}
        aria-label="Vamos conversar pelo WhatsApp (abre em nova aba)"
        aria-hidden={showFloating ? undefined : true}
        tabIndex={showFloating ? undefined : -1}
        href={generalContact}
        target="_blank"
        rel="noopener noreferrer"
      >
        Vamos conversar <ArrowUpRight size={17} aria-hidden="true" />
      </a>
    </div>
  );
}
