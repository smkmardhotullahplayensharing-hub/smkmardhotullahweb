import { album } from "../../lib/data";
export const metadata = { title: "Galeri" };
export default function Galeri() {
  return (<section className="sec wrap"><h1>Galeri Kegiatan</h1><div className="grid4">{album.map(a => (
    <div key={a.id}><div className="ph">{a.judul}</div><b>{a.judul}</b><br /><small>{a.jumlah} foto</small></div>))}</div></section>);
}
