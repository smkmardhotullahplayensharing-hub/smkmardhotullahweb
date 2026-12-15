# Web Sekolah (tahap 1 + 2)
1. Buat proyek di supabase.com, buka SQL Editor, tempel isi `supabase.sql`, tekan Run.
2. Menu Authentication > Users > Add user: buat email dan kata sandi operator (centang Auto Confirm).
3. Menu Project Settings > API: salin Project URL dan anon key.
4. Coba di komputer: salin `.env.example` jadi `.env.local`, isi dua nilai tadi, lalu `npm install` dan `npm run dev`.
5. Admin ada di http://localhost:3000/admin
6. Di Vercel: Settings > Environment Variables, isi dua nilai yang sama, lalu Redeploy.
