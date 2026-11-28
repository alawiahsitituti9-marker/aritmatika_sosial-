# 🛒 UntungCerdas: Game Pembelajaran Persentase Untung dan Rugi

UntungCerdas adalah aplikasi/game pembelajaran matematika berbasis **Python**.
Siswa berperan sebagai pedagang dan menyelesaikan soal-soal untung dan rugi
**tahap demi tahap**.

- **Model pembelajaran:** *Rigorous Mathematical Thinking* (RMT), Kinard & Kozulin.
- **Kecerdasan buatan:** tutor AI **Google Gemini** yang berperan sebagai *mediator* RMT.

## ▶️ Mainkan Langsung di Browser

👉 **https://alawiahsitituti9-marker.github.io/aritmatika_sosial-/**

Bisa dibuka di laptop maupun HP tanpa instalasi apa pun. Pembukaan pertama memerlukan
sekitar 5–20 detik untuk memuat Python di browser.

### 📲 Instal sebagai Aplikasi (Android, iPhone, Laptop)

UntungCerdas bisa **dipasang seperti aplikasi**: ada ikon di layar utama, terbuka layar penuh
tanpa tampilan browser, dan **tetap bisa dipakai offline** setelah dibuka sekali (fitur AI tetap
butuh internet).

| Perangkat | Cara memasang |
|---|---|
| **Android (Chrome)** | Buka link, lalu ketuk tombol **📲 Instal Aplikasi** di menu. Bisa juga lewat menu **⋮ → Instal aplikasi / Tambahkan ke layar utama**. |
| **iPhone/iPad (Safari)** | Buka link, ketuk **Bagikan** (kotak dengan panah), lalu pilih **Tambahkan ke Layar Utama**. |
| **Laptop (Chrome/Edge)** | Buka link, lalu klik tombol **📲 Instal Aplikasi** atau ikon instal ⊕ di ujung kanan kolom alamat. |

Setelah terpasang, buka **UntungCerdas** dari ikon di layar utama atau menu Start.
Aplikasi otomatis memakai versi terbaru dari GitHub setiap kali dibuka saat ada internet.

