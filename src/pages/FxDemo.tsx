/**
 * /fx-demo — vitrine do Kit FX (SÓ em desenvolvimento; a rota nem existe no build de produção).
 * noindex. Mostra cada componente sobre azul, preto e off-white, para o supervisor conferir.
 * ?poster=1 → renderiza só o celular 3D congelado em 800×1000 com fundo transparente
 * (usado para gerar src/assets/fx/phone3d-poster.webp com o mesmo enquadramento do canvas).
 */
import { Suspense, lazy, useEffect } from "react";
import {
  BigTypeCutout,
  BorderBeam,
  BrandSpark,
  CardGallery,
  DeviceStage3D,
  FloatItem,
  FloatingField,
  GlassChip,
  GlassPanel,
  Phone3D,
  PillArrowButton,
  Tilt3D,
  TornEdge,
  fxBlueGradient,
  fxColors,
} from "@/components/fx";
import ericMobile from "@/assets/portfolio/ericpimentel-mobile.webp";
import ericDesktop from "@/assets/portfolio/ericpimentel-desktop.webp";
import bgMobile from "@/assets/portfolio/brunagomes-mobile.webp";
import bgDesktop from "@/assets/portfolio/brunagomes-desktop.webp";
import phonePoster from "@/assets/fx/phone3d-poster.webp";

const PosterScene = lazy(() => import("@/components/fx/Phone3DScene"));
const MarkPosterScene = lazy(() => import("@/components/fx/BrandMark3DScene"));

const parceria = "Projeto em parceria";
const sans = { fontFamily: "var(--fx-sans)" };
const display = { fontFamily: "var(--fx-display)" };

function Label({ children, dark = false }: { children: string; dark?: boolean }) {
  return (
    <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em]" style={{ ...sans, color: dark ? fxColors.stoneMid : fxColors.stoneInk }}>
      <span className="h-px w-10" style={{ background: "currentColor" }} />
      {children}
    </p>
  );
}

