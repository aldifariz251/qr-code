# Generator QR Code

Aplikasi web sederhana, minimalis, dan responsif untuk membuat QR Code dari tautan atau teks beresolusi tinggi dilengkapi dengan template siap cetak ukuran A4 secara instan menggunakan HTML, CSS, JavaScript, dan pustaka `qrcodejs`.

**Live Demo:** [https://aldifariz251.github.io/qr-code/](https://aldifariz251.github.io/qr-code/)

## Fitur
- **QR Satuan HD:** Resolusi *default* `1500 × 1500` px dengan pilihan preset (`1000 × 1000`, `1500 × 1500`, `2000 × 2000`) atau ukuran **Custom** (`200–4000` px), dilengkapi margin putih proporsional (*quiet zone*) dan tombol unduh gambar `.png`.
- **Template A4 (300 DPI):** Pratinjau lembar A4 (`2480 × 3508` px *Portrait* atau `3508 × 2480` px *Landscape*) dengan susunan *layout* `1×1`, `1×2`, `2×2`, dan `2×3`, kustomisasi judul/subjudul/footer, warna latar & aksen, skala QR, bingkai kartu, opsi tampilkan tautan, unduh `.png`, serta cetak langsung.

## Cara Menggunakan
1. Kunjungi [https://aldifariz251.github.io/qr-code/](https://aldifariz251.github.io/qr-code/) atau *clone* repositori ini lalu buka `index.html` di browser.
2. Masukkan tautan atau teks ke kolom input.
3. Pilih mode **QR Satuan** atau **Template A4**, atur resolusi atau *layout* sesuai kebutuhan, lalu klik **Buat QR Code** (atau tekan **Enter**).
4. Unduh hasil gambar `.png` atau gunakan **Cetak Langsung** pada mode **Template A4**.

> **Catatan:** Jika membuat QR Code untuk link pengembangan lokal agar bisa dibuka dari perangkat lain (seperti HP di jaringan Wi-Fi yang sama), gunakan alamat IP lokal komputer (contoh: `http://192.168.1.10:8000`) sebagai pengganti `localhost`.

## Penggunaan Offline (Opsional)
Secara bawaan, kode memuat `qrcode.min.js` dari CDN. Jika ingin menjalankan proyek secara lokal tanpa internet:
1. Unduh file `qrcode.min.js` (`qrcodejs` v1.0.0) dan simpan di folder yang sama dengan `index.html`.
2. Ubah tag `<script>` di dalam `<head>` menjadi:
   ```html
   <script src="qrcode.min.js"></script>