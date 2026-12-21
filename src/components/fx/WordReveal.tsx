/**
 * WordReveal — título que entra palavra por palavra (sobe 0,4 em, sai do desfoque).
 * Base: "Text Animate" (animação blurInUp, by="word") e "Blur Fade" do Magic UI (MIT) —
 * fichas no 21st.dev: https://21st.dev/@dillionverma/components/text-animate e
 * https://21st.dev/@dillionverma/components/blur-fade
 * Código original: github.com/magicuidesign/magicui (apps/www/registry/magicui/text-animate.tsx, blur-fade.tsx).
 * Adaptado: sem motion/react. CSS puro com atraso por palavra (--i) e um IntersectionObserver.
 *  - O texto nasce VISÍVEL no HTML; só esconde (para animar) o que ainda está abaixo da tela.
 *  - prefers-reduced-motion: não anima.
 *  - O título continua um único h2 para leitores de tela (as palavras são spans inline).
 */
import { Fragment, useEffect, useRef, type ElementType } from "react";
import { cn } from "@/lib/utils";
import "./fx.css";

export type WordPart = string | { em: string };

export interface WordRevealProps {
  parts: WordPart[];
  as?: ElementType;
  id?: string;
  className?: string;
}

export function WordReveal({ parts, as: Tag = "h2", id, className }: WordRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (node.getBoundingClientRect().top <= window.innerHeight - 40) return;
    node.dataset.wr = "pending";
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        node.dataset.wr = "shown";
        io.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  let i = 0;
  const word = (w: string, key: string) => (
    <span className="fx-wr__w" style={{ ["--i" as string]: i++ }} key={key}>
      {w}
    </span>
  );

  return (
    <Tag ref={ref} id={id} className={cn("fx-wr", className)}>
      {parts.map((p, pi) => {
        const isEm = typeof p !== "string";
        const words = (isEm ? p.em : p).split(" ").filter(Boolean);
        const body = words.map((w, wi) => (
          <Fragment key={wi}>
            {word(w, pi + "-" + wi)}
            {wi < words.length - 1 ? " " : ""}
          </Fragment>
        ));
        return (
          <Fragment key={pi}>
            {pi > 0 ? " " : ""}
            {isEm ? <em>{body}</em> : body}
          </Fragment>
        );
      })}
    </Tag>
  );
}
