/**
 * BigTypeCutout (alias GiantTitle) — título GIGANTE com um objeto recortado passando na
 * frente/atrás das letras (padrão das referências BOUNCE, PLAY STRONG, WANDER, FORMORA).
 * Como funciona: 3 camadas empilhadas na mesma posição —
 *   1) a palavra (atrás) · 2) o objeto (PNG/WebP com fundo transparente, celular 3D, cartão…)
 *   3) a MESMA palavra de novo, recortada por `frontClip` → nesse trecho as letras ficam NA FRENTE.
 * Ex.: frontClip="inset(0 0 62% 0)" → o topo das letras cobre o objeto; embaixo o objeto cobre as letras.
 * O objeto sobe devagar ao rolar (parallax). Implementação própria (CSS + framer-motion).
 * Acessibilidade: por padrão a palavra é decorativa (aria-hidden) — o H1 de verdade fica em outro
 * lugar (decisão do supervisor: "BRANDIFY." gigante é aria-hidden). Passe `as="h2"` + decorative={false}
 * se a palavra for o título.
 * Responsivo: o tamanho da letra se ajusta à largura pelo nº de caracteres (sem rolagem lateral).
 */
import { useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { useFxEnv } from "./useFxEnv";
import "./fx.css";

export interface BigTypeCutoutProps {
  /** A palavra gigante (curta: 4–9 letras funciona melhor). */
  word: string;
  /** O objeto: <img> recortado (fundo transparente), <Phone3D/>, um cartão… */
  object: ReactNode;
  /** Tag da palavra (padrão "div", decorativa). */
  as?: ElementType;
  /** true (padrão) = aria-hidden na palavra. */
  decorative?: boolean;
  /** Trecho em que as letras ficam NA FRENTE do objeto (CSS clip-path). Padrão: nenhum. */
  frontClip?: string;
  /** Largura do objeto em % da largura do bloco (padrão 34). */
  objectWidth?: number;
  /** Largura do objeto no celular (< 640 px), em % (padrão 52). */
  objectWidthMobile?: number;
  /** Deslocamento vertical do objeto (% da altura DELE): "-14%" sobe acima das letras, "30%" desce. */
  objectOffset?: string;
  /** Mesmo ajuste no celular (< 640 px). Dica: no celular, desça o objeto (ex.: "30%") para a palavra continuar legível. */
  objectOffsetMobile?: string;
  /** Cor das letras. */
  color?: string;
  /** Ocupação da largura: 150 ≈ largura toda; menos = menor. */
  fit?: number;
  /** Conteúdo extra por cima (pílula, cartão glass…) posicionado por você. */
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** altura mínima do bloco (ex.: "min(80vh, 760px)") */
  minHeight?: string;
}

export function BigTypeCutout({
  word,
  object,
  as: Tag = "div",
  decorative = true,
  frontClip,
  objectWidth = 34,
  objectWidthMobile = 52,
  objectOffset = "0%",
  objectOffsetMobile,
  color = "currentColor",
  fit = 150,
  children,
  className,
  style,
  minHeight,
}: BigTypeCutoutProps) {
  const ref = useRef<HTMLDivElement>(null);
  const env = useFxEnv();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const still = !env.ready || env.reducedMotion;
  const vars = { "--fx-chars": Math.max(word.length, 3), "--fx-fit": fit, color } as CSSProperties;

  return (
    <div
      ref={ref}
      className={cn("fx-bigtype", className)}
      style={
        {
          minHeight,
          "--fx-obj-w": `${objectWidth}%`,
          "--fx-obj-w-sm": `${objectWidthMobile}%`,
          "--fx-obj-y": objectOffset,
          "--fx-obj-y-sm": objectOffsetMobile ?? objectOffset,
          ...style,
        } as CSSProperties
      }
    >
      <Tag className="fx-bigtype__word" style={vars} aria-hidden={decorative || undefined}>
        {word}
      </Tag>

      <div className="fx-bigtype__object">
        <motion.div style={{ y: still ? 0 : y }}>{object}</motion.div>
      </div>

      {frontClip && (
        <div className="fx-bigtype__front" aria-hidden="true">
          <div className="fx-bigtype__word" style={{ ...vars, clipPath: frontClip, WebkitClipPath: frontClip }}>
            {word}
          </div>
        </div>
      )}

      {children}
    </div>
  );
}

export { BigTypeCutout as GiantTitle };
