import Link from "next/link";
import { getBerita } from "../../lib/db";
import { tgl } from "../../lib/data";
export const revalidate = 60;
export const metadata = { title: "Berita & Pengumuman" };
export default async function Berita() {
  const berita = await getBerita();
  return (<section className="sec wrap"><h1>Berita & Pengumuman</h1><div className="grid3">{berita.map((b) => (
    <Link key={b.slug} href={`/berita/${b.slug}`} className="kartu"><span className={`tag ${b.jenis === "Berita" ? "berita" : ""}`}>{b.jenis}</span>
      <h3>{b.judul}</h3><small>{tgl(b.tanggal)}</small></Link>))}</div></section>);
}
