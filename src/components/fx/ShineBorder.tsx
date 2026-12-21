/**
 * ShineBorder — fio de luz que percorre a borda de um cartão, bem devagar.
 * Base: "Shine Border" do Magic UI (MIT) — ficha no 21st.dev: https://21st.dev/@dillionverma/components/shine-border
 * Código original: github.com/magicuidesign/magicui (apps/www/registry/magicui/shine-border.tsx).
 * Adaptado: keyframe próprio em fx.css (o original depende do tailwind "animate-shine"), cores da marca,
 * parado com prefers-reduced-motion. O pai precisa de position: relative e border-radius.
 */
import type { CSSProperties } from "react";
import "./fx.css";

export interface ShineBorderProps {
  /** espessura da borda em px (padrão 1) */
  borderWidth?: number;
  /** segundos por volta (padrão 14) */
  duration?: number;
  /** cores do brilho */
  color?: string[];
  className?: string;
}

export function ShineBorder({ borderWidth = 1, duration = 14, color = ["#155DFC", "#ffffff", "#155DFC"], className }: ShineBorderProps) {
  return (
    <span
      aria-hidden="true"
      className={"fx-shine" + (className ? " " + className : "")}
      style={
        {
          "--fx-shine-w": `${borderWidth}px`,
          "--fx-shine-d": `${duration}s`,
          backgroundImage: `radial-gradient(transparent, transparent, ${color.join(",")}, transparent, transparent)`,
        } as CSSProperties
      }
    />
  );
}
