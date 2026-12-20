import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import ericMobile from "@/assets/portfolio/ericpimentel-mobile.webp";
import bgDesktop from "@/assets/portfolio/brunagomes-desktop.webp";
import phonePoster from "@/assets/fx/phone3d-poster.webp";
import { BigTypeCutout, BorderBeam, FloatItem, FloatingField, GlassChip, GlassPanel, Phone3D, PillArrowButton } from "@/components/fx";
import { generalContact } from "./homeContact";
import "./BrandifyCreative.css";
import "./BrandifyRefinements.css";
import "./BrandifyAlternatingSections.css";
import "./BrandifyV12.css";

const marqueeMessages = [
  "PRESENÇA COM PERSONALIDADE",
  "DESIGN COM INTENÇÃO",
  "SITES FEITOS PARA SE DESTACAR",
  "CRIATIVIDADE QUE SE VÊ",
  "DO CONCEITO À PUBLICAÇÃO",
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
  const reduceMotion = useReducedMotion();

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

  // Botão flutuante: só aparece depois que o CTA do hero sai da tela e some quando o contato final ou o rodapé aparecem.
  useEffect(() => {
    const cta = heroCtaRef.current;
    const ends = [document.getElementById("contato"), document.querySelector(".bcv3 > .hwf-root")].filter(Boolean) as Element[];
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
    // As âncoras (#trabalhos, #contato…) estão no chunk abaixo da dobra: pula quando ele chega.
    if (!belowReady) return;
    const timer = window.setTimeout(jump, 100);
    window.addEventListener("hashchange", jump);
    return () => { window.clearTimeout(timer); window.removeEventListener("hashchange", jump); };
  }, [belowReady]);

  return (
    <div className="bcv3 v12">
      <header className="bcv3-header fx-glass" data-tone="ink">
        <a href="#conteudo" className="bcv3-skip">Ir para o conteúdo</a>
        <a href="/#inicio" aria-label="Brandify — início" className="bcv3-brand">
          <img className="bcv3-brand-logo" src="/brandify-mark-white.svg" alt="" width={34} height={44} />
          <span className="bcv3-brand-word">brandify<span className="bcv3-brand-dot">.</span></span>
        </a>
        <nav id="bcv3-menu" aria-label="Menu principal" className={open ? "bcv3-nav active" : "bcv3-nav"}>
          <a href="#sobre" onClick={() => setOpen(false)}>Estúdio</a>
          <a href="#servicos" onClick={() => setOpen(false)}>Serviços</a>
          <a href="#trabalhos" onClick={() => setOpen(false)}>Trabalhos</a>
          <a href="/sites-interativos" onClick={() => setOpen(false)}>Interativos</a>
          <a href="#pacotes" onClick={() => setOpen(false)}>Pacotes</a>
          <a className="bcv3-nav-contact" href={generalContact} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Vamos conversar <ArrowUpRight size={16} aria-hidden="true" /></a>
        </nav>
        <PillArrowButton href={generalContact} variant="blue" size="sm" className="v12-header-cta" target="_blank" rel="noopener noreferrer">Vamos conversar</PillArrowButton>
        <button ref={toggleRef} aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="bcv3-menu" type="button" className="bcv3-mobile-toggle" onClick={() => setOpen(!open)}>
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
      </header>

      <main id="conteudo" className="v12-main">
        {/* HERO — bloco azul, "BRANDIFY." gigante (decorativo) e celular 3D com o print real na frente */}
        <section id="inicio" className="v12-hero" aria-labelledby="v12-h1">
          <FloatingField trackWindow className="v12-hero-field">
            <BigTypeCutout
              word="BRANDIFY."
              color="#fff"
              fit={142}
              objectWidth={25}
              objectWidthMobile={54}
              objectOffset="-6%"
              objectOffsetMobile="-4%"
              className="v12-hero-type"
              object={
                <Phone3D screenSrc={ericMobile} poster={phonePoster} alt="Site do Dr. Eric Pimentel aberto no celular">
                  <GlassChip tone="ink" className="v12-phone-badge">Projeto em parceria</GlassChip>
                </Phone3D>
              }
            />

            <div className="v12-hero-copy">
              <motion.h1 id="v12-h1" initial={reduceMotion ? false : { y: 40 }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}>
                SUA MARCA<br />
                NÃO NASCEU<br />
                PRA SER <em>COMUM.</em>
              </motion.h1>
              <div className="v12-hero-side">
                <p>Criamos sites, landing pages e lojas virtuais com design de verdade — para negócios que querem ser percebidos.</p>
                <PillArrowButton ref={heroCtaRef} href={generalContact} variant="light" target="_blank" rel="noopener noreferrer">Começar um projeto</PillArrowButton>
              </div>
            </div>

            {/* flutuantes: 4 + cartão no desktop, 2 + cartão no celular (posição no CSS) */}
            <FloatItem depth={1.6} bob={12} bobDuration={6} rotate={-2} className="v12-float v12-f-sites"><GlassChip>Sites</GlassChip></FloatItem>
            <FloatItem depth={0.8} bob={9} bobDuration={7.5} rotate={2} className="v12-float v12-f-lojas"><GlassChip>Lojas virtuais</GlassChip></FloatItem>
            <FloatItem depth={1.2} bob={10} bobDuration={8} className="v12-float v12-f-landing"><GlassChip>Landing pages</GlassChip></FloatItem>
            <FloatItem depth={2} bob={14} bobDuration={6.8} rotate={-3} className="v12-float v12-f-card" decorative={false}>
              <a href="#trabalhos" className="v12-mini-card-link" aria-label="BG Store, projeto em parceria: ver na seção de trabalhos">
                <GlassPanel tone="dark" blur={14} radius={20} className="v12-mini-card">
                  <img src={bgDesktop} alt="" width={1280} height={800} loading="lazy" decoding="async" />
                  <span>BG Store · Projeto em parceria</span>
                  <BorderBeam />
                </GlassPanel>
              </a>
            </FloatItem>
          </FloatingField>
        </section>

        <div className="v12-marquee">
          <p className="sr-only">{marqueeMessages.map((m) => m.charAt(0) + m.slice(1).toLowerCase()).join(". ") + "."}</p>
          <div className="bcv3-marquee-track" aria-hidden="true">
            {[0, 1].map((cycle) => (
              <div className="bcv3-marquee-loop" key={cycle}>
                {marqueeMessages.map((message, idx) => (
                  <span className={idx % 2 === 1 ? "v12-marquee-msg is-accent" : "v12-marquee-msg"} key={message}>
                    {message}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <Suspense fallback={<div className="v12-below-placeholder" aria-hidden="true" />}>
          <HomeBelowFold onReady={onBelowReady} />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <BrandifyHalftoneFooter />
      </Suspense>

      <a
        className={"bcv3-floating-contact" + (showFloating ? " is-visible" : "")}
        aria-label="Vamos conversar pelo WhatsApp (abre em nova aba)"
        aria-hidden={showFloating ? undefined : true}
        tabIndex={showFloating ? undefined : -1}
        href={generalContact}
        target="_blank"
        rel="noopener noreferrer"
      >
        VAMOS CONVERSAR <ArrowUpRight size={17} aria-hidden="true" />
      </a>
    </div>
  );
}
