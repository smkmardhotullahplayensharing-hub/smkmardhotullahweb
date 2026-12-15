import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import Header from "../components/Header";
import { getSekolah } from "../lib/db";
const font = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "600", "800"] });
export const metadata = { title: "Website Sekolah" };
export const revalidate = 60;
export const viewport = { width: "device-width", initialScale: 1 };
export default async function RootLayout({ children }) {
  const s = await getSekolah();
  return (
    <html lang="id"><body className={font.className}>
      <Header nama={s.nama} telepon={s.telepon} alamat={s.alamat} />
      <main>{children}</main>
      <footer className="foot"><div className="wrap grid3">
        <div><b>{s.nama}</b><p>{s.alamat}</p></div>
        <div><b>Kontak</b><p>{s.telepon}<br />{s.email}</p></div>
        <div><b>Ikuti Kami</b><p>{Object.entries(s.sosial).map(([n, u]) => <a key={n} href={u} target="_blank" rel="noreferrer">{n}</a>)}</p></div>
      </div><p className="copy">© {new Date().getFullYear()} {s.nama}</p></footer>
      <a className="wa" href={`https://wa.me/${s.wa}`} target="_blank" rel="noreferrer" aria-label="Chat WhatsApp">WA</a>
    </body></html>
  );
}
