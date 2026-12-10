# SIAKAD STIT Darul Ilmi — Paket migrasi PHP + MySQL (tahap lanjutan)

## Status
Frontend React + TypeScript asli dipertahankan dan dikonfigurasi untuk dibangun menjadi file statis dengan Vite. Backend Express/Node.js diganti dengan endpoint PHP yang menyimpan state aplikasi dalam tabel MySQL `siakad_state`; sesi login disimpan di `siakad_sessions`. Gemini API Key tidak digunakan. Notifikasi memakai polling 10 detik.

**PENTING: paket ini masih tahap beta migrasi dan belum boleh dianggap siap produksi.** Sintaks PHP telah diperiksa (`php -l`), tetapi belum dapat diuji end-to-end pada server MySQL/ByetHost dari lingkungan ini. Proses instalasi npm/build juga belum dapat diverifikasi karena instalasi dependensi melewati batas waktu. Jalankan build lokal sebelum upload.

## Endpoint yang telah dipindahkan / tersedia
- Publik: `GET /api/public/frontpage`, `POST /api/public/pmb`
- Autentikasi: status, bootstrap admin, login, register mahasiswa, profil sesi
- Notifikasi: daftar, buat pengumuman, tandai dibaca
- Daftar data: PMB, perpustakaan, prodi, kelas, mata kuliah, mahasiswa, dosen, KRS, nilai, pembayaran, artikel, pengguna
- CRUD umum untuk koleksi yang telah dipetakan
- KRS: pengajuan dasar dan keputusan setuju/tolak Dosen PA
- Nilai: input batch dasar
- Pembayaran: buat tagihan, bayar, verifikasi
- Laporan akademik: ringkasan hitungan dasar

## Fitur yang masih perlu diselesaikan dan diuji
- Porting penuh seluruh validasi aturan bisnis KRS (batas SKS, bentrok jadwal, prasyarat, validasi UKT, validasi otomatis PA massal).
- Kalkulasi IP/IPK dan sinkronisasi transkrip setelah nilai berubah.
- Alur konversi PMB menjadi akun mahasiswa secara lengkap.
- Pengelolaan file upload, foto, dokumen perpustakaan dan endpoint download.
- Sanitasi konten artikel rich text setara implementasi Node asli.
- Seluruh hak akses per field dan cakupan data perlu audit keamanan sebelum produksi.
- Pengujian integrasi semua layar admin/dosen/mahasiswa dan laporan.

## Instalasi ByetHost
1. Buat database MySQL dari panel ByetHost dan catat host, nama database, user, password.
2. Import `database/schema.sql` lewat phpMyAdmin.
3. Salin `api/config.example.php` menjadi `api/config.php`, lalu isi kredensial MySQL. Jangan bagikan `config.php`.
4. Di komputer lokal, pasang Node.js versi yang kompatibel dengan Vite, lalu jalankan `npm install` dan `npm run build`.
5. Upload **isi folder `dist/`** ke folder web root hosting (`htdocs`/`public_html` sesuai panel). Upload juga folder `api/` dan file `.htaccess`.
6. Uji `https://domain-anda/api/auth/status`, kemudian buka halaman utama dan buat administrator pertama dari layar login.

## Catatan penting
- `database/schema.sql` membuat penyimpanan JSON transisi; bukan skema relasional final. Untuk data kampus besar, sebaiknya kelak dipisah menjadi tabel relasional.
- Jangan mengunggah file `.env`, `api/config.php`, dump database, atau kredensial ke tempat publik.
- Belum ada data awal mahasiswa/dosen/mata kuliah dari database lokal yang dimasukkan. Administrator perlu mengisi data master setelah login.
- Jangan gunakan data mahasiswa asli sampai audit keamanan, backup, dan uji pemulihan selesai.
