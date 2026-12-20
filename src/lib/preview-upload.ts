import { supabase } from "@/integrations/supabase/client";

type ImagePrefix = "logos" | "banners" | "gallery";
type HtmlPrefix = "site" | "loja";

type UploadResponse = {
  path: string;
  publicUrl: string;
};

async function uploadPreviewFile(
  file: Blob,
  fileName: string,
  kind: "image" | "html",
  prefix: ImagePrefix | HtmlPrefix,
): Promise<UploadResponse> {
  const body = new FormData();
  body.append("kind", kind);
  body.append("prefix", prefix);
  body.append("file", file, fileName);

  const { data, error } = await supabase.functions.invoke<UploadResponse>("upload-preview-file", { body });

  if (error || !data?.path || !data.publicUrl) {
    throw new Error("Não foi possível enviar o arquivo da prévia.");
  }

  return data;
}

export async function uploadPreviewImage(file: File, prefix: ImagePrefix): Promise<string> {
  const result = await uploadPreviewFile(file, file.name, "image", prefix);
  return result.publicUrl;
}

export async function uploadPreviewHtml(html: string, prefix: HtmlPrefix): Promise<string> {
  const file = new Blob([html], { type: "text/html" });
  const result = await uploadPreviewFile(file, `${prefix}.html`, "html", prefix);
  return result.path;
}
