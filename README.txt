====================================================================
SURI – OUR LITTLE MEMORY BOOK
Panduan Penggunaan, Masukkan Gambar & Hosting Percuma
====================================================================

1. STRUKTUR FOLDER PROJEK
-------------------------
suri/
│
├── index.html          (Fail utama website - klik 2x untuk buka)
├── README.txt          (Panduan ini)
│
├── image/
│   ├── hiking/         (Letakkan gambar Hiking Together di sini)
│   ├── food/           (Letakkan gambar Food Dates di sini)
│   ├── random/         (Letakkan gambar Random Moments di sini)
│   ├── favourite/      (Letakkan gambar Our Favourite Memories di sini)
│   └── panda/          (Optional: stiker/gambar panda tambahan)
│
├── css/
│   └── style.css       (Gaya visual, warna pastel & animasi)
│
└── js/
    └── script.js       (Senarai gambar, caption & timeline)


2. CARA MASUKKAN GAMBAR KENANGAN ANDA SENDIRI
--------------------------------------------
Langkah 1:
Salin (copy) gambar-gambar kenangan anda ke dalam folder yang sesuai:
- Gambar hiking    -> masukkan ke dalam folder: suri/image/hiking/
- Gambar makan     -> masukkan ke dalam folder: suri/image/food/
- Gambar random    -> masukkan ke dalam folder: suri/image/random/
- Gambar favourite -> masukkan ke dalam folder: suri/image/favourite/

Langkah 2:
Buka fail `js/script.js` menggunakan Notepad, TextEdit, atau VS Code.
Di bahagian paling atas (`MEMORY_CONFIG`), anda akan nampak senarai seperti ini:

  { file: "hiking-01.jpg", caption: "Langkah pertama mendaki bersama ♡", date: "Edit Tarikh / Lokasi" },

Anda boleh:
- Tukar nama fail (contoh: "hiking-01.jpg" kepada nama fail gambar anda seperti "bukit-broga.jpg"), ATAU
- Namakan fail gambar anda mengikut nama yang sedia ada (hiking-01.jpg, hiking-02.jpg, food-01.jpg, dll).
- Edit `caption` dan `date` mengikut kenangan sebenar anda.
- Untuk menambah lebih banyak gambar (tiada had!), cuma tambah baris baharu:
  { file: "nama-gambar-baru.jpg", caption: "Caption anda di sini", date: "Tarikh" },

Nota: Website ini menyokong format .jpg, .jpeg, .png, dan .webp.
Tip ringan untuk telefon: Gunakan gambar bersaiz di bawah 2MB setiap satu supaya laju dibuka di telefon Suri.


3. CARA EDIT TIMELINE 8 BULAN
-----------------------------
Buka fail `js/script.js` dan cari bahagian `TIMELINE_DATA`.
Edit:
- `date`    : Contoh "12 April" atau "Bulan Pertama"
- `title`   : Tajuk detik tersebut
- `caption` : Cerita ringkas anda
- `image`   : Laluan gambar (contoh: "image/hiking/hiking-01.jpg")


4. OPTIONAL: LAGU LATAR BELAKANG SENDIRI
----------------------------------------
Butang muzik di bahagian atas sudah sedia berfungsi secara offline dengan melodi kotak muzik yang lembut.
Jika anda mahu menggunakan lagu instrumental pilihan sendiri:
1. Letakkan fail MP3 anda di dalam folder utama `suri/`
2. Namakan fail tersebut sebagai `bgm.mp3`


5. CARA HOST WEBSITE SECARA PERCUMA (UNTUK DIBUKA DI TELEFON SURI)
------------------------------------------------------------------
Cara Paling Mudah (Netlify Drop - 1 Minit Sahaja):
1. Layari https://app.netlify.com/drop menggunakan browser di laptop/PC.
2. Tarik (drag & drop) keseluruhan folder `suri` (yang sudah diisi gambar anda) ke dalam kotak tersebut.
3. Netlify akan terus menjana satu pautan (link) percuma seperti `https://for-suri.netlify.app`.
4. Anda boleh tukar nama link di bahagian "Site settings > Change site name", kemudian hantar link tersebut kepada Suri!

Cara Kedua (GitHub Pages):
1. Cipta akaun percuma di https://github.com dan buat repository baharu (contoh: `for-suri`).
2. Muat naik semua fail & folder di dalam `suri/` ke dalam repository tersebut.
3. Pergi ke Settings > Pages > pilih branch `main` dan tekan Save.
4. Link website akan sedia untuk dikongsi terus ke telefon Suri.
====================================================================
