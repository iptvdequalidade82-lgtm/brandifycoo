/**
 * Gestor de consentimento de cookies da Brandify.
 * - Guarda a escolha no localStorage (necessário) com recibo anônimo, versão e data.
 * - Validade de 180 dias; versão nova da política pede a escolha de novo.
 * - Scripts opcionais só rodam por meio de registerScript, depois do aceite da categoria.
 */

export type OptionalCategory = "analytics" | "marketing";
export type ConsentMethod = "accept_all" | "reject_all" | "custom";

export type ConsentState = {
  id: string;
  version: number;
  at: string;
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  method: ConsentMethod;
};

export const CONSENT_STORAGE_KEY = "brandify-consent";
const LEGACY_STORAGE_KEY = "brandify-consent-2026-v1";
/** Suba este número sempre que a lista de ferramentas opcionais mudar. */
export const POLICY_VERSION = 2;
const MAX_AGE_MS = 180 * 24 * 60 * 60 * 1000;

export const CONSENT_CHANGE_EVENT = "brandify:consent-change";
export const OPEN_PREFERENCES_EVENT = "brandify:cookie-preferences";
export const PREFERENCES_HASH = "#preferencias-cookies";

type ScriptEntry = { category: OptionalCategory; start: () => void; stop: () => void; running: boolean };
const scripts: ScriptEntry[] = [];
let memoryState: ConsentState | null = null;

function newId(): string {
  try {
    if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  } catch {
    /* segue para o fallback */
  }
  return "c-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}

function isValid(state: unknown): state is ConsentState {
  if (!state || typeof state !== "object") return false;
  const s = state as Partial<ConsentState>;
  if (s.version !== POLICY_VERSION || typeof s.at !== "string" || typeof s.id !== "string") return false;
  const at = Date.parse(s.at);
  if (Number.isNaN(at) || Date.now() - at > MAX_AGE_MS) return false;
  return typeof s.analytics === "boolean" && typeof s.marketing === "boolean";
}

/** Converte a chave antiga (accepted/rejected) uma única vez e apaga a chave antiga. */
function migrateLegacy(): ConsentState | null {
  try {
    const raw = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return null;
    localStorage.removeItem(LEGACY_STORAGE_KEY);
    const old = JSON.parse(raw) as { choice?: string; at?: number };
    if ((old.choice !== "accepted" && old.choice !== "rejected") || typeof old.at !== "number") return null;
    if (Date.now() - old.at > MAX_AGE_MS) return null;
    const migrated: ConsentState = {
      id: newId(),
      version: POLICY_VERSION,
      at: new Date(old.at).toISOString(),
      necessary: true,
      analytics: false,
      marketing: old.choice === "accepted",
      method: old.choice === "accepted" ? "accept_all" : "reject_all",
    };
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(migrated));
    return migrated;
  } catch {
    return null;
  }
}

export function getConsent(): ConsentState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (isValid(parsed)) return parsed;
      localStorage.removeItem(CONSENT_STORAGE_KEY);
      return null;
    }
    return migrateLegacy();
  } catch {
    // Armazenamento bloqueado: vale a escolha feita nesta visita.
    return memoryState;
  }
}

export function setConsent(choice: { analytics: boolean; marketing: boolean }, method: ConsentMethod): ConsentState {
  const previous = getConsent();
  const state: ConsentState = {
    id: previous?.id ?? newId(),
    version: POLICY_VERSION,
    at: new Date().toISOString(),
    necessary: true,
    analytics: choice.analytics,
    marketing: choice.marketing,
    method,
  };
  memoryState = state;
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* a escolha continua valendo nesta visita */
  }
  applyConsent(state);
  window.dispatchEvent(new CustomEvent<ConsentState>(CONSENT_CHANGE_EVENT, { detail: state }));
  return state;
}

export function onConsentChange(cb: (state: ConsentState) => void): () => void {
  const handler = (e: Event) => cb((e as CustomEvent<ConsentState>).detail);
  window.addEventListener(CONSENT_CHANGE_EVENT, handler);
  return () => window.removeEventListener(CONSENT_CHANGE_EVENT, handler);
}

/** Registra um script opcional. Ele só roda se a categoria estiver autorizada. */
export function registerScript(category: OptionalCategory, start: () => void, stop: () => void): void {
  const entry: ScriptEntry = { category, start, stop, running: false };
  scripts.push(entry);
  const state = getConsent();
  if (state?.[category]) {
    entry.running = true;
    start();
  }
}

/** Categorias que têm pelo menos uma ferramenta registrada (as vazias não aparecem no painel). */
export function hasCategory(category: OptionalCategory): boolean {
  return scripts.some((s) => s.category === category);
}

function applyConsent(state: ConsentState) {
  for (const s of scripts) {
    const allowed = state[s.category];
    if (allowed && !s.running) {
      s.running = true;
      s.start();
    } else if (!allowed && s.running) {
      s.running = false;
      s.stop();
    }
  }
}

export function openPreferences(): void {
  window.dispatchEvent(new Event(OPEN_PREFERENCES_EVENT));
}
