import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { useLocation } from "react-router-dom";
import { startMarketingPixel, stopMarketingPixel } from "@/lib/marketingPixel";
import { installWhatsAppTracking } from "@/lib/whatsapp";
import {
  getConsent,
  hasCategory,
  OPEN_PREFERENCES_EVENT,
  PREFERENCES_HASH,
  registerScript,
  setConsent,
  type ConsentMethod,
} from "@/lib/consent";
import "./CookieConsent.css";

// Scripts opcionais. Nada aqui roda antes do aceite da categoria.
registerScript("marketing", startMarketingPixel, stopMarketingPixel);
// Clique no WhatsApp vira o evento "Contact" do Pixel, só se Marketing foi aceito e o Pixel já está carregado.
installWhatsAppTracking();

/** Rotas fora do site público: sem banner. */
function isPrivateRoute(pathname: string) {
  return pathname.startsWith("/admin") || pathname.startsWith("/pix/") || pathname === "/pagamento-sucesso";
}

type Layer = "summary" | "settings";

type SwitchProps = { id: string; name: string; description: string; checked: boolean; onChange: (v: boolean) => void };

function CategorySwitch({ id, name, description, checked, onChange }: SwitchProps) {
  return (
    <div className="bck-category">
      <div>
        <strong id={id + "-name"}>{name}</strong>
        <span id={id + "-desc"}>{description}</span>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={id + "-name"}
        aria-describedby={id + "-desc"}
        className="bck-switch"
        onClick={() => onChange(!checked)}
      >
        <span className="bck-switch-state" aria-hidden="true">{checked ? "Ligado" : "Desligado"}</span>
      </button>
    </div>
  );
}

