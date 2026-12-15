import { sekolah as s } from "../../lib/data";
export const metadata = { title: "Kontak" };
export default function Kontak() {
  return (<section className="sec wrap isi"><h1>Kontak</h1>
    <p><b>Alamat:</b> {s.alamat}<br /><b>Telepon:</b> {s.telepon}<br /><b>Email:</b> {s.email}</p>
    <p><a className="btn" href={`https://wa.me/${s.wa}`} target="_blank" rel="noreferrer">Chat WhatsApp</a></p>
    <iframe className="peta" src={s.peta} title="Peta lokasi sekolah" loading="lazy" /></section>);
}
