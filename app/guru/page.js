import Foto from "../../components/Foto";
import { getGuru } from "../../lib/db";
export const revalidate = 60;
export const metadata = { title: "Guru & Staf" };
export default async function Guru() {
  const guru = await getGuru();
  return (<section className="sec wrap"><h1>Guru & Staf</h1><div className="grid4">{guru.map((g, i) => (
    <div key={i}><Foto src={g.foto} label="Foto" /><b>{g.nama}</b><br /><small>{g.jabatan}{g.mapel && ` - ${g.mapel}`}</small></div>))}</div></section>);
}
