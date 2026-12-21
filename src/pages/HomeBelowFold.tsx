/**
 * Home v18 — tudo abaixo da dobra, em chunk separado (carrega depois do 1º paint).
 * Linguagem da v13 (vidro, 3D em CSS, flutuantes discretos) com a organização da v16:
 * cada seção tem rótulo, título, texto curto e uma ação. Azul só em CTA, detalhe e no bloco de contato.
 * Componentes do 21st.dev usados aqui (todos Magic UI, MIT, adaptados): SpotlightCard (Magic Card),
 * ShineBorder, DotPattern, WordReveal (Text Animate/Blur Fade), ShimmerRing (Shimmer Button) e o
 * PillArrowButton (Interactive Hover Button). FAQ: padrão do Accordion do shadcn (altura animada).
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import {
  DotPattern,
  FloatingField,
  FloatItem,
  GlassChip,
  GlassPanel,
  PillArrowButton,
  ShimmerRing,
  ShineBorder,
  SpotlightCard,
  WordReveal,
  type WordPart,
} from "@/components/fx";
import WorkList from "@/components/WorkList";
import { generalContact, wa } from "./homeContact";
import { whatsappUrl } from "@/lib/whatsapp";

const services = [
  { href: "/sites-institucionais", label: "Sites institucionais", title: "Para ser levado a sério.", text: "Sites que apresentam sua empresa, seus serviços e sua história de forma clara e memorável." },
  { href: "/landing-pages", label: "Landing pages", title: "Uma ideia. Uma ação.", text: "Páginas estratégicas para apresentar ofertas e gerar oportunidades de contato." },
  { href: "/lojas-virtuais", label: "Lojas virtuais", title: "Do seu negócio para o mundo.", text: "Construção da sua loja virtual: vitrine, páginas de produto e compra. Escopo definido por projeto." },
];

const steps = [
  ["Conversa", "Entendemos o negócio, o público e o objetivo do projeto."],
  ["Direção", "Definimos estrutura, referências e linguagem visual."],
  ["Criação", "Desenvolvemos a experiência com atenção ao desktop e ao celular."],
  ["Entrega", "Revisamos, validamos e organizamos a publicação."],
];

const plans = [
  { name: "Start", kind: "Lead page", audience: "Para começar bem.", features: ["Página de apresentação personalizada", "Design responsivo", "Informações essenciais do negócio", "Contato direto pelo WhatsApp"] },
  { name: "Business", kind: "Site institucional", audience: "Para crescer com presença.", features: ["Estrutura institucional de múltiplas páginas", "Identidade visual aplicada ao site", "Navegação pensada para seus clientes", "Formulário ou canais de contato"] },
  { name: "Store", kind: "Loja virtual", audience: "Para vender online com identidade própria.", features: ["Construção da loja na plataforma definida", "Vitrine, categorias e páginas de produto", "Identidade visual aplicada à loja", "Loja pensada para o celular"] },
];

/** 4º pacote: mensal, depois do site no ar. Sem preço no site (preço só na proposta). */
const basePlan = {
  name: "Base",
  kicker: "Mensal · depois do site no ar",
  audience: "Cuidado mensal do site e do perfil no Google.",
  intro: "O site no ar é o começo. Todo mês, nós mantemos o site e o perfil no Google com a informação certa.",
  features: ["Atualização de fotos, textos e horários", "Horário de feriado no perfil do Google", "Resposta às avaliações do Google", "Relatório mensal curto"],
};

