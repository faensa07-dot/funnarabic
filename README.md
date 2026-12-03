# Lughati — Ruang Belajar Bahasa Arab

Lughati adalah aplikasi pembelajaran bahasa Arab untuk semua kalangan. Pengguna dapat langsung belajar sebagai tamu tanpa email atau password. Materi disimpan sebagai konten statis di aplikasi; progres latihan dapat disimpan lokal atau disinkronkan ke Supabase menggunakan Anonymous Auth.

## Isi aplikasi

- **40 materi dan 272 aktivitas latihan** pada bank konten awal.
- Mufradat: 12 tema, 96 pasangan kosakata bergambar/emoji.
- Nahwu: 10 materi, 70 soal pilihan ganda dan pembahasan.
- Shorof: 8 materi, 56 soal pilihan ganda dan pembahasan.
- Susun Kalimat: 10 materi, 50 latihan menyusun kata.
- Pencarian materi dan filter tingkat pemula, menengah, lanjutan.
- Latihan acak, skor otomatis, pembahasan, dan riwayat belajar.
- Audio pelafalan melalui Web Speech API browser (bergantung ketersediaan suara Arab di perangkat).
- Progress lokal dengan LocalStorage tanpa konfigurasi backend.
- Sinkronisasi cloud opsional menggunakan Supabase Anonymous Auth.
- PWA: dapat dipasang pada perangkat dan aset aplikasi dapat di-cache untuk akses offline setelah kunjungan pertama.
- Tampilan responsif untuk desktop, tablet, dan ponsel.

> Catatan akademik: bank soal merupakan materi awal untuk latihan mandiri. Sebelum digunakan sebagai kurikulum formal, contoh, harakat, istilah, dan pembahasannya perlu ditelaah pengajar bahasa Arab/ahli nahwu-shorof. Aset emoji merupakan placeholder visual dan dapat diganti dengan ilustrasi SVG/WebP berlisensi.

## Teknologi

- React 19 + TypeScript + Vite
- CSS responsif (Tailwind tersedia untuk pengembangan komponen berikutnya)
- Motion for React untuk transisi
- Lucide React untuk ikon
- Supabase Auth (anonymous) + PostgreSQL + Row Level Security
- Vite PWA plugin
- Vercel untuk hosting frontend

## 1. Menjalankan secara lokal

Persyaratan: Node.js 20.19+ atau 22.12+ dan npm.

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite. Tanpa konfigurasi Supabase, aplikasi tetap dapat digunakan dan progres tersimpan pada browser menggunakan LocalStorage.

## 2. Mengaktifkan backend Supabase (opsional)

1. Buat project di [Supabase](https://supabase.com/).
2. Di Supabase Dashboard, buka **Authentication → Providers** dan aktifkan **Anonymous Sign-Ins**.
3. Buka **SQL Editor**, lalu jalankan seluruh isi `supabase/schema.sql`.
4. Buka **Project Settings → API** (atau **Connect**) dan salin Project URL serta anon/public key.
5. Salin `.env.example` menjadi `.env.local`.
6. Isi variabel berikut:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

7. Jalankan ulang `npm run dev`.

Aplikasi membuat sesi anonim secara otomatis. Pengguna tidak diminta memasukkan email atau password. RLS membatasi setiap pengguna agar hanya dapat membaca dan menambahkan riwayat latihannya sendiri.

**Keamanan:** jangan pernah memasukkan `service_role` key ke frontend atau repository. Gunakan hanya anon/public key. File `.env.local` sudah dikecualikan oleh `.gitignore`.

### Batasan akun anonim

Sesi anonim terikat pada browser/perangkat. Jika data situs dihapus atau pengguna berganti perangkat, progres cloud dari identitas anonim lama tidak otomatis dapat dipulihkan. Fitur pemulihan/sinkronisasi lintas perangkat memerlukan metode identitas tambahan; versi ini sengaja tidak meminta email.

## 3. Deploy ke GitHub dan Vercel

1. Buat repository GitHub baru dan push seluruh isi folder proyek.
2. Di Vercel pilih **Add New → Project**, lalu impor repository tersebut.
3. Framework Preset: **Vite**.
4. Build Command: `npm run build`.
5. Output Directory: `dist`.
6. Jika menggunakan Supabase, tambahkan environment variables `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` pada Vercel Project Settings → Environment Variables.
7. Deploy. Setiap push ke branch produksi akan memicu deployment baru.

## 4. Struktur proyek

```text
src/
  data/lessons.ts       # 40 materi dan 272 aktivitas
  lib/supabase.ts       # Koneksi Supabase
  lib/progress.ts       # Penyimpanan progres cloud/lokal
  App.tsx               # Dashboard, modul, dan interaksi latihan
  index.css             # Sistem visual responsif
  main.tsx              # Entry point React
supabase/
  schema.sql            # Tabel progres, indeks, dan kebijakan RLS
public/
  icon.svg              # Ikon aplikasi
```

## 5. Catatan pengembangan

- Konten materi dibundel di `src/data/lessons.ts`; tidak memerlukan tabel materi atau panel admin.
- Supabase digunakan untuk autentikasi anonim dan penyimpanan progres, bukan untuk menyimpan jawaban rahasia. Karena aplikasi ini latihan mandiri, pemeriksaan jawaban dilakukan di browser.
- Ilustrasi kosakata masih menggunakan emoji sebagai placeholder; ganti dengan ilustrasi konsisten berformat SVG/WebP sebelum rilis publik.
- Kualitas suara text-to-speech Arab bergantung pada browser dan sistem operasi.
- Tambahkan pengujian unit, audit aksesibilitas, dan tinjauan ahli materi sebelum digunakan sebagai sumber ajar formal.
