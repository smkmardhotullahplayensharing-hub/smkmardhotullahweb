"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { sb } from "../../lib/db";
export default function AdminLayout({ children }) {
  const [ses, setSes] = useState(undefined); const [msg, setMsg] = useState("");
  useEffect(() => {
    if (!sb) return;
    sb.auth.getSession().then(({ data }) => setSes(data.session));
    const { data } = sb.auth.onAuthStateChange((_, s) => setSes(s));
    return () => data.subscription.unsubscribe();
  }, []);
  async function masuk(e) {
    e.preventDefault(); const v = new FormData(e.target);
    const { error } = await sb.auth.signInWithPassword({ email: v.get("email"), password: v.get("sandi") });
    setMsg(error ? "Email atau kata sandi salah." : "");
  }
  if (!sb) return <div className="wrap sec"><h1>Admin</h1><p>Supabase belum diatur. Isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY di Vercel.</p></div>;
  if (ses === undefined) return <div className="wrap sec">Memuat...</div>;
  if (!ses) return (<div className="wrap sec"><form className="f" onSubmit={masuk} style={{ maxWidth: 420 }}><h1>Masuk Admin</h1>
    <label>Email</label><input name="email" type="email" required autoComplete="username" />
    <label>Kata sandi</label><input name="sandi" type="password" required autoComplete="current-password" />
    <p><button className="btn">Masuk</button></p><p role="alert">{msg}</p></form></div>);
  return (<div className="wrap sec adm"><p className="row"><Link href="/admin">Menu Admin</Link><span><Link href="/">Lihat website</Link> <button className="btn kecil putih" onClick={() => sb.auth.signOut()}>Keluar</button></span></p>{children}</div>);
}
