# GhalzMotion · Astra 3D v0.2

Modifikasi source Stickman Studio milik Atharv Hatwar, commit 93bbf3960042053b9078e9e59a3eeaa587d89209. Lisensi upstream tetap berlaku.

## Mulai di Windows

1. Ekstrak seluruh ZIP. Klik Astra.bat atau buka astra/index.html di Chrome atau Edge modern dengan WebGL2 dan WebCodecs H.264. Pakai folder lengkap dengan vendor dan guides. Astra.bat memerlukan Python 3.11+ untuk NaraRouter. Membuka HTML langsung hanya mendukung mode offline.
2. Pilih robot, piston, atau orbit. Pilih kamera kontinu atau empat potongan. Setiap baris teks mendapat durasi sama. Kosongkan untuk video tanpa teks. Teks kustom dipertahankan saat ganti adegan.
3. Pilih durasi 1–120 detik, FPS dan lebar piksel. Ekspor MP4 vertikal tanpa audio. Tab harus tetap terbuka. Video disusun dalam RAM, jadi coba 540 atau 720 untuk durasi panjang. Saat memakai 1080 dan 60 FPS, gunakan komputer dengan memori yang cukup.
4. Untuk aplikasi desktop lengkap ikuti INSTALLATION.md dari upstream lalu jalankan run.bat dari source. Tombol Astra 3D membuka browser default dengan maksimal 1.200 karakter pertama naskah di fragmen URL lokal. Fragmen dapat muncul di riwayat browser. Gunakan Astra.bat jika ingin menghindarinya. Installer resmi upstream tidak menyertakan mod ini.

## NaraRouter

Buka Astra.bat dan biarkan terminal aktif, atau klik Astra 3D dari desktop versi source dan biarkan aplikasi aktif. Server hanya mendengarkan di 127.0.0.1 pada port acak. Tutup terminal atau aplikasi untuk menghentikannya.

Isi topik atau revisi, API key, dan ID model. Muat model hanya mengambil katalog publik. Pilih dari daftar atau ketik ID sendiri. Generate mengirim satu permintaan chat ke https://router.bynara.id/v1/chat/completions dan bisa memakai saldo. Kunci tidak disimpan oleh aplikasi, ditulis ke log, atau dimasukkan ke prompt. Kosongkan kolom setelah selesai.

Topik dan teks layar dikirim bersama pengaturan adegan. Untuk mengirim panduan, pilih panduan kamera atau file di Arahan AI lalu centang Sertakan panduan di panel NaraRouter. Periksa isi file sebelum mengirim. Hasil yang lolos validasi langsung diterapkan. Jika format salah, edit respons di Arahan AI. Render tetap lokal.

## Arahan AI opsional

Masukkan topik di teks layar. Buka Arahan AI, centang panduan kamera GhalzMotion atau pilih SKILL.md tepercaya hingga 100 KB. Klik Salin prompt. Baca isinya sebelum menempel ke layanan AI pilihanmu. Hanya teks yang disalin. Tidak ada API key, eksekusi kode skill atau upload otomatis. Tempel balasan JSON tanpa pagar kode, lalu Terapkan JSON.

Contoh yang bisa dicoba tanpa AI

```json
{"scene":"engine","style":"cut","seconds":12,"lines":["Ikuti pin jingga.","Pin ikut berputar.","Batang penghubung bergerak.","Piston naik dan turun."]}
```

Scene tersedia bot, engine, orbit. Style flow atau cut. Gunakan empat teks pendek, maksimal 100 karakter per teks. Mode cut terinspirasi teknik Astra Edits. Panduan ringkas GhalzMotion ada di guides/motion.js. Panduan Astra pribadi bisa dimuat dari file lokal. Three.js 0.160.0 dan mp4-muxer 5.2.2 disertakan beserta lisensinya.

## Batas versi

Adegan prosedural, ilustratif dan berulang. Belum ada generasi geometri bebas, sinkronisasi timeline desktop, audio, Blender, atau impor plugin ZIP. Untuk menambah adegan, buat grup dan fungsi gerak dalam studio.js, lalu perbarui pilihan HTML, naskah, prompt, serta validasi. Tes ekspor pendek di Chrome Linux. Windows dan antarmuka PySide6 belum diuji langsung.

## Memasang patch di fork

Gunakan patch hanya jika belum memakai ZIP lengkap. Di root fork pada versi dasar yang sesuai, jalankan git apply --check Astra.patch lalu git apply Astra.patch. Jangan pasang dua kali.
