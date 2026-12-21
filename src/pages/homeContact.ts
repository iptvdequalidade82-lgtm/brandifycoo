import { whatsappUrl } from "@/lib/whatsapp";

/** Compatibilidade: a home usa wa() e generalContact; tudo passa pelo helper central. */
export const wa = (keyOrText: string) => whatsappUrl(keyOrText);
export const generalContact = whatsappUrl("geral");
