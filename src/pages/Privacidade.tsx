import { whatsappPlain } from "@/lib/whatsapp";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useEffect } from "react";
import "./BrandifyCreative.css";

export default function Privacidade() {
  // Página carregada sob demanda: rola até a âncora (ex.: #direitos) depois de montar.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id && id !== "preferencias-cookies") document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <div className="bcv3 bcv3-legal">
      <header className="bcv3-header">
        <a href="/" className="bcv3-brand" aria-label="Voltar ao site da Brandify"><img className="bcv3-brand-logo" src="/brandify-mark-black.svg" alt="" width="134" height="150" /><span className="bcv3-brand-word">brandify<span className="bcv3-brand-dot">.</span></span></a>
        <a href="/" className="bcv3-header-cta"><ArrowLeft size={16} aria-hidden="true" /> VOLTAR AO SITE</a>
      </header>
      <main className="bcv3-legal-main" id="conteudo">
        <div className="bcv3-container">
          <p className="bcv3-legal-kicker">PRIVACIDADE</p>
          <h1>SEUS DADOS.<br /><em>SEUS DIREITOS.</em></h1>
          <p className="bcv3-legal-updated">Política de Privacidade — versão 2, atualizada em 21 de dezembro de 2026.</p>
          <div className="bcv3-legal-grid">
            <aside>COMO TRATAMOS INFORMAÇÕES NA BRANDIFY</aside>
            <div>
              <section>
                <h2>Quem somos</h2>
                <p>A Brandify é um estúdio digital de Jacarezinho, Paraná, formado por dois sócios. Nesta política, “nós” somos a Brandify, responsável pelas informações recebidas neste site e nas conversas comerciais.</p>
                <p>Controlador: Brandify — estúdio digital, Jacarezinho-PR — contato: <a href="mailto:brandifycoo@gmail.com">brandifycoo@gmail.com</a> · WhatsApp <a href={whatsappPlain} target="_blank" rel="noopener noreferrer">+55 43 99106-5129</a>.</p>
              </section>
              <section>
                <h2>Canal de privacidade</h2>
                <p>Somos um agente de tratamento de pequeno porte e, pela Resolução CD/ANPD nº 2/2022, não somos obrigados a indicar um encarregado. Mesmo assim, mantemos um canal direto: qualquer pedido sobre seus dados vai para <a href="mailto:brandifycoo@gmail.com?subject=Privacidade">brandifycoo@gmail.com</a>, com o assunto “Privacidade”, e é respondido por um dos sócios.</p>
              </section>
              <section>
                <h2>O que recebemos e por quê</h2>
                <div className="bcv3-legal-items">
                  <div>
                    <h3>Contato comercial</h3>
                    <dl><dt>Dados</dt><dd>Nome, telefone, e-mail, empresa e o que você contar sobre o projeto.</dd><dt>Quando</dt><dd>Quando você nos chama no WhatsApp, por e-mail ou no Instagram.</dd><dt>Para quê</dt><dd>Responder, montar a proposta e conversar sobre o projeto.</dd><dt>Base legal</dt><dd>Procedimentos preliminares a contrato, a seu pedido (LGPD, art. 7º, V).</dd></dl>
                  </div>
                  <div>
                    <h3>Contrato e pagamento</h3>
                    <dl><dt>Dados</dt><dd>Dados do contrato, da cobrança e dos documentos fiscais.</dd><dt>Quando</dt><dd>Se você contratar.</dd><dt>Para quê</dt><dd>Executar o serviço, emitir documentos e cobrar.</dd><dt>Base legal</dt><dd>Execução de contrato (art. 7º, V) e obrigação legal (art. 7º, II).</dd></dl>
                  </div>
                  <div>
                    <h3>Registros de acesso</h3>
                    <dl><dt>Dados</dt><dd>IP, data, hora e página acessada.</dd><dt>Quando</dt><dd>Em toda visita, registrados pela hospedagem.</dd><dt>Para quê</dt><dd>Segurança do site e cumprimento do Marco Civil da Internet.</dd><dt>Base legal</dt><dd>Obrigação legal (art. 7º, II) e legítimo interesse (art. 7º, IX).</dd></dl>
                  </div>
                  <div>
                    <h3>Sua escolha de cookies</h3>
                    <dl><dt>Dados</dt><dd>A escolha feita no banner, a data e um código anônimo de recibo, guardados no seu navegador.</dd><dt>Para quê</dt><dd>Respeitar e comprovar sua escolha.</dd><dt>Base legal</dt><dd>Legítimo interesse e o dever de comprovar o consentimento (art. 8º, § 2º).</dd></dl>
                  </div>
                  <div>
                    <h3>Meta Pixel — só com o seu aceite</h3>
                    <dl><dt>Dados</dt><dd>Páginas visitadas, clique no botão do WhatsApp (sem o texto da conversa) e identificadores de navegação usados pela Meta.</dd><dt>Quando</dt><dd>Só se você ligar a categoria Marketing no banner.</dd><dt>Para quê</dt><dd>Medir se nossos anúncios trazem visitas e contatos.</dd><dt>Base legal</dt><dd>Consentimento (art. 7º, I).</dd></dl>
                  </div>
                </div>
                <p>Não pedimos dados sensíveis, não vendemos dados e não usamos seus dados para decisões automatizadas.</p>
              </section>
              <section>
                <h2>Com quem compartilhamos</h2>
                <p>Só com quem precisamos para o site e o atendimento funcionarem:</p>
                <ul>
                  <li><strong>Lovable</strong> — hospedagem do site.</li>
                  <li><strong>Supabase</strong> — banco de dados e login do painel interno da Brandify.</li>
                  <li><strong>Meta</strong> — WhatsApp e Instagram, quando você fala conosco por lá, e o Meta Pixel, apenas com o seu aceite.</li>
                  <li><strong>Google</strong> — e-mail (Gmail), quando você nos escreve.</li>
                  <li><strong>Contabilidade e autoridades</strong> — quando a lei exigir.</li>
                </ul>
                <p>As fontes tipográficas do site são servidas pelo próprio site, sem chamadas a serviços de terceiros. Cada plataforma citada tem também a sua própria política de privacidade.</p>
              </section>
              <section>
                <h2>Dados fora do Brasil</h2>
                <p>Alguns desses fornecedores (Meta, Google, Supabase e a hospedagem) guardam ou processam dados nos Estados Unidos ou em outros países. Essa transferência acontece para responder seu contato e executar o contrato (LGPD, art. 33, IX) e com as garantias contratuais oferecidas por esses fornecedores. Quer saber mais? Escreva para o nosso canal de privacidade.</p>
              </section>
              <section>
                <h2>Por quanto tempo guardamos</h2>
                <ul>
                  <li>Conversas que não viraram projeto: até 12 meses depois do último contato.</li>
                  <li>Dados de contrato e pagamento: 5 anos depois do fim do contrato, pelos prazos legais e fiscais.</li>
                  <li>Registros de acesso: 6 meses (Marco Civil da Internet, art. 15).</li>
                  <li>Escolha de cookies: 180 dias no seu navegador.</li>
                </ul>
                <p>Passado o prazo, eliminamos os dados ou os tornamos anônimos.</p>
              </section>
              <section id="direitos">
                <h2>Seus direitos</h2>
                <p>A qualquer momento, sem custo, você pode pedir:</p>
                <ul>
                  <li>confirmação de que tratamos seus dados e acesso a eles;</li>
                  <li>correção do que estiver incompleto, errado ou desatualizado;</li>
                  <li>anonimização, bloqueio ou eliminação do que for desnecessário ou excessivo;</li>
                  <li>portabilidade;</li>
                  <li>eliminação dos dados tratados com o seu consentimento;</li>
                  <li>a lista de com quem compartilhamos;</li>
                  <li>informação sobre o que acontece se você não consentir;</li>
                  <li>revogação do consentimento — para cookies, use as <a href="#preferencias-cookies">Preferências de cookies</a>;</li>
                  <li>oposição a um tratamento que você considere irregular.</li>
                </ul>
                <p>Como pedir (LGPD, art. 18): escreva para <a href="mailto:brandifycoo@gmail.com?subject=Privacidade">brandifycoo@gmail.com</a> com o assunto “Privacidade”. Para proteger você, podemos pedir uma confirmação de identidade proporcional ao pedido. Respondemos em até 15 dias. Se não ficar satisfeito, você também pode peticionar à Autoridade Nacional de Proteção de Dados (ANPD), em <a href="https://www.gov.br/anpd" target="_blank" rel="noopener noreferrer">gov.br/anpd</a>.</p>
              </section>
              <section>
                <h2>Segurança</h2>
                <p>Usamos acesso restrito aos sócios, senhas fortes, conexão criptografada (HTTPS) e fornecedores com padrões reconhecidos de segurança. Nenhum sistema é 100% imune. Se acontecer um incidente com risco relevante, avisamos você e a ANPD, como manda a lei.</p>
              </section>
              <section>
                <h2>Crianças</h2>
                <p>Nosso site é voltado a empresas e não é destinado a menores de 18 anos.</p>
              </section>
              <section>
                <h2>Cookies</h2>
                <p>Os cookies opcionais começam desligados. Veja a lista completa e mude sua escolha na página <a href="/cookies">Cookies e preferências</a> ou direto nas <a href="#preferencias-cookies">Preferências de cookies</a>.</p>
              </section>
              <section>
                <h2>Mudanças nesta política</h2>
                <p>Quando algo mudar, publicamos a nova versão aqui, com a data no topo. Se a mudança alterar os cookies opcionais, pedimos a sua escolha de novo.</p>
              </section>
            </div>
          </div>
          <div className="bcv3-legal-back"><a href="/">VOLTAR À BRANDIFY <ArrowUpRight size={20} aria-hidden="true" /></a></div>
        </div>
      </main>
    </div>
  );
}
