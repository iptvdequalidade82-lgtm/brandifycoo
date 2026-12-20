/**
 * FloatingField + FloatItem — elementos soltos que flutuam (chips, prints, ✦ da marca, fotos
 * recortadas) com três camadas de movimento: balanço lento contínuo, parallax ao rolar e
 * parallax ao mover o mouse. Quanto maior o `depth`, mais "perto" o item parece.
 * Padrão "Floating / Parallax Floating" (ex.: Fancy Components "Float"/"Parallax Floating",
 * motion-primitives "In View"). Implementação própria com framer-motion (já no projeto).
 * - reduced-motion: tudo parado.
 * - toque (sem mouse): só balanço + rolagem, sem seguir o dedo.
 * - nunca causa rolagem lateral: o campo corta o que passa das laterais (overflow-x: clip).
 */
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { useFxEnv } from "./useFxEnv";

interface Ctx {
  mx: MotionValue<number>;
  my: MotionValue<number>;
  scroll: MotionValue<number>;
  still: boolean;
}
const FieldCtx = createContext<Ctx | null>(null);

export interface FloatingFieldProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Ouvir o mouse na janela toda (true) ou só dentro do campo (false, padrão). */
  trackWindow?: boolean;
}

export function FloatingField({ children, className, style, trackWindow = false }: FloatingFieldProps) {
  const ref = useRef<HTMLDivElement>(null);
  const env = useFxEnv();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 18, mass: 0.6 });
  const my = useSpring(rawY, { stiffness: 60, damping: 18, mass: 0.6 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scroll = useTransform(scrollYProgress, [0, 1], [1, -1]);
  const still = !env.ready || env.reducedMotion;

  useEffect(() => {
    if (still || !env.finePointer) return;
    const target: HTMLElement | Window = trackWindow ? window : ref.current ?? window;
    const onMove = (e: Event) => {
      const ev = e as PointerEvent;
      const r = trackWindow
        ? { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight }
        : ref.current!.getBoundingClientRect();
      rawX.set(((ev.clientX - r.left) / r.width - 0.5) * 2);
      rawY.set(((ev.clientY - r.top) / r.height - 0.5) * 2);
    };
    const onLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };
    target.addEventListener("pointermove", onMove, { passive: true });
    target.addEventListener("pointerleave", onLeave);
    return () => {
      target.removeEventListener("pointermove", onMove);
      target.removeEventListener("pointerleave", onLeave);
    };
  }, [still, env.finePointer, trackWindow, rawX, rawY]);

  return (
    <FieldCtx.Provider value={{ mx, my, scroll, still }}>
      <div ref={ref} className={cn("relative", className)} style={{ overflowX: "clip", ...style }}>
        {children}
      </div>
    </FieldCtx.Provider>
  );
}

export interface FloatItemProps {
  children: ReactNode;
  /** 0 = parado no fundo · 1 = normal · 2+ = bem perto (move mais). */
  depth?: number;
  /** Amplitude do balanço em px (padrão 10). 0 desliga. */
  bob?: number;
  /** Duração de um ciclo de balanço em s (padrão 6). Varie entre itens para parecer natural. */
  bobDuration?: number;
  /** Giro leve em graus durante o balanço. */
  rotate?: number;
  /** Posição: use top/left/right/bottom em % ou px. */
  style?: CSSProperties;
  className?: string;
  /** Decorativo (padrão true) → aria-hidden. Passe false se o conteúdo tiver informação. */
  decorative?: boolean;
}

export function FloatItem({
  children,
  depth = 1,
  bob = 10,
  bobDuration = 6,
  rotate = 0,
  style,
  className,
  decorative = true,
}: FloatItemProps) {
  const ctx = useContext(FieldCtx);
  const zero = useMotionValue(0);
  const mx = ctx?.mx ?? zero;
  const my = ctx?.my ?? zero;
  const sc = ctx?.scroll ?? zero;
  const x = useTransform(mx, (v) => v * 18 * depth);
  const yMouse = useTransform(my, (v) => v * 14 * depth);
  const yScroll = useTransform(sc, (v) => v * 40 * depth);
  const y = useTransform([yMouse, yScroll], ([a, b]: number[]) => a + b);
  const still = ctx?.still ?? true;

  return (
    <motion.div
      aria-hidden={decorative || undefined}
      className={cn("absolute", className)}
      style={{ ...style, x: still ? 0 : x, y: still ? 0 : y, zIndex: Math.round(depth * 10) }}
    >
      <motion.div
        animate={still || bob === 0 ? undefined : { y: [0, -bob, 0], rotate: [0, rotate, 0] }}
        transition={{ duration: bobDuration, repeat: Infinity, ease: "easeInOut" }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/** A estrelinha ✦ da marca em SVG (nítida em qualquer tamanho). */
export function BrandSpark({ size = 28, color = "currentColor", className }: { size?: number; color?: string; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z" fill={color} />
    </svg>
  );
}

/** Chip de vidro com texto (para flutuar: "Sites", "Lojas virtuais"…). */
export function GlassChip({
  children,
  tone = "dark",
  icon,
  className,
}: {
  children: ReactNode;
  tone?: "dark" | "ink" | "light";
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <span
      data-tone={tone}
      className={cn("fx-glass inline-flex items-center gap-2 whitespace-nowrap px-4 py-2.5 text-sm font-semibold", className)}
      style={{ borderRadius: 999, fontFamily: "var(--fx-sans)", ["--fx-glass-blur" as string]: "12px" } as CSSProperties}
    >
      {icon}
      {children}
    </span>
  );
}
