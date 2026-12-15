import { sekolah as s } from "../../lib/data";
export const metadata = { title: "Profil Sekolah" };
export default function Profil() {
  return (<section className="sec wrap isi"><h1>Profil Sekolah</h1>
    <h2>Visi</h2><p>{s.visi}</p>
    <h2>Misi</h2><ul>{s.misi.map(m => <li key={m}>{m}</li>)}</ul>
    <h2>Sejarah</h2><p>{s.sejarah}</p></section>);
}
