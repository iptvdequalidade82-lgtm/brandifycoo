/**
 * Phone3D — o celular 3D do hero, com estratégia de carregamento segura:
 *  1º paint: <img> estática (pôster) do MESMO enquadramento, dimensões fixas → zero layout shift,
 *            e o H1 continua sendo o LCP.
 *  Depois do `load` + idle + bloco visível: baixa o chunk WebGL (Phone3DScene: three + r3f + drei,
 *            fora do bundle inicial) e o canvas entra POR CIMA com fade quando o 1º quadro fica pronto.
 *  Celular fraco / economia de dados / sem WebGL: fica o pôster, com tilt 3D em CSS no toque/mouse.
 *  prefers-reduced-motion: fica o pôster parado.
 *  Erro no WebGL: volta para o pôster (ErrorBoundary).
 * Nenhuma requisição externa: textura e pôster são arquivos do próprio site.
 */
import { Component, Suspense, lazy, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useFxEnv } from "./useFxEnv";

const Scene = lazy(() => import("./Phone3DScene"));

class Guard extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const hasWebGL = () => {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
};

const afterLoadIdle = (cb: () => void) => {
  let id = 0;
  let cancelled = false;
  const ric = (window as Window & { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
  const go = () => {
    if (cancelled) return;
    id = ric ? ric(cb, { timeout: 2000 }) : window.setTimeout(cb, 300);
  };
  if (document.readyState === "complete") go();
  else window.addEventListener("load", go, { once: true });
  return () => {
    cancelled = true;
    window.removeEventListener("load", go);
    window.clearTimeout(id);
  };
};

export interface Phone3DProps {
  /** print REAL que vai na tela do celular (ex.: ericpimentel-mobile.webp) */
  screenSrc: string;
  /** imagem estática do mesmo enquadramento (phone3d-poster.webp) */
  poster: string;
  /** descrição do que aparece na tela (o canvas é aria-hidden; o pôster carrega o alt) */
  alt: string;
  /** largura/altura intrínsecas do pôster (evita layout shift). Padrão 800×1000 (4:5). */
  width?: number;
  height?: number;
  /** liga o 3D mesmo em aparelho considerado fraco (NÃO ignora reduced-motion). Só demo. */
  force?: boolean;
  /** desliga o WebGL e usa só o pôster com tilt CSS (ex.: na seção Contato). */
  cssOnly?: boolean;
  /** elementos colados ao celular (selo "Projeto em parceria", chips…) */
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function Phone3D({
  screenSrc,
  poster,
  alt,
  width = 800,
  height = 1000,
  force = false,
  cssOnly = false,
  children,
  className,
  style,
}: Phone3DProps) {
  const box = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const env = useFxEnv();
  const [load3d, setLoad3d] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  const webglAllowed = !cssOnly && env.ready && !env.reducedMotion && (force || !env.lowPower);
  const cssTilt = env.ready && !env.reducedMotion && !(load3d && ready && !failed);

  // Carrega o 3D: depois do load + idle + bloco visível.
  useEffect(() => {
    if (!webglAllowed || load3d || !box.current || !hasWebGL()) return;
    let cancelIdle: (() => void) | undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        cancelIdle = afterLoadIdle(() => setLoad3d(true));
      },
      { rootMargin: "100px" },
    );
    io.observe(box.current);
    return () => {
      io.disconnect();
      cancelIdle?.();
    };
  }, [webglAllowed, load3d]);

  // Tilt CSS no pôster (fallback): mouse e toque, sem giroscópio (evita pedido de permissão no iOS).
  useEffect(() => {
    const el = box.current;
    const im = img.current;
    if (!el || !im || !cssTilt) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        im.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 10}deg)`;
      });
    };
    const leave = () => {
      cancelAnimationFrame(raf);
      im.style.transform = "";
    };
    el.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointerup", leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointerup", leave);
      im.style.transform = "";
    };
  }, [cssTilt]);

  const showCanvas = load3d && !failed;

  return (
    <div
      ref={box}
      className={cn("relative", className)}
      style={{ aspectRatio: `${width} / ${height}`, perspective: 1100, ...style }}
    >
      <img
        ref={img}
        src={poster}
        alt={alt}
        width={width}
        height={height}
        decoding="async"
        draggable={false}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "contain",
          transition: "transform .5s cubic-bezier(.22,1,.36,1), opacity .6s ease",
          opacity: showCanvas && ready ? 0 : 1,
          transformStyle: "preserve-3d",
        }}
      />
      {showCanvas && (
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, opacity: ready ? 1 : 0, transition: "opacity .6s ease" }}>
          <Guard onError={() => setFailed(true)}>
            <Suspense fallback={null}>
              <Scene
                screenSrc={screenSrc}
                quality={env.finePointer && !env.lowPower ? "high" : "low"}
                interactive={env.finePointer}
                onReady={() => setReady(true)}
              />
            </Suspense>
          </Guard>
        </div>
      )}
      {children}
    </div>
  );
}
