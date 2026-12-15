import { notFound } from "next/navigation";
import Link from "next/link";
import { berita, tgl } from "../../../lib/data";
export default function Baca({ params }) {
  const b = berita.find(x => x.slug === params.slug);
  if (!b) notFound();
  return (<article className="sec wrap isi"><span className="tag">{b.jenis}</span><h1>{b.judul}</h1><small>{tgl(b.tanggal)}</small>
    {b.isi.split("\n\n").map((p, i) => <p key={i}>{p}</p>)}<Link className="btn" href="/berita">Kembali ke berita</Link></article>);
}
