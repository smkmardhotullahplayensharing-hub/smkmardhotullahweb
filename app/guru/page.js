import { guru } from "../../lib/data";
export const metadata = { title: "Guru & Staf" };
export default function Guru() {
  return (<section className="sec wrap"><h1>Guru & Staf</h1><div className="grid4">{guru.map((g, i) => (
    <div key={i}><div className="ph">Foto</div><b>{g.nama}</b><br /><small>{g.jabatan}{g.mapel && ` - ${g.mapel}`}</small></div>))}</div></section>);
}
