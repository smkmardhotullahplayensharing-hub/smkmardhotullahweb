// DATA CONTOH - nanti diganti data dari Supabase (tahap 2)
export const sekolah = {
  nama: "SMP Contoh Nusantara", singkat: "SMP Nusantara",
  alamat: "Jl. Pendidikan No. 1, Desa Contoh, Kab. Contoh", telepon: "0812-3456-7890",
  wa: "6281234567890", email: "info@smpcontoh.sch.id",
  sosial: { Instagram: "https://instagram.com/", Facebook: "https://facebook.com/", YouTube: "https://youtube.com/" },
  peta: "https://www.google.com/maps?q=-7.8,110.4&output=embed",
  sambutan: "Selamat datang di website resmi kami. Kami berkomitmen mendidik siswa agar cerdas, berakhlak, dan siap menghadapi masa depan.",
  visi: "Terwujudnya generasi cerdas, berakhlak mulia, dan berprestasi.",
  misi: ["Menyelenggarakan pembelajaran yang aktif dan menyenangkan.", "Menanamkan akhlak dan karakter yang baik.", "Mengembangkan bakat siswa lewat ekstrakurikuler.", "Menjalin kerja sama dengan orang tua dan masyarakat."],
  sejarah: "Sekolah kami berdiri pada tahun 2000 dari sebuah ruang kelas sederhana. Kini kami terus berkembang bersama siswa, guru, dan masyarakat sekitar.",
  berdiri: 2000,
  angka: [["Siswa", 420], ["Guru & Staf", 32], ["Ekstrakurikuler", 12], ["Prestasi", 58]],
  keunggulan: [["Guru Berpengalaman", "Pengajar yang sabar dan peduli."], ["Perpustakaan Nyaman", "Ribuan buku untuk dipinjam."], ["Ekstrakurikuler Beragam", "Pramuka, futsal, seni, dan lainnya."], ["Biaya Terjangkau", "Pendidikan bermutu untuk semua."]],
};
export const guru = [
  { nama: "Nama Kepala Sekolah, S.Pd.", jabatan: "Kepala Sekolah", mapel: "" },
  { nama: "Nama Guru, S.Pd.", jabatan: "Guru", mapel: "Matematika" },
  { nama: "Nama Guru, S.Pd.", jabatan: "Guru", mapel: "Bahasa Indonesia" },
  { nama: "Nama Staf", jabatan: "Tata Usaha", mapel: "" },
];
export const album = [
  { id: 1, judul: "Upacara Bendera", jumlah: 12 }, { id: 2, judul: "Pramuka", jumlah: 20 },
  { id: 3, judul: "Lomba 17 Agustus", jumlah: 15 }, { id: 4, judul: "Wisata Edukasi", jumlah: 9 },
];
export const berita = [
  { slug: "penerimaan-siswa-baru", jenis: "Pengumuman", judul: "Penerimaan Siswa Baru Dibuka", tanggal: "2026-12-10", isi: "Pendaftaran siswa baru dibuka mulai bulan depan.\n\nInformasi lengkap dapat ditanyakan ke bagian Tata Usaha." },
  { slug: "juara-lomba-pidato", jenis: "Berita", judul: "Siswa Kami Juara Lomba Pidato", tanggal: "2026-12-05", isi: "Selamat kepada siswa kami yang meraih juara pada lomba pidato tingkat kabupaten." },
  { slug: "libur-semester", jenis: "Pengumuman", judul: "Jadwal Libur Semester", tanggal: "2026-12-01", isi: "Libur semester dimulai setelah pembagian rapor." },
];
export const tgl = (d) => new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
