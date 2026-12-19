# Generator QR Code Lokal

Aplikasi web sederhana, minimalis, dan responsif untuk membuat QR Code dari tautan atau teks secara instan menggunakan HTML, CSS, JavaScript, dan pustaka `qrcodejs`.

**Live Demo:** [https://aldifariz251.github.io/qr-code/](https://aldifariz251.github.io/qr-code/)

## Fitur
- Membuat QR Code langsung dari URL atau teks

## Cara Menggunakan
1. Kunjungi [https://aldifariz251.github.io/qr-code/](https://aldifariz251.github.io/qr-code/) atau *clone* repositori ini lalu buka `index.html` di browser.
2. Masukkan tautan atau teks ke kolom input.
3. Klik tombol **Buat QR Code** atau tekan **Enter**.

> **Catatan:** Jika membuat QR Code untuk link pengembangan lokal agar bisa dibuka dari perangkat lain (seperti HP di jaringan Wi-Fi yang sama), gunakan alamat IP lokal komputer (contoh: `http://192.168.1.10:8000`) sebagai pengganti `localhost`.

## Penggunaan Offline (Opsional)
Secara bawaan, kode memuat `qrcode.min.js` dari CDN. Jika ingin menjalankan proyek secara lokal tanpa internet:
1. Unduh file `qrcode.min.js` (`qrcodejs` v1.0.0) dan simpan di folder yang sama dengan `index.html`.
2. Ubah tag `<script>` di dalam `<head>` menjadi:
   ```html
   <script src="qrcode.min.js"></script>
