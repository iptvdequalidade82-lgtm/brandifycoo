/**
 * Home v14 — tudo abaixo da dobra, em chunk separado (carrega depois do 1º paint).
 * Um grid, uma margem, um tamanho de título de seção. Azul só no contato e nos CTAs.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { PillArrowButton } from "@/components/fx";
import WorkList from "@/components/WorkList";
import { generalContact, wa } from "./homeContact";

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
  { name: "Start", audience: "Para começar bem.", intro: "Uma página com personalidade para apresentar seu negócio e facilitar novos contatos.", features: ["Página de apresentação personalizada", "Design responsivo", "Informações essenciais do negócio", "Contato direto pelo WhatsApp"] },
  { name: "Business", audience: "Para crescer com presença.", intro: "Um site institucional com estrutura para valorizar seus serviços e reforçar credibilidade.", features: ["Estrutura institucional de múltiplas páginas", "Identidade visual aplicada ao site", "Navegação pensada para seus clientes", "Formulário ou canais de contato"] },
  { name: "Store", audience: "Para vender online com identidade própria.", intro: "Construímos a sua loja virtual completa: estrutura, vitrine, páginas de produto e compra.", features: ["Construção da loja na plataforma definida", "Vitrine, categorias e páginas de produto", "Identidade visual aplicada à loja", "Loja pensada para o celular"] },
];

/** 4º pacote: mensal, depois do site no ar. Sem preço no site (preço só na proposta). */
const basePlan = {
  name: "Base",
  kicker: "Mensal · depois do site no ar",
  audience: "Cuidado mensal do site e do perfil no Google.",
  intro: "O site no ar é o começo. Todo mês, nós mantemos o site e o perfil no Google com a informação certa.",
  features: ["Atualização de fotos, textos e horários", "Horário de feriado no perfil do Google", "Resposta às avaliações do Google", "Relatório mensal curto"],
  message: "Oi! Quero saber da Brandify Base.",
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

const SectionHead = ({ label, title, text, id }: { label?: string; title: ReactNode; text?: string; id?: string }) => (
  <Reveal className="v14-head">
    {label && <p className="v16-label">{label}</p>}
    <h2 id={id}>{title}</h2>
    {text && <p>{text}</p>}
  </Reveal>
);

export default function HomeBelowFold({ onReady }: { onReady?: () => void }) {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  useEffect(() => { onReady?.(); }, [onReady]);
  return (
    <>
      <section id="sobre" className="v14-section v14-white">
        <div className="v14-wrap">
          <SectionHead label="Estúdio" title="O primeiro contato importa." text="Uma boa presença digital causa a impressão certa onde seu cliente encontra você. Seu site não deveria apenas existir." />
        </div>
      </section>

      <section id="servicos" className="v14-section v14-dark">
        <div className="v14-wrap">
          <SectionHead label="Serviços" title="Do primeiro clique à última impressão." text="Cada negócio tem uma necessidade. Nenhum merece uma presença digital genérica." />
          <ul className="v14-cards v14-cards-3">
            {services.map((s) => (
              <Reveal as="li" className="v14-card v14-service" key={s.href}>
                <p className="v14-card-label">{s.label}</p>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <a className="v14-link" href={s.href}>Saiba mais<span className="sr-only"> sobre {s.label.toLowerCase()}</span> <ArrowUpRight size={16} aria-hidden="true" /></a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <WorkList />

      <section id="processo" className="v14-section">
        <div className="v14-wrap">
          <SectionHead label="Processo" title="Boas ideias pedem método." text="Um processo objetivo, com decisões claras em cada fase." />
          <ol className="v14-steps">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="v14-step-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="pacotes" className="v14-section v14-white">
        <div className="v14-wrap">
          <SectionHead label="Pacotes" title="Qual é o seu próximo passo?" text="Três formatos de projeto e um cuidado mensal. O escopo final é definido com você antes do início." />
          <ul className="v14-cards v14-cards-3">
            {plans.map((plan) => (
              <Reveal as="li" className="v14-card v14-plan" key={plan.name}>
                <h3>Brandify {plan.name}</h3>
                <p className="v14-plan-audience">{plan.audience}</p>
                <ul>{plan.features.map((f) => <li key={f}><Check size={16} aria-hidden="true" /> {f}</li>)}</ul>
                <PillArrowButton href={wa("Olá! Quero receber uma proposta para o pacote Brandify " + plan.name + ".")} variant="dark" size="sm" target="_blank" rel="noopener noreferrer" aria-label={"Pedir proposta do pacote Brandify " + plan.name} className="v14-plan-cta">Pedir proposta</PillArrowButton>
              </Reveal>
            ))}
            <Reveal as="li" className="v14-card v14-plan is-featured v17-base">
              <div className="v17-base-copy">
                <p className="v17-base-kicker">{basePlan.kicker}</p>
                <h3>Brandify {basePlan.name}</h3>
                <p className="v14-plan-audience">{basePlan.audience}</p>
                <p>{basePlan.intro}</p>
              </div>
              <ul>{basePlan.features.map((f) => <li key={f}><Check size={16} aria-hidden="true" /> {f}</li>)}</ul>
              <PillArrowButton href={wa(basePlan.message)} variant="light" size="sm" target="_blank" rel="noopener noreferrer" aria-label="Quero saber da Base: pacote mensal Brandify Base, pelo WhatsApp" className="v14-plan-cta">Quero saber da Base</PillArrowButton>
            </Reveal>
          </ul>
          <p className="v14-note">Domínio, hospedagem e plataformas são informados na proposta.</p>
        </div>
      </section>

      <section id="duvidas" className="v14-section">
        <div className="v14-wrap v14-faq">
          <SectionHead label="Dúvidas" title="Ainda tem dúvidas?" text="As respostas que você precisa antes de começar." />
          <div className="v14-faq-list">
            {faqs.map(([q, a], i) => (
              <div className={"v14-faq-item" + (activeFaq === i ? " is-open" : "")} key={q}>
                <h3><button type="button" aria-expanded={activeFaq === i} aria-controls={"faq-" + i} onClick={() => setActiveFaq(activeFaq === i ? null : i)}><span>{q}</span><Plus size={18} aria-hidden="true" /></button></h3>
                <p id={"faq-" + i} hidden={activeFaq !== i}>
                  {a}
                  {i === 0 && <> <a className="v14-link" href={wa("Olá! Vim pelo site da Brandify e quero pedir uma proposta.")} target="_blank" rel="noopener noreferrer">Pedir proposta <ArrowUpRight size={15} aria-hidden="true" /></a></>}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contato" className="v14-contact-wrap">
        <div className="v14-wrap">
          <div className="v14-contact">
            <div className="v14-contact-copy">
              <p className="v16-label">Contato</p>
              <h2>Pronto para sair do comum?</h2>
              <p>A sua próxima grande impressão pode começar com uma conversa.</p>
              <PillArrowButton href={generalContact} variant="light" target="_blank" rel="noopener noreferrer">Começar meu projeto</PillArrowButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
