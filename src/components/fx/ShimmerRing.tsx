/**
 * ShimmerRing — anel fino com uma faísca girando em volta de um botão pílula.
 * Base: "Shimmer Button" do Magic UI (MIT) — ficha no 21st.dev: https://21st.dev/@dillionverma/components/shimmer-button
 * Código original: github.com/magicuidesign/magicui (apps/www/registry/magicui/shimmer-button.tsx).
 * Adaptado: em vez de um botão novo, é um anel em volta do PillArrowButton (o hover dele continua igual);
 * conic-gradient girando em CSS, sem as animações do tailwind do original. Parado com reduced-motion.
 */
import type { CSSProperties, ReactNode } from "react";
import "./fx.css";

export function ShimmerRing({ children, color = "#fff", base = "rgba(255,255,255,.18)", className }: { children: ReactNode; color?: string; base?: string; className?: string }) {
  return (
    <span className={"fx-shimmer" + (className ? " " + className : "")} style={{ "--fx-shimmer": color, "--fx-shimmer-base": base } as CSSProperties}>
      {children}
    </span>
  );
}
