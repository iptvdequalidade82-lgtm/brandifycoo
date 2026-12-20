/**
 * GlassPanel — painel/cartão de vidro (backdrop-filter + borda clara + brilho que segue o cursor).
 * Técnica: glassmorphism CSS (o mesmo princípio do "Glass Surface" do React Bits e dos cartões
 * "Magic Card" do Magic UI — spotlight por variável CSS). Implementação própria e leve:
 * sem WebGL, sem SVG de distorção. Fallback sólido quando o navegador não tem backdrop-filter
 * ou quando o visitante pede transparência reduzida/alto contraste (ver fx.css).
 */
import {
  forwardRef,
  useCallback,
  type CSSProperties,
  type ElementType,
  type HTMLAttributes,
  type PointerEvent,
} from "react";
import { cn } from "@/lib/utils";
import "./fx.css";

export type GlassTone = "dark" | "ink" | "light";

export interface GlassPanelProps extends HTMLAttributes<HTMLElement> {
  /** dark = vidro claro sobre foto/preto (texto branco) · ink = vidro escuro sobre foto clara · light = sobre off-white (texto preto) */
  tone?: GlassTone;
  /** Desfoque do fundo em px (padrão 18). No celular, 10–14 é mais leve. */
  blur?: number;
  /** Raio da borda em px (padrão 28, como os cartões das referências). */
  radius?: number;
  /** Brilho seguindo o mouse (só liga com mouse; no toque fica um brilho fixo no topo). */
  sheen?: boolean;
  /** Tag HTML (div, section, article, aside, li…). */
  as?: ElementType;
}

export const GlassPanel = forwardRef<HTMLElement, GlassPanelProps>(function GlassPanel(
  { tone = "dark", blur = 18, radius = 28, sheen = true, as: Tag = "div", className, style, onPointerMove, children, ...rest },
  ref,
) {
  const handleMove = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      onPointerMove?.(e);
      if (!sheen || e.pointerType !== "mouse") return;
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
      e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
    },
    [sheen, onPointerMove],
  );

  return (
    <Tag
      ref={ref}
      data-tone={tone}
      className={cn("fx-glass", className)}
      style={
        {
          "--fx-glass-blur": `${blur}px`,
          "--fx-sheen": sheen ? 0.7 : 0,
          borderRadius: radius,
          ...style,
        } as CSSProperties
      }
      onPointerMove={handleMove}
      {...rest}
    >
      {children}
    </Tag>
  );
});
