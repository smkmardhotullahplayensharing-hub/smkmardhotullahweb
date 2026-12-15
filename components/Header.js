"use client";
import Link from "next/link";
import { useState } from "react";
const menu = [["/", "Beranda"], ["/profil", "Profil"], ["/guru", "Guru & Staf"], ["/galeri", "Galeri"], ["/berita", "Berita"], ["/kontak", "Kontak"]];
export default function Header({ nama, telepon, alamat }) {
  const [buka, setBuka] = useState(false);
  return (
    <header className="head">
      <div className="topbar"><span>{alamat}</span><span>{telepon}</span></div>
      <nav className="nav wrap">
        <Link href="/" className="logo">{nama}</Link>
        <button className="burger" aria-label="Buka menu" aria-expanded={buka} onClick={() => setBuka(!buka)}>{buka ? "✕" : "☰"}</button>
        <ul className={buka ? "menu open" : "menu"}>
          {menu.map(([h, t]) => <li key={h}><Link href={h} onClick={() => setBuka(false)}>{t}</Link></li>)}
          <li><Link className="btn" href="/kontak" onClick={() => setBuka(false)}>Hubungi Kami</Link></li>
        </ul>
      </nav>
    </header>
  );
}