Aplikasi tersedia dalam 2 versi yang memakai kode Python yang sama
(`soal.py`, `permainan.py`, `materi.py`):
- **Versi web** (`index.html`): kode Python dijalankan di browser memakai [Pyodide](https://pyodide.org).
- **Versi desktop** (`main.py`): memakai Tkinter, dijalankan dengan `python main.py`.

---

## 🖼️ Tampilan Aplikasi

### 1. Menu Utama
![Menu utama](gambar/1-menu.png)

### 2. Orientasi Misi (MLE: Intensionalitas, Makna, Analisis Tugas)
![Orientasi misi](gambar/2-orientasi.png)

### 3. Jawaban Salah: Mediasi lalu Uji Ulang (Asesmen Dinamis)
Setiap tahap menampilkan fase kognitif, operasi mental, dan alat psikologisnya. Jika salah, kunci
belum ditampilkan. Siswa mendapat pertanyaan mediasi lalu boleh mencoba lagi.
![Mediasi](gambar/3-mediasi.png)

### 4. Soal Isian Angka dengan Mediasi Bertingkat
![Soal isian angka](gambar/4-isian.png)

### 5. Refleksi & Transendensi di Akhir Misi
![Refleksi](gambar/5-refleksi.png)

### 6. Hasil Akhir dan Profil Fungsi Kognitif RMT
![Hasil akhir](gambar/6-hasil.png)

### 7. Materi (termasuk "Cara Belajar: Model RMT")
![Materi](gambar/7-materi.png)
---

## 🧠 Model Pembelajaran: Rigorous Mathematical Thinking (RMT)

RMT (Kinard & Kozulin) memadukan teori sosiokultural **Vygotsky** (alat psikologis, konsep ilmiah,
*Learning Activity*) dan teori **Feuerstein** (*Mediated Learning Experience*, fungsi kognitif,
asesmen dinamis). Berikut cara aplikasi menerapkannya:

| Unsur RMT (ringkasan buku) | Penerapan di aplikasi |
|---|---|
| **MLE: Intensionalitas & Resiprositas** | Setiap misi dibuka dengan layar **Orientasi**: tujuan belajar ditampilkan, lalu siswa merespons dengan "Saya Siap". |
| **MLE: Makna** | Bagian "Mengapa Ini Penting?" di layar Orientasi. |
| **MLE: Transendensi** | Di akhir misi ditampilkan **prinsip umum** yang berlaku di luar soal (misalnya "persen DARI APA?"). |
| **Konsep sehari-hari ke konsep ilmiah** | Bagian "Dari Konsep Sehari-hari ke Konsep Matematika" di setiap misi. |
| **Learning Activity: Analisis Tugas, Perencanaan, Refleksi** | Orientasi berisi analisis tugas (diketahui/ditanya/rencana), tahapan berisi perencanaan sistematis, dan setiap misi ditutup dengan **refleksi metakognisi**. |
| **Fungsi kognitif Input, Elaborasi, Output** | Setiap tahap diberi label fase, beserta **operasi mental** dan **fungsi kognitif** yang dilatih. |
| **Alat psikologis matematika** | Setiap tahap menyebut alat berpikirnya: tabel, rumus, simbol %, garis bilangan, skema bagian–keseluruhan, bahasa matematika. |
| **Mediated questioning** | Tombol **🧭 Mediasi** memberi pertanyaan terpimpin bertingkat tanpa membocorkan jawaban. |
| **Asesmen dinamis / LPAD (Uji, Mediasi, Uji ulang)** | Jika jawaban pertama salah, kunci **tidak** langsung ditampilkan. Siswa dimediasi lalu boleh **mencoba lagi sekali**. Skor resmi tetap dari percobaan pertama (sesuai kisi-kisi), sedangkan hasil uji ulang dicatat sebagai **potensi belajar**. |
| **Diagnostik fase kognitif** | Hasil akhir menampilkan **Profil Fungsi Kognitif** (Input, Elaborasi, Output), fase terlemah, dan rekomendasi latihannya. |

Alur setiap misi:

```
Orientasi (MLE) → Tahap 1…6 [Input → Elaborasi → Output] → Refleksi & Transendensi
                    └─ salah? → Mediasi → Uji ulang → Pembahasan
```

---

## 🤖 Kecerdasan AI (Google Gemini)

Aplikasi memakai **Google Gemini** sebagai tutor matematika yang menerapkan model **RMT**.
Tutor ini **bukan sekadar chatbot**: ia membimbing, tidak langsung memberi jawaban.

| Fitur AI | Kegunaan |
|---|---|
| **💬 Asisten Belajar (Tanya Tutor)** | Percakapan bolak-balik dengan tutor. Tersedia dari menu (pertanyaan umum) dan dari layar soal (tutor memahami misi & tahap yang sedang dikerjakan). |
| **🤖 Mediator AI** | Pertanyaan terpimpin sesuai fase kognitif tahap itu, tanpa menyebut jawaban. |
| **🤖 Diagnosis AI** | Setelah menjawab: diagnosis fase kesulitan (Input, Elaborasi, atau Output) dan miskonsepsinya. |
| **🤖 Tanggapan Refleksi** | Menanggapi refleksi metakognisi siswa di akhir misi. |

### Kemampuan Asisten Belajar (Tanya Tutor)
1. Memahami pertanyaan siswa (bertanya balik jika belum jelas).
2. Mengidentifikasi kesulitan belajar dan fasenya (Input, Elaborasi, atau Output).
3. Memberi petunjuk **bertahap**, dari yang paling ringan.
4. Membantu memahami konsep persentase untung dan rugi.
5. Membimbing **pemilihan rumus** lewat pertanyaan.
6. **Memeriksa langkah perhitungan** siswa dan menunjukkan langkah pertama yang keliru.
7. Memberi **umpan balik** yang spesifik atas kesalahan.
8. Mengajak siswa **menjelaskan alasan** jawabannya.
9. Memberi **pertanyaan refleksi**.
10. Memberi **pembahasan lengkap** setelah siswa menjawab tahap itu (sebelumnya jawaban akhir tidak diberikan).

Tersedia juga tombol pertanyaan cepat: *"Aku bingung mulai dari mana"*, *"Rumus apa yang harus kupakai?"*,
*"Tolong periksa langkah hitunganku"*, *"Jelaskan konsepnya dengan contoh"*.

### Arsitektur: API key aman di server

```
Siswa (web / aplikasi terinstal)          Supabase Edge Function            Google Gemini
┌────────────────────────────┐  percakapan ┌─────────────────────────┐  API key  ┌──────────────┐
│ index.html + Python        │ ──────────▶ │ tutor-gemini            │ ────────▶ │ gemini-flash │
│ (TIDAK ada API key)        │ ◀────────── │ GEMINI_API_KEY = Secret │ ◀──────── │              │
└────────────────────────────┘    jawaban  └─────────────────────────┘           └──────────────┘
```

- API key Gemini disimpan sebagai **Supabase Secret**, tidak ada di frontend maupun di GitHub.
- Siswa dan dosen **tidak perlu memasukkan API key apa pun**.
- Fungsi server menangani: coba ulang saat Gemini sibuk (503), pindah ke model cadangan saat kuota habis (429),
  respons kosong, dan galat koneksi.
- Perlindungan dari penyalahgunaan: hanya alamat web yang diizinkan (*origin*) yang bisa memakai fungsi,
  batas 12 pertanyaan per menit per pengguna, batas panjang pesan dan jawaban, serta instruksi server yang
  membatasi AI hanya untuk pembelajaran matematika.

---

## 🔐 Konfigurasi Tutor AI (Supabase + Gemini)

> Panduan ini **tidak** memuat nilai rahasia apa pun. Jangan pernah menulis API key di file proyek.

### Langkah 1: Buat API key Gemini (gratis)
1. Buka https://aistudio.google.com/apikey dan masuk dengan akun Google.
2. Klik **Create API key**, lalu salin key-nya (diawali `AIza…`). Simpan sementara, **jangan** dibagikan.

### Langkah 2: Buat project Supabase (gratis)
1. Buka https://supabase.com, klik **Start your project**, lalu masuk (bisa memakai akun GitHub).
2. Klik **New project**, beri nama (misalnya `untungcerdas`), isi password database, pilih region terdekat
   (misalnya *Southeast Asia (Singapore)*), lalu klik **Create new project**.

### Langkah 3: Simpan API key sebagai Secret
Di dasbor project: **Edge Functions → Secrets** (atau *Project Settings → Edge Functions*), lalu tambahkan:

| Name | Value |
|---|---|
| `GEMINI_API_KEY` | *(tempel API key Gemini dari Langkah 1)* |

Secret opsional: `GEMINI_MODEL` (bawaan `gemini-flash-latest`), `GEMINI_CADANGAN`
(bawaan `gemini-flash-lite-latest`), `ALLOWED_ORIGINS` (daftar alamat web yang diizinkan, dipisah koma).

### Langkah 4: Deploy Edge Function `tutor-gemini`
**Cara A, lewat dasbor (tanpa instal apa pun):**
1. **Edge Functions → Deploy a new function → Via Editor**.
2. Beri nama fungsi persis: `tutor-gemini`.
3. Hapus contoh kode, lalu tempel seluruh isi file
   [`supabase/functions/tutor-gemini/index.ts`](supabase/functions/tutor-gemini/index.ts).
4. Klik **Deploy function**.
5. Buka pengaturan fungsi, lalu **matikan "Enforce JWT verification"** (Verify JWT = off), karena fungsi
   dipanggil dari halaman web statis. Perlindungan sudah ada di dalam fungsi.

**Cara B, lewat Supabase CLI:**
```bash
supabase login
supabase link --project-ref <ID-PROJECT-ANDA>
supabase secrets set GEMINI_API_KEY=<API-KEY-ANDA>
supabase functions deploy tutor-gemini      # verify_jwt=false sudah diatur di supabase/config.toml
```

### Langkah 5: Hubungkan aplikasi ke fungsi
URL fungsi berbentuk `https://<ID-PROJECT>.supabase.co/functions/v1/tutor-gemini`. URL ini **bukan rahasia**.
- **Versi web:** isi `urlTutor` di file [`konfigurasi.js`](konfigurasi.js), lalu unggah ke GitHub.
- **Versi desktop:** buka **⚙️ Pengaturan AI**, lalu isi **URL server tutor**. Bisa juga lewat variabel
  lingkungan `UNTUNGCERDAS_URL_TUTOR`.

### Langkah 6: Uji
Di aplikasi web, klik **🔌 Status Tutor AI**. Jika muncul **✔ Tutor AI siap!**, konfigurasi berhasil.

> **Alternatif versi desktop tanpa Supabase:** isi API key Gemini lokal di ⚙️ Pengaturan AI atau lewat
> variabel lingkungan `GEMINI_API_KEY`. Key disimpan di `config_ai.json`, yang sudah masuk `.gitignore`
> sehingga tidak ikut terunggah ke GitHub.

### Penanganan kesalahan
| Situasi | Pesan untuk siswa |
|---|---|
| Gemini sibuk (500/502/503/504) | Dicoba ulang otomatis 2×, lalu pindah ke model cadangan. Jika tetap sibuk: "Server Gemini sedang sibuk…" |
| Kuota gratis habis (429) | Pindah ke model cadangan. Jika tetap habis: "Batas kuota gratis Gemini tercapai…" |
| Terlalu banyak pertanyaan | "Terlalu banyak pertanyaan dalam satu menit…" |
| Respons kosong | "AI tidak memberi jawaban. Coba kirim sekali lagi." |
| API key di server salah/kosong | Pesan untuk guru/pengelola agar memeriksa Secret `GEMINI_API_KEY` |
| Offline / tanpa internet | "Kamu sedang offline. Fitur AI butuh internet…" (fitur lain tetap berjalan) |

---

## 📋 Langkah-langkah

### A. Langkah Menjalankan Aplikasi

**Versi web:** cukup buka link https://alawiahsitituti9-marker.github.io/aritmatika_sosial-/

**Versi desktop:**

1. **Install Python**
   - Unduh Python 3.10 atau versi yang lebih baru di https://www.python.org/downloads/
   - Saat instalasi di Windows, centang **"Add Python to PATH"**.
2. **Unduh kode aplikasi**
   - Cara 1: klik tombol hijau **Code → Download ZIP** di halaman ini, lalu ekstrak.
   - Cara 2: gunakan git:
     ```bash
     git clone https://github.com/alawiahsitituti9-marker/aritmatika_sosial-.git
     ```
3. **Buka folder aplikasi** di VS Code (**File → Open Folder**).
4. **Buka terminal** di VS Code (**Terminal → New Terminal**).
5. **Jalankan aplikasi**:
   ```bash
   python main.py
   ```
6. Jendela game **UntungCerdas** akan terbuka.

> Tidak perlu install library tambahan karena Tkinter sudah termasuk dalam Python.

### B. Langkah Bermain

1. Tulis **nama pemain** di menu utama.
2. Pilih mode permainan:
   - **📝 Soal Kisi-kisi**: 4 soal utama.
   - **🎲 Latihan Soal Acak**: soal baru dengan angka acak untuk latihan.
3. Baca layar **Orientasi**: tujuan, makna, dan analisis tugas. Lalu klik **Saya Siap — Mulai Misi**.
4. Kerjakan **tahap demi tahap** di panel kanan. Perhatikan label fase kognitif (Input, Elaborasi, atau Output):
   - Tahap perhitungan: isi jawaban berupa angka, misalnya `30000` atau `30.000`.
   - Tahap identifikasi, model, atau kesimpulan: pilih jawaban A, B, C, atau D.
   - Butuh bantuan? Klik **🧭 Mediasi** atau **🤖 Mediator AI**.
5. Klik **Periksa Jawaban** (atau tekan Enter).
   - Jika benar, pembahasan langsung muncul.
   - Jika salah, ikuti mediasi lalu klik **🔁 Coba Lagi**, atau pilih **Lihat Pembahasan**.
6. Di akhir misi, isi **Refleksi** dan baca **Transendensi** (prinsip umum).
7. Lihat **hasil akhir**: nilai, predikat, bintang tiap indikator, **profil fungsi kognitif**, dan skor setelah mediasi.
8. Gunakan **💬 Tanya Tutor** kapan saja untuk bertanya kepada tutor AI, serta menu **📖 Pelajari Materi** (termasuk "Cara Belajar: Model RMT") dan **🏆 Papan Skor**.

### C. Langkah Pembuatan Aplikasi

1. **Menentukan materi dan tujuan**: persentase untung dan rugi dengan 4 indikator literasi matematika.
2. **Merancang soal dan tahapan penyelesaian**: setiap soal dipecah menjadi 5–6 tahap, dan tiap tahap diberi skor.
3. **Menerapkan model RMT** berdasarkan ringkasan buku Kinard & Kozulin: orientasi MLE, fase kognitif, mediasi bertingkat, asesmen dinamis, refleksi, dan transendensi (`rmt.py`).
4. **Menambahkan kecerdasan AI Google Gemini** sebagai mediator RMT (`ai_tutor.py`).
5. **Menulis kode** dengan Python di VS Code, dibantu Claude Code:
   - logika soal (`soal.py`)
   - logika permainan, penilaian, dan uji ulang (`permainan.py`)
   - tampilan desktop (`main.py`) dan web (`index.html`, `web_api.py`)
   - materi dan papan skor (`materi.py`, `skor.py`)
6. **Menguji aplikasi** dengan unit test (`tests/`) dan mencoba memainkannya langsung.
7. **Mengunggah ke GitHub** menggunakan git, lalu menerbitkan versi web dengan GitHub Pages.

---

## 🗂️ Struktur Aplikasi

### Struktur Folder

```
aritmatika_sosial-/
├── index.html         # Versi web: tampilan game di browser
├── web_api.py         # Versi web: penghubung tampilan web dengan logika Python
├── konfigurasi.js     # Versi web: URL server tutor (publik, bukan rahasia)
├── manifest.webmanifest # Identitas aplikasi terinstal (nama, ikon, warna)
├── sw.js              # Service worker: instalasi & mode offline
├── ikon/              # Ikon aplikasi (192, 512, maskable, Apple)
├── main.py            # Versi desktop: tampilan game (GUI Tkinter)
├── soal.py            # Bank soal: 4 misi, tahapan, kunci jawaban, pembahasan
├── rmt.py             # Model RMT: orientasi MLE, fase kognitif, mediasi, profil diagnostik
├── ai_tutor.py        # Tutor AI Google Gemini (mediator RMT + Asisten Belajar)
├── supabase/
│   ├── config.toml                    # Pengaturan fungsi (verify_jwt = false)
│   └── functions/tutor-gemini/
│       ├── index.ts                   # Backend: Edge Function penyimpan API key Gemini
│       └── index.test.mts             # Uji logika fungsi (Node.js)
├── permainan.py       # Logika permainan: urutan misi/tahap, skor, nilai, predikat
├── materi.py          # Ringkasan materi untung dan rugi
├── skor.py            # Penyimpanan papan skor (file JSON)
├── tests/
│   ├── test_soal.py   # Unit test soal & penilaian
│   └── test_rmt_ai.py # Unit test RMT, asesmen dinamis, dan tutor AI
├── .gitignore         # Daftar file yang tidak diunggah ke GitHub
└── README.md          # Dokumentasi (file ini)
```

### Penjelasan Setiap File

| File | Fungsi |
|---|---|
| `main.py` | Menampilkan semua layar: menu utama, layar misi, hasil akhir, materi, dan papan skor. File ini yang dijalankan. |
| `soal.py` | Berisi 4 misi beserta tahapannya. Setiap tahap memuat perintah, skor, kunci jawaban, dan pembahasan. Juga berisi pembuat soal acak. |
| `permainan.py` | Mengatur jalannya permainan: memeriksa jawaban, memberi skor tiap tahap, pindah tahap/misi, dan menghitung nilai akhir. |
| `materi.py` | Teks materi: harga beli & jual, untung dan rugi, persentase, menentukan harga jual, dan kesalahan umum. |
| `skor.py` | Menyimpan dan membaca 10 skor tertinggi di file `skor_tertinggi.json`. |
| `rmt.py` | Data model RMT: tujuan, makna, analisis tugas, transendensi tiap misi, serta fase kognitif, operasi mental, alat psikologis, dan pertanyaan mediasi tiap tahap. Juga menghitung profil fungsi kognitif. |
| `supabase/functions/tutor-gemini/index.ts` | **Backend** (Supabase Edge Function): menyimpan `GEMINI_API_KEY` sebagai Secret, memanggil Gemini, coba ulang/model cadangan, membatasi pemakaian. |
| `konfigurasi.js` | URL server tutor untuk versi web (bukan rahasia). |
| `ai_tutor.py` | Menghubungkan aplikasi ke Google Gemini (lewat server tutor atau key lokal desktop) dan menyusun prompt mediator RMT (mediasi, diagnosis, tanggapan refleksi). |
| `index.html` | Halaman web game. Memuat Python di browser (Pyodide) lalu menjalankan `soal.py`, `permainan.py`, dan `materi.py` yang sama. |
| `web_api.py` | Penghubung antara halaman web dan logika game Python. |
| `manifest.webmanifest` | Data aplikasi terinstal (PWA): nama, ikon, warna tema, dan mode layar penuh. |
| `sw.js` | *Service worker*: menyimpan file aplikasi dan Python (Pyodide) di perangkat agar bisa diinstal dan dipakai offline. |
| `tests/` | Menguji kunci jawaban, penilaian, data RMT, uji ulang, dan tutor AI (dengan server AI tiruan). |

### Alur Program

```
          ┌─────────────┐
          │  MENU UTAMA │
          └──────┬──────┘
   ┌─────────┬───┴──────┬────────────┐
   ▼         ▼          ▼            ▼
 Soal     Latihan    Materi      Papan Skor
 Kisi-kisi  Acak
   └────┬────┘
        ▼
 ┌──────────────────────────────────────────┐
 │ MISI 1 → 2 → 3 → 4                       │
 │  Orientasi (MLE)                         │
 │  Tahap 1 … 6  [Input/Elaborasi/Output]   │
 │   jawab → (salah: mediasi → uji ulang)   │
 │   → pembahasan (+ AI)                    │
 │  Refleksi & Transendensi                 │
 └─────────────────────┬────────────────────┘
                       ▼
       ┌──────────────────────────────┐
       │  HASIL AKHIR                 │  nilai, predikat, bintang,
       │                              │  profil fungsi kognitif RMT
       └──────────────────────────────┘
```

### Struktur Soal (Misi dan Tahap)

| Misi | Indikator | Judul Soal | Jumlah Tahap | Skor Maks |
|---|---|---|---|---|
| 1 | Mathematical Reasoning | Memilih Penawaran dengan Keuntungan Terbesar | 5 | 6 |
| 2 | Formulating Situations Mathematically | Menentukan Harga Jual dengan Persentase Keuntungan | 6 | 6 |
| 3 | Employing Mathematical Concepts, Facts, and Procedures | Menghitung Persentase Untung dan Rugi | 6 | 6 |
| 4 | Interpreting, Applying, and Evaluating Mathematical Outcomes | Mengevaluasi Pernyataan tentang Persentase Kerugian | 6 | 6 |

### Sistem Penilaian

- Setiap tahap memiliki skor (umumnya 1). Tahap yang dijawab benar **pada percobaan pertama** mendapat skor penuh (sesuai kisi-kisi).
- Jawaban benar pada **uji ulang setelah mediasi** dicatat terpisah sebagai **skor setelah mediasi** (potensi belajar).
- Skor maksimum: **6 per misi**, **24 total**.
- **Nilai = (skor ÷ 24) × 100**

| Nilai | Predikat |
|---|---|
| 90 – 100 | A (Sangat Baik) |
| 75 – 89 | B (Baik) |
| 60 – 74 | C (Cukup) |
| < 60 | D (Perlu Bimbingan) |

---

## 🧪 Menjalankan Pengujian

```bash
python -m unittest discover -s tests -v
```

Uji logika Edge Function (butuh Node.js 22.6+):

```bash
node --experimental-strip-types supabase/functions/tutor-gemini/index.test.mts
```

---

Dibuat menggunakan **VS Code** dan **Claude Code**, dengan bahasa pemrograman **Python**.
