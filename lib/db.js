import { createClient } from "@supabase/supabase-js";
import * as d from "./data";
const u = process.env.NEXT_PUBLIC_SUPABASE_URL, k = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const sb = u && k ? createClient(u, k) : null;
async function ambil(t, urut, naik, contoh) {
  if (!sb) return contoh;
  const { data, error } = await sb.from(t).select("*").order(urut, { ascending: naik });
  return error ? contoh : data;
}
export const getGuru = () => ambil("guru", "urut", true, d.guru);
export const getGaleri = () => ambil("galeri", "id", false, d.album);
export const getBerita = () => ambil("berita", "tanggal", false, d.berita);
export async function getSekolah() {
  const s = d.sekolah;
  if (!sb) return s;
  const { data: r } = await sb.from("pengaturan").select("*").eq("id", 1).maybeSingle();
  if (!r) return s;
  const sosial = Object.fromEntries([["Instagram", r.instagram], ["Facebook", r.facebook], ["YouTube", r.youtube]].filter(([, v]) => v));
  const angka = [["Siswa", r.siswa], ["Guru & Staf", r.guru_staf], ["Ekstrakurikuler", r.ekskul], ["Prestasi", r.prestasi]];
  const misi = (r.misi || "").split("\n").map((x) => x.trim()).filter(Boolean);
  return { ...s, nama: r.nama || s.nama, alamat: r.alamat || s.alamat, telepon: r.telepon || s.telepon, wa: r.wa || s.wa,
    email: r.email || s.email, sambutan: r.sambutan || s.sambutan, visi: r.visi || s.visi, sejarah: r.sejarah || s.sejarah,
    peta: r.peta || s.peta, misi: misi.length ? misi : s.misi, sosial: Object.keys(sosial).length ? sosial : s.sosial,
    angka: angka.every(([, v]) => v == null) ? s.angka : angka.map(([n, v]) => [n, v ?? 0]) };
}
