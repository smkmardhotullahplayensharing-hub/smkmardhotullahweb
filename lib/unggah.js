import { sb } from "./db";
// Kecilkan foto (maks 1280px) lalu unggah ke penyimpanan Supabase
export async function unggah(file) {
  const b = await createImageBitmap(file), k = Math.min(1, 1280 / Math.max(b.width, b.height));
  const c = document.createElement("canvas"); c.width = Math.round(b.width * k); c.height = Math.round(b.height * k);
  c.getContext("2d").drawImage(b, 0, 0, c.width, c.height);
  const blob = await new Promise((r) => c.toBlob(r, "image/jpeg", 0.8));
  const nama = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}.jpg`;
  const { error } = await sb.storage.from("foto").upload(nama, blob, { contentType: "image/jpeg" });
  if (error) throw error;
  return sb.storage.from("foto").getPublicUrl(nama).data.publicUrl;
}
