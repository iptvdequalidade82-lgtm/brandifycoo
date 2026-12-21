/**
 * DeviceStage3D — palco 3D em CSS puro (perspective + preserve-3d) com navegador + celular
 * mostrando PRINTS REAIS do portfólio. Gira com o mouse, "endireita" ao rolar e o celular
 * fica à frente em outra profundidade (translateZ), flutuando.
 * Molduras: Magic UI Safari + iPhone (MIT) — ver ./vendor. Tilt/profundidade: padrão
 * "3D Card Effect" (Aceternity UI) / "Tilted Card" (React Bits), reimplementado com
 * framer-motion para não trazer dependência. Peso: ~4 KB gz + os prints.
 * - reduced-motion: pose fixa levemente inclinada (sem animação).
 * - toque: sem seguir o dedo; só a inclinação ligada à rolagem.
 */
import { useEffect, useRef, type CSSProperties } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { Safari } from "./vendor/Safari";
import { Iphone } from "./vendor/Iphone";
import { useFxEnv } from "./useFxEnv";
import "./fx.css";

export interface DeviceStage3DProps {
  desktopSrc?: string;
  desktopAlt?: string;
  mobileSrc?: string;
  mobileAlt?: string;
  /** endereço que aparece na barra do navegador (ex.: "ericpimentel.com.br") */
  url?: string;
  /** duo = navegador + celular · desktop = só navegador · phone = só celular */
  layout?: "duo" | "desktop" | "phone";
  /** moldura escura (padrão, para fundo preto) ou clara (para off-white) */
  frame?: "dark" | "light";
  /** força máxima da inclinação pelo mouse, em graus (padrão 10) */
  maxTilt?: number;
  className?: string;
  style?: CSSProperties;
}

const frames = {
  dark: { "--fx-dev-edge": "#2b2b2b", "--fx-dev-body": "#0d0d0d", "--fx-dev-detail": "#1d1d1d" },
  light: { "--fx-dev-edge": "#dcdbd7", "--fx-dev-body": "#ffffff", "--fx-dev-detail": "#efeeea" },
} as const;

export function DeviceStage3D({
  desktopSrc,
  desktopAlt = "",
  mobileSrc,
  mobileAlt = "",
  url,
  layout = "duo",
  frame = "dark",
  maxTilt = 10,
  className,
  style,
}: DeviceStage3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const env = useFxEnv();
  const still = !env.ready || env.reducedMotion;

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 80, damping: 20 });
  const sy = useSpring(py, { stiffness: 80, damping: 20 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scrollTilt = useTransform(scrollYProgress, [0, 1], [22, 6]);
  const rotateX = useTransform([sy, scrollTilt], ([m, s]: number[]) => s - m * maxTilt);
  const rotateY = useTransform(sx, (m) => -14 + m * maxTilt);

  useEffect(() => {
    const el = ref.current;
    if (!el || still || !env.finePointer) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      px.set(((e.clientX - r.left) / r.width - 0.5) * 2);
      py.set(((e.clientY - r.top) / r.height - 0.5) * 2);
    };
    const leave = () => {
      px.set(0);
      py.set(0);
    };
    el.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [still, env.finePointer, px, py]);

  const showDesktop = layout !== "phone" && desktopSrc;
  const showPhone = layout !== "desktop" && mobileSrc;

  return (
    <div
      ref={ref}
      className={cn("fx-stage3d", className)}
      style={{ ...(frames[frame] as unknown as CSSProperties), ...style }}
    >
      <motion.div
        className="fx-stage3d__rig"
        style={still ? { transform: "rotateX(8deg) rotateY(-12deg)" } : { rotateX, rotateY }}
      >
        {showDesktop && (
          <div
            style={{
              width: layout === "duo" ? "86%" : "100%",
              borderRadius: 14,
              boxShadow: "0 40px 80px -30px rgba(0,0,0,.6)",
              transform: "translateZ(0)",
            }}
          >
            <Safari imageSrc={desktopSrc} url={url} alt={desktopAlt} />
          </div>
        )}
        {showPhone && (
          <motion.div
            style={
              layout === "duo"
                ? { position: "absolute", right: 0, bottom: "-10%", width: "27%", z: 90 }
                : { width: "min(320px, 70%)", margin: "0 auto" }
            }
            animate={still ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div style={{ filter: "drop-shadow(0 30px 40px rgba(0,0,0,.55))" }}>
              <Iphone src={mobileSrc} alt={mobileAlt} />
            </div>
          </motion.div>
        )}
        <div className="fx-stage3d__shadow" />
      </motion.div>
    </div>
  );
}