export default function CookieConsent() {
  const location = useLocation();
  const uid = useId().replace(/:/g, "");
  const titleRef = useRef<HTMLHeadingElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(() => getConsent() === null);
  const [layer, setLayer] = useState<Layer>("summary");
  const [openedByUser, setOpenedByUser] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const showAnalytics = hasCategory("analytics");
  const privateRoute = isPrivateRoute(location.pathname);

  // O Pixel só mede a página inicial; ao voltar para "/", inicia se já houver aceite.
  useEffect(() => {
    if (location.pathname === "/" && getConsent()?.marketing) startMarketingPixel();
  }, [location.pathname]);

  const openSettings = useCallback(() => {
    const current = getConsent();
    setAnalytics(current?.analytics ?? false);
    setMarketing(current?.marketing ?? false);
    const active = document.activeElement;
    returnFocusRef.current = active instanceof HTMLElement && active !== document.body ? active : null;
    setOpenedByUser(true);
    setLayer("settings");
    setVisible(true);
    requestAnimationFrame(() => titleRef.current?.focus());
  }, []);

  // Abertura pelo rodapé (link #preferencias-cookies), pelo botão da página /cookies ou pelo hash na URL.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target.closest("a") : null;
      if (!target) return;
      const href = target.getAttribute("href") ?? "";
      if (href.endsWith(PREFERENCES_HASH)) {
        e.preventDefault();
        openSettings();
      }
    };
    const fromHash = () => {
      if (window.location.hash === PREFERENCES_HASH) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
        openSettings();
      }
    };
    document.addEventListener("click", onClick);
    window.addEventListener(OPEN_PREFERENCES_EVENT, openSettings);
    window.addEventListener("hashchange", fromHash);
    fromHash();
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener(OPEN_PREFERENCES_EVENT, openSettings);
      window.removeEventListener("hashchange", fromHash);
    };
  }, [openSettings]);

  const shown = visible && !privateRoute;

  useEffect(() => {
    document.body.classList.toggle("bck-open", shown);
    return () => document.body.classList.remove("bck-open");
  }, [shown]);

  // Altura do banner em --bck-h: no celular a página ganha esse espaço embaixo e nada fica escondido atrás dele.
  const panelRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = document.documentElement;
    const panel = panelRef.current;
    if (!shown || !panel) {
      root.style.removeProperty("--bck-h");
      return;
    }
    const update = () => root.style.setProperty("--bck-h", Math.ceil(panel.getBoundingClientRect().height) + "px");
    update();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    ro?.observe(panel);
    return () => {
      ro?.disconnect();
      root.style.removeProperty("--bck-h");
    };
  }, [shown, layer]);

  const close = useCallback(() => {
    setVisible(false);
    setLayer("summary");
    setOpenedByUser(false);
    const back = returnFocusRef.current;
    returnFocusRef.current = null;
    if (back && document.contains(back)) requestAnimationFrame(() => back.focus());
  }, []);

  function showSettingsFromSummary() {
    const current = getConsent();
    setAnalytics(current?.analytics ?? false);
    setMarketing(current?.marketing ?? false);
    setLayer("settings");
    requestAnimationFrame(() => titleRef.current?.focus());
  }

  function decide(choice: { analytics: boolean; marketing: boolean }, method: ConsentMethod) {
    setConsent(choice, method);
    close();
  }

  function onKeyDown(e: KeyboardEvent<HTMLElement>) {
    if (e.key !== "Escape") return;
    if (layer === "settings" && !openedByUser) {
      e.stopPropagation();
      setLayer("summary");
      requestAnimationFrame(() => titleRef.current?.focus());
    } else if (layer === "settings" && getConsent() !== null) {
      e.stopPropagation();
      close();
    }
    // Sem escolha registrada, a 1ª camada continua visível (não bloqueia a página).
  }

  if (!shown) return null;

  const titleId = uid + "-title";
  const descId = uid + "-desc";

  return (
    <section
      ref={panelRef}
      className={"bck-panel" + (layer === "settings" ? " is-settings" : "")}
      role="region"
      aria-labelledby={titleId}
      aria-describedby={descId}
      onKeyDown={onKeyDown}
    >
      <div className="bck-heading">
        <h2 id={titleId} ref={titleRef} tabIndex={-1}>
          {layer === "summary" ? "Cookies, do seu jeito." : "Preferências de cookies"}
        </h2>
        <p id={descId}>
          {layer === "summary" ? (
            <>
              {/* No celular a 1ª camada mostra a versão curta, para não cobrir a página. */}
              <span className="bck-text-full">
                Usamos o necessário para o site funcionar. Com a sua permissão, também usamos o Meta Pixel para medir nossos anúncios. Recusar não muda nada na sua navegação.
              </span>
              <span className="bck-text-short">
                Usamos o necessário para o site funcionar. Com a sua permissão, o Meta Pixel mede nossos anúncios.
              </span>
            </>
          ) : (
            "Escolha o que fica ligado. Os opcionais começam desligados e você pode mudar quando quiser pelo link “Preferências de cookies” no rodapé."
          )}
        </p>
      </div>

      {layer === "settings" && (
        <div className="bck-categories">
          <div className="bck-category">
            <div>
              <strong>Necessários</strong>
              <span>Guardam sua escolha de cookies e a sessão de quem acessa o painel. Sem eles o site não funciona.</span>
            </div>
            <span className="bck-fixed">Sempre ativos</span>
          </div>
          {showAnalytics && (
            <CategorySwitch
              id={uid + "-analytics"}
              name="Análise"
              description="Contam visitas de forma agregada para entendermos o que funciona no site."
              checked={analytics}
              onChange={setAnalytics}
            />
          )}
          <CategorySwitch
            id={uid + "-marketing"}
            name="Marketing"
            description="Meta Pixel. Mede se nossos anúncios no Instagram e no Facebook trazem visitas e contatos. Pode compartilhar dados de navegação com a Meta."
            checked={marketing}
            onChange={setMarketing}
          />
        </div>
      )}

      <div className="bck-actions">
        <button type="button" className="bck-btn" onClick={() => decide({ analytics: false, marketing: false }, "reject_all")}>
          Recusar opcionais
        </button>
        {layer === "summary" ? (
          <button type="button" className="bck-btn" onClick={() => decide({ analytics: showAnalytics, marketing: true }, "accept_all")}>
            Aceitar opcionais
          </button>
        ) : (
          <button type="button" className="bck-btn" onClick={() => decide({ analytics: showAnalytics && analytics, marketing }, "custom")}>
            Salvar escolhas
          </button>
        )}
      </div>

      <div className="bck-legal">
        {layer === "summary" && (
          <button type="button" className="bck-link" onClick={showSettingsFromSummary}>
            Configurar
          </button>
        )}
        <a href="/privacidade">Política de privacidade</a>
        <a href="/privacidade#direitos">Seus direitos</a>
        {layer === "settings" && <a href="/cookies">Ver lista completa</a>}
      </div>
    </section>
  );
}
