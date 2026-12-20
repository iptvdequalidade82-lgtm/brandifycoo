import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, ChevronDown, Instagram, Mail, Menu, MoveUpRight, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import ericMobile from "@/assets/portfolio/ericpimentel-mobile.webp";
import ericDesktop from "@/assets/portfolio/ericpimentel-desktop.webp";
import BrandifyHalftoneFooter from "@/components/BrandifyHalftoneFooter";
import WorkList from "@/components/WorkList";
import ScrollRevealText from "@/components/ScrollRevealText";
import "./BrandifyCreative.css";
import "./BrandifyRefinements.css";
import "./BrandifyAlternatingSections.css";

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

export default function BrandifyCreative() {
  const [open, setOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [showFloating, setShowFloating] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const heroCtaRef = useRef<HTMLAnchorElement>(null);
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
    <div className="bcv3">
      <header className="bcv3-header">
        <a href="#conteudo" className="bcv3-skip">Ir para o conteúdo</a>
        <a href="/#inicio" aria-label="Brandify — início" className="bcv3-brand">
          <img className="bcv3-brand-logo" src="/brandify-mark-black.svg" alt="" />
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
        <a href={generalContact} className="bcv3-header-cta" target="_blank" rel="noopener noreferrer">
          <span>Vamos conversar</span> <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
        </a>
        <button ref={toggleRef} aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="bcv3-menu" type="button" className="bcv3-mobile-toggle" onClick={() => setOpen(!open)}>
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
      </header>

      <main id="conteudo">
        <section id="inicio" className="bcv3-hero">
          <div className="bcv3-hero-image" style={{ background: "#000" }} aria-hidden="true" />
          <div className="bcv3-hero-scrim" />
          <div className="bcv3-hero-body">
            {/* Sem opacity 0 inicial: o título (LCP) aparece no primeiro quadro e só desliza. */}
            <motion.h1 initial={reduceMotion ? false : { y: 68 }} animate={{ y: 0 }} transition={{ delay: 0, duration: 1, ease: [0.2, 0.8, 0.2, 1] }}>
              SUA MARCA<br />
              NÃO NASCEU<br />
              PRA SER <em>COMUM.</em>
            </motion.h1>
            <motion.div className="bcv3-hero-bottom" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.6 }}>
              <div className="bcv3-hero-lead">
                
                <p>Criamos sites, landing pages e lojas virtuais com design de verdade — para negócios que querem ser percebidos.</p>
              </div>
              <a ref={heroCtaRef} className="bcv3-hero-cta" href={generalContact} target="_blank" rel="noopener noreferrer">
                <span className="bcv3-roll"><span>COMEÇAR UM PROJETO</span><span aria-hidden="true">COMEÇAR UM PROJETO</span></span><span className="bcv3-cta-icon"><ArrowUpRight size={20} /></span>
              </a>
            </motion.div>
          </div>
          <a href="#sobre" className="bcv3-hero-down" aria-label="Descobrir mais"><ArrowDownRight size={30} /></a>
        </section>

        <div className="bcv3-marquee">
          <p className="sr-only">{marqueeMessages.map((m) => m.charAt(0) + m.slice(1).toLowerCase()).join(". ") + "."}</p>
          <div className="bcv3-marquee-track" aria-hidden="true">
            {[0, 1].map((cycle) => (
              <div className="bcv3-marquee-loop" key={cycle}>
                {marqueeMessages.map((message, idx) => (
                  <span className={idx % 2 === 1 ? "bcv3-marquee-message is-accent" : "bcv3-marquee-message"} key={message}>
                    {message}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section id="sobre" className="bcv3-intro bcv3-pad">
          <div className="bcv3-container">

            <div className="bcv3-intro-grid">
              <Reveal className="bcv3-intro-heading">
                <h2>O PRIMEIRO<br />CONTATO <em>IMPORTA.</em></h2>
                <p>Uma boa presença digital não é sobre estar em todos os lugares. É sobre causar a impressão certa onde seu cliente encontra você.</p>
              </Reveal>
              <Reveal className="bcv3-intro-editorial" delay={0.12}>
                <a className="bcv3-intro-image" href="#trabalhos" aria-label="Ver o projeto Dr. Eric Pimentel na seção de trabalhos">
                  <img src={ericMobile} width={600} height={1200} alt="Tela inicial do site do Dr. Eric Pimentel no celular" loading="lazy" decoding="async" />
                </a>
                <p className="bcv3-intro-editorial-footer"><span>DR. ERIC PIMENTEL</span><span>SAÚDE · PROJETO EM PARCERIA</span></p>
              </Reveal>
            </div>
            <Reveal className="bcv3-intro-manifesto">
              
              <p>Seu site não deveria apenas existir.<br /><strong>Ele deveria dizer alguma coisa sobre você.</strong></p>
            </Reveal>
          </div>
        </section>

        <section id="servicos" className="bcv3-services bcv3-pad">
          <div className="bcv3-container">

            <Reveal className="bcv3-services-heading">
              <h2>DO PRIMEIRO CLIQUE<br />À <em>ÚLTIMA IMPRESSÃO.</em></h2>
              <p>Cada negócio tem uma necessidade. Nenhum merece uma presença digital genérica.</p>
            </Reveal>
            <div className="bcv3-service-grid">
              <Reveal className="bcv3-service-item bcv3-service-one">
                <img className="bcv3-service-photo" src={ericDesktop} width={1280} height={800} alt="" loading="lazy" decoding="async" />
                
                <div className="bcv3-service-copy"><a href="/sites-institucionais" aria-label="Saiba mais sobre sites institucionais">SITES INSTITUCIONAIS</a><h3>PARA SER<br />LEVADO A<br /><em>SÉRIO.</em></h3><p>Sites que apresentam sua empresa, seus serviços e sua história de forma clara e memorável.</p></div>
              </Reveal>
              <div className="bcv3-service-right">
                <Reveal className="bcv3-service-item bcv3-service-two" delay={0.12}>
                  
                  <div className="bcv3-service-copy"><a href="/landing-pages" aria-label="Saiba mais sobre landing pages">LANDING PAGES</a><h3>UMA IDEIA.<br /><em>UMA AÇÃO.</em></h3><p>Páginas estratégicas para apresentar ofertas e gerar oportunidades de contato.</p></div>
                  <div className="bcv3-service-type" aria-hidden="true">CLICK<span>↗</span></div>
                </Reveal>
                <Reveal className="bcv3-service-item bcv3-service-three" delay={0.16}>
                  
                  <div className="bcv3-service-copy"><a href="/lojas-virtuais" aria-label="Saiba mais sobre lojas virtuais">LOJAS VIRTUAIS</a><h3>DO SEU<br />NEGÓCIO PARA<br /><em>O MUNDO.</em></h3><p>Construção da sua loja virtual: vitrine, páginas de produto e compra. Escopo definido por projeto.</p></div>
                  <div className="bcv3-service-horizontal-line" aria-hidden="true"/>
                </Reveal>
              </div>
            </div>

            <a className="bcv3-interactive-teaser" href="/sites-interativos">
              <span><small>UMA NOVA FORMA DE APRESENTAR</small><strong>SITES INTERATIVOS <em>2D · 3D · MOTION</em></strong></span>
              <span className="bcv3-interactive-arrow" aria-hidden="true"><ArrowUpRight size={26} /></span>
            </a>
          </div>
        </section>

        <WorkList />

        <section className="bcv3-statement">
          <div className="bcv3-container">

            <ScrollRevealText as="h2" lines={["UM BOM SITE", "NÃO É SÓ", <span className="bcv3-outline" key="b">BONITO.</span>, "ELE TEM", <>PROPÓSITO<span className="bcv3-period">.</span></>]} />
            <div className="bcv3-statement-bottom"><p>Unimos direção visual, estrutura e desenvolvimento para transformar a presença da sua empresa em algo que faz sentido para quem visita.</p></div>
          </div>
        </section>

        <section id="processo" className="bcv3-process bcv3-pad">
          <div className="bcv3-container">

            <Reveal className="bcv3-process-heading"><h2>BOAS IDEIAS<br />PEDEM <em>MÉTODO.</em></h2><p>Um processo objetivo, com decisões claras e acompanhamento em cada fase.</p></Reveal>
            <div className="bcv3-process-rows">
              {[
                ["01", "CONVERSA", "Entendemos o negócio, o público e o objetivo do projeto."],
                ["02", "DIREÇÃO", "Definimos estrutura, referências e linguagem visual."],
                ["03", "CRIAÇÃO", "Desenvolvemos a experiência com atenção ao desktop e ao celular."],
                ["04", "ENTREGA", "Revisamos, validamos e organizamos a publicação."],
              ].map((step) => <Reveal className="bcv3-process-row" key={step[0]}><span>{step[0]} /</span><h3>{step[1]}</h3><p>{step[2]}</p><MoveUpRight size={28} aria-hidden="true"/></Reveal>)}
            </div>
          </div>
        </section>

        <section id="pacotes" className="bcv3-plans bcv3-pad">
          <div className="bcv3-container">

            <Reveal className="bcv3-plans-heading"><h2>QUAL É O SEU<br /><em>PRÓXIMO PASSO?</em></h2><p>Três formatos de projeto. O escopo e o investimento finais são definidos com você antes do início.</p></Reveal>
            <div className="bcv3-plan-list">
              {plans.map((plan, index) => <Reveal className={"bcv3-plan-row " + (index === 1 ? "bcv3-plan-featured" : "")} key={plan.name}>
                <div className="bcv3-plan-identity"><h3 className={"bcv3-plan-name" + (plan.name === "BUSINESS" ? " is-long" : "")}><span className="bcv3-plan-word">{plan.name}</span><span className="bcv3-plan-dot" aria-hidden="true" /></h3><p>{plan.audience}</p></div>
                <div className="bcv3-plan-features"><p>{plan.intro}</p><ul>{plan.features.map((f) => <li key={f}><Check size={15} /> {f}</li>)}</ul></div>
                <a href={wa("Olá! Quero receber uma proposta para o pacote Brandify " + plan.name.charAt(0) + plan.name.slice(1).toLowerCase() + ".")} target="_blank" rel="noopener noreferrer" className="bcv3-plan-cta"><span>PEDIR PROPOSTA</span><ArrowUpRight size={21} aria-hidden="true" /></a>
              </Reveal>)}
            </div>
            <p className="bcv3-plan-disclaimer">O escopo detalhado e os custos de domínio, hospedagem, plataformas e eventuais serviços adicionais serão informados na proposta. No plano Store, o que entra na construção da loja, como catálogo, pagamento e frete, é definido no escopo de cada projeto.</p>
          </div>
        </section>

        <section className="bcv3-faq bcv3-pad" id="duvidas">
          <div className="bcv3-container bcv3-faq-layout">
            <div className="bcv3-faq-heading"><h2>AINDA<br />TEM <em>DÚVIDAS?</em></h2><p>As respostas que você precisa antes de começar.</p></div>
            <div className="bcv3-faq-list">{faqs.map(([q, a], i) => <div className="bcv3-faq-item" key={q}>
              <button type="button" aria-expanded={activeFaq === i} aria-controls={"faq-bcv3-" + i} onClick={() => setActiveFaq(activeFaq === i ? null : i)}><span>{q}</span><ChevronDown size={18} className={activeFaq === i ? "rotated" : ""}/></button>
              {/* A resposta fica sempre no HTML (busca e leitores); só a visibilidade muda. */}
              <p id={"faq-bcv3-" + i} hidden={activeFaq !== i}>
                {a}
                {i === 0 && <> <a className="bcv3-faq-cta" href={wa("Olá! Vim pelo site da Brandify e quero pedir uma proposta.")} target="_blank" rel="noopener noreferrer">Pedir proposta <ArrowUpRight size={15} aria-hidden="true" /></a></>}
              </p>
            </div>)}</div>
          </div>
        </section>

        <section id="contato" className="bcv3-close">
          <div className="bcv3-container">

            <Reveal><h2>PRONTO PARA<br /><em>SAIR DO</em><br />COMUM<span>?</span></h2></Reveal>
            <div className="bcv3-close-bottom"><p>A sua próxima grande impressão pode começar com uma conversa.</p><a href={generalContact} target="_blank" rel="noopener noreferrer"><span className="bcv3-roll"><span>COMEÇAR MEU PROJETO</span><span aria-hidden="true">COMEÇAR MEU PROJETO</span></span> <ArrowUpRight size={25} aria-hidden="true" /></a></div>
          </div>
        </section>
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
