# Ringkasan: Portofolio Tema Persona 5

Dibuat: 18 Des 2026. Fitur ini = redesign total portofolio Jati Wisnu dari tema biru "glass" ke gaya merah-hitam-putih ala Persona 5, dengan banyak efek (juice).

## Isi folder
- `index.html`, `style.css`, `script.js` : tiga file utama (semua baru)
- `assets/` : aset lama + `portrait-p5.png` dan `portrait-p5-bw.png` (potret stiker outline putih-merah, versi warna dan hitam-putih)
- Foto `about*.jpg` sudah dikecilkan (900px) supaya cepat. File lama yang tidak terpakai dibuang.

## Konsep desain
- Warna: merah `#e5001c`, hitam, putih, aksen cyan kecil (panah menu).
- Teks judul "ransom": huruf gunting koran, font dan warna acak tapi tetap (seed dari teksnya). Dibuat lewat `buildRansom()` di script.js.
- Latar pola bintang, halftone titik, robekan kertas putih antar section, ticker miring.
- Hero: nama JATI WISNU ransom, potret stiker (hover/klik jadi hitam-putih), menu bergaya P5 di kanan (hover = putih + panah cyan, nomor dan teks Jepang di bawah berubah), 3 chip melayang, ikon sosial berbentuk wajik.

## Juice (efek)
Preloader shutter + bintang berputar, entrance berurutan, transisi shutter merah-hitam saat pindah section, kursor bintang + jejak partikel, ledakan bintang saat klik, klik foto = "1 MORE!" + layar bergetar, kartu miring 3D saat hover + sapuan merah, count-up angka, tumpukan foto auto-play, SFX WebAudio (tombol speaker di nav, tersimpan di localStorage), `prefers-reduced-motion` dihormati.

## Konten
- About, Education, Experience (tombol Show more), Portfolio (tab Projects / Certificates / Tech Stack), Contact (form FormSubmit, tombol copy email).
- Project sekarang 10: Ojol Rush, **Pandora: Fang (baru, tanpa screenshot, tampil "Coming soon")**, Jadi Dev, Compile & Conquer, 6 poster.
- Counter "games" diubah dari 1 menjadi 3. Ibis Paint X ditambah di Tech Stack.
- Link Discord yang rusak di versi lama sudah diperbaiki. Efek cairan lama dihapus.

## Cara edit
Semua data (project, sertifikat, tech stack) ada di bagian atas `script.js`. Tambah karya = salin satu blok `{ ... }` di `projects`.

## Cara jalankan
Buka folder di VS Code, Live Server pada `index.html` (seperti sebelumnya). Font Google butuh internet.

## Belum dikerjakan / ide lanjut
- Tambah screenshot Pandora: Fang saat sudah ada (isi `thumb` dan `gallery`).
- Cek tampilan di HP sungguhan dan browser lain (diuji di Chromium desktop dan viewport 390px).
- Opsional: Konami code, mode Phantom, halaman 404 bergaya "Try Again?".

## Navigasi panel (update)
- Halaman utama sekarang HANYA hero (tidak memanjang ke bawah). Footer dan jarak antar-section dihapus; ticker pindah ke dasar hero.
- Klik menu kanan atas (About, Projects, Certificates, Tech Stack, Contact) atau nav atas membuka panel layar penuh dengan transisi shutter. Panel bisa di-scroll sendiri.
- Kembali: tombol BACK merah di kiri bawah, tombol Esc, tombol Back browser, atau logo JW.
- Link langsung tetap jalan: `index.html#about`, `#portfolio`, `#contact`.
- Projects / Certificates / Tech Stack = panel yang sama (`#portfolio`) dengan tab berbeda terpilih.
- Kodenya: `showView()` dan `goTo()` di script.js; panel = `main > .section` yang `position: fixed` (lihat akhir style.css).

## Perbaikan performa + English only (update)
- Semua teks Jepang dihapus. Subtitle di bawah "COMMAND" sekarang bahasa Inggris (data-sub di menu hero).
- Lag: halftone tidak lagi dianimasikan, glow berat di potret dan filter/blend di kartu dibuang, hero dihentikan total saat panel terbuka, partikel dibatasi. Tes frame rate (tanpa GPU): hero 83ms -> 24ms per frame, panel Projects 75ms -> 27ms.

## Update: potret, logo, transisi
- Potret default dinaikkan (scale 1.08 + geser naik), sama dengan tampilan setelah diklik. Atur di `.portrait .p-color, .portrait .p-bw` (style.css).
- Tulisan "JW" di pojok kiri atas dihapus; tinggal ikon bintang (tetap tombol ke menu utama).
- Transisi baru gaya menu Persona 5 (fungsi `transition()` di script.js): menu lain terbang keluar dan item yang ditekan menyala merah, halaman lama zoom + miring, 8 strip robek merah/hitam/putih menyapu dari kiri-kanan, bintang putih meledak, isi diganti, strip keluar ke sisi sebaliknya, halaman baru "mendarat" dengan efek pop. Saat kembali ke menu utama, item menu masuk satu per satu.
- Tanpa filter berat (hanya transform), supaya tidak lag.

## Update 18 Des (ronde 3)
- Tombol BACK pindah ke pojok kiri atas, menggantikan ikon bintang (`.logo` di nav). Hanya muncul saat panel terbuka; saat scroll di panel, menu atas menyembunyikan diri tapi Back tetap ada.
- Kursor bintang diganti panah runcing merah-putih ala UI Persona (`.cursor` di style.css). Partikel klik/jejak sekarang pecahan kertas dan titik, tanpa bintang.
- Transisi baru: menu lain terbang keluar, halaman lama menghantam, 3 lapis kertas robek (putih, merah halftone, hitam) menyapu diagonal, nama tujuan (PROJECTS, ABOUT, dll) menghantam di tengah layar, lalu halaman baru mendarat. Fungsi `transition()` di script.js; kata tujuan dari `WORDS`.
- Intro: layar loading sekarang punya suara. Browser memblokir suara sebelum klik/tombol, jadi kalau terkunci muncul "Press any key" (maks 7 detik, lalu lanjut tanpa suara). Setelah itu: whoosh saat layar terbuka, dentuman saat nama muncul, tik berurutan tiap item menu, lalu bunyi chip dan ikon sosial. Urutannya di `introSounds()`.
- Potret hitam-putih diganti gaya poster Persona: hitam pekat, putih bersih, bayangan titik halftone, garis tepi tegas (`assets/portrait-p5-bw.png`, dibuat dengan skrip Python/OpenCV).
- Bug garis putus-putus di atas potret diperbaiki: penyebabnya class `.alt` milik bagian email kontak ikut menempel ke potret saat diklik. Sekarang class potret `.bw`, class email `.mail-alt`.
