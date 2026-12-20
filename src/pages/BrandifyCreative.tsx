import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Menu, Plus, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import ericMobile from "@/assets/portfolio/ericpimentel-mobile.webp";
import ericDesktop from "@/assets/portfolio/ericpimentel-desktop.webp";
import bgDesktop from "@/assets/portfolio/brunagomes-desktop.webp";
import bgMobile from "@/assets/portfolio/brunagomes-mobile.webp";
import phonePoster from "@/assets/fx/phone3d-poster.webp";
import { BigTypeCutout, BorderBeam, DeviceStage3D, FloatItem, FloatingField, GlassChip, GlassPanel, Phone3D, PillArrowButton, Tilt3D, TornEdge } from "@/components/fx";
import BrandifyHalftoneFooter from "@/components/BrandifyHalftoneFooter";
import WorkList from "@/components/WorkList";
import ScrollRevealText from "@/components/ScrollRevealText";
import "./BrandifyCreative.css";
import "./BrandifyRefinements.css";
import "./BrandifyAlternatingSections.css";
import "./BrandifyV12.css";

const contactNumber = "5543991065129";
const wa = (text: string) => "https://wa.me/" + contactNumber + "?text=" + encodeURIComponent(text);
const generalContact = wa("Olá! Conheci a Brandify pelo site e gostaria de conversar sobre um projeto.");
const marqueeMessages = [
  "PRESENÇA COM PERSONALIDADE",
  "DESIGN COM INTENÇÃO",
  "SITES FEITOS PARA SE DESTACAR",
  "CRIATIVIDADE QUE SE VÊ",
  "DO CONCEITO À PUBLICAÇÃO",
];

const plans = [
  {
    name: "START",
    audience: "Para começar bem.",
    intro: "Uma página com personalidade para apresentar seu negócio e facilitar novos contatos.",
    features: ["Página de apresentação personalizada", "Design responsivo", "Informações essenciais do negócio", "Contato direto pelo WhatsApp"],
  },
  {
    name: "BUSINESS",
    audience: "Para crescer com presença.",
    intro: "Um site institucional com estrutura para valorizar seus serviços e reforçar credibilidade.",
    features: ["Estrutura institucional de múltiplas páginas", "Identidade visual aplicada ao site", "Navegação pensada para seus clientes", "Formulário ou canais de contato"],
  },
  {
    name: "STORE",
    audience: "Para vender online com identidade própria.",
    intro: "Construímos a sua loja virtual completa: estrutura, vitrine, páginas de produto e compra. O escopo de cada loja é definido no projeto.",
    features: ["Construção da loja na plataforma definida", "Vitrine, categorias e páginas de produto", "Identidade visual aplicada à loja", "Loja pensada para o celular"],
  },
];

const faqs = [
  ["Quanto custa um projeto?", "Cada projeto tem escopo próprio. Mandamos a proposta depois de entender o que você precisa."],
  ["O domínio e a hospedagem estão incluídos?", "Domínio, hospedagem e possíveis mensalidades de plataformas são discriminados na proposta antes da contratação."],
  ["O site funciona bem no celular?", "Sim. O projeto é desenvolvido com layout responsivo e atenção à experiência em telas menores."],
  ["Quais materiais preciso enviar?", "Informações sobre a empresa, serviços ou produtos, logotipo, textos e fotos disponíveis. Nós explicamos o que é necessário durante o briefing."],
  ["Qual é o prazo de entrega?", "O prazo depende das páginas, integrações e materiais envolvidos. Ele é acordado na proposta antes do início do desenvolvimento."],
  ["O Brandify Store é só o design da loja?", "Não. O Store é a construção da loja virtual completa. O que entra em cada loja, como catálogo, pagamento e frete, fica definido no escopo do projeto."],
  ["Como funciona a manutenção?", "A manutenção e os ajustes após a entrega são definidos no escopo contratado. Podemos avaliar necessidades adicionais em separado."],
];

/**
 * Reveals below-fold sections exactly once. Content starts visible, so page
 * hydration, rapid scrolling and observer reattachment cannot flash content.
 * Only sections that have not yet entered the viewport are briefly prepared.
 */
