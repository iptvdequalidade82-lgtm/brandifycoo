import { whatsappPlain } from "@/lib/whatsapp";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import "./BrandifyCreative.css";

export default function Termos() {
  return (
    <div className="bcv3 bcv3-legal">
      <header className="bcv3-header">
        <a href="/" aria-label="Brandify — voltar ao início" className="bcv3-brand"><img className="bcv3-brand-logo" src="/brandify-mark-black.svg" alt="" width="134" height="150" /><span className="bcv3-brand-word">brandify<span className="bcv3-brand-dot">.</span></span></a>
        <a href="/" className="bcv3-header-cta"><ArrowLeft size={16} aria-hidden="true" /> VOLTAR AO SITE</a>
      </header>
      <main id="conteudo" className="bcv3-legal-main">
        <div className="bcv3-container">
          <p className="bcv3-legal-kicker">INFORMAÇÕES DO SITE</p>
          <h1>TERMOS<br /><em>DE USO.</em></h1>
          <p className="bcv3-legal-updated">Atualização de 21 de dezembro de 2026.</p>
          <div className="bcv3-legal-grid">
            <aside>LEIA ANTES DE SOLICITAR UMA PROPOSTA</aside>
            <div>
              <section><h2>Quem somos</h2><p>Este site é da Brandify, estúdio digital formado por dois sócios. Controlador: Brandify — estúdio digital, Jacarezinho-PR — contato: <a href="mailto:brandifycoo@gmail.com">brandifycoo@gmail.com</a> · WhatsApp <a href={whatsappPlain} target="_blank" rel="noopener noreferrer">+55 43 99106-5129</a>.</p></section>
              <section><h2>Sobre o conteúdo</h2><p>Este site apresenta a Brandify e os serviços de criação de sites, landing pages e lojas virtuais. Os exemplos e descrições são institucionais e não substituem uma proposta com o escopo acordado.</p></section>
              <section><h2>Orçamentos e contratação</h2><p>O contato inicial é um pedido de informações, não uma contratação automática. Valores totais, custos de domínio, hospedagem, plataformas, materiais, condições de pagamento, revisões, garantias legais e prazo devem ser informados de maneira clara na proposta e no contrato aplicável.</p><p>Valores e escopo são definidos em proposta, por projeto, depois que entendemos o que você precisa.</p></section>
              <section><h2>Conteúdo e direitos autorais</h2><p>Textos, imagens e elementos de identidade visual estão sujeitos à legislação de direitos autorais e às respectivas licenças. A utilização comercial depende das autorizações pertinentes. Materiais de terceiros são apresentados apenas conforme as permissões cabíveis.</p></section>
              <section><h2>Links externos</h2><p>Links para WhatsApp, Instagram e outros serviços direcionam para plataformas externas com políticas e práticas próprias. A Brandify não controla o funcionamento dessas plataformas.</p></section>
              <section><h2>Disponibilidade e alterações</h2><p>Podemos atualizar conteúdo e informações deste site. Isso não afasta os direitos legais de consumidores nem altera unilateralmente os termos de serviços já contratados.</p></section>
              <section><h2>Contato e privacidade</h2><p>Solicitações podem ser enviadas a <a href="mailto:brandifycoo@gmail.com">brandifycoo@gmail.com</a>. Consulte nossa <a href="/privacidade">Política de Privacidade</a> e a <a href="/cookies">Política de cookies</a>. Para mudar a sua escolha, use as <a href="#preferencias-cookies">Preferências de cookies</a>.</p></section>
            </div>
          </div>
          <div className="bcv3-legal-back"><a href="/">VOLTAR À BRANDIFY <ArrowUpRight size={20} aria-hidden="true" /></a></div>
        </div>
      </main>
    </div>
  );
}
