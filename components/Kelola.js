"use client";
import { useEffect, useState, useCallback } from "react";
import { sb } from "../lib/db";
import { unggah } from "../lib/unggah";
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) + "-" + Math.random().toString(36).slice(2, 6);
export default function Kelola({ tabel, judul, tampil, urut = "id", naik = false, fields, awal = {}, single }) {
  const [rows, setRows] = useState([]); const [f, setF] = useState(single ? {} : null);
  const [msg, setMsg] = useState(""); const [sibuk, setSibuk] = useState(false);
  const muat = useCallback(async () => {
    if (single) { const { data } = await sb.from(tabel).select("*").eq("id", 1).maybeSingle(); setF(data || {}); return; }
    const { data } = await sb.from(tabel).select("*").order(urut, { ascending: naik }); setRows(data || []);
  }, [tabel, urut, naik, single]);
  useEffect(() => { muat(); }, [muat]);
  const ubah = (k, v) => setF((o) => ({ ...o, [k]: v }));
  async function pilihFoto(k, files, multi) {
    setSibuk(true); setMsg("Mengunggah foto, mohon tunggu...");
    try { const u = []; for (const x of files) u.push(await unggah(x)); ubah(k, multi ? u : u[0]); setMsg(`${u.length} foto siap. Tekan Simpan.`); }
    catch (e) { setMsg("Gagal unggah foto: " + e.message); }
    setSibuk(false);
  }
  async function simpan(e) {
    e.preventDefault(); setSibuk(true); setMsg("Menyimpan...");
    const { id, created_at, ...mentah } = f;
    const isi = Object.fromEntries(Object.entries(mentah).map(([k, v]) => [k, v === "" ? null : v]));
    const multi = fields.find((x) => x.multi); let r;
    if (single) r = await sb.from(tabel).upsert({ id: 1, ...isi });
    else if (id) r = await sb.from(tabel).update(isi).eq("id", id);
    else if (multi) {
      const { [multi.k]: list = [], ...sisa } = isi;
      r = list.length ? await sb.from(tabel).insert(list.map((u) => ({ ...sisa, [multi.k]: u }))) : { error: { message: "pilih foto dulu" } };
    } else r = await sb.from(tabel).insert(tabel === "berita" ? { ...isi, slug: slug(isi.judul || "berita") } : isi);
    setSibuk(false);
    if (r.error) return setMsg("Gagal: " + r.error.message);
    setMsg("Tersimpan ✓"); if (!single) setF(null); muat();
  }
  async function hapus(r) {
    if (!window.confirm(`Hapus "${r[tampil]}"? Ini tidak bisa dibatalkan.`)) return;
    await sb.from(tabel).delete().eq("id", r.id); setMsg("Terhapus"); muat();
  }
  if (f) return (
    <form className="f" onSubmit={simpan}><h1>{single ? judul : f.id ? "Ubah" : "Tambah"}</h1>
      {fields.map((x) => (<div key={x.k}><label>{x.label}</label>
        {x.type === "textarea" ? <textarea rows={x.baris || 5} value={f[x.k] ?? ""} onChange={(e) => ubah(x.k, e.target.value)} />
        : x.type === "select" ? <select value={f[x.k] ?? x.opsi[0]} onChange={(e) => ubah(x.k, e.target.value)}>{x.opsi.map((o) => <option key={o}>{o}</option>)}</select>
        : x.type === "foto" ? <><input type="file" accept="image/*" multiple={x.multi && !f.id} onChange={(e) => pilihFoto(x.k, [...e.target.files], x.multi && !f.id)} />
            {typeof f[x.k] === "string" && f[x.k] && <img src={f[x.k]} alt="" style={{ maxWidth: 160, borderRadius: 12, marginTop: 8 }} />}</>
        : <input type={x.type || "text"} required={x.wajib} value={f[x.k] ?? ""} onChange={(e) => ubah(x.k, e.target.value)} />}</div>))}
      <p><button className="btn" disabled={sibuk}>Simpan</button>{!single && <button type="button" className="btn putih" onClick={() => { setF(null); setMsg(""); }}> Batal</button>}</p>
      <p role="status">{msg}</p></form>);
  return (<div><h1>{judul}</h1><button className="btn" onClick={() => { setF({ ...awal }); setMsg(""); }}>+ Tambah</button><p role="status">{msg}</p>
    {rows.map((r) => (<div className="row" key={r.id}><span>{r[tampil] || "(tanpa judul)"}</span>
      <span><button className="btn kecil putih" onClick={() => setF(r)}>Ubah</button> <button className="btn kecil merah" onClick={() => hapus(r)}>Hapus</button></span></div>))}
    {!rows.length && <p>Belum ada data. Tekan tombol Tambah.</p>}</div>);
}
