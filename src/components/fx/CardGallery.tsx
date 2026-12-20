/**
 * CardGallery — galeria/carrossel de cartões arredondados com imagem e legenda em vidro.
 * Base: Embla Carousel (MIT, já no projeto via shadcn/ui "Carousel") — https://www.embla-carousel.com
 * Visual dos cartões: padrão das referências WANDER/PLAY STRONG (cartão 28 px de raio, legenda
 * sobre a imagem). Legenda usa GlassPanel (tone "ink", blur 12).
 * Acessível: região com aria-roledescription="carrossel", setas ←/→ no teclado quando o foco está
 * dentro, botões anterior/próximo com rótulo, cada slide "x de N", links com foco visível.
 * Arrastar no celular (touch-action: pan-y → não trava a rolagem da página).
 */
import { useCallback, useEffect, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { cn } from "@/lib/utils";
import { GlassPanel } from "./GlassPanel";
import "./fx.css";

export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
  title: string;
  /** linha pequena acima do título (ex.: "Site institucional") */
  kicker?: string;
  /** selo colado ao print (ex.: "Projeto em parceria") */
  badge?: string;
  href?: string;
  /** abre em nova aba (links externos) */
  external?: boolean;
}

export interface CardGalleryProps {
  items: GalleryItem[];
  /** rótulo da região para leitor de tela */
  label: string;
  /** proporção do cartão (padrão "4 / 5") */
  ratio?: string;
  /** largura do slide: celular / tablet / desktop (padrão 82% / 46% / 34%) */
  slide?: [string, string, string];
  /** cor dos botões de seta (herdada do texto da seção) */
  controls?: boolean;
  className?: string;
  /** conteúdo à esquerda das setas (ex.: título da seção) */
  header?: ReactNode;
}

export function CardGallery({
  items,
  label,
  ratio = "4 / 5",
  slide = ["82%", "46%", "34%"],
  controls = true,
  className,
  header,
}: CardGalleryProps) {
  const [viewportRef, api] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps", dragFree: false });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const sync = useCallback(() => {
    if (!api) return;
    setCanPrev(api.canScrollPrev());
    setCanNext(api.canScrollNext());
  }, [api]);

  useEffect(() => {
    if (!api) return;
    sync();
    api.on("select", sync).on("reInit", sync);
    return () => {
      api.off("select", sync).off("reInit", sync);
    };
  }, [api, sync]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      api?.scrollPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      api?.scrollNext();
    }
  };

  // ao focar um cartão pelo Tab, traz ele para a vista
  const onFocusSlide = (i: number) => api?.scrollTo(i);

  return (
    <section
      className={cn("fx-carousel", className)}
      aria-roledescription="carrossel"
      aria-label={label}
      onKeyDownCapture={onKey}
      style={
        {
          "--fx-slide": slide[0],
          "--fx-slide-md": slide[1],
          "--fx-slide-lg": slide[2],
          "--fx-card-ratio": ratio,
        } as CSSProperties
      }
    >
      {(header || controls) && (
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>{header}</div>
          {controls && (
            <div className="flex gap-2">
              <button type="button" className="fx-iconbtn" onClick={() => api?.scrollPrev()} disabled={!canPrev} aria-label="Cartão anterior">
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M10 3 5 8l5 5" /></svg>
              </button>
              <button type="button" className="fx-iconbtn" onClick={() => api?.scrollNext()} disabled={!canNext} aria-label="Próximo cartão">
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 3 5 5-5 5" /></svg>
              </button>
            </div>
          )}
        </div>
      )}
      <div className="fx-carousel__viewport" ref={viewportRef}>
        <ul className="fx-carousel__track m-0 list-none p-0">
          {items.map((it, i) => {
            const body = (
              <>
                <img src={it.image} alt={it.alt} loading="lazy" decoding="async" draggable={false} />
                {it.badge && (
                  <GlassPanel tone="ink" blur={10} radius={999} sheen={false} className="absolute left-3 top-3 px-3 py-1.5 text-xs font-semibold">
                    {it.badge}
                  </GlassPanel>
                )}
                <GlassPanel tone="ink" blur={12} radius={20} className="fx-card__caption">
                  {it.kicker && <span className="block text-xs uppercase tracking-[0.14em] text-white/70">{it.kicker}</span>}
                  <span className="mt-1 block text-lg font-semibold leading-tight">{it.title}</span>
                </GlassPanel>
              </>
            );
            return (
              <li key={it.id} className="fx-carousel__slide" role="group" aria-roledescription="slide" aria-label={`${i + 1} de ${items.length}`}>
                {it.href ? (
                  <a
                    className="fx-card"
                    href={it.href}
                    onFocus={() => onFocusSlide(i)}
                    {...(it.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {body}
                  </a>
                ) : (
                  <div className="fx-card">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
