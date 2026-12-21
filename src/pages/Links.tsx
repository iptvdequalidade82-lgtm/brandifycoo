import { whatsappUrl } from "@/lib/whatsapp";
import { ArrowUpRight, Instagram, MessageCircle } from "lucide-react";
import "./Links.css";

const whatsapp = whatsappUrl("links");

/**
 * Links internos com UTM para separar no relatório o tráfego que vem da bio do Instagram.
 * Padrão do Google Analytics: utm_source = origem, utm_medium = meio, utm_campaign = campanha.
 */
const UTM = "utm_source=instagram&utm_medium=bio&utm_campaign=links";
const withUtm = (path: string, hash = "") => path + "?" + UTM + hash;

const secondary = [
  { label: "Ver o site", href: withUtm("/"), external: false },
  { label: "Pacotes", href: withUtm("/", "#pacotes"), external: false },
  { label: "Instagram", detail: "@brandifycoo", href: "https://www.instagram.com/brandifycoo", external: true },
];

/** Página leve para o link da bio do Instagram. Título e description vêm de seo-pages.json via SeoHead. */
export default function Links() {
  return (
    <main className="blk" lang="pt-BR">
      <div className="blk-inner">
        <header className="blk-head">
          {/* Marca provisória em DM Sans até a chegada do logo oficial. */}
          <p className="blk-brand" aria-label="Brandify">brandify<span aria-hidden="true">.</span></p>
          <h1 className="blk-title">Estúdio digital. Sites, lojas e vídeos com <em>acabamento.</em></h1>
        </header>

        <nav className="blk-list" aria-label="Links da Brandify">
          <a className="blk-btn blk-btn-primary" href={whatsapp} data-wa="links" target="_blank" rel="noopener noreferrer">
            <MessageCircle size={20} aria-hidden="true" />
            <span>Falar no WhatsApp</span>
            <ArrowUpRight size={20} aria-hidden="true" className="blk-arrow" />
          </a>
          {secondary.map((item) => (
            <a
              key={item.label}
              className="blk-btn"
              href={item.href}
              {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {item.label === "Instagram" ? <Instagram size={20} aria-hidden="true" /> : <span className="blk-dot" aria-hidden="true" />}
              <span>
                {item.label}
                {item.detail ? <small>{item.detail}</small> : null}
              </span>
              <ArrowUpRight size={20} aria-hidden="true" className="blk-arrow" />
            </a>
          ))}
        </nav>

        <footer className="blk-foot">
          <span>Jacarezinho · Paraná</span>
          <nav className="blk-legal" aria-label="Privacidade">
            <a href="/privacidade">Privacidade</a>
            <a href="#preferencias-cookies">Preferências de cookies</a>
          </nav>
        </footer>
      </div>
    </main>
  );
}
