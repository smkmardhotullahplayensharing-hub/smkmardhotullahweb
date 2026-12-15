import Link from "next/link";
const m = [["/admin/berita", "Berita & Pengumuman"], ["/admin/galeri", "Galeri Foto"], ["/admin/guru", "Guru & Staf"], ["/admin/pengaturan", "Profil & Pengaturan Sekolah"]];
export default function Admin() {
  return (<div><h1>Menu Admin</h1><div className="grid3">{m.map(([h, t]) => <Link key={h} href={h} className="kartu"><b>{t}</b></Link>)}</div></div>);
}