const faqs = [
  ["Quanto custa um projeto?", "Cada projeto tem escopo próprio. Mandamos a proposta depois de entender o que você precisa."],
  ["O domínio e a hospedagem estão incluídos?", "Domínio, hospedagem e possíveis mensalidades de plataformas são discriminados na proposta antes da contratação."],
  ["O site funciona bem no celular?", "Sim. O projeto é desenvolvido com layout responsivo e atenção à experiência em telas menores."],
  ["Quais materiais preciso enviar?", "Informações sobre a empresa, serviços ou produtos, logotipo, textos e fotos disponíveis. Nós explicamos o que é necessário durante o briefing."],
  ["Qual é o prazo de entrega?", "O prazo depende das páginas, integrações e materiais envolvidos. Ele é acordado na proposta antes do início do desenvolvimento."],
  ["O Brandify Store é só o design da loja?", "Não. O Store é a construção da loja virtual completa. O que entra em cada loja, como catálogo, pagamento e frete, fica definido no escopo do projeto."],
  ["Como funciona a manutenção?", "Os ajustes logo após a entrega seguem o escopo contratado. Para o cuidado de todo mês, com site e perfil no Google, existe a Brandify Base, um pacote mensal."],
];

/** Revela uma vez; o que já está na tela no 1º paint nunca é escondido. */
const Reveal = ({ children, className = "", as: Tag = "div" }: { children: ReactNode; className?: string; as?: "div" | "li" }) => {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
  return <Tag ref={ref as never} className={"v14-reveal " + className}>{children}</Tag>;
};

/** Rótulo → título (palavra por palavra) → texto curto. A ação fica no fim de cada seção. */
const SectionHead = ({ label, title, text, id, className = "" }: { label: string; title: WordPart[]; text?: string; id?: string; className?: string }) => (
  <div className={"v18-head " + className}>
    <p className="v18-label">{label}</p>
    <WordReveal as="h2" id={id} parts={title} />
    {text && <p className="v18-lead">{text}</p>}
  </div>
);

