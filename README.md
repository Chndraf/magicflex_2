# MagicFlex - Interactive CSS Flexbox Learning Game

<div align="center">

![MagicFlex Banner](public/images/tumbnail.png)

**Belajar CSS Flexbox dengan Cara yang Menyenangkan!**

*Game edukasi interaktif berbasis web untuk mempelajari CSS Flexbox melalui 25 misi progresif.*

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat&logo=vercel&logoColor=white)](https://vercel.com/)
[![Groq](https://img.shields.io/badge/Groq-F55036?style=flat&logoColor=white)](https://groq.com/)

[🎮 Demo](https://magicflex.my.id/) | [📚 Dokumentasi](#level-dan-materi) | [🚀 Instalasi](#instalasi) | [👥 Tim](#tim-pengembang)

</div>

---

## 📖 Daftar Isi

- [Tentang Proyek](#tentang-proyek)
- [Fitur Utama](#fitur-utama)
- [Tech Stack](#tech-stack)
- [Struktur File](#struktur-file)
- [Instalasi](#instalasi)
- [Cara Bermain](#cara-bermain)
- [Sistem Scoring](#sistem-scoring)
- [Integrasi Google Sheets](#integrasi-google-sheets)
- [AI Feedback (Groq)](#ai-feedback-groq)
- [Level & Materi](#level-dan-materi)
- [Konfigurasi](#konfigurasi)
- [Troubleshooting](#troubleshooting)
- [Tim Pengembang](#tim-pengembang)
- [Lisensi](#lisensi)

---
<a id="tentang-proyek"></a>
## 🎯 Tentang Proyek

**MagicFlex** adalah platform pembelajaran CSS Flexbox yang interaktif dan gamified. Siswa belajar dengan menyelesaikan 25 misi progresif, mendapat umpan balik secara langsung, progres tercatat otomatis ke Google Sheets, dan menerima saran belajar berbasis AI (Groq) di akhir permainan.

### 🌟 Keunggulan

- ✨ **Game-based Learning** - Belajar sambil bermain dengan misi menarik
- 🎨 **Visual Feedback** - Lihat hasil kode CSS secara langsung
- 📊 **Tracking Otomatis** - Data kemajuan tersimpan di Google Sheets
- 🤖 **AI Learning Advice** - Saran materi yang perlu dipelajari, dibuat oleh AI (Groq) berdasarkan hasil siswa
- ⏱️ **Timer System** - Batas waktu pengerjaan 30 menit
- 🌐 **Multilingual** - Antarmuka mendukung Bahasa Indonesia & English
- 📱 **Responsive Design** - Optimal di desktop dan mobile

---
<a id="fitur-utama"></a>
## 🚀 Fitur Utama

### 1. **Core Gameplay**
- 25 level progresif mengajarkan properti Flexbox
- Live code editor dengan validasi sintaks
- Visual rendering langsung dari kode CSS
- Progress tracking dengan indikator visual
- Progres dan draf kode tersimpan otomatis di `localStorage`
- Navigasi Previous/Next dan akses langsung ke level yang sudah terbuka

### 2. **Sistem Timer**
- Countdown **30 menit** per sesi permainan
- Timer desktop dan seluler menampilkan menit dan detik
- Waktu mulai disimpan di localStorage sehingga tetap akurat saat halaman di-refresh
- Saat waktu habis, game berakhir otomatis dan hasil dikirim ke spreadsheet

### 3. **Integrasi Google Sheets**
- **Live Sync**: Data dikirim otomatis selama gameplay
- **Auto-save**: Update saat level dikerjakan atau diselesaikan
- **Penanda Meninggalkan Permainan**: Siswa yang menutup halaman sebelum selesai tetap tercatat, dengan penanda khusus
- **Session ID**: Satu sesi permainan = satu baris di spreadsheet

### 4. **AI Feedback (Groq)**
- Saran pembelajaran dibuat otomatis saat popup hasil kuis terbuka
- Berisi materi Flexbox yang perlu dipelajari, berdasarkan soal yang sulit atau belum selesai
- Siswa yang sudah mahir (25 soal selesai, tiap soal 1-2 percobaan) mendapat ucapan selamat dan **Langkah Belajar Selanjutnya**, tanpa memanggil AI
- Kalimat pembuka dan daftar properti yang dikuasai dibuat oleh kode, jawaban AI divalidasi, sehingga isinya selalu sinkron dengan data siswa
- Endpoint Next.js `/api/groq` menggunakan API key di server
- Fallback otomatis antar model Groq dan cache hasil 24 jam
- Pesan error yang jelas jika API gagal

### 5. **Analisis Error**
- Parser CSS deteksi syntax error (titik dua / titik koma hilang)
- Deteksi typo nilai dan nama properti dengan algoritma Levenshtein
- Validasi properti Flexbox yang tidak diperlukan atau tidak dikenali
- Error modal dengan pesan dan petunjuk

### 6. **Progress Indicators**
- Visual dots grid untuk 25 level
- Status: Solved ✅, Current 🎯, Locked 🔒
- Klik navigasi ke level yang sudah dibuka

### 7. **Landing Page**
- Beranda, video tutorial (YouTube), materi interaktif per properti Flexbox, dan bagian Tentang Kami
- Handout PDF untuk diunduh (`public/images/Handout Magicflex Flexbox CSS.pdf`)
- Pemilih bahasa (ID/EN) yang diteruskan ke halaman game

### 8. **Fitur Tambahan**
- WhatsApp sharing skor akhir
- Reset game dengan konfirmasi
- Animasi papan permainan dan transisi saat jawaban benar
- Interactive CSS tooltips dengan contoh

---
<a id="tech-stack"></a>
## 🛠️ Tech Stack

### Frontend
- **React 19** - Komponen antarmuka dan state permainan
- **Next.js 16 App Router** - Halaman, routing, dan metadata
- **TypeScript** - Tipe data sesi, level, dan respons API
- **Tailwind CSS 3 dan CSS** - Tema, layout, dan animasi

### Fonts & Icons
- **Google Fonts**: Space Grotesk, Libre Caslon Text
- **Material Symbols Outlined** - Icon library

### Backend & Integrasi
- **Next.js Route Handlers di Vercel** - API pada runtime Node.js 24.x
- **Groq API** - AI feedback (`openai/gpt-oss-20b`, fallback `openai/gpt-oss-120b`)
- **Google Apps Script** - Backend penyimpanan ke spreadsheet
- **Google Sheets** - Pencatatan progres siswa

---
<a id="struktur-file"></a>
## 📁 Struktur File

```text
magicflex_2/
├── app/
│   ├── page.tsx               # Landing page, tutorial, materi, dan tim
│   ├── layout.tsx             # Layout, font, dan metadata
│   ├── game/
│   │   └── page.tsx           # Halaman permainan
│   └── api/
│       ├── groq/route.ts       # Endpoint saran pembelajaran
│       └── gemini/route.ts     # Endpoint kompatibilitas
├── components/
│   ├── landing*.tsx           # Komponen beranda dan materi
│   └── game/                 # Editor, papan, timer, dialog, dan hasil
├── lib/
│   ├── levels.ts             # Definisi 25 misi
│   ├── translations.ts       # Teks ID/EN dan logika saran AI
│   ├── docs.ts               # Referensi properti CSS
│   ├── css-answer.ts         # Parser dan validasi CSS
│   └── game-session.ts      # Sesi, skor, dan sinkronisasi Sheets
├── public/
│   ├── images/               # Gambar permainan, foto tim, dan handout PDF
│   ├── favicon.ico
│   ├── robots.txt
│   └── sitemap.xml
├── google-apps-script.js      # Backend Google Sheets
├── next.config.ts            # Redirect URL lama dan header HTTP
├── tailwind.config.cjs       # Tema Tailwind CSS
├── tsconfig.json             # Konfigurasi TypeScript
├── package.json              # Dependensi dan skrip npm
├── .env.example              # Contoh konfigurasi layanan
└── README.md
```

---

<a id="instalasi"></a>
## 💻 Instalasi

### Prasyarat

- Web browser modern (Chrome, Firefox, Edge, Safari)
- Node.js 24.x
- Akun Groq dan API key untuk saran AI (opsional). [Groq Console](https://console.groq.com/keys)
- Akun Google untuk menyiapkan spreadsheet sendiri (opsional)

### Setup Lokal

1. **Clone repository dan pasang dependensi**

   ```bash
   git clone https://github.com/Chndraf/magicflex_2.git
   cd magicflex_2
   npm ci
   ```

2. **Siapkan environment variable**

   Salin `.env.example` menjadi `.env.local`, lalu isi `GROQ_API_KEY` jika ingin mengaktifkan saran AI. Isi `NEXT_PUBLIC_GOOGLE_SCRIPT_URL=` untuk menjalankan tes lokal tanpa mengirim data ke Google Sheets.

3. **Jalankan Next.js**

   ```bash
   npm run dev
   ```

4. **Akses di browser**

   Buka [beranda](http://localhost:3000) atau [halaman permainan](http://localhost:3000/game).

Untuk memeriksa tipe dan menjalankan build produksi secara lokal, gunakan perintah berikut.

```bash
npm run typecheck
npm run build
npm start
```

### Deploy ke Vercel

1. Impor repository ke Vercel dan pilih preset **Next.js** serta Node.js 24.x.
2. Isi `GROQ_API_KEY` di **Settings > Environment Variables**. Isi `NEXT_PUBLIC_GOOGLE_SCRIPT_URL` jika memakai deployment Apps Script sendiri.
3. Deploy ulang setelah memperbarui variabel environment.

### Setup Google Sheets Integration

1. **Buat Google Spreadsheet baru**

2. **Isi header di baris 1** (script tidak membuat header otomatis):
   ```
   A: Timestamp | B: Nama | C: No Absen | D: Skor | E: Waktu Pengerjaan
   F-AD: Q1 ... Q25 (satu kolom per soal)
   AE: Session ID (kolom internal, boleh disembunyikan)
   ```

3. **Setup Apps Script**
   - Buka Extensions > Apps Script
   - Copy isi file `google-apps-script.js`
   - Paste ke editor Apps Script
   - Save project

4. **Deploy sebagai Web App**
   - Klik Deploy > New deployment
   - Type: Web app
   - Execute as: Me
   - Who has access: Anyone
   - Copy Web App URL

5. **Atur URL Web App**

   ```dotenv
   NEXT_PUBLIC_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT/exec
   ```

   Gunakan `.env.local` untuk pengembangan atau **Environment Variables** di Vercel. Jika variabel ini tidak disetel, aplikasi memakai deployment MagicFlex yang sudah ada. Gunakan nilai kosong untuk menonaktifkan sinkronisasi, lalu mulai ulang dev server atau build ulang.

> 🔄 Setelah memperbarui `google-apps-script.js`, salin kode ke editor Apps Script dan buat versi deployment baru melalui **Deploy > Manage deployments > Edit > New version**.

---
<a id="cara-bermain"></a>
## 🎮 Cara Bermain

### Alur Permainan

1. **🚀 Start Game**
   - Buka `/game` atau klik **Mulai Petualangan** di landing page
   - Masukkan Nama & No Absen
   - Timer **30 menit** dimulai

2. **📝 Solve Levels**
   - Baca instruksi di panel kiri
   - Tulis kode CSS di editor "Editor Buku Sihir"
   - Klik **Jalankan Sihir** untuk menguji kode
   - Lihat hasil visual di panel kanan

3. **✅ Validasi**
   - Jika bola mencapai portal ✨, klik **Soal Berikutnya** untuk lanjut
   - Jika salah: error analysis muncul ❌
   - Selesaikan soal saat ini untuk membuka soal berikutnya

4. **🏆 Finish**
   - Selesaikan 25 level atau tunggu waktu habis
   - Lihat hasil akhir dan saran belajar dari AI
   - Share ke WhatsApp (opsional)

### Tombol & Kontrol

| Tombol | Fungsi |
|--------|--------|
| **Jalankan Sihir** | Menguji kode CSS (dihitung sebagai 1 percobaan) |
| **‹ ›** | Kembali ke level sebelumnya atau validasi lalu maju ke level berikutnya |
| **Ctrl+Enter / Shift+Enter** | Validasi kode dan lanjut jika posisi bola cocok dengan portal |
| **Atur Ulang** | Menghapus kode di soal yang sedang dikerjakan (dengan konfirmasi) |
| **Mulai Permainan Baru** | Mulai ulang dari level 1 (dengan konfirmasi) |
| **Progress Dots** | Klik untuk pindah ke level yang sudah dibuka |
| **ID / EN** | Ganti bahasa antarmuka |

### Tips Bermain

- 💡 **Gunakan tooltip**: Klik nama properti di instruksi untuk melihat dokumentasi CSS dan memasukkan contoh nilai ke editor
- 💡 **Test berkala**: Klik Jalankan Sihir untuk melihat efek setiap perubahan
- 💡 **Baca error**: Error analysis memberikan petunjuk spesifik
- 💡 **Kelola waktu**: Kamu punya 30 menit untuk 25 soal, jangan terlalu lama di satu soal
- 💡 **Lanjutkan sesi** dengan membuka kembali halaman sebelum waktu habis. Draf, progres, dan waktu awal disimpan di browser.

---
<a id="sistem-scoring"></a>
## 📊 Sistem Scoring

### Perhitungan Skor

```javascript
const score = Math.round((levelSelesai / 25) * 100);
```

### Data yang Dicatat

**Per Siswa:**
- Nama
- No Absen (nomor numerik dinormalkan: `01`, `001`, dan `1` dianggap sama)
- Skor akhir (%)
- Waktu pengerjaan (maksimal 30 menit)
- Timestamp submission terakhir

**Per Level (Q1-Q25):**
- **Percobaan** dihitung setiap kali **Jalankan Sihir** ditekan. Validasi saat maju juga dihitung jika kode belum diuji atau sudah berubah.
- **Status**: Selesai atau Belum Selesai

### Performance Level

| Skor | Badge | Warna |
|------|-------|-------|
| ≥ 90% | 🌟 Luar Biasa! | Hijau |
| 80-89% | 🎯 Sangat Baik! | Biru |
| 70-79% | 👍 Baik! | Ungu |
| 60-69% | 📈 Cukup Baik! | Orange |
| < 60% | 💪 Tetap Semangat! | Merah |

---
<a id="integrasi-google-sheets"></a>
## 🔗 Integrasi Google Sheets

### Alur Data

```mermaid
flowchart LR
    A[Game MagicFlex] -->|Uji kode atau selesaikan level| B[syncProgress]
    A -->|Timer habis atau semua level selesai| B
    A -->|Keluar sebelum selesai| C[Tambahkan penanda meninggalkan permainan]
    A -->|Buka kembali setelah sesi kedaluwarsa| C
    C --> B
    B -->|POST| D[Google Apps Script]
    D -->|Perbarui atau buat baris berdasarkan sessionId| E[Google Sheets]
```

### Fungsi Backend (Apps Script)

#### **doPost(e)**
Menerima POST request dari frontend:

**Parameter:** `nama`, `absen`, `skor`, `waktuPengerjaan`, `detailJawaban` (JSON), `sessionId`

**Validasi:**
- Nama & No Absen wajib diisi
- Proteksi bug: data **ditolak** jika waktu pengerjaan > 30 menit
- `action=delete` tidak lagi menghapus apa pun (hanya dibalas sukses untuk kompatibilitas)

**Cara kerja baris:**
- Baris dicari berdasarkan `sessionId` (kolom AE). Jika ada, baris diperbarui. Jika tidak, baris baru dibuat.
- Kolom Waktu Pengerjaan berwarna merah jika mengandung penanda "siswa meninggalkan permainan"

### Business Rules

| Skenario | Data yang dikirim ke Spreadsheet |
|----------|---------------------|
| Timer habis (30:00 → 0:00) saat siswa aktif | Hasil akhir dikirim tanpa penanda |
| Semua 25 level selesai | Hasil akhir dikirim tanpa penanda |
| Siswa menutup/meninggalkan halaman sebelum selesai | Progres dikirim dengan penanda *(siswa meninggalkan permainan)* |
| Siswa membuka kembali sesi yang kedaluwarsa | Progres dikirim dengan penanda, lalu game direset |
| Bug sistem mengirim waktu > 30 menit | ❌ **DITOLAK** (proteksi) |

### Format Spreadsheet

```
| Timestamp        | Nama    | No Absen | Skor | Waktu Pengerjaan   | Q1                          | Q2                          | ... | Q25 |
|------------------|---------|----------|------|--------------------|-----------------------------|-----------------------------|-----|-----|
| 9/14/2026 08:30  | Chandra | 1        | 92   | 28 menit 15 detik  | 2 kali percobaan (Selesai)  | 1 kali percobaan (Selesai)  | ... | -   |
```

- Soal yang belum dicoba ditulis `-`
- Waktu ditulis mengikuti bahasa yang dipakai siswa (`28 menit 15 detik` atau `28 minute(s) 15 second(s)`)

**Warna Cell:**
- 🟢 Hijau (#d9ead3): Soal selesai
- 🔴 Merah (#f4cccc): Sudah dicoba tetapi belum selesai
- ⚪ Putih (#ffffff): Belum dikerjakan

---
<a id="ai-feedback-groq"></a>
## 🤖 AI Feedback (Groq)

Komponen ini dibuat otomatis ketika popup hasil kuis terbuka. Isinya bergantung pada hasil siswa:

| Kondisi siswa | Yang ditampilkan | Memanggil AI? |
|---------------|------------------|---------------|
| 25 soal selesai, tiap soal selesai dalam 1-2 percobaan | **Langkah Belajar Selanjutnya**: ucapan selamat, total dan rata-rata percobaan, lalu 3 langkah lanjut (`flex-grow`/`flex-shrink`/`flex-basis`, CSS Grid, layout responsif) | Tidak |
| Ada materi yang perlu diulang atau belum dikerjakan | **Saran Pembelajaran AI**: pembuka dari kode + materi dari AI | Ya |
| Belum selesai, tetapi soal tersisa hanya memakai properti yang sudah dikuasai | Pembuka + ajakan menyelesaikan soal tersisa | Tidak |

Batas "lancar" memakai konstanta `HARD_TRIES = 3` di `lib/translations.ts`. Soal yang selesai dalam 3 percobaan atau lebih dianggap perlu diulang.

**Alur saran AI:**

1. `summarizeQuizForAI()` (`lib/translations.ts`) merangkum hasil siswa: soal sulit, soal belum dicoba, properti yang sudah dikuasai, dan properti yang perlu dipelajari. Dua daftar terakhir tidak pernah beririsan
2. Kalimat pembuka (jumlah soal selesai dan properti yang dikuasai) dibuat oleh kode, bukan AI
3. Prompt (Bahasa Indonesia atau English, sesuai bahasa aktif) dikirim ke `POST /api/groq`. AI hanya menulis butir materi dan ringkasan
4. Route handler memanggil Groq Chat Completions dengan model `openai/gpt-oss-20b`. Jika gagal, otomatis mencoba `openai/gpt-oss-120b`
5. `sanitizeAIBody()` memvalidasi jawaban AI: butir untuk properti di luar daftar dibuang, materi yang tidak dibahas diisi dari `FLEX_NOTES`, dan ringkasan yang menyebut properti di luar daftar atau mengklaim penguasaan diganti kalimat tetap
6. Hasil disimpan di `localStorage` selama 24 jam memakai ID sesi, bahasa, skor, dan jumlah jawaban benar

Respons memakai gaya bahan ajar formal. Prompt meminta jawaban di bawah 180 kata dengan contoh CSS sebaris.

**Environment variable:**

| Nama | Keterangan |
|------|------------|
| `GROQ_API_KEY` | API key untuk `/api/groq`. Isi di `.env.local` atau Environment Variables Vercel. |
| `GEMINI_API_KEY` | API key opsional untuk endpoint kompatibilitas `/api/gemini`. |

> API key hanya dipakai pada route handler di server.

---

<a id="level-dan-materi"></a>
## 📚 Level & Materi

### 25 Level Progresif

#### **Levels 1-4: `justify-content`**
Konsep: Perataan horizontal (main axis)
- Level 1: `flex-end`
- Level 2: `center`
- Level 3: `space-around`
- Level 4: `space-between`

#### **Levels 5-7: `align-items`**
Konsep: Perataan vertikal (cross axis)
- Level 5: `flex-end`
- Level 6-7: Kombinasi dengan `justify-content`

#### **Levels 8-13: `flex-direction`**
Konsep: Arah sumbu utama dan perubahan perilaku axis
- Level 8: `row-reverse`
- Level 9: `column`
- Level 10-13: Kombinasi dengan `justify-content` dan `align-items` (termasuk `row-reverse` dan `column-reverse`)

#### **Levels 14-17: `order` & `align-self`**
Konsep: Manipulasi individual item
- Level 14-15: `order`
- Level 16: `align-self`
- Level 17: `align-self` dikombinasikan dengan `order`

#### **Levels 18-20: `flex-wrap` & `flex-flow`**
Konsep: Multi-line layouts
- Level 18: `wrap`
- Level 19: `column` + `wrap`
- Level 20: `flex-flow` shorthand

#### **Levels 21-24: `align-content`**
Konsep: Spacing untuk multi-line
- Level 21-22: `flex-start` dan `flex-end`
- Level 23-24: Kombinasi kompleks dengan `column-reverse` dan `wrap-reverse`

#### **Level 25: Final Exam**
Konsep: Challenge gabungan semua properti (`flex-direction`, `flex-wrap`, `align-content`, `justify-content`, `align-items`)

### Dokumentasi CSS (`lib/docs.ts`)

Tooltips interaktif untuk:
- `align-content`
- `align-items`
- `align-self`
- `flex-direction`
- `flex-flow`
- `flex-wrap`
- `justify-content`
- `order`

Klik nama properti di instruksi level untuk membuka tooltip.

---
<a id="konfigurasi"></a>
## ⚙️ Konfigurasi

### Durasi Timer

Samakan nilai durasi frontend dan Apps Script jika batas waktu diubah.

```typescript
// lib/game-session.ts
export const duration = 30 * 60;
```

```javascript
// google-apps-script.js
var GAME_DURATION_SECONDS = 30 * 60;
```

Perbarui teks batas waktu di `lib/translations.ts`, lalu buat versi deployment Apps Script yang baru. Timer desktop dan seluler memakai durasi dari frontend.

### Tailwind Theme (`tailwind.config.cjs`)

Contoh token warna yang digunakan di game dan beranda.

```javascript
colors: {
  primary: "#cebdff",
  "primary-container": "#7d4efa",
  secondary: "#ffdf9e",
  "secondary-container": "#fabd00",
  "surface-dim": "#181210",
  "surface-bright": "#3f3835",
}
```

Kelas `font-body-md` memakai Space Grotesk, sedangkan `font-headline-lg` memakai Libre Caslon Text.

### Multilingual (`lib/translations.ts`)

**Bahasa Tersedia:**
- English (`en`)
- Bahasa Indonesia (`id`)

**Cara Ganti Bahasa:**
- Klik tombol **ID / EN** di header, atau buka `/game#en` atau `/game#id`
- Pilihan bahasa disimpan di localStorage (`language`)

Instruksi Indonesia disimpan di `lib/levels.ts` dan terjemahan Inggris di `lib/translations.ts`.

### Routing dan Header (`next.config.ts`)

- Redirect permanen dari `/index.html` ke `/` dan dari `/game.html` ke `/game`
- Security headers: `X-Content-Type-Options`, `X-Frame-Options: DENY`, `X-XSS-Protection`
- `public/robots.txt` memblokir crawler dari `/api/`

---

<a id="troubleshooting"></a>
## 🐛 Troubleshooting

### Server Lokal Gagal Dijalankan

Gunakan Node.js 24.x, jalankan `npm ci` dari folder proyek, lalu jalankan `npm run dev`. Untuk memeriksa build produksi, gunakan `npm run build`.

### Saran AI Tidak Muncul / Error

**Checklist:**
1. ✅ `GROQ_API_KEY` sudah diisi di `.env.local` atau Environment Variables Vercel?
2. ✅ Aplikasi sudah dijalankan dengan `npm run dev`, `npm start` setelah build, atau melalui deployment Next.js?
3. ✅ Setelah menambah environment variable di Vercel, sudah redeploy?
4. ✅ Cek **Vercel Function Logs** untuk pesan error dari Groq (misalnya limit atau model tidak tersedia)

### Data Tidak Tersimpan ke Spreadsheet

**Checklist:**
1. ✅ Apps Script sudah di-deploy sebagai Web App?
2. ✅ URL `NEXT_PUBLIC_GOOGLE_SCRIPT_URL` sudah benar dan dev server atau build sudah diperbarui?
3. ✅ Permission "Anyone" di deployment settings?
4. ✅ Apps Script sudah diperbarui ke versi terbaru (batas 30 menit)? Versi lama menolak data jika waktu > 60 detik
5. ✅ Cek browser console untuk error fetch

Untuk memeriksa ID sesi aktif dari konsol browser, gunakan ekspresi berikut.

```javascript
JSON.parse(localStorage.getItem("magicflex.session") || "null")?.id
```

### Timer Tidak Sesuai

Timer dihitung dari waktu mulai sesi yang tersimpan. Reload sebelum waktu habis memulihkan sesi dan menampilkan waktu yang tersisa. Jika ingin memulai sesi baru, gunakan **Mulai Permainan Baru** dan konfirmasi reset.

### Level Tidak Bisa Dibuka

Selesaikan level sebelumnya untuk membuka level berikutnya. Klik angka pada progress grid untuk kembali ke level yang sudah terbuka.

---

<a id="tim-pengembang"></a>
## 👥 Tim Pengembang

<table>
  <tr>
    <td align="center">
      <img src="public/images/candra.jpg" width="100px" alt="Candra Febriyanto"/><br/>
      <b>Candra Febriyanto</b><br/>
    </td>
    <td align="center">
      <img src="public/images/ima.jpg" width="100px" alt="Ima Umiatul Chusnah"/><br/>
      <b>Ima Umiatul Chusnah</b><br/>
    </td>
    <td align="center">
      <img src="public/images/icha.jpg" width="100px" alt="Hanydhar Rose Manicha"/><br/>
      <b>Hanydhar Rose Manicha</b><br/>
    </td>
    <td align="center">
      <img src="public/images/anike.jpg" width="100px" alt="Maridho Anike Putri"/><br/>
      <b>Maridho Anike Putri</b><br/>
    </td>
  </tr>
</table>

---
<a id="lisensi"></a>
## 📄 Lisensi

Project ini dibuat untuk tujuan edukasi.

---

## 🙏 Acknowledgments

- **React dan Next.js** - Komponen dan framework aplikasi
- **Tailwind CSS** - Utility-first CSS framework
- **Google Fonts** - Space Grotesk & Libre Caslon Text
- **Material Design 3** - Color system inspiration
- **Flexbox Froggy** - Gameplay concept inspiration
- **Groq** - Inferensi AI untuk saran pembelajaran
- **Vercel** - Hosting & Serverless Functions

---

## 📞 Kontak

Untuk pertanyaan, saran, atau bug report, silakan buka [WhatsApp Developer](https://wa.me/+6287769006246).

---

<div align="center">

**Made with 💜 by MagicFlex Team**

⭐ Star project ini jika bermanfaat!

</div>