export default function FxDemo() {
  const posterMode = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("poster");

  useEffect(() => {
    const m = document.createElement("meta");
    m.name = "robots";
    m.content = "noindex, nofollow";
    document.head.appendChild(m);
    document.title = "Kit FX — demo interna";
    return () => m.remove();
  }, []);

  if (posterMode && new URLSearchParams(window.location.search).get("poster") === "mark") {
    return (
      <div id="poster" style={{ width: 800, height: 800, position: "relative", background: "transparent" }}>
        <Suspense fallback={null}>
          <MarkPosterScene frozen interactive={false} onReady={() => document.body.setAttribute("data-poster-ready", "1")} />
        </Suspense>
      </div>
    );
  }

  if (posterMode) {
    return (
      <div id="poster" style={{ width: 800, height: 1000, position: "relative", background: "transparent" }}>
        <Suspense fallback={null}>
          <PosterScene screenSrc={ericMobile} frozen interactive={false} onReady={() => document.body.setAttribute("data-poster-ready", "1")} />
        </Suspense>
      </div>
    );
  }

  return (
    <main style={{ ...sans, background: fxColors.paper, overflowX: "clip" }}>
      {/* 1 · HERO AZUL: título gigante + celular 3D + flutuantes de vidro */}
      <section className="relative pb-24 pt-10 text-white" style={{ background: fxBlueGradient }}>
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <Label dark>01 · Título gigante + Phone3D + flutuantes (fundo azul)</Label>
          <FloatingField trackWindow>
            <BigTypeCutout
              word="BRANDIFY."
              color="#fff"
              fit={142}
              objectWidth={42}
              objectWidthMobile={60}
              objectOffset="-14%"
              objectOffsetMobile="14%"
              minHeight="clamp(440px, 56vw, 800px)"
              object={
                <Phone3D screenSrc={ericMobile} poster={phonePoster} alt="Site do Dr. Eric Pimentel aberto no celular" force>
                  <GlassChip tone="ink" className="absolute bottom-[14%] left-1/2 -translate-x-1/2">
                    {parceria} ↗
                  </GlassChip>
                </Phone3D>
              }
            >
              {/* flutuantes: 4 no desktop, 2 no celular */}
              <FloatItem depth={1.6} bob={12} bobDuration={6} rotate={-2} style={{ left: "6%", top: "46%" }}>
                <GlassChip>Sites</GlassChip>
              </FloatItem>
              <FloatItem depth={0.8} bob={9} bobDuration={7.5} rotate={2} style={{ right: "6%", top: "40%" }}>
                <GlassChip>Lojas virtuais</GlassChip>
              </FloatItem>
              <FloatItem depth={1.2} bob={10} bobDuration={8} className="hidden md:block" style={{ left: "14%", top: "68%" }}>
                <GlassChip>Landing pages</GlassChip>
              </FloatItem>
              <FloatItem depth={2} bob={14} bobDuration={6.8} rotate={-3} className="hidden md:block" style={{ right: "9%", top: "62%", width: 260 }} decorative={false}>
                <GlassPanel tone="dark" blur={14} radius={22} className="p-2">
                  <img src={bgDesktop} alt="Loja virtual BG Store (Bruna Gomes)" className="block w-full rounded-[16px]" loading="lazy" />
                  <p className="px-2 pb-1 pt-2 text-xs font-semibold">BG Store · {parceria}</p>
                  <BorderBeam />
                </GlassPanel>
              </FloatItem>
              <FloatItem depth={0.5} bob={6} bobDuration={9} className="hidden md:block" style={{ left: "7%", top: "6%" }}>
                <BrandSpark size={30} color={fxColors.blueMist} />
              </FloatItem>
            </BigTypeCutout>
          </FloatingField>

          <div className="relative z-10 mt-6 flex flex-wrap items-center gap-3">
            <PillArrowButton href="#galeria" variant="light">Começar um projeto</PillArrowButton>
            <PillArrowButton variant="glass">Ver trabalhos</PillArrowButton>
            <PillArrowButton variant="dark" size="sm">Pílula pequena</PillArrowButton>
          </div>
        </div>
      </section>

      <TornEdge color={fxColors.paper} position="top" seed={11} className="relative z-10 -mt-[26px] md:-mt-[43px]" />

      {/* 2 · OFF-WHITE: glass claro, pílulas, tilt 3D, palco 3D CSS */}
      <section className="py-20" style={{ color: fxColors.ink }}>
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <Label>02 · Glass claro, pílulas, Tilt3D e palco 3D em CSS (fundo off-white)</Label>
          <div className="grid gap-6 md:grid-cols-3">
            <GlassPanel tone="light" className="p-7">
              <h3 className="text-3xl font-extrabold uppercase" style={display}>Vidro claro</h3>
              <p className="mt-3 text-sm" style={{ color: fxColors.stoneInk }}>Sobre o off-white o vidro fica sutil: borda fina, luz no topo e brilho que segue o mouse.</p>
              <div className="mt-6"><PillArrowButton variant="dark">Falar com a gente</PillArrowButton></div>
            </GlassPanel>
            <Tilt3D>
              <div className="relative overflow-hidden rounded-[28px] bg-black">
                <img src={ericDesktop} alt="Site do Dr. Eric Pimentel no computador" className="block aspect-[4/3] w-full object-cover object-top" loading="lazy" />
                <GlassChip tone="ink" className="absolute left-3 top-3 text-xs">{parceria}</GlassChip>
              </div>
              <p className="mt-3 text-sm font-semibold">Tilt3D · passe o mouse</p>
            </Tilt3D>
            <div className="rounded-[28px] p-7 text-white" style={{ background: fxBlueGradient }}>
              <h3 className="text-3xl font-extrabold uppercase" style={display}>Pílula azul</h3>
              <p className="mt-3 text-sm text-white/85">Variantes sobre azul: clara e vidro.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <PillArrowButton variant="light">Começar</PillArrowButton>
                <PillArrowButton variant="glass" size="sm">Vidro</PillArrowButton>
              </div>
            </div>
          </div>
          <div className="mt-16 grid items-center gap-10 md:grid-cols-[1fr_1.4fr]">
            <div>
              <h3 className="text-5xl font-extrabold uppercase leading-[0.9]" style={display}>Palco 3D<br />em CSS</h3>
              <p className="mt-4 max-w-sm text-sm" style={{ color: fxColors.stoneInk }}>Sem WebGL: navegador + celular com prints reais, girando com o mouse e endireitando ao rolar. Para usar fora do hero (só 1 canvas WebGL por página).</p>
            </div>
            <DeviceStage3D frame="light" desktopSrc={bgDesktop} mobileSrc={ericMobile} url="bgstore.com.br" desktopAlt="Loja BG Store" mobileAlt="Site do Dr. Eric Pimentel" />
          </div>
        </div>
      </section>

      {/* 3 · PRETO: galeria com legenda de vidro */}
      <TornEdge color={fxColors.ink} position="top" seed={23} />
      <section id="galeria" className="py-20 text-white" style={{ background: fxColors.ink }}>
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <Label dark>03 · CardGallery (arraste no celular · ←/→ no teclado) — fundo preto</Label>
          <CardGallery
            label="Trabalhos"
            header={<h3 className="text-5xl font-extrabold uppercase leading-[0.9]" style={display}>Trabalhos</h3>}
            items={[
              { id: "eric-d", image: ericDesktop, alt: "Site do Dr. Eric Pimentel, versão computador", kicker: "Site institucional", title: "Dr. Eric Pimentel", badge: parceria, href: "#galeria" },
              { id: "bg-m", image: bgMobile, alt: "Loja BG Store no celular", kicker: "Loja virtual", title: "BG Store · Bruna Gomes", badge: parceria, href: "#galeria" },
              { id: "eric-m", image: ericMobile, alt: "Site do Dr. Eric Pimentel no celular", kicker: "Versão celular", title: "Dr. Eric Pimentel", badge: parceria, href: "#galeria" },
              { id: "bg-d", image: bgDesktop, alt: "Loja BG Store no computador", kicker: "Loja virtual", title: "BG Store · computador", badge: parceria, href: "#galeria" },
            ]}
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <GlassPanel tone="dark" className="relative p-7">
              <h3 className="text-3xl font-extrabold uppercase" style={display}>Vidro sobre preto</h3>
              <p className="mt-3 text-sm text-white/75">Tom "dark". Com BorderBeam (usar 1 vez só no site).</p>
              <BorderBeam />
            </GlassPanel>
            <div className="relative overflow-hidden rounded-[28px]">
              <img src={bgDesktop} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
              <GlassPanel tone="ink" blur={12} className="relative m-6 p-6">
                <h3 className="text-2xl font-extrabold uppercase" style={display}>Vidro sobre foto</h3>
                <p className="mt-2 text-sm text-white/85">Tom "ink": escurece o fundo para o texto branco passar no contraste.</p>
              </GlassPanel>
            </div>
          </div>
        </div>
      </section>
      <TornEdge color={fxColors.ink} position="bottom" seed={5} />

      {/* 4 · Celular só CSS (para Contato) */}
      <section className="py-20" style={{ color: fxColors.ink }}>
        <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-5 md:grid-cols-2 md:px-10">
          <div>
            <Label>04 · Phone3D cssOnly (Contato: sem WebGL) + TornEdge normal/invertido acima</Label>
            <h3 className="text-5xl font-extrabold uppercase leading-[0.9]" style={display}>Celular em<br />CSS 3D</h3>
          </div>
          <div className="mx-auto w-full max-w-[360px]">
            <Phone3D screenSrc={ericMobile} poster={phonePoster} alt="Site do Dr. Eric Pimentel no celular" cssOnly />
          </div>
        </div>
      </section>
    </main>
  );
}