export default function HomeBelowFold({ onReady }: { onReady?: () => void }) {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  useEffect(() => { onReady?.(); }, [onReady]);
  return (
    <>
      {/* ESTÚDIO — texto à esquerda, a marca em vidro à direita */}
      <section id="sobre" className="v14-section v14-white v18-studio" aria-labelledby="sobre-titulo">
        <div className="v14-wrap v18-split">
          <div className="v18-split-copy">
            <SectionHead id="sobre-titulo" label="Estúdio" title={["O primeiro contato", { em: "importa." }]} text="Uma boa presença digital causa a impressão certa onde seu cliente encontra você. Unimos direção visual, estrutura e desenvolvimento para que o seu site diga alguma coisa sobre você." />
            <a className="v14-link v18-action" href="#trabalhos">Ver os trabalhos <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
          <Reveal className="v18-brandcard-wrap">
            <FloatingField className="v18-brandcard">
              <DotPattern gap={20} className="v18-brandcard-dots" />
              <img className="v18-brandcard-mark" src="/brandify-mark-white.svg" alt="" width={447} height={499} loading="lazy" decoding="async" />
              <FloatItem depth={1.2} bob={6} bobDuration={7} style={{ left: "7%", top: "14%" }}><GlassChip>Direção visual</GlassChip></FloatItem>
              <FloatItem depth={0.8} bob={5} bobDuration={8} style={{ right: "6%", top: "42%" }}><GlassChip>Estrutura</GlassChip></FloatItem>
              <FloatItem depth={1.5} bob={7} bobDuration={6.5} style={{ left: "12%", bottom: "13%" }}><GlassChip>Desenvolvimento</GlassChip></FloatItem>
              <p className="v18-brandcard-sign">brandify<span>.</span></p>
            </FloatingField>
          </Reveal>
        </div>
      </section>

      {/* SERVIÇOS — preto, três cartões com luz que segue o cursor */}
      <section id="servicos" className="v14-section v14-dark v18-services" aria-labelledby="servicos-titulo">
        <DotPattern gap={26} fade="top" className="v18-services-dots" />
        <div className="v14-wrap">
          <SectionHead id="servicos-titulo" label="Serviços" title={["Do primeiro clique à", { em: "última impressão." }]} text="Cada negócio tem uma necessidade. Nenhum merece uma presença digital genérica." />
          <ul className="v18-services-grid">
            {services.map((s, i) => (
              <Reveal as="li" key={s.href}>
                <SpotlightCard className="v18-service">
                  <span className="v18-service-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <p className="v18-service-label">{s.label}</p>
                  <h3>{s.title}</h3>
                  <p className="v18-service-text">{s.text}</p>
                  <a className="v14-link" href={s.href}>Saiba mais<span className="sr-only"> sobre {s.label.toLowerCase()}</span> <ArrowUpRight size={16} aria-hidden="true" /></a>
                </SpotlightCard>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <WorkList />

      {/* PROCESSO — quatro passos em vidro claro sobre pontos */}
      <section id="processo" className="v14-section v18-process" aria-labelledby="processo-titulo">
        <DotPattern gap={22} className="v18-process-dots" />
        <div className="v14-wrap">
          <SectionHead id="processo-titulo" label="Processo" title={["Boas ideias pedem", { em: "método." }]} text="Um processo objetivo, com decisões claras em cada fase." />
          <ol className="v18-steps">
            {steps.map(([t, d], i) => (
              <Reveal as="li" key={t}>
                <GlassPanel tone="light" blur={14} radius={20} sheen={false} className="v18-step">
                  <span className="v18-step-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </GlassPanel>
              </Reveal>
            ))}
          </ol>
          <PillArrowButton href={whatsappUrl("geral")} data-wa="processo" variant="dark" target="_blank" rel="noopener noreferrer" className="v18-action">Começar pela conversa</PillArrowButton>
        </div>
      </section>

      {/* PACOTES — três cartões de vidro sobre preto + a Base em destaque escuro, sem preço */}
      <section id="pacotes" className="v14-section v18-plans" aria-labelledby="pacotes-titulo">
        <div className="v18-plans-glow" aria-hidden="true" />
        <img className="v18-plans-mark" src="/brandify-mark-white.svg" alt="" width={447} height={499} loading="lazy" decoding="async" aria-hidden="true" />
        <div className="v14-wrap">
          <SectionHead id="pacotes-titulo" label="Pacotes" title={["Qual é o seu", { em: "próximo passo?" }]} text="Três formatos de projeto e um cuidado mensal. O escopo final é definido com você antes do início." />
          <ul className="v18-plan-grid">
            {plans.map((plan) => (
              <Reveal as="li" key={plan.name}>
                <GlassPanel tone="dark" blur={18} radius={24} sheen={false} className="v18-plan">
                  <p className="v18-plan-kind">{plan.kind}</p>
                  <h3>Brandify <span>{plan.name}</span></h3>
                  <p className="v18-plan-audience">{plan.audience}</p>
                  <ul>{plan.features.map((f) => <li key={f}><Check size={16} aria-hidden="true" /> {f}</li>)}</ul>
                  <PillArrowButton href={wa(plan.name.toLowerCase())} data-wa={"pacote-" + plan.name.toLowerCase()} variant="light" size="sm" target="_blank" rel="noopener noreferrer" aria-label={"Pedir proposta do pacote Brandify " + plan.name} className="v18-plan-cta">Pedir proposta</PillArrowButton>
                </GlassPanel>
              </Reveal>
            ))}
            <Reveal as="li" className="v18-base-li">
              <div className="v18-base">
                <ShineBorder borderWidth={1} duration={16} />
                <div className="v18-base-copy">
                  <p className="v18-plan-kind">{basePlan.kicker}</p>
                  <h3>Brandify <span>{basePlan.name}</span></h3>
                  <p className="v18-plan-audience">{basePlan.audience}</p>
                  <p className="v18-base-intro">{basePlan.intro}</p>
                </div>
                <ul>{basePlan.features.map((f) => <li key={f}><Check size={16} aria-hidden="true" /> {f}</li>)}</ul>
                <ShimmerRing className="v18-base-cta">
                  <PillArrowButton href={whatsappUrl("base")} data-wa="pacote-base" variant="blue" size="sm" target="_blank" rel="noopener noreferrer" aria-label="Quero saber da Base: pacote mensal Brandify Base, pelo WhatsApp">Quero saber da Base</PillArrowButton>
                </ShimmerRing>
              </div>
            </Reveal>
          </ul>
          <p className="v18-note">Domínio, hospedagem e plataformas são informados na proposta. <a href="/manutencao-de-sites">Como funciona a Brandify Base <ArrowUpRight size={14} aria-hidden="true" /></a></p>
        </div>
      </section>

      {/* DÚVIDAS — accordion com altura animada; as respostas ficam no HTML */}
      <section id="duvidas" className="v14-section v18-faq-section" aria-labelledby="duvidas-titulo">
        <div className="v14-wrap v18-faq">
          <div className="v18-faq-side">
            <SectionHead id="duvidas-titulo" label="Dúvidas" title={["Ainda tem", { em: "dúvidas?" }]} text="As respostas que você precisa antes de começar." />
            <a className="v14-link v18-action" href={wa("faq")} data-wa="faq" target="_blank" rel="noopener noreferrer">Perguntar pelo WhatsApp <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="v18-faq-list">
            {faqs.map(([q, a], i) => {
              const open = activeFaq === i;
              return (
                <div className={"v18-faq-item" + (open ? " is-open" : "")} key={q}>
                  <h3><button type="button" id={"faq-q-" + i} aria-expanded={open} aria-controls={"faq-" + i} onClick={() => setActiveFaq(open ? null : i)}><span>{q}</span><span className="v18-faq-icon" aria-hidden="true"><Plus size={18} /></span></button></h3>
                  <div className="v18-faq-panel" id={"faq-" + i} role="region" aria-labelledby={"faq-q-" + i}>
                    <div className="v18-faq-inner">
                      <p>
                        {a}
                        {i === 0 && <> <a className="v14-link" href={wa("faq")} data-wa="faq" target="_blank" rel="noopener noreferrer">Pedir proposta <ArrowUpRight size={15} aria-hidden="true" /></a></>}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTATO — o bloco azul do fim, com vidro e flutuantes discretos */}
      <section id="contato" className="v14-contact-wrap" aria-labelledby="contato-titulo">
        <div className="v14-wrap">
          <FloatingField className="v14-contact v18-contact">
            <div className="v14-contact-copy">
              <p className="v18-label v18-label-on-blue">Contato</p>
              <WordReveal as="h2" id="contato-titulo" parts={["Pronto para", { em: "sair do comum?" }]} />
              <p>A sua próxima grande impressão pode começar com uma conversa.</p>
              <ShimmerRing>
                <PillArrowButton href={wa("contato")} data-wa="contato" variant="light" target="_blank" rel="noopener noreferrer">Começar meu projeto</PillArrowButton>
              </ShimmerRing>
            </div>
            <div className="v18-contact-art" aria-hidden="true">
              <GlassPanel tone="dark" blur={16} radius={28} sheen={false} className="v18-contact-glass">
                <img src="/brandify-mark-white.svg" alt="" width={447} height={499} loading="lazy" decoding="async" />
              </GlassPanel>
              <FloatItem depth={1.4} bob={6} bobDuration={7} className="v18-contact-chip" style={{ left: "-4%", top: "12%" }}><GlassChip>Sites</GlassChip></FloatItem>
              <FloatItem depth={1} bob={5} bobDuration={8} className="v18-contact-chip" style={{ right: "-2%", top: "46%" }}><GlassChip>Landing pages</GlassChip></FloatItem>
              <FloatItem depth={1.7} bob={7} bobDuration={6} className="v18-contact-chip" style={{ left: "6%", bottom: "6%" }}><GlassChip>Lojas virtuais</GlassChip></FloatItem>
            </div>
          </FloatingField>
        </div>
      </section>
    </>
  );
}
