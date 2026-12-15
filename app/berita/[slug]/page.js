import { notFound } from "next/navigation";
import Link from "next/link";
import Foto from "../../../components/Foto";
import { getBerita } from "../../../lib/db";
import { tgl } from "../../../lib/data";
export const revalidate = 60;
export default async function Baca({ params }) {
  const b = (await getBerita()).find((x) => x.slug === params.slug);
  if (!b) notFound();
  return (<article className="sec wrap isi"><span className="tag">{b.jenis}</span><h1>{b.judul}</h1><small>{tgl(b.tanggal)}</small>
    {b.foto && <Foto src={b.foto} label={b.judul} />}
    {(b.isi || "").split("\n\n").map((p, i) => <p key={i}>{p}</p>)}<Link className="btn" href="/berita">Kembali ke berita</Link></article>);
}
