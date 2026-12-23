# GhalzMotion · Astra Studio v0.4

## Menjalankan di Windows

Ekstrak seluruh ZIP branch feature/astra-3d. Jalankan Astra.bat dengan Python 3.11+ dan biarkan terminal terbuka. Gunakan Chrome atau Edge dengan WebCodecs H.264. Alternatifnya, jalankan aplikasi desktop dari source sesuai INSTALLATION.md lalu klik Astra Studio. Tombol desktop membawa hingga 1.200 karakter naskah sebagai fragmen URL yang dapat muncul di riwayat browser.

Buka astra/index.html langsung untuk mode lokal tanpa NaraRouter dan ekspor tanpa audio. WebGL diperlukan hanya untuk mode 3D. Pertahankan struktur folder vendor, guides, dan pop. Installer resmi upstream belum mencakup modifikasi ini.

## Dari satu prompt ke MP4

1. Jalankan Astra.bat dan pilih **AI Coding Agent · Topik bebas 2D**. Masukkan topik, misalnya “Kenapa gaji terasa habis sehari setelah gajian?” Atur durasi dan masukkan key serta ID model NaraRouter.
2. Pilih audio lokal jika perlu. Klik **Generate Video MP4** sekali. Model menulis kode gambar, gerakan, dan subtitle. Setelah validasi, browser merender setiap frame dan menyusun MP4. Biarkan tab terbuka sampai muncul pemutar dan **Unduh MP4**.
3. Untuk mengganti audio, subtitle atau resolusi, klik **Render ulang adegan saat ini · tanpa API**. Ini juga bisa dipakai untuk mencoba contoh Gajian tanpa key. Unduh hasil sebelum render berikutnya atau sebelum menutup tab.

Agent menggunakan bahasa gambar 2D terbatas. Acorn mengurai tiap potongan kode dan Studio hanya menjalankan operasi gambar dan matematika yang dikenali. Variabel u menunjukkan progres satu adegan dari 0 hingga 1 dan t menunjukkan detik sejak video mulai. Gunakan prompt lengkap di Arahan AI untuk daftar operasi. Model tidak selalu mengikuti format. Jika validasi gagal, periksa JSON dan perbaiki adegan yang disebut sebelum menerapkan ulang. Tidak ada panggilan perbaikan berbayar otomatis. Mode 3D masih memakai adegan bawaan. Tidak ada pembuatan suara otomatis.

## Stickman 2D

- **Modern Pop · Antrean Sebelah** membuka animasi contoh 45 detik. Ubah 22 subtitle sesuai urutan waktu asli. Kosongkan baris untuk menyembunyikan teks. Durasi lain mempercepat atau memperlambat seluruh animasi termasuk waktunya di SRT. Dialog pada balon dan gambar cerita ini tetap.
- **Modern Pop · Cerita baru** membuka contoh lain. Masukkan topik, durasi dan model di panel NaraRouter, lalu klik Generate. AI memilih latar, aksi, ekspresi, benda, judul, dan subtitle per adegan dari pilihan renderer. Setiap adegan mendapat waktu sama. Buka Edit per adegan untuk mengubah pilihan manual dan melihat hasilnya. Baris ke-N di kolom teks mengatur subtitle adegan ke-N.
- Gunakan Unduh SRT untuk subtitle terpisah. Subtitle juga tampil di MP4. Selama pratinjau, geser posisi untuk memeriksa frame. Pulihkan contoh menghapus perubahan mode aktif. Perubahan disimpan dalam memori tab selama sesi. Salin JSON cerita sebelum menutup tab untuk dipakai kembali.

Contoh masukan di Arahan AI untuk Cerita baru

```json
{"scene":"pop","seconds":6,"shots":[["city","smile","walk","phone","Pagi hari","Hari ini gue datang awal."],["desk","shock","react","none","Kantor kosong","Lupa kalau hari ini Minggu."]]}
```

Gunakan 1–40 adegan. Tiap baris berisi enam string berurutan.

| Isian | Pilihan |
|---|---|
| Latar | shop, city, park, desk, comic, race |
| Ekspresi | normal, smile, shock, mad, sad, wave |
| Aksi | enter, walk, jump, talk, dash, react |
| Benda | bag, ice, none, phone |
| Judul | 1–30 karakter |
| Subtitle | 1–64 karakter |

## Audio dan ekspor

Pilih satu file audio atau MP4 lokal hingga 128 MB yang bisa didekode browser. Misalnya, pilih Antrean-Sebelah.mp4 sebagai sumber musik dan efek untuk contoh 45 detik. File contoh dan suara tidak didistribusikan dalam repo. Pemutar audio terpisah dari pratinjau visual. Saat ekspor, browser mendekode suara ke PCM stereo, memotong atau menambahkan hening sesuai durasi, dan mengirim PCM hanya ke server 127.0.0.1 untuk dikodekan menjadi AAC. FFmpeg harus tersedia di PATH atau ffmpeg/ffmpeg.exe atau ffmpeg/bin/ffmpeg.exe di root proyek. Tanpa file audio, ekspor berjalan tanpa FFmpeg.

Pilih durasi 1–120 detik, 30/60 fps, lebar 540, 720 atau 1080. Ekspor 1080 menggambar langsung ke kanvas 1080 × 1920. Tab perlu tetap terbuka. Ekspor memakai RAM, turunkan resolusi untuk perangkat terbatas.

## NaraRouter dan 3D

Server menggunakan port acak pada 127.0.0.1. Muat model membaca katalog publik. Generate mengirim topik, teks layar, dan panduan yang dipilih ke https://router.bynara.id/v1/chat/completions sesuai tarif akun. Kunci digunakan di header otorisasi, tanpa disimpan di proyek. Kosongkan kolom seusai penggunaan. Periksa isi SKILL.md sebelum mengaktifkan Sertakan panduan. Untuk jalur manual, salin prompt ke AI pilihan lalu tempel JSON hasilnya. Studio tidak menjalankan JavaScript bebas dari model.

Mode 3D mendukung bot, engine dan orbit dengan kamera flow atau cut. Contoh JSON

```json
{"scene":"engine","style":"cut","seconds":12,"lines":["Ikuti pin jingga.","Pin ikut berputar.","Batang penghubung bergerak.","Piston naik dan turun."]}
```

## Lisensi

Berdasarkan Stickman Studio oleh Atharv Hatwar. Acorn, Three.js dan mp4-muxer disertai lisensi MIT di vendor. Poppins dan Barlow Condensed disertakan lengkap bersama SIL Open Font License di pop.
