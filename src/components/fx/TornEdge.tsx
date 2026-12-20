/**
 * TornEdge — borda de papel rasgado entre seções (SVG leve, ~1 KB, sem imagem).
 * O contorno é gerado por semente fixa (sempre igual entre builds, sem "pular" no SSR/prerender).
 * Uso: coloque entre duas seções, com `color` = cor da seção que "rasga" para dentro da outra.
 *   position="top"    → a borda fica no TOPO da seção de cor `color` (papel subindo).
 *   position="bottom" → invertido: a borda fica na BASE da seção de cor `color` (papel descendo).
 * Implementação própria. Decorativo (aria-hidden). Não causa rolagem lateral (width 100%).
 */
import { useMemo, type CSSProperties } from "react";
import "./fx.css";

export interface TornEdgeProps {
  /** cor do papel (a seção que tem a borda rasgada) */
  color?: string;
  /** "top" = normal · "bottom" = invertido */
  position?: "top" | "bottom";
  /** altura da faixa em px (padrão 44; no celular use 28–32) */
  height?: number;
  /** muda o desenho do rasgo */
  seed?: number;
  /** quantidade de "dentes" (padrão 28) */
  teeth?: number;
  /** desenha a sombra fina de papel por baixo */
  shadow?: boolean;
  className?: string;
  style?: CSSProperties;
}

function rng(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function tornPath(seed: number, teeth: number) {
  const rand = rng(seed);
  const W = 1000;
  const pts: string[] = [];
  const step = W / teeth;
  for (let i = 0; i <= teeth; i++) {
    const x = Math.min(W, i * step + (i && i < teeth ? (rand() - 0.5) * step * 0.6 : 0));
    // dois níveis: rasgo principal + fibra pequena
    const y = 18 + rand() * 22 + (rand() < 0.25 ? rand() * 14 : 0);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    if (i < teeth) {
      const mx = x + step * (0.35 + rand() * 0.3);
      pts.push(`${mx.toFixed(1)},${(8 + rand() * 18).toFixed(1)}`);
    }
  }
  return `M0,60 L0,${pts[0].split(",")[1]} L${pts.join(" L")} L${W},60 Z`;
}

export function TornEdge({
  color = "#F3F2EF",
  position = "top",
  height = 44,
  seed = 7,
  teeth = 28,
  shadow = true,
  className,
  style,
}: TornEdgeProps) {
  const d = useMemo(() => tornPath(seed, teeth), [seed, teeth]);
  const flip = position === "bottom";
  return (
    <div
      className={`fx-torn ${className ?? ""}`}
      aria-hidden="true"
      style={{ "--fx-torn-h": `${height}px`, transform: flip ? "scaleY(-1)" : undefined, ...style } as CSSProperties}
    >
      <svg viewBox="0 0 1000 60" preserveAspectRatio="none" focusable="false">
        {shadow && <path d={d} fill="rgba(0,0,0,.18)" transform="translate(0,-2.5)" />}
        <path d={d} fill={color} />
      </svg>
    </div>
  );
}
