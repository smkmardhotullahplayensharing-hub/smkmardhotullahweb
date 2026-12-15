-- Jalankan di Supabase: menu SQL Editor > New query > tempel > Run
create table pengaturan(id int primary key default 1, nama text, alamat text, telepon text, wa text, email text, sambutan text, visi text, misi text, sejarah text, instagram text, facebook text, youtube text, peta text, siswa int, guru_staf int, ekskul int, prestasi int);
create table berita(id bigint generated always as identity primary key, slug text unique not null, jenis text default 'Berita', judul text not null, isi text, foto text, tanggal date default current_date);
create table guru(id bigint generated always as identity primary key, nama text not null, jabatan text, mapel text, foto text, urut int default 0);
create table galeri(id bigint generated always as identity primary key, judul text, album text, foto text not null, created_at timestamptz default now());
insert into pengaturan(id) values (1);
do $$ declare t text; begin
  foreach t in array array['pengaturan','berita','guru','galeri'] loop
    execute format('alter table %I enable row level security', t);
    execute format('create policy baca on %I for select using (true)', t);
    execute format('create policy tulis on %I for all to authenticated using (true) with check (true)', t);
  end loop; end $$;
insert into storage.buckets(id,name,public) values('foto','foto',true);
create policy "foto baca" on storage.objects for select using (bucket_id='foto');
create policy "foto tulis" on storage.objects for all to authenticated using (bucket_id='foto') with check (bucket_id='foto');
