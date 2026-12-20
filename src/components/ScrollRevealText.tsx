import { Fragment, useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

interface ScrollRevealTextProps {
  /** Cada item é uma linha do título (aceita elementos, ex.: palavra vazada ou ponto azul). */
  lines: ReactNode[];
  as?: "h2" | "h3" | "p";
  className?: string;
}

/**
 * Título que acende linha por linha conforme a rolagem.
 * Altura natural, sem sticky: a página segue rolando e o texto muda junto.
 * Com prefers-reduced-motion, tudo aparece opaco e parado.
 */
export default function ScrollRevealText({ lines, as = "h2", className = "" }: ScrollRevealTextProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.6"] });
  const Tag = as;

  return (
    <Tag ref={ref} className={"bcv3-reveal-text " + className}>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {reduceMotion ? (
            <span className="bcv3-reveal-line">{line}</span>
          ) : (
            <Line progress={scrollYProgress} range={[i / lines.length, (i + 1) / lines.length]}>
              {line}
            </Line>
          )}
          {i < lines.length - 1 && <br />}
        </Fragment>
      ))}
    </Tag>
  );
}

function Line({ children, progress, range }: { children: ReactNode; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.5, 1]);
  return (
    <motion.span className="bcv3-reveal-line" style={{ opacity }}>
      {children}
    </motion.span>
  );
}
