/**
 * PillArrowButton — botão pílula com círculo e seta ↗ (padrão "Get started ↗" das referências).
 * Base: "Interactive Hover Button" do Magic UI (MIT) — https://magicui.design/docs/components/interactive-hover-button
 * (listado no 21st.dev: https://21st.dev/magicui/interactive-hover-button). Adaptado: o ponto vira o
 * círculo da seta, cresce e pinta a pílula no hover; a seta sai pela diagonal e entra outra.
 * Só CSS (fx.css). Funciona como <a> (href) ou <button>. Respeita reduced-motion.
 */
import { forwardRef, type Ref, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import "./fx.css";

type Variant = "light" | "dark" | "blue" | "glass";

interface BaseProps {
  children: ReactNode;
  /** light = branca (sobre foto/preto) · dark = preta (sobre off-white) · blue = CTA principal · glass = vidro */
  variant?: Variant;
  size?: "md" | "sm";
  className?: string;
}

type AsLink = BaseProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & { href: string };
type AsButton = BaseProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & { href?: undefined };
export type PillArrowButtonProps = AsLink | AsButton;

const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
  </svg>
);

export const PillArrowButton = forwardRef<HTMLAnchorElement | HTMLButtonElement, PillArrowButtonProps>(
  function PillArrowButton(props, ref) {
    const { children, variant = "light", size = "md", className, ...rest } = props;
    const inner = (
      <>
        <span className="fx-pill__label">{children}</span>
        <span className="fx-pill__dot" aria-hidden="true">
          <Arrow />
          <Arrow />
        </span>
      </>
    );
    const common = { className: cn("fx-pill", className), "data-variant": variant, "data-size": size };

    if (typeof props.href === "string") {
      const linkRest = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
      return (
        <a ref={ref as Ref<HTMLAnchorElement>} {...common} {...linkRest}>
          {inner}
        </a>
      );
    }
    const btnRest = rest as ButtonHTMLAttributes<HTMLButtonElement>;
    return (
      <button ref={ref as Ref<HTMLButtonElement>} type="button" {...common} {...btnRest}>
        {inner}
      </button>
    );
  },
);
