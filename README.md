# Generator QR Code
Aplikasi web sederhana, minimalis, dan responsif untuk memperpendek tautan lewat Node.js dan membuat QR Code beresolusi tinggi maupun template siap cetak ukuran A4 secara instan menggunakan HTML, CSS, JavaScript, Node.js, dan pustaka `qrcodejs`.

**Live Demo:** [https://qr-code.aldifariz.my.id/](https://qr-code.aldifariz.my.id/)

## Fitur
- **QR Satuan HD:** Resolusi *default* `1500 × 1500` px dengan pilihan preset (`1000 × 1000`, `1500 × 1500`, `2000 × 2000`) atau ukuran **Custom** (`200–4000` px), dilengkapi margin putih proporsional (*quiet zone*) dan tombol unduh gambar `.png`.
- **Perpendek URL via Node.js (`GET /api/shorten`):** Tombol **Singkat URL & Buat QR** memperpendek tautan melalui endpoint `/api/shorten` (`lib/shorten.js`, `api/shorten.js`, dan `dev.js`) sebelum membuat QR Code agar terhindar dari blokir CORS di browser.
- **Template A4 Interaktif (300 DPI):** Pratinjau lembar A4 (`2480 × 3508` px *Portrait* atau `3508 × 2480` px *Landscape*) dengan **drag & drop langsung di kanvas**, tambah/hapus kolom teks bebas, atur ukuran/warna/bold/underline, tombol **Reset**, unduh `.png`, dan **Cetak Langsung** satu halaman.
- **Dua Pilihan Template A4:**
  - **Template Umum (Default):** Judul, subjudul, QR Code, tautan, footer opsional, warna latar kertas, dan bingkai kartu.
  - **Seminar / Skripsi:** Susunan *default* materi seminar proposal dengan teks hitam yang dapat diubah, tautan berwarna biru, *placeholder* SVG pada slot QR sebelum dibuat, serta tanggal otomatis sesuai hari saat halaman diakses.

## Struktur Proyek
```text
qr-code/
├── api/
│   └── shorten.js      # Serverless function Vercel (GET /api/shorten)
├── lib/
│   └── shorten.js      # Logika validasi & proxy pemendek URL (TinyURL)
├── dev.js              # Server lokal Node.js untuk development
├── index.html          # Frontend Generator QR Code & Template A4
└── package.json        # Konfigurasi proyek ("type": "module")
```

## Cara Menggunakan
1. Kunjungi [https://qr-code.aldifariz.my.id/](https://qr-code.aldifariz.my.id/) untuk langsung menggunakan seluruh fitur (termasuk perpendek URL).
2. Untuk menjalankan secara lokal:
   - Pastikan `package.json` memiliki `"type": "module"`.
   - Jalankan `node dev.js` di terminal, lalu buka `http://localhost:3000`.
3. Masukkan tautan atau teks ke kolom input, lalu klik **Singkat URL & Buat QR** atau **Buat QR Code** (bisa juga tekan **Enter**).
4. Pilih mode **QR Satuan** atau **Template A4**, atur resolusi atau pilih jenis template (**Template Umum** / **Seminar / Skripsi**), dan geser elemen langsung di kanvas bila diperlukan.
5. Unduh hasil gambar `.png` atau gunakan **Cetak Langsung** pada mode **Template A4**.

## Deployment (Vercel)
- Repositori ini siap di-*deploy* langsung ke **Vercel** tanpa *build command* khusus.
- File `api/shorten.js` otomatis dikenali sebagai *serverless function* pada rute `GET /api/shorten`.
- Custom domain `qr-code.aldifariz.my.id` diarahkan ke proyek Vercel melalui DNS CNAME.

> **Catatan:**
> - Jika membuat QR Code untuk link pengembangan lokal agar bisa dibuka dari perangkat lain (seperti HP di jaringan Wi-Fi yang sama), gunakan alamat IP lokal komputer (contoh: `http://192.168.1.10:3000`) sebagai pengganti `localhost`.
> - GitHub Pages hanya melayani berkas statis sehingga endpoint Node.js `/api/shorten` memerlukan lingkungan server/serverless seperti `node dev.js` atau Vercel.

## Penggunaan Offline (Opsional)
Secara bawaan, kode memuat `qrcode.min.js` dari CDN. Jika ingin menjalankan proyek secara lokal tanpa internet (khusus fitur QR satuan & template A4):
1. Unduh file `qrcode.min.js` (`qrcodejs` v1.0.0) dan simpan di folder yang sama dengan `index.html`.
2. Ubah tag `<script>` di dalam `<head>` menjadi:
   ```html
   <script src="qrcode.min.js"></script>
   ```rcode.min.js"></script>code.min.js"></script>code.min.js"></script>code.min.js"></script>code.min.js"></script>code.min.js"></script>