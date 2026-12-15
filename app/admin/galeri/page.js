"use client";
import Kelola from "../../../components/Kelola";
export default function P() {
  return <Kelola tabel="galeri" judul="Galeri Foto" tampil="judul" fields={[{ k: "judul", label: "Nama kegiatan" }, { k: "foto", label: "Pilih foto (boleh banyak sekaligus)", type: "foto", multi: true }]} />;
}
