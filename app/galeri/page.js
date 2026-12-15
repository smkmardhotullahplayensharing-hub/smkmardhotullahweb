import Foto from "../../components/Foto";
import { getGaleri } from "../../lib/db";
export const revalidate = 60;
export const metadata = { title: "Galeri" };
export default async function Galeri() {
  const galeri = await getGaleri();
  return (<section className="sec wrap"><h1>Galeri Kegiatan</h1><div className="grid4">{galeri.map((a) => (
    <div key={a.id}><Foto src={a.foto} label={a.judul} /><small>{a.judul}</small></div>))}</div></section>);
}
