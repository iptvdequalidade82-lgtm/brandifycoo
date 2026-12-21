/**
 * DotPattern — fundo de pontos sutil.
 * Base: "Dot Pattern" do Magic UI (MIT) — ficha no 21st.dev: https://21st.dev/@dillionverma/components/dot-pattern
 * Código original: github.com/magicuidesign/magicui (apps/www/registry/magicui/dot-pattern.tsx).
 * Adaptado: o original desenha um <circle> por ponto e mede o tamanho com JS. Aqui é UM <pattern> SVG
 * (o mesmo desenho, custo fixo, sem JS e sem re-render), com máscara que apaga as bordas.
 * Decorativo (aria-hidden), não recebe clique.
 */
import { useId } from "react";
import { cn } from "@/lib/utils";

export interface DotPatternProps {
  /** distância entre os pontos em px (padrão 22) */
  gap?: number;
  /** raio do ponto em px (padrão 1) */
  r?: number;
  /** máscara: radial (centro), top (some para baixo), none */
  fade?: "radial" | "top" | "none";
  className?: string;
}

export function DotPattern({ gap = 22, r = 1, fade = "radial", className }: DotPatternProps) {
  const id = useId().replace(/:/g, "");
  return (
    <svg aria-hidden="true" focusable="false" className={cn("fx-dots", "fx-dots--" + fade, className)}>
      <defs>
        <pattern id={"d" + id} width={gap} height={gap} patternUnits="userSpaceOnUse">
          <circle cx={gap / 2} cy={gap / 2} r={r} fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={"url(#d" + id + ")"} />
    </svg>
  );
}