const Reveal = ({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Don't hide sections that are already visible on first paint.
    if (node.getBoundingClientRect().top <= window.innerHeight - 35) return;
    node.dataset.reveal = "pending";

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      node.dataset.reveal = "shown";
      observer.disconnect();
    }, { rootMargin: "0px 0px -25px 0px", threshold: 0.01 });

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={"bcv3-reveal " + className} style={{ transitionDelay: Math.min(delay, 0.16) + "s" }}>
      {children}
    </div>
  );
};

/** Marcador de seção (A, B, C…) com filete, no padrão das referências. */
const Marker = ({ letter, label, dark = false }: { letter: string; label: string; dark?: boolean }) => (
  <p className={"v12-marker" + (dark ? " is-dark" : "")}><span className="v12-marker-letter" aria-hidden="true">{letter}</span><span className="v12-marker-label">{label}</span><span className="v12-marker-line" aria-hidden="true" /></p>
);

export default function BrandifyCreative() {
  const [open, setOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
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
  }, []);

  useEffect(() => {
    const jump = () => {
      const hash = location.hash.slice(1);
      if (hash) document.getElementById(hash)?.scrollIntoView();
    };
    const timer = window.setTimeout(jump, 100);
    window.addEventListener("hashchange", jump);
    return () => { window.clearTimeout(timer); window.removeEventListener("hashchange", jump); };
  }, []);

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
                  <img src={bgDesktop} alt="" width={1280} height={800} decoding="async" />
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

        {/* A — ESTÚDIO */}
        <section id="sobre" className="v12-section v12-studio">
          <div className="v12-wrap">
            <Marker letter="A" label="Estúdio" />
            <div className="v12-studio-grid">
              <Reveal className="v12-studio-heading">
                <h2>O PRIMEIRO<br />CONTATO <em>IMPORTA.</em></h2>
                <p>Uma boa presença digital não é sobre estar em todos os lugares. É sobre causar a impressão certa onde seu cliente encontra você.</p>
              </Reveal>
              <Reveal className="v12-studio-media" delay={0.12}>
                <Tilt3D max={6} radius={22}>
                  <figure className="v12-print-card">
                    <img src={ericDesktop} width={1280} height={800} alt="Página inicial do site do Dr. Eric Pimentel no computador" loading="lazy" decoding="async" />
                    <GlassChip tone="ink" className="v12-print-chip">Saúde · Projeto em parceria</GlassChip>
                  </figure>
                </Tilt3D>
              </Reveal>
            </div>
            <Reveal className="v12-manifesto">
              <p>Seu site não deveria apenas existir.<br /><strong>Ele deveria dizer alguma coisa sobre você.</strong></p>
            </Reveal>
          </div>
          <div className="bcv3-statement v12-statement">
            <div className="v12-wrap">
              <ScrollRevealText as="h2" lines={["UM BOM SITE", "NÃO É SÓ", <span className="bcv3-outline" key="b">BONITO.</span>, "ELE TEM", <>PROPÓSITO<span className="bcv3-period">.</span></>]} />
              <div className="bcv3-statement-bottom"><p>Unimos direção visual, estrutura e desenvolvimento para transformar a presença da sua empresa em algo que faz sentido para quem visita.</p></div>
            </div>
          </div>
        </section>

        {/* B — SERVIÇOS: cápsula escura com grade de painéis */}
        <section id="servicos" className="v12-capsule v12-services">
          <div className="v12-wrap">
            <Marker letter="B" label="Serviços" dark />
            <Reveal className="v12-head">
              <h2>DO PRIMEIRO CLIQUE<br />À <em>ÚLTIMA IMPRESSÃO.</em></h2>
              <p>Cada negócio tem uma necessidade. Nenhum merece uma presença digital genérica.</p>
            </Reveal>
            <div className="v12-panels">
              <Reveal className="v12-panel v12-panel-inst">
                <div className="v12-panel-copy">
                  <a className="v12-panel-kicker" href="/sites-institucionais" aria-label="Saiba mais sobre sites institucionais">SITES INSTITUCIONAIS</a>
                  <h3>PARA SER<br />LEVADO A<br /><em>SÉRIO.</em></h3>
                  <p>Sites que apresentam sua empresa, seus serviços e sua história de forma clara e memorável.</p>
                </div>
                <Tilt3D max={7} radius={18} className="v12-panel-shot">
                  <figure className="v12-phone-shot">
                    <img src={ericMobile} width={600} height={1200} alt="Site do Dr. Eric Pimentel no celular" loading="lazy" decoding="async" />
                  </figure>
                  <GlassChip tone="ink" className="v12-print-chip">Projeto em parceria</GlassChip>
                </Tilt3D>
              </Reveal>
              <Reveal className="v12-panel v12-panel-landing" delay={0.12}>
                <div className="v12-panel-copy">
                  <a className="v12-panel-kicker" href="/landing-pages" aria-label="Saiba mais sobre landing pages">LANDING PAGES</a>
                  <h3>UMA IDEIA.<br /><em>UMA AÇÃO.</em></h3>
                  <p>Páginas estratégicas para apresentar ofertas e gerar oportunidades de contato.</p>
                </div>
                <div className="v12-click" aria-hidden="true">CLICK<span>↗</span></div>
              </Reveal>
              <Reveal className="v12-panel v12-panel-store" delay={0.16}>
                <div className="v12-panel-copy">
                  <a className="v12-panel-kicker" href="/lojas-virtuais" aria-label="Saiba mais sobre lojas virtuais">LOJAS VIRTUAIS</a>
                  <h3>DO SEU<br />NEGÓCIO PARA<br /><em>O MUNDO.</em></h3>
                  <p>Construção da sua loja virtual: vitrine, páginas de produto e compra. Escopo definido por projeto.</p>
                </div>
                <div className="v12-panel-stage">
                  <DeviceStage3D layout="phone" mobileSrc={bgMobile} mobileAlt="Loja virtual BG Store no celular" maxTilt={8} />
                  <GlassChip tone="ink" className="v12-print-chip">BG Store · Projeto em parceria</GlassChip>
                </div>
              </Reveal>
              <a className="v12-panel v12-panel-interactive" href="/sites-interativos">
                <span><small>UMA NOVA FORMA DE APRESENTAR</small><strong>SITES INTERATIVOS <em>2D&nbsp;·&nbsp;3D&nbsp;·&nbsp;MOTION</em></strong></span>
                <span className="v12-round-arrow" aria-hidden="true"><ArrowUpRight size={24} /></span>
              </a>
            </div>
          </div>
        </section>

        {/* C — TRABALHOS */}
        <WorkList />

        {/* D — PROCESSO: faixa escura com papel rasgado (1 de 2) */}
        <section id="processo" className="v12-process">
          <TornEdge color="#000" position="top" seed={11} teeth={22} className="v12-torn-top" />
          <div className="v12-wrap">
            <Marker letter="D" label="Processo" dark />
            <Reveal className="v12-head">
              <h2>BOAS IDEIAS<br />PEDEM <em>MÉTODO.</em></h2>
              <GlassPanel tone="dark" blur={12} radius={999} sheen={false} className="v12-process-pill"><p>Um processo objetivo, com decisões claras e acompanhamento em cada fase.</p></GlassPanel>
            </Reveal>
            <ol className="v12-steps">
              {[
                ["01", "CONVERSA", "Entendemos o negócio, o público e o objetivo do projeto."],
                ["02", "DIREÇÃO", "Definimos estrutura, referências e linguagem visual."],
                ["03", "CRIAÇÃO", "Desenvolvemos a experiência com atenção ao desktop e ao celular."],
                ["04", "ENTREGA", "Revisamos, validamos e organizamos a publicação."],
              ].map((step) => (
                <li key={step[0]} className="v12-step">
                  <span className="v12-step-num" aria-hidden="true">{step[0]}</span>
                  <h3><span className="sr-only">{step[0]}. </span>{step[1]}</h3>
                  <p>{step[2]}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* E — PACOTES (sem preço) */}
        <section id="pacotes" className="v12-section v12-plans">
          <div className="v12-wrap">
            <Marker letter="E" label="Pacotes" />
            <Reveal className="v12-head">
              <h2>QUAL É O SEU<br /><em>PRÓXIMO PASSO?</em></h2>
              <p>Três formatos de projeto. O escopo e o investimento finais são definidos com você antes do início.</p>
            </Reveal>
            <div className="v12-plan-grid">
              {plans.map((plan, index) => (
                <Reveal className={"v12-plan" + (index === 1 ? " is-featured" : "")} key={plan.name}>
                  <h3>{plan.name}<span className="v12-dot" aria-hidden="true">.</span></h3>
                  <p className="v12-plan-audience">{plan.audience}</p>
                  <p className="v12-plan-intro">{plan.intro}</p>
                  <ul>{plan.features.map((f) => <li key={f}><Check size={15} aria-hidden="true" /> {f}</li>)}</ul>
                  <PillArrowButton href={wa("Olá! Quero receber uma proposta para o pacote Brandify " + plan.name.charAt(0) + plan.name.slice(1).toLowerCase() + ".")} variant={index === 1 ? "light" : "dark"} target="_blank" rel="noopener noreferrer" aria-label={"Pedir proposta do pacote " + plan.name} className="v12-plan-cta">Pedir proposta</PillArrowButton>
                </Reveal>
              ))}
            </div>
            <p className="v12-plan-note">O escopo detalhado e os custos de domínio, hospedagem, plataformas e eventuais serviços adicionais serão informados na proposta. No plano Store, o que entra na construção da loja, como catálogo, pagamento e frete, é definido no escopo de cada projeto.</p>
          </div>
        </section>

        {/* F — DÚVIDAS */}
        <section className="v12-section v12-faq" id="duvidas">
          <div className="v12-wrap">
            <Marker letter="F" label="Dúvidas" />
            <div className="v12-faq-layout">
              <div className="v12-faq-heading"><h2>AINDA<br />TEM <em>DÚVIDAS?</em></h2><p>As respostas que você precisa antes de começar.</p></div>
              <div className="v12-faq-list">{faqs.map(([q, a], i) => <div className={"v12-faq-item" + (activeFaq === i ? " is-open" : "")} key={q}>
                <button type="button" aria-expanded={activeFaq === i} aria-controls={"faq-bcv3-" + i} onClick={() => setActiveFaq(activeFaq === i ? null : i)}><span>{q}</span><span className="v12-faq-icon" aria-hidden="true"><Plus size={18} /></span></button>
                {/* A resposta fica sempre no HTML (busca e leitores); só a visibilidade muda. */}
                <p id={"faq-bcv3-" + i} hidden={activeFaq !== i}>
                  {a}
                  {i === 0 && <> <a className="v12-faq-cta" href={wa("Olá! Vim pelo site da Brandify e quero pedir uma proposta.")} target="_blank" rel="noopener noreferrer">Pedir proposta <ArrowUpRight size={15} aria-hidden="true" /></a></>}
                </p>
              </div>)}</div>
            </div>
          </div>
        </section>

        {/* CONTATO — segundo bloco azul, celular em CSS 3D com a BG Store */}
        <section id="contato" className="v12-contact">
          <FloatingField className="v12-contact-inner">
            <div className="v12-contact-copy">
              <Reveal><h2>PRONTO PARA<br /><em>SAIR DO</em><br />COMUM<span>?</span></h2></Reveal>
              <p>A sua próxima grande impressão pode começar com uma conversa.</p>
              <PillArrowButton href={generalContact} variant="light" target="_blank" rel="noopener noreferrer">Começar meu projeto</PillArrowButton>
            </div>
            <div className="v12-contact-device">
              <DeviceStage3D layout="phone" mobileSrc={bgMobile} mobileAlt="Loja virtual BG Store no celular" frame="dark" maxTilt={10} />
              <GlassChip tone="ink" className="v12-print-chip">BG Store · Projeto em parceria</GlassChip>
            </div>
            <FloatItem depth={1.4} bob={11} bobDuration={6.5} rotate={-2} className="v12-float v12-c1"><GlassChip>Sites</GlassChip></FloatItem>
            <FloatItem depth={0.9} bob={9} bobDuration={8} rotate={2} className="v12-float v12-c2"><GlassChip>Lojas virtuais</GlassChip></FloatItem>
            <FloatItem depth={1.8} bob={12} bobDuration={7} className="v12-float v12-c3"><GlassChip>Landing pages</GlassChip></FloatItem>
          </FloatingField>
        </section>

        <TornEdge color="#08090D" position="top" seed={23} teeth={22} className="v12-torn-footer" />
      </main>

      <BrandifyHalftoneFooter />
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
