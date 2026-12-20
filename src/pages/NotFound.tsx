import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const barlow = "'Barlow Condensed', Impact, sans-serif";
const dmSans = "'DM Sans', Arial, sans-serif";
const linkStyle = { display: "inline-flex", alignItems: "center", minHeight: "44px", color: "#f3f2ef", textDecoration: "underline", textUnderlineOffset: "4px", fontSize: "14px", fontWeight: 700 } as const;

/** 404 com a tipografia da marca. O noindex vem do SeoHead (rota fora de seo-pages.json). */
export default function NotFound() {
  const location = useLocation();

  useEffect(() => {
    console.warn("Página não encontrada:", location.pathname);
  }, [location.pathname]);

  return (
    <main lang="pt-BR" style={{ minHeight: "100vh", background: "#000", color: "#f3f2ef", display: "grid", placeItems: "center", padding: "32px 20px", fontFamily: dmSans }}>
      <div style={{ width: "100%", maxWidth: "640px" }}>
        {/* Marca provisória em DM Sans até a chegada do logo oficial. */}
        <a href="/" aria-label="Brandify — página inicial" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", color: "#f3f2ef", textDecoration: "none", fontFamily: dmSans, fontWeight: 800, fontSize: "28px", letterSpacing: "-.06em", lineHeight: 1, marginBottom: "48px" }}>
          brandify<span style={{ color: "#155dfc" }}>.</span>
        </a>
        <p style={{ color: "#b3b7c1", fontSize: "12px", fontWeight: 800, letterSpacing: ".14em", margin: "0 0 16px" }}>ERRO 404</p>
        <h1 style={{ fontFamily: barlow, fontWeight: 800, textTransform: "uppercase", fontSize: "clamp(52px, 9vw, 104px)", lineHeight: 1, letterSpacing: "-.02em", paddingTop: ".06em", margin: "0 0 22px" }}>
          Não encontramos essa página.
        </h1>
        <p style={{ fontSize: "16px", lineHeight: 1.6, color: "#c8cbd2", margin: "0 0 32px" }}>O endereço pode ter mudado. Você pode voltar ao início ou ir direto para um dos nossos serviços.</p>
        <a href="/" style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", background: "#155dfc", color: "#fff", textDecoration: "none", padding: "0 24px", fontSize: "13px", fontWeight: 800, letterSpacing: ".04em" }}>VOLTAR AO INÍCIO</a>
        <nav aria-label="Serviços" style={{ display: "flex", flexWrap: "wrap", gap: "0 24px", marginTop: "28px" }}>
          <a href="/sites-institucionais" style={linkStyle}>Sites institucionais</a>
          <a href="/landing-pages" style={linkStyle}>Landing pages</a>
          <a href="/lojas-virtuais" style={linkStyle}>Lojas virtuais</a>
        </nav>
      </div>
    </main>
  );
}
