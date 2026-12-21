import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "npm:@supabase/supabase-js@2.95.3";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3.25.76";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_HTML_BYTES = 2 * 1024 * 1024;
const MAX_REQUEST_BYTES = 6 * 1024 * 1024;

const imageTypes: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/svg+xml": "svg",
  "image/avif": "avif",
};

const uploadSchema = z.object({
  kind: z.enum(["image", "html"]),
  prefix: z.enum(["logos", "banners", "gallery", "site", "loja"]),
  file: z.instanceof(File),
}).superRefine(({ kind, prefix, file }, ctx) => {
  if (file.size === 0) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["file"], message: "O arquivo está vazio." });
  }

  if (kind === "image") {
    if (!["logos", "banners", "gallery"].includes(prefix)) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["prefix"], message: "Pasta de imagem inválida." });
    }
    if (!imageTypes[file.type]) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["file"], message: "Formato de imagem não permitido." });
    }
    if (file.size > MAX_IMAGE_BYTES) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["file"], message: "A imagem deve ter no máximo 5 MB." });
    }
  } else {
    if (!["site", "loja"].includes(prefix)) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["prefix"], message: "Tipo de prévia inválido." });
    }
    if (file.type !== "text/html") {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["file"], message: "A prévia deve ser um arquivo HTML." });
    }
    if (file.size > MAX_HTML_BYTES) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["file"], message: "A prévia deve ter no máximo 2 MB." });
    }
  }
});

function jsonResponse(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return false;

  try {
    const { hostname, protocol } = new URL(origin);
    if (protocol !== "https:" && hostname !== "localhost" && hostname !== "127.0.0.1") return false;

    return hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname === "brandifycoo.com.br" ||
      hostname === "www.brandifycoo.com.br" ||
      hostname === "lovable.app" ||
      hostname.endsWith(".lovable.app");
  } catch {
    return false;
  }
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return jsonResponse({ error: "Método não permitido." }, 405);
  }

  if (!isAllowedOrigin(req.headers.get("origin"))) {
    return jsonResponse({ error: "Origem não autorizada." }, 403);
  }

  const contentLength = Number(req.headers.get("content-length") || 0);
  if (contentLength > MAX_REQUEST_BYTES) {
    return jsonResponse({ error: "O envio excede o limite permitido." }, 413);
  }

  try {
    const formData = await req.formData();
    const parsed = uploadSchema.safeParse({
      kind: formData.get("kind"),
      prefix: formData.get("prefix"),
      file: formData.get("file"),
    });

    if (!parsed.success) {
      return jsonResponse({ error: "Dados inválidos.", fields: parsed.error.flatten() }, 400);
    }

    const { kind, prefix, file } = parsed.data;
    let bucket: string;
    let path: string;

    if (kind === "image") {
      const extension = imageTypes[file.type];
      bucket = "preview-assets";
      path = `${prefix}/${crypto.randomUUID()}.${extension}`;
    } else {
      const html = await file.text();
      if (!/^\s*(?:<!doctype\s+html|<html[\s>])/i.test(html)) {
        return jsonResponse({ error: "O conteúdo da prévia não é um documento HTML válido." }, 400);
      }

      bucket = "site-previews";
      path = `previews/${prefix === "loja" ? "loja-" : ""}${crypto.randomUUID()}.html`;
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !serviceRoleKey) {
      console.error("upload-preview-file: storage is not configured");
      return jsonResponse({ error: "O envio de arquivos não está configurado." }, 503);
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    const { error: uploadError } = await supabase.storage.from(bucket).upload(path, file, {
      contentType: file.type,
      cacheControl: "3600",
      upsert: false,
    });

    if (uploadError) {
      console.error("upload-preview-file: upload failed", uploadError.message);
      return jsonResponse({ error: "Não foi possível enviar o arquivo." }, 500);
    }

    const { data } = supabase.storage.from(bucket).getPublicUrl(path);
    return jsonResponse({ path, publicUrl: data.publicUrl });
  } catch (error) {
    console.error("upload-preview-file: unexpected error", error);
    return jsonResponse({ error: "Não foi possível processar o envio." }, 400);
  }
});
