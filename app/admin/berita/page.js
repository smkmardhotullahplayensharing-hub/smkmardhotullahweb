"use client";
import Kelola from "../../../components/Kelola";
export default function P() {
  return <Kelola tabel="berita" judul="Berita & Pengumuman" tampil="judul" urut="tanggal" awal={{ jenis: "Berita", tanggal: new Date().toISOString().slice(0, 10) }} fields={[{ k: "judul", label: "Judul", wajib: true }, { k: "jenis", label: "Jenis", type: "select", opsi: ["Berita", "Pengumuman"] }, { k: "tanggal", label: "Tanggal", type: "date" }, { k: "foto", label: "Foto (boleh kosong)", type: "foto" }, { k: "isi", label: "Isi (pisahkan paragraf dengan baris kosong)", type: "textarea", baris: 10 }]} />;
}
