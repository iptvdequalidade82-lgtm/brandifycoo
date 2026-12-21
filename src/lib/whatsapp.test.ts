import { afterEach, describe, expect, it, vi } from "vitest";
import { CONSENT_STORAGE_KEY, POLICY_VERSION } from "@/lib/consent";
import { installWhatsAppTracking, whatsappPlain, whatsappUrl } from "@/lib/whatsapp";

function consent(marketing: boolean) {
  localStorage.setItem(
    CONSENT_STORAGE_KEY,
    JSON.stringify({ id: "t", version: POLICY_VERSION, at: new Date().toISOString(), necessary: true, analytics: false, marketing, method: "custom" }),
  );
}

function clickWhatsApp(href = whatsappUrl("start")) {
  const a = document.createElement("a");
  a.href = href;
  a.dataset.wa = "pacote-start";
  a.addEventListener("click", (e) => e.preventDefault());
  document.body.appendChild(a);
  a.click();
  a.remove();
}

describe("whatsapp", () => {
  afterEach(() => {
    localStorage.clear();
    delete window.fbq;
  });

  it("monta o link oficial com mensagem codificada", () => {
    expect(whatsappUrl("base")).toBe("https://wa.me/5543991065129?text=" + encodeURIComponent("Oi! Quero saber da Brandify Base."));
    expect(whatsappUrl("Texto livre")).toBe("https://wa.me/5543991065129?text=Texto%20livre");
  });

  it("dispara Contact só com aceite de Marketing e Pixel carregado", () => {
    installWhatsAppTracking();
    const fbq = vi.fn();

    clickWhatsApp(); // sem aceite e sem Pixel
    window.fbq = fbq;
    clickWhatsApp(); // Pixel presente, mas sem aceite
    consent(false);
    clickWhatsApp(); // recusou Marketing
    expect(fbq).not.toHaveBeenCalled();

    consent(true);
    clickWhatsApp();
    expect(fbq).toHaveBeenCalledWith("track", "Contact", { content_name: "pacote-start" });

    fbq.mockClear();
    clickWhatsApp("https://wa.me/5511999999999?text=oi"); // outro número: não conta
    expect(fbq).not.toHaveBeenCalled();
    clickWhatsApp(whatsappPlain);
    expect(fbq).toHaveBeenCalledTimes(1);
  });

  it("não cria script nem cookie", () => {
    installWhatsAppTracking();
    consent(true);
    clickWhatsApp();
    expect(document.querySelector("script[src*='facebook']")).toBeNull();
    expect(document.cookie).toBe("");
  });
});
