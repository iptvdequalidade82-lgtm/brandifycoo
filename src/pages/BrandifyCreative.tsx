import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import markPoster from "@/assets/fx/brandmark3d-poster.webp";
import { BrandMark3D, PillArrowButton } from "@/components/fx";
import { generalContact } from "./homeContact";
import "./BrandifyV14.css";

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

  const close = () => setOpen(false);

  return (
    <div className="v14">
      <header className="v14-header">
        <a href="#conteudo" className="v14-skip">Ir para o conteúdo</a>
        <div className="v14-wrap v14-header-row">
          <a href="/#inicio" aria-label="Brandify — início" className="v14-logo">
            <img src="/brandify-mark-black.svg" alt="" width={22} height={28} />
            <span>brandify<span className="v14-dot">.</span></span>
          </a>
          <nav id="v14-menu" aria-label="Menu principal" className={open ? "v14-nav is-open" : "v14-nav"}>
            <a href="#sobre" onClick={close}>Estúdio</a>
            <a href="#servicos" onClick={close}>Serviços</a>
            <a href="#trabalhos" onClick={close}>Trabalhos</a>
            <a href="#pacotes" onClick={close}>Pacotes</a>
            <a className="v14-nav-contact" href={generalContact} target="_blank" rel="noopener noreferrer" onClick={close}>Vamos conversar</a>
          </nav>
          <a className="v14-header-cta" href={generalContact} target="_blank" rel="noopener noreferrer">Vamos conversar</a>
          <button ref={toggleRef} aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="v14-menu" type="button" className="v14-toggle" onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main id="conteudo">
        <section id="inicio" className="v14-hero" aria-labelledby="v14-h1">
          <div className="v14-wrap">
            <div className="v14-hero-brand">
              <p className="v14-hero-word" aria-hidden="true">BRANDIFY<span>.</span></p>
              <BrandMark3D poster={markPoster} className="v14-hero-mark" />
            </div>
            <div className="v14-hero-row">
              <h1 id="v14-h1">Sua marca não nasceu pra ser comum.</h1>
              <div className="v14-hero-side">
                <p>Criamos sites, landing pages e lojas virtuais com design de verdade, para negócios que querem ser percebidos.</p>
                <PillArrowButton ref={heroCtaRef} href={generalContact} variant="blue" target="_blank" rel="noopener noreferrer">Começar um projeto</PillArrowButton>
              </div>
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
