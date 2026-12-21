import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { openPreferences } from "@/lib/consent";
import "./BrandifyCreative.css";

export default function Cookies() {
  return (
    <div className="bcv3 bcv3-legal">
      <header className="bcv3-header">
        <a href="/" aria-label="Brandify — voltar ao início" className="bcv3-brand"><img className="bcv3-brand-logo" src="/brandify-mark-black.svg" alt="" width="134" height="150" /><span className="bcv3-brand-word">brandify<span className="bcv3-brand-dot">.</span></span></a>
        <a href="/" className="bcv3-header-cta"><ArrowLeft size={16} aria-hidden="true" /> VOLTAR AO SITE</a>
      </header>
      <main className="bcv3-legal-main" id="conteudo">
        <div className="bcv3-container">
          <p className="bcv3-legal-kicker">COOKIES</p>
          <h1>COOKIES<br /><em>E PREFERÊNCIAS.</em></h1>
          <p className="bcv3-legal-updated">Política de cookies — versão 2, atualizada em 21 de dezembro de 2026.</p>
          <div className="bcv3-legal-grid">
            <aside>VOCÊ ESCOLHE O QUE FICA LIGADO</aside>
            <div>
              <section id="preferencias">
                <h2>Sua escolha</h2>
                <p>Os cookies opcionais começam desligados. Você liga se quiser, e recusar não muda nada na navegação. Sua escolha vale por 180 dias.</p>
                <button type="button" className="bcv3-cookie-settings-button" onClick={openPreferences}>
                  PREFERÊNCIAS DE COOKIES <ArrowUpRight size={18} aria-hidden="true" />
                </button>
              </section>
              <section>
                <h2>O que são</h2>
                <p>São pequenos arquivos ou registros que o navegador guarda para o site lembrar de algo ou para medir uma visita.</p>
              </section>
              <section>
                <h2>O que usamos</h2>
                <div className="bcv3-legal-items">
                  <div>
                    <h3>Necessários — Brandify</h3>
                    <dl><dt>Nome</dt><dd><code>brandify-consent</code> (armazenamento local do navegador)</dd><dt>Para quê</dt><dd>Lembrar a sua escolha de cookies.</dd><dt>Duração</dt><dd>180 dias.</dd><dt>Aceite</dt><dd>Não precisa — sem ele o site não lembra a sua escolha.</dd></dl>
                  </div>
                  <div>
                    <h3>Necessários — Supabase</h3>
                    <dl><dt>Nome</dt><dd><code>sb-…-auth-token</code> (armazenamento local do navegador)</dd><dt>Para quê</dt><dd>Manter o login do painel interno da Brandify. Só aparece para quem faz login.</dd><dt>Duração</dt><dd>Até sair da conta.</dd><dt>Aceite</dt><dd>Não precisa.</dd></dl>
                  </div>
                  <div>
                    <h3>Marketing — Meta Pixel</h3>
                    <dl><dt>Nome</dt><dd><code>_fbp</code> e <code>_fbc</code> (cookies)</dd><dt>Para quê</dt><dd>Medir se nossos anúncios no Instagram e no Facebook trazem visitas e contatos pelo WhatsApp. Pode compartilhar dados de navegação com a Meta.</dd><dt>Duração</dt><dd>Definida pela Meta (em geral, alguns meses).</dd><dt>Aceite</dt><dd><strong>Sim.</strong> O Pixel só é carregado depois que você liga a categoria Marketing.</dd></dl>
                  </div>
                </div>
                <p>Hoje não usamos ferramentas de análise (como o Google Analytics). Se passarmos a usar, elas entram nesta lista e pedimos a sua escolha de novo. As fontes do site são servidas pelo próprio site, sem cookies de terceiros.</p>
              </section>
              <section>
                <h2>Como desligar depois de aceitar</h2>
                <p>Abra as <a href="#preferencias-cookies">Preferências de cookies</a> — o link também fica no rodapé de todas as páginas. Quando você desliga, apagamos os identificadores da Meta que estão ao nosso alcance e recarregamos a página. Dados que já foram enviados à Meta podem ser geridos direto com ela, nas configurações de anúncios da sua conta.</p>
              </section>
              <section>
                <h2>Pelo navegador</h2>
                <p>Também dá para bloquear ou apagar cookies nas configurações do Chrome, do Safari, do Firefox ou do Edge. Se você apagar tudo, mostramos o banner de novo. Os itens necessários não podem ser desligados por este painel; se forem bloqueados no navegador, o site pode esquecer a sua escolha.</p>
              </section>
              <section>
                <h2>Dúvidas</h2>
                <p>Escreva para <a href="mailto:brandifycoo@gmail.com?subject=Privacidade">brandifycoo@gmail.com</a> ou leia a nossa <a href="/privacidade">Política de Privacidade</a>.</p>
              </section>
            </div>
          </div>
          <div className="bcv3-legal-back"><a href="/">VOLTAR À BRANDIFY <ArrowUpRight size={20} aria-hidden="true" /></a></div>
        </div>
      </main>
    </div>
  );
}
