# MagicFlex

MagicFlex adalah game edukasi CSS Flexbox dengan 25 misi, materi interaktif, dan antarmuka Bahasa Indonesia dan English.

## Menjalankan proyek

Gunakan Node.js 24.x.

```powershell
npm ci
npm run dev
```

Buka `http://localhost:3000` untuk beranda atau `http://localhost:3000/game` untuk bermain. Tautan lama `/index.html` dan `/game.html` tetap mengarah ke halaman yang sesuai.

```powershell
npm run typecheck
npm run build
npm start
```

## Struktur

- `app/` berisi halaman Next.js App Router, metadata, dan route handlers AI.
- `components/` berisi komponen React untuk beranda, materi, editor, papan permainan, dan hasil.
- `lib/` berisi definisi level, terjemahan, penyimpanan sesi, dan integrasi.
- `public/` berisi gambar, handout PDF, robots.txt, dan sitemap.
- `google-apps-script.js` berisi backend Apps Script untuk spreadsheet.

## Permainan

Masukkan nama dan nomor absen untuk memulai sesi 30 menit. Tulis deklarasi CSS di editor dan klik **Jalankan Sihir** untuk melihat posisi bola. Selesaikan misi untuk membuka misi berikutnya. **Ctrl+Enter** atau **Shift+Enter** menjalankan validasi dan lanjut jika posisi bola cocok dengan portal.

Progres, draf, pilihan bahasa, dan ID sesi disimpan di browser. Jika halaman dimuat ulang sebelum waktu habis, waktu tersisa dihitung dari waktu mulai. Skor akhir merupakan persentase misi yang selesai. Hasil memuat rincian untuk 25 misi, saran belajar, dan tautan berbagi WhatsApp.

Materi mencakup `justify-content`, `align-items`, `flex-direction`, `order`, `align-self`, `flex-wrap`, `flex-flow`, dan `align-content`. Klik nama properti di instruksi untuk melihat contoh nilai dan memasukkannya ke editor.

## Groq dan Gemini

Salin `.env.example` menjadi `.env.local`, lalu isi `GROQ_API_KEY` untuk mengaktifkan saran belajar. Game memanggil `POST /api/groq`, yang mencoba `openai/gpt-oss-20b` lalu `openai/gpt-oss-120b`. Jika seluruh misi diselesaikan dalam satu atau dua percobaan per misi, komponen hasil langsung menampilkan langkah belajar lanjutan. Respons AI yang berhasil disimpan selama 24 jam per sesi dan bahasa.

Endpoint lama `POST /api/gemini` tersedia untuk integrasi yang masih menggunakannya dan membutuhkan `GEMINI_API_KEY`. Kedua kunci dipakai di server.

## Google Sheets

Deploy `google-apps-script.js` sebagai Web App milik spreadsheet. Spreadsheet menggunakan kolom A–E untuk timestamp, nama, absen, skor, dan durasi, kolom F–AD untuk Q1–Q25, dan kolom AE untuk ID sesi. Apps Script memperbarui baris yang memiliki ID sesi yang sama.

Isi `NEXT_PUBLIC_GOOGLE_SCRIPT_URL` untuk memakai deployment lain. Tanpa variabel tersebut aplikasi menggunakan deployment proyek lama. Untuk tes lokal tanpa menulis ke spreadsheet, isi `NEXT_PUBLIC_GOOGLE_SCRIPT_URL=` di `.env.local` sebelum menjalankan build atau dev server. Perubahan URL memerlukan build ulang.

## Vercel

Pilih preset **Next.js** dengan Node.js 24.x dan atur variabel environment yang diperlukan di pengaturan proyek. URL aplikasi tetap `/`, `/game`, `/api/groq`, dan `/api/gemini`.

## Tim

Candra Febriyanto, Ima Umiatul Chusnah, Hanydhar Rose Manicha, dan Maridho Anike Putri.
