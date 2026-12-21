/**
 * Links de WhatsApp da Brandify em um lugar só.
 * Formato oficial do clique para conversar: https://wa.me/<número>?text=<mensagem codificada>
 * (número completo com DDI e DDD, só dígitos). Fonte: faq.whatsapp.com/5913398998672934
 */
import { getConsent } from "@/lib/consent";

export const WHATSAPP_NUMBER = "5543991065129";
export const WHATSAPP_DISPLAY = "+55 43 99106-5129";

/** Mensagem pronta por seção. Curta, no tom da marca, sem promessa. */
export const WHATSAPP_MESSAGES = {
  geral: "Oi! Conheci a Brandify pelo site e quero conversar sobre um projeto.",
  hero: "Oi! Quero começar um projeto com a Brandify.",
  start: "Oi! Quero uma proposta do Brandify Start (lead page).",
  business: "Oi! Quero uma proposta do Brandify Business (site institucional).",
  store: "Oi! Quero uma proposta do Brandify Store (loja virtual).",
  base: "Oi! Quero saber da Brandify Base.",
  portfolio: "Oi! Vi os trabalhos no site da Brandify e quero conversar sobre o meu projeto.",
  faq: "Oi! Li as perguntas no site da Brandify e quero pedir uma proposta.",
  contato: "Oi! Quero começar meu projeto com a Brandify.",
  links: "Oi! Vim pelo Instagram da Brandify.",
  rodape: "Oi! Conheci a Brandify pelo site e quero conversar sobre um projeto.",
} as const;

export type WhatsAppKey = keyof typeof WHATSAPP_MESSAGES;

/** Monta o link do WhatsApp com mensagem pronta (chave da seção ou texto livre). */
export function whatsappUrl(keyOrText: WhatsAppKey | string = "geral"): string {
  const text = keyOrText in WHATSAPP_MESSAGES ? WHATSAPP_MESSAGES[keyOrText as WhatsAppKey] : keyOrText;
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
}

/** Link sem mensagem (para páginas legais e rodapé de contato). */
export const whatsappPlain = "https://wa.me/" + WHATSAPP_NUMBER;

/** Só conta link para o WhatsApp da própria Brandify (links do admin para clientes ficam de fora). */
function isBrandifyWhatsApp(href: string | null): boolean {
  return !!href && (href === whatsappPlain || href.startsWith(whatsappPlain + "?"));
}

/**
 * Evento padrão "Contact" do Meta Pixel no clique para o WhatsApp.
 * Só dispara se a categoria Marketing foi aceita E o Pixel já foi carregado por esse aceite.
 * Não carrega nada, não cria cookie e não envia texto da mensagem nem dado pessoal.
 */
export function trackWhatsAppContact(section?: string): void {
  if (typeof window === "undefined") return;
  if (!getConsent()?.marketing) return;
  if (typeof window.fbq !== "function") return;
  try {
    if (section) window.fbq("track", "Contact", { content_name: section });
    else window.fbq("track", "Contact");
  } catch {
    /* falha silenciosa: medir nunca atrapalha o contato */
  }
}

let installed = false;

/**
 * Um único ouvinte de clique para todos os links de WhatsApp do site.
 * A seção vem de data-wa="<chave>" no link (opcional) ou da rota atual.
 */
export function installWhatsAppTracking(): void {
  if (installed || typeof document === "undefined") return;
  installed = true;
  document.addEventListener(
    "click",
    (event) => {
      const target = event.target as Element | null;
      const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || !isBrandifyWhatsApp(link.getAttribute("href"))) return;
      if (window.location.pathname.startsWith("/admin")) return;
      const section = link.dataset.wa || window.location.pathname || "/";
      trackWhatsAppContact(section);
    },
    { capture: true, passive: true },
  );
}
