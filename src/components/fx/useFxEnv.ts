import { useEffect, useState } from "react";

/**
 * Ambiente do visitante para decidir quanto efeito ligar.
 * - reducedMotion: o sistema pediu menos movimento (prefers-reduced-motion).
 * - finePointer: tem mouse de verdade (hover/parallax de cursor só fazem sentido aqui).
 * - lowPower: celular fraco / economia de dados / poucos núcleos → sem WebGL.
 * Tudo começa "conservador" (sem efeito) e só liga depois de montar, para não
 * piscar nem diferir do HTML pré-renderizado.
 */
export interface FxEnv {
  reducedMotion: boolean;
  finePointer: boolean;
  lowPower: boolean;
  ready: boolean;
}

type NavigatorExtra = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean; effectiveType?: string };
};

const query = (q: string) =>
  typeof window !== "undefined" && typeof window.matchMedia === "function"
    ? window.matchMedia(q)
    : null;

export function useFxEnv(): FxEnv {
  const [env, setEnv] = useState<FxEnv>({
    reducedMotion: true,
    finePointer: false,
    lowPower: true,
    ready: false,
  });

  useEffect(() => {
    const rm = query("(prefers-reduced-motion: reduce)");
    const fp = query("(hover: hover) and (pointer: fine)");
    const read = () => {
      const nav = navigator as NavigatorExtra;
      const cores = nav.hardwareConcurrency ?? 4;
      const mem = nav.deviceMemory ?? 4;
      const saveData = !!nav.connection?.saveData;
      const slowNet = /(^|-)2g$/.test(nav.connection?.effectiveType ?? "");
      setEnv({
        reducedMotion: !!rm?.matches,
        finePointer: !!fp?.matches,
        lowPower: cores <= 4 || mem <= 3 || saveData || slowNet,
        ready: true,
      });
    };
    read();
    rm?.addEventListener?.("change", read);
    fp?.addEventListener?.("change", read);
    return () => {
      rm?.removeEventListener?.("change", read);
      fp?.removeEventListener?.("change", read);
    };
  }, []);

  return env;
}
