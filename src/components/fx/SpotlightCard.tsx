/**
 * SpotlightCard — cartão com borda e luz que seguem o cursor.
 * Base: "Magic Card" do Magic UI (MIT) — ficha no 21st.dev: https://21st.dev/@dillionverma/components/magic-card
 * Código original: github.com/magicuidesign/magicui (apps/www/registry/magicui/magic-card.tsx).
 * Adaptado para a Brandify:
 *  - sem motion/react: o cursor só escreve 2 variáveis CSS (--sx/--sy), nada re-renderiza;
 *  - borda de 1px que acende perto do cursor (branco + um toque do azul #155DFC), luz interna fraca (sem glare);
 *  - só com mouse; no toque e com prefers-reduced-motion o cartão fica parado e legível.
 */
import { useCallback, type ElementType, type HTMLAttributes, type PointerEvent } from "react";
import { cn } from "@/lib/utils";
import "./fx.css";

export interface SpotlightCardProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  /** dark = sobre preto (padrão) · light = sobre off-white/branco */
  tone?: "dark" | "light";
}

export function SpotlightCard({ as: Tag = "div", tone = "dark", className, onPointerMove, children, ...rest }: SpotlightCardProps) {
  const move = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      onPointerMove?.(e);
      if (e.pointerType !== "mouse") return;
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--sx", `${e.clientX - r.left}px`);
      e.currentTarget.style.setProperty("--sy", `${e.clientY - r.top}px`);
    },
    [onPointerMove],
  );
  return (
    <Tag className={cn("fx-spot", className)} data-tone={tone} onPointerMove={move} {...rest}>
      {children}
    </Tag>
  );
}
