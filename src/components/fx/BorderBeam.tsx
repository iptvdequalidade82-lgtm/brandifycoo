/**
 * BorderBeam — um feixe de luz que percorre a borda de um cartão (fica ótimo no glass).
 * Fonte: Magic UI "Border Beam" (MIT) — https://magicui.design/docs/components/border-beam
 * código: github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/border-beam.tsx
 * (listado no 21st.dev: https://21st.dev/magicui/border-beam).
 * Adaptado: Tailwind 3 (o original usa sintaxe do Tailwind 4) → estilos inline; framer-motion;
 * cores padrão da Brandify (azul → branco); some com reduced-motion.
 * O pai precisa ter position: relative e border-radius.
 */
import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface BorderBeamProps {
  size?: number;
  duration?: number;
  delay?: number;
  colorFrom?: string;
  colorTo?: string;
  reverse?: boolean;
  initialOffset?: number;
  borderWidth?: number;
  className?: string;
}

export function BorderBeam({
  size = 90,
  duration = 7,
  delay = 0,
  colorFrom = "#155DFC",
  colorTo = "rgba(255,255,255,0.9)",
  reverse = false,
  initialOffset = 0,
  borderWidth = 1.5,
  className,
}: BorderBeamProps) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  const mask: CSSProperties = {
    WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
    WebkitMaskComposite: "xor",
    mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
  };
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        borderRadius: "inherit",
        padding: borderWidth,
        pointerEvents: "none",
        ...mask,
      }}
    >
      <motion.div
        style={{
          position: "absolute",
          width: size,
          aspectRatio: "1 / 1",
          background: `linear-gradient(to left, ${colorFrom}, ${colorTo}, transparent)`,
          offsetPath: `rect(0 auto auto 0 round ${size}px)`,
        } as CSSProperties}
        initial={{ offsetDistance: `${initialOffset}%` }}
        animate={{
          offsetDistance: reverse
            ? [`${100 - initialOffset}%`, `${-initialOffset}%`]
            : [`${initialOffset}%`, `${100 + initialOffset}%`],
        }}
        transition={{ repeat: Infinity, ease: "linear", duration, delay: -delay }}
      />
    </div>
  );
}
