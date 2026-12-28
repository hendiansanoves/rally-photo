# Rally Foto

Rally foto 3 tingkat untuk siswa: baca materi, jawab soal, praktik memotret dengan waktu terbatas, lalu kirim PDF ke guru.
Media pembelajaran SMK Negeri 7 Surakarta, dikembangkan oleh Noves Hendiansa.

## Cara memasang di GitHub Pages

1. Buat repository baru di GitHub, misalnya `rally-foto`, dengan status **Public**.
2. Klik **Add file > Upload files**. Seret **semua isi folder ini** (index.html, sw.js, manifest.webmanifest,
   README.md, dan folder `ikon`). File harus berada di halaman utama repository, bukan di dalam folder lain.
3. Klik **Commit changes**.
4. Buka **Settings > Pages**. Pada *Branch*, pilih `main` dan `/ (root)`, lalu **Save**.
5. Tunggu 1–2 menit. Alamatnya: `https://NAMA-AKUN.github.io/rally-foto/`

## Cara siswa memakai tanpa internet

1. Buka alamat di atas **satu kali saat ada internet**, di Chrome (Android) atau Safari (iPhone).
2. Pasang di layar utama:
   - Android: ketuk **Pasang** di halaman awal, atau menu titik tiga > **Tambahkan ke layar utama**.
   - iPhone: tombol **Bagikan** > **Tambah ke Layar Utama**.
3. Setelah itu Rally Foto bisa dibuka dari ikonnya walau tanpa sinyal. Semua hasil tersimpan di HP,
   dan PDF bisa dikirim nanti saat ada internet.

## Mengubah isi

- Materi, soal, misi, nama kelas, dan batas waktu ada di bagian atas `index.html`.
- **Setiap selesai mengubah index.html**, buka `sw.js` dan naikkan angka `VERSI`
  (misalnya `rally-1` menjadi `rally-2`). Tanpa langkah ini, HP siswa tetap memakai versi lama.
- HP siswa mengambil versi baru saat aplikasi dibuka dengan internet. Di halaman awal akan muncul
  tombol **Muat ulang**. Hasil siswa yang sudah tersimpan tidak hilang.
