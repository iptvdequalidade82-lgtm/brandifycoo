/**
 * NumberTicker — número grande que conta até o valor quando entra na tela.
 * Fonte: Magic UI "Number Ticker" (MIT) — https://magicui.design/docs/components/number-ticker
 * código: github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/number-ticker.tsx
 * (listado no 21st.dev: https://21st.dev/magicui/number-ticker).
 * Adaptado: framer-motion (em vez de "motion/react"), formato pt-BR, prefixo/sufixo,
 * reduced-motion mostra o valor final direto, valor final sempre legível para leitor de tela.
 *
 * REGRA DA BRANDIFY: só use com número VERDADEIRO e comprovável. Este componente não traz
 * nenhum número de exemplo para o site — quem usa passa o dado real.
 */
import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";
import { useInView, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

export interface NumberTickerProps extends Omit<ComponentPropsWithoutRef<"span">, "children"> {
  value: number;
  startValue?: number;
  direction?: "up" | "down";
  /** atraso em segundos depois de aparecer */
  delay?: number;
  decimalPlaces?: number;
  prefix?: string;
  suffix?: string;
  locale?: string;
}

export function NumberTicker({
  value,
  startValue = 0,
  direction = "up",
  delay = 0,
  decimalPlaces = 0,
  prefix = "",
  suffix = "",
  locale = "pt-BR",
  className,
  ...props
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const fmt = (n: number) =>
    new Intl.NumberFormat(locale, {
      minimumFractionDigits: decimalPlaces,
      maximumFractionDigits: decimalPlaces,
    }).format(Number(n.toFixed(decimalPlaces)));
  const finalValue = direction === "down" ? startValue : value;
  const initialValue = direction === "down" ? value : startValue;
  const motionValue = useMotionValue(initialValue);
  const spring = useSpring(motionValue, { damping: 60, stiffness: 100 });
  const inView = useInView(ref, { once: true, margin: "0px" });

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      if (ref.current) ref.current.textContent = fmt(finalValue);
      return;
    }
    const t = setTimeout(() => motionValue.set(finalValue), delay * 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, finalValue, delay, motionValue]);

  useEffect(
    () =>
      spring.on("change", (latest) => {
        if (ref.current && !reduce) ref.current.textContent = fmt(latest);
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [spring, reduce, decimalPlaces, locale],
  );

  return (
    <span className={cn("inline-flex items-baseline tabular-nums", className)} {...props}>
      <span className="fx-sr-only">{`${prefix}${fmt(finalValue)}${suffix}`}</span>
      <span aria-hidden="true">
        {prefix}
        <span ref={ref}>{fmt(initialValue)}</span>
        {suffix}
      </span>
    </span>
  );
}
