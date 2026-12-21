/**
 * Tilt3D — inclina qualquer cartão em 3D seguindo o mouse, com brilho (glare) e camadas
 * (filhos podem usar style={{ transform: "translateZ(40px)" }} para saltar do cartão).
 * Padrão "3D Card Effect" (Aceternity UI) / "Tilted Card" (React Bits, MIT + Commons Clause) —
 * reimplementado em CSS + JS puro (sem biblioteca, ~1 KB). Escreve só CSS vars (sem re-render).
 * - Toque/teclado: sem tilt (o cartão continua clicável e com foco visível normal).
 * - reduced-motion: desligado.
 */
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useFxEnv } from "./useFxEnv";

export interface Tilt3DProps {
  children: ReactNode;
  /** graus máximos (padrão 8) */
  max?: number;
  /** escala no hover (padrão 1.02) */
  scale?: number;
  /** brilho de vidro seguindo o mouse (padrão true) */
  glare?: boolean;
  /** raio da borda, para o brilho acompanhar (padrão 28) */
  radius?: number;
  className?: string;
  style?: CSSProperties;
}

export function Tilt3D({ children, max = 8, scale = 1.02, glare = true, radius = 28, className, style }: Tilt3DProps) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const env = useFxEnv();
  const active = env.ready && !env.reducedMotion && env.finePointer;

  useEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i || !active) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      const r = o.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        i.style.transform = `rotateX(${(0.5 - py) * max * 2}deg) rotateY(${(px - 0.5) * max * 2}deg) scale(${scale})`;
        i.style.setProperty("--gx", `${px * 100}%`);
        i.style.setProperty("--gy", `${py * 100}%`);
        i.style.setProperty("--go", "1");
      });
    };
    const leave = () => {
      cancelAnimationFrame(raf);
      i.style.transform = "";
      i.style.setProperty("--go", "0");
    };
    o.addEventListener("pointermove", move, { passive: true });
    o.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      o.removeEventListener("pointermove", move);
      o.removeEventListener("pointerleave", leave);
    };
  }, [active, max, scale]);

  return (
    <div ref={outer} className={cn("relative", className)} style={{ perspective: 1000, ...style }}>
      <div
        ref={inner}
        style={{
          position: "relative",
          transformStyle: "preserve-3d",
          transition: "transform .35s cubic-bezier(.22,1,.36,1)",
          borderRadius: radius,
          willChange: active ? "transform" : undefined,
        }}
      >
        {children}
        {glare && active && (
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: radius,
              pointerEvents: "none",
              opacity: "var(--go, 0)" as unknown as number,
              transition: "opacity .35s ease",
              background: "radial-gradient(circle at var(--gx,50%) var(--gy,50%), rgba(255,255,255,.22), transparent 55%)",
              mixBlendMode: "soft-light",
              transform: "translateZ(1px)",
            }}
          />
        )}
      </div>
    </div>
  );
}
