# PRD — KolongKota (draft v2)

**Status:** Draft untuk ditinjau kelompok. **Produk:** direktori web generik untuk berbagai ruang bawah tol. **Demo UAS:** satu lokasi percontohan, tanpa backend.

## 1. Goals & non-goals
- Menetapkan struktur informasi yang bisa digunakan ulang untuk lokasi kolong tol yang berbeda.
- Mendemonstrasikan satu alur pencarian aktivitas/fasilitas pada satu lokasi percontohan.
- Menandai sumber, tingkat verifikasi, dan informasi yang belum diketahui.
- Belum membuktikan kebutuhan seluruh warga/lokasi dan bukan peta resmi atau layanan real-time.
- Tidak mencakup akun, booking, pembayaran, dashboard admin, sensor, atau penyimpanan laporan.

## 2. Pengguna & peran
- Warga/pengunjung: melihat informasi lokasi dan mencoba form simulasi.
- Komunitas/pengelola: calon pihak yang memvalidasi/memperbarui data per lokasi.
- Tim proyek: mengelola entri statis, sumber, dan tanggal pembaruan.

## 3. Alur pengguna
1. Pilih atau temukan lokasi percontohan.
2. Telusuri aktivitas/fasilitas pada lokasi tersebut.
3. Buka detail untuk membaca sumber dan status verifikasi.
4. Isi kategori dan pesan masukan.
5. Lihat konfirmasi bahwa masukan hanya simulasi dan tidak disimpan.

## 4. Kebutuhan (MoSCoW)
### Must
- F1: direktori menampilkan profil satu lokasi percontohan dengan nama, jenis aktivitas, dan status data.
- F2: detail memisahkan informasi yang diketahui dari hal yang perlu dicek, serta menampilkan sumber.
- F3: form memvalidasi kategori/pesan dan memberi konfirmasi lokal tanpa mengirim/menyimpan.
### Should
- F4: filter menurut jenis aktivitas dan empty state.
- F5: peta skematis dengan disclaimer lokasi.
### Could
- Menambahkan profil lokasi lain memakai struktur field yang sama setelah data diverifikasi.
- Mengganti skema peta dengan peta aktual setelah koordinat, atribusi, lisensi, dan izin penggunaan dipastikan.
### Won't (versi UAS)
Login, chat, booking, pembayaran, sensor live, laporan kriminal/darurat, poin, analitik personal.

## 5. Data & integrasi
Setiap profil lokasi memakai field generik: nama lokasi, wilayah, jenis ruang/aktivitas, fasilitas, akses, jadwal (opsional), sumber, tanggal pembaruan, status verifikasi, serta catatan ketidakpastian. Data demo berasal dari bahan UTS; satu lokasi Becakayu/RW 08 adalah pilot sementara. Tidak ada API; konten statis; jangan mengumpulkan data pribadi.

## 6. Edge cases
- Filter tanpa hasil: tampilkan empty state tanpa menyatakan tidak ada aktivitas di lokasi nyata.
- Data belum dicek: label “Perlu verifikasi”.
- Lokasi tidak punya jadwal/fasilitas tercatat: tampilkan “Belum tersedia”, bukan menebak.
- Peta skematis: disclaimer terlihat pada panel yang sama.
- Form kosong/pesan terlalu panjang: validasi wajib dan batas 240 karakter.

## 7. Acceptance criteria
- AC-1: Given direktori dibuka, when halaman dimuat, then profil pilot tampil dengan jenis aktivitas dan status data.
- AC-2: Given kartu lokasi diklik/Enter, when detail dibuka, then sumber, informasi awal, dan hal yang perlu dicek tampil.
- AC-3: Given kategori/pesan diisi, when form dikirim, then konfirmasi muncul dan data tidak dikirim/disimpan.
- AC-4: Given filter tidak memiliki hasil, when daftar dirender, then empty state tampil dan tidak membuat klaim kondisi lapangan.
- AC-5: Given peta skematis tampil, then disclaimer ketidakpresisian terlihat.
- AC-6: Given tim menambahkan lokasi baru, when memakai pola entri profil, then semua field penting dapat diisi tanpa mengubah struktur halaman utama.

## Batas validasi
Produk dirancang agar dapat diperluas, tetapi UAS hanya membuktikan alur pada satu pilot. Jangan mengekstrapolasi kebutuhan dari satu lokasi ke semua kolong tol tanpa riset tambahan.
