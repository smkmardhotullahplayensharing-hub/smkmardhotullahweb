import Link from "next/link";
import Foto from "../components/Foto";
import { getSekolah, getBerita, getGuru, getGaleri } from "../lib/db";
import { tgl } from "../lib/data";
export const revalidate = 60;
export default async function Beranda() {
  const [s, berita, guru, galeri] = await Promise.all([getSekolah(), getBerita(), getGuru(), getGaleri()]);
  return (<>
    <section className="hero"><div className="wrap">
      <h1>Mewujudkan Generasi <em>Cerdas</em> dan Berakhlak</h1><p>{s.sambutan}</p>
      <Link className="btn" href="/profil">Profil Sekolah</Link><Link className="btn putih" href="/berita">Lihat Berita</Link>
    </div></section>
    <div className="wrap kartu4">{s.keunggulan.map(([j, k], i) => (
      <div className="kartu" key={j}><span className="no">0{i + 1}</span><b>{j}</b><small>{k}</small></div>))}</div>
    <section className="sec wrap grid3" style={{ alignItems: "center" }}><Foto label="Foto sekolah" />
      <div style={{ gridColumn: "span 2" }}><h2>Tentang Sekolah Kami</h2><p>{s.sejarah}</p><Link className="btn" href="/profil">Selengkapnya</Link></div></section>
    <section className="pita"><div className="wrap grid4">{s.angka.map(([n, v]) => <div key={n}><b>{v}</b>{n}</div>)}</div></section>
    <section className="sec wrap"><h2>Guru & Staf</h2><div className="grid4">{guru.slice(0, 4).map((g, i) => (
      <div key={i}><Foto src={g.foto} label="Foto" /><b>{g.nama}</b><br /><small>{g.jabatan} {g.mapel}</small></div>))}</div>
      <p><Link className="btn" href="/guru">Lihat semua</Link></p></section>
    <section className="sec alt"><div className="wrap"><h2>Galeri Kegiatan</h2><div className="grid4">{galeri.slice(0, 4).map((a) => (
      <Link key={a.id} href="/galeri"><Foto src={a.foto} label={a.judul} /></Link>))}</div></div></section>
    <section className="sec wrap"><h2>Berita & Pengumuman</h2><div className="grid3">{berita.slice(0, 3).map((b) => (
      <Link key={b.slug} href={`/berita/${b.slug}`} className="kartu"><span className={`tag ${b.jenis === "Berita" ? "berita" : ""}`}>{b.jenis}</span>
        <h3>{b.judul}</h3><small>{tgl(b.tanggal)}</small></Link>))}</div></section>
  </>);
}
