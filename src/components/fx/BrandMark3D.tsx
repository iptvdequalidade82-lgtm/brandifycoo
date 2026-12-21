/**
 * BrandMark3D — o símbolo da Brandify em 3D no hero.
 *  1º paint: <img> estática (pôster) da MESMA pose, dimensões fixas → zero layout shift; o H1 segue como LCP.
 *  Depois do `load` + idle + bloco visível: baixa o chunk WebGL (three + r3f + drei, fora do bundle inicial)
 *  e o canvas entra por cima com fade quando o 1º quadro fica pronto.
 *  Celular fraco / economia de dados / sem WebGL / prefers-reduced-motion: fica o pôster parado.
 *  Erro no WebGL: volta para o pôster. Nenhuma requisição externa.
 */
import { Component, Suspense, lazy, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useFxEnv } from "./useFxEnv";

const Scene = lazy(() => import("./BrandMark3DScene"));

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

export interface BrandMark3DProps {
  poster: string;
  /** força o WebGL mesmo em aparelho considerado fraco (não ignora reduced-motion) */
  force?: boolean;
  className?: string;
}

export function BrandMark3D({ poster, force = false, className }: BrandMark3DProps) {
  const box = useRef<HTMLDivElement>(null);
  const env = useFxEnv();
  const [load3d, setLoad3d] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const allowed = env.ready && !env.reducedMotion && (force || !env.lowPower);

  useEffect(() => {
    if (!allowed || load3d || !box.current || !hasWebGL()) return;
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
  }, [allowed, load3d]);

  const showCanvas = load3d && !failed;

  return (
    <div ref={box} className={cn("fx-mark3d", className)} aria-hidden="true">
      <img
        src={poster}
        alt=""
        width={800}
        height={800}
        decoding="async"
        draggable={false}
        style={{ opacity: showCanvas && ready ? 0 : 1 }}
      />
      {showCanvas && (
        <div className="fx-mark3d__canvas" style={{ opacity: ready ? 1 : 0 }}>
          <Guard onError={() => setFailed(true)}>
            <Suspense fallback={null}>
              <Scene quality={env.finePointer ? "high" : "low"} interactive={env.finePointer} onReady={() => setReady(true)} />
            </Suspense>
          </Guard>
        </div>
      )}
    </div>
  );
}
