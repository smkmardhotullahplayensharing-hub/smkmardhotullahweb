"use client";
import Kelola from "../../../components/Kelola";
export default function P() {
  return <Kelola tabel="guru" judul="Guru & Staf" tampil="nama" urut="urut" naik awal={{ urut: 0 }} fields={[{ k: "nama", label: "Nama", wajib: true }, { k: "jabatan", label: "Jabatan" }, { k: "mapel", label: "Mata pelajaran" }, { k: "urut", label: "Nomor urut (kecil tampil dulu)", type: "number" }, { k: "foto", label: "Foto", type: "foto" }]} />;
}
