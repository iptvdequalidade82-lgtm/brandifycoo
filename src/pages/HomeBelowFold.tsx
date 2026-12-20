/**
 * Home v12 — tudo abaixo da dobra (Estúdio → Contato + rodapé), em chunk separado.
 * Carrega logo depois do 1º paint: CardGallery/embla, DeviceStage3D, Tilt3D e o rodapé
 * saem do JS inicial. A home reserva a altura enquanto o chunk chega (sem layout shift na 1ª tela).
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import ericMobile from "@/assets/portfolio/ericpimentel-mobile.webp";
import ericDesktop from "@/assets/portfolio/ericpimentel-desktop.webp";
import bgMobile from "@/assets/portfolio/brunagomes-mobile.webp";
import { DeviceStage3D, FloatItem, FloatingField, GlassChip, GlassPanel, PillArrowButton, Tilt3D, TornEdge } from "@/components/fx";
import WorkList from "@/components/WorkList";
import ScrollRevealText from "@/components/ScrollRevealText";
import { generalContact, wa } from "./homeContact";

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
const Reveal = ({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) => {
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

export default function HomeBelowFold({ onReady }: { onReady?: () => void }) {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  useEffect(() => { onReady?.(); }, [onReady]);
  return (
    <>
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
                <div className="v12-click" aria-hidden="true" />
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
    </>
  );
}
