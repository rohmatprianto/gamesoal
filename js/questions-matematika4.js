/* ============================================================
   BANK SOAL — MATEMATIKA Kelas 2 SD, Unit 5 "Pembagian"
   dan Unit 6 "Fakta Perkalian dan Pembagian dengan Bilangan 2, 5, 10"

   Bentuk soal mengikuti buku: gambar benda yang sudah dibagi ke
   dalam wadah, lalu isian bertingkat seperti
       [ ] : [ ] = [ ]
       Ada [ ] kunci dalam setiap ikatan.
   Pembagian ditulis dengan tanda ":" seperti di buku.
   Pendekatan Singapore Math: benda → gambar → model batang → kalimat
   matematika, dengan pembagian "berbagi" dan "mengelompokkan".

   Penyingkat kata(), tanda(), kotak(), dan BARIS diambil dari
   questions-matematika3.js, jadi berkas itu harus dimuat lebih dulu.

   Tingkat ditulis langsung pada tiap soal lewat "level":
   - easy   : membaca satu gambar pembagian, bilangan kecil
   - normal : cerita pembagian, hubungan perkalian dan pembagian
   - hard   : dua langkah dan soal yang perlu penalaran
   ============================================================ */

const MATERI_MTK4 = [
  { ico: "🔑", nm: "Membagi Sama Banyak", ds: "Bagikan 16 kunci sama banyak ke 2 ikatan" },
  { ico: "📦", nm: "Mengelompokkan Sama Banyak", ds: "Tiap kantong berisi 2, ada berapa kantong?" },
  { ico: "📖", nm: "Cerita Pembagian", ds: "Ceri di piring, roda sepeda, bunga di pot" },
  { ico: "🔄", nm: "Perkalian dan Pembagian", ds: "8 × 3 = 24 berhubungan dengan 24 : 3 = 8" },
  { ico: "✌️", nm: "Fakta Bilangan 2, 5, 10", ds: "Hitung loncat, perkalian dan pembagian 2, 5, 10" },
  { ico: "📏", nm: "Model Batang Pembagian", ds: "Seluruhnya dibagi menjadi bagian sama panjang" },
  { ico: "🧠", nm: "Soal HOTS", ds: "Kaki ayam, kaki kambing, dan teka-teki pembagian" }
];

const SOAL_MTK4 = [

  /* =========================================================
     1. MEMBAGI SAMA BANYAK — 9 soal
     ========================================================= */

  {
    tag: "Membagi Sama Banyak",
    level: "easy",
    type: "fill",
    text: "Bagikan 16 kunci sama banyak dalam 2 ikatan.",
    visual: { kind: "groups", wadah: "piring", ico: "🔑", isi: [8, 8] },
    layout: [kotak(16), tanda(":"), kotak(2), tanda("="), kotak(8), BARIS, kata("Ada"), kotak(8), kata("kunci dalam setiap ikatan.")],
    explain: "16 kunci dibagi ke 2 ikatan: 16 : 2 = 8. Ada 8 kunci dalam setiap ikatan."
  },

  {
    tag: "Membagi Sama Banyak",
    level: "easy",
    type: "fill",
    text: "Bagikan 18 tikus sama banyak dalam 3 kelompok.",
    visual: { kind: "groups", wadah: "kotak", ico: "🐭", isi: [6, 6, 6] },
    layout: [kotak(18), tanda(":"), kotak(3), tanda("="), kotak(6), BARIS, kata("Ada"), kotak(6), kata("tikus di setiap kelompok.")],
    explain: "18 tikus dibagi ke 3 kelompok: 18 : 3 = 6. Ada 6 tikus di setiap kelompok."
  },

  {
    tag: "Membagi Sama Banyak",
    level: "easy",
    type: "fill",
    text: "Siska mempunyai 12 gelas. Gelas-gelas itu ditaruh sama banyak dalam 4 nampan.",
    visual: { kind: "groups", wadah: "kotak", ico: "🥛", isi: [3, 3, 3, 3] },
    layout: [kotak(12), tanda(":"), kotak(4), tanda("="), kotak(3), BARIS, kata("Ada"), kotak(3), kata("gelas di setiap nampan.")],
    explain: "12 gelas dibagi ke 4 nampan: 12 : 4 = 3. Ada 3 gelas di setiap nampan."
  },

  {
    tag: "Membagi Sama Banyak",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "<b>12 : 4 = 3</b> dibaca ...",
    visual: { kind: "groups", wadah: "kantong", ico: "🍬", isi: [3, 3, 3, 3] },
    options: [
      "Dua belas dibagi empat sama dengan tiga",
      "Dua belas dikali empat sama dengan tiga",
      "Dua belas dikurang empat sama dengan tiga",
      "Empat dibagi dua belas sama dengan tiga"
    ],
    answer: 0,
    explain: "Tanda : dibaca dibagi. Jadi 12 : 4 = 3 dibaca dua belas dibagi empat sama dengan tiga."
  },

  {
    tag: "Membagi Sama Banyak",
    level: "normal",
    type: "fill",
    text: "Bagikan 25 anak ayam sama banyak dalam 5 kelompok.",
    visual: { kind: "groups", wadah: "kotak", ico: "🐤", isi: [5, 5, 5, 5, 5] },
    layout: [kotak(25), tanda(":"), kotak(5), tanda("="), kotak(5), BARIS, kata("Ada"), kotak(5), kata("anak ayam di setiap kelompok.")],
    explain: "25 anak ayam dibagi ke 5 kelompok: 25 : 5 = 5."
  },

  {
    tag: "Membagi Sama Banyak",
    level: "normal",
    type: "fill",
    text: "Ada 15 stroberi. Ida menaruhnya sama banyak dalam 3 mangkuk.",
    visual: { kind: "groups", wadah: "piring", ico: "🍓", isi: [5, 5, 5] },
    layout: [kotak(15), tanda(":"), kotak(3), tanda("="), kotak(5), BARIS, kata("Ada"), kotak(5), kata("stroberi di setiap mangkuk.")],
    explain: "15 stroberi dibagi ke 3 mangkuk: 15 : 3 = 5."
  },

  {
    tag: "Membagi Sama Banyak",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "10 potong kue dibagikan sama banyak kepada 2 anak. Setiap anak mendapat ... potong kue.",
    visual: { kind: "groups", wadah: "piring", ico: "🍰", isi: [5, 5] },
    options: ["5", "8", "12", "20"],
    answer: 0,
    explain: "10 : 2 = 5. Setiap anak mendapat 5 kue."
  },

  {
    tag: "Membagi Sama Banyak",
    level: "normal",
    type: "mcq",
    text: "Mengapa gambar ini <b>bukan</b> pembagian sama banyak?",
    visual: { kind: "groups", wadah: "piring", ico: "🍊", isi: [4, 3, 5] },
    options: [
      "Karena isi tiap piring tidak sama banyak",
      "Karena piringnya ada 3",
      "Karena jeruknya berwarna oranye",
      "Karena jeruknya ada 12"
    ],
    answer: 0,
    explain: "Pada pembagian sama banyak, isi tiap piring harus sama. Di sini isinya 4, 3, dan 5."
  },

  {
    tag: "Membagi Sama Banyak",
    level: "hard",
    type: "fill",
    text: "20 lolipop dibagikan sama banyak kepada 4 anak.<br>Berapa lolipop yang diterima setiap anak?",
    visual: { kind: "array", ico: "🍭", rows: 2, cols: 10 },
    layout: [kotak(20), tanda(":"), kotak(4), tanda("="), kotak(5), BARIS, kata("Setiap anak menerima"), kotak(5), kata("lolipop.")],
    hint: "Bagikan satu per satu ke 4 anak sampai lolipopnya habis.",
    explain: "20 : 4 = 5, karena 4 × 5 = 20. Setiap anak menerima 5 lolipop."
  },

  /* =========================================================
     2. MENGELOMPOKKAN SAMA BANYAK — 8 soal
     ========================================================= */

  {
    tag: "Mengelompokkan Sama Banyak",
    level: "easy",
    type: "fill",
    text: "Bagikan 24 pensil dalam beberapa kelompok.<br>Tiap kelompok berisi 3 pensil.",
    visual: { kind: "groups", ico: "✏️", isi: [3, 3, 3, 3, 3, 3, 3, 3] },
    layout: [kotak(24), tanda(":"), kotak(3), tanda("="), kotak(8), BARIS, kata("Ada"), kotak(8), kata("kelompok.")],
    explain: "24 pensil, tiap kelompok 3: 24 : 3 = 8. Ada 8 kelompok."
  },

  {
    tag: "Mengelompokkan Sama Banyak",
    level: "easy",
    type: "fill",
    text: "Taruhlah 18 jambu dalam beberapa kantong.<br>Tiap kantong berisi 2 jambu.",
    visual: { kind: "groups", wadah: "kantong", ico: "🍐", isi: [2, 2, 2, 2, 2, 2, 2, 2, 2] },
    layout: [kotak(18), tanda(":"), kotak(2), tanda("="), kotak(9), BARIS, kata("Ada"), kotak(9), kata("kantong.")],
    explain: "18 jambu, tiap kantong 2: 18 : 2 = 9. Ada 9 kantong."
  },

  {
    tag: "Mengelompokkan Sama Banyak",
    level: "easy",
    type: "fill",
    text: "Masukkan 9 bungkus keripik ke dalam beberapa kardus.<br>Tiap kardus berisi 3 bungkus.",
    visual: { kind: "groups", wadah: "kotak", ico: "🍟", isi: [3, 3, 3] },
    layout: [kotak(9), tanda(":"), kotak(3), tanda("="), kotak(3), BARIS, kata("Ada"), kotak(3), kata("kardus.")],
    explain: "9 bungkus, tiap kardus 3: 9 : 3 = 3. Ada 3 kardus."
  },

  {
    tag: "Mengelompokkan Sama Banyak",
    level: "normal",
    type: "fill",
    text: "20 wisatawan naik perahu mengelilingi Danau Toba. Setiap perahu dapat menampung 4 wisatawan.<br>Berapa banyak perahu yang diperlukan?",
    visual: { kind: "groups", wadah: "kantong", ico: "🧒", isi: [4, 4, 4, 4, 4] },
    layout: [kotak(20), tanda(":"), kotak(4), tanda("="), kotak(5), BARIS, kata("Ada"), kotak(5), kata("perahu yang diperlukan.")],
    explain: "20 wisatawan, tiap perahu 4 orang: 20 : 4 = 5. Diperlukan 5 perahu."
  },

  {
    tag: "Mengelompokkan Sama Banyak",
    level: "normal",
    type: "fill",
    text: "Iwan membeli 30 biskuit. Dia menyimpan 5 biskuit di setiap kotak.<br>Berapa banyak kotak yang Iwan gunakan?",
    visual: { kind: "groups", wadah: "kotak", ico: "🍪", isi: [5, 5, 5, 5, 5, 5] },
    layout: [kotak(30), tanda(":"), kotak(5), tanda("="), kotak(6), BARIS, kata("Iwan menggunakan"), kotak(6), kata("kotak.")],
    explain: "30 biskuit, tiap kotak 5: 30 : 5 = 6. Iwan menggunakan 6 kotak."
  },

  {
    tag: "Mengelompokkan Sama Banyak",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Ada 14 kaus kaki. Setiap pasang berisi 2 kaus kaki.<br>Ada berapa pasang kaus kaki?",
    visual: { kind: "array", ico: "🧦", rows: 2, cols: 7 },
    options: ["7", "12", "16", "28"],
    answer: 0,
    explain: "14 kaus kaki, tiap pasang 2: 14 : 2 = 7 pasang."
  },

  {
    tag: "Mengelompokkan Sama Banyak",
    level: "hard",
    type: "fill",
    text: "Ada 40 balon. Tiap ikat berisi 10 balon.<br>Berapa ikat balon yang ada?",
    visual: { kind: "array", ico: "🎈", rows: 4, cols: 10 },
    layout: [kotak(40), tanda(":"), kotak(10), tanda("="), kotak(4), BARIS, kata("Ada"), kotak(4), kata("ikat balon.")],
    hint: "Hitung loncat 10 sampai 40: 10, 20, 30, 40.",
    explain: "40 : 10 = 4, karena 10 + 10 + 10 + 10 = 40. Ada 4 ikat balon."
  },

  {
    tag: "Mengelompokkan Sama Banyak",
    level: "hard",
    type: "mcq",
    grid: true,
    text: "12 kue mangkuk dimasukkan ke piring. Tiap piring berisi 3 kue.<br>Berapa piring yang diperlukan?",
    visual: { kind: "array", ico: "🧁", rows: 2, cols: 6 },
    options: ["4", "3", "9", "15"],
    answer: 0,
    explain: "Tiap piring 3 kue: 3, 6, 9, 12. Ada 4 piring, jadi 12 : 3 = 4."
  },

  /* =========================================================
     3. CERITA PEMBAGIAN — 8 soal
     ========================================================= */

  {
    tag: "Cerita Pembagian",
    level: "easy",
    type: "fill",
    text: "Lengkapilah cerita pembagian berikut.",
    visual: { kind: "groups", wadah: "piring", ico: "🍒", isi: [3, 3, 3, 3] },
    layout: [kata("Ada"), kotak(12), kata("ceri seluruhnya."), BARIS, kata("Ada"), kotak(4), kata("piring."), BARIS,
      kotak(12), tanda(":"), kotak(4), tanda("="), kotak(3), BARIS, kata("Ada"), kotak(3), kata("ceri di setiap piring.")],
    explain: "12 ceri di 4 piring: 12 : 4 = 3. Ada 3 ceri di setiap piring."
  },

  {
    tag: "Cerita Pembagian",
    level: "normal",
    type: "fill",
    text: "Ada 5 sepeda. Lengkapilah cerita pembagian berikut.",
    visual: { kind: "groups", ico: "🛞", isi: [2, 2, 2, 2, 2] },
    layout: [kata("Ada"), kotak(10), kata("roda seluruhnya."), BARIS, kata("Ada"), kotak(5), kata("sepeda."), BARIS,
      kotak(10), tanda(":"), kotak(5), tanda("="), kotak(2), BARIS, kata("Ada"), kotak(2), kata("roda di setiap sepeda.")],
    explain: "10 roda pada 5 sepeda: 10 : 5 = 2. Setiap sepeda punya 2 roda."
  },

  {
    tag: "Cerita Pembagian",
    level: "normal",
    type: "fill",
    text: "Lengkapilah cerita pembagian berikut.",
    visual: { kind: "groups", ico: "🌻", isi: [4, 4, 4, 4, 4, 4] },
    layout: [kata("Ada"), kotak(24), kata("bunga seluruhnya."), BARIS, kata("Bunga disusun sama banyak dalam"), kotak(6), kata("pot."), BARIS,
      kotak(24), tanda(":"), kotak(6), tanda("="), kotak(4), BARIS, kata("Ada"), kotak(4), kata("bunga di setiap pot.")],
    explain: "24 bunga di 6 pot: 24 : 6 = 4. Ada 4 bunga di setiap pot."
  },

  {
    tag: "Cerita Pembagian",
    level: "normal",
    type: "fill",
    text: "Lengkapilah cerita pembagian berikut.",
    visual: { kind: "groups", wadah: "kotak", ico: "🥚", isi: [5, 5, 5, 5, 5, 5] },
    layout: [kata("Ada"), kotak(30), kata("butir telur seluruhnya."), BARIS, kata("Telur disusun sama banyak dalam"), kotak(6), kata("kotak."), BARIS,
      kotak(30), tanda(":"), kotak(6), tanda("="), kotak(5), BARIS, kata("Ada"), kotak(5), kata("butir telur di setiap kotak.")],
    explain: "30 telur di 6 kotak: 30 : 6 = 5. Ada 5 butir telur di setiap kotak."
  },

  {
    tag: "Cerita Pembagian",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Ada 15 buku. Buku itu disusun sama banyak di 3 rak.<br>Kalimat pembagiannya adalah ...",
    visual: { kind: "groups", wadah: "kotak", ico: "📘", isi: [5, 5, 5] },
    options: ["15 : 3 = 5", "15 − 3 = 12", "15 + 3 = 18", "3 : 15 = 5"],
    answer: 0,
    explain: "15 buku dibagi ke 3 rak: 15 : 3 = 5. Setiap rak berisi 5 buku."
  },

  {
    tag: "Cerita Pembagian",
    level: "hard",
    type: "mcq",
    text: "Cerita yang cocok untuk <b>12 : 2 = 6</b> adalah ...",
    visual: { kind: "groups", wadah: "piring", ico: "🍎", isi: [6, 6] },
    options: [
      "12 apel dibagi sama banyak kepada 2 anak. Setiap anak mendapat 6 apel.",
      "Ada 12 apel, lalu dibeli 2 apel lagi. Sekarang ada 14 apel.",
      "Ada 2 anak. Setiap anak mendapat 12 apel.",
      "Ada 12 apel, lalu dimakan 2 apel. Sisanya 10 apel."
    ],
    answer: 0,
    explain: "12 : 2 = 6 berarti 12 benda dibagi sama banyak ke 2 bagian, setiap bagian mendapat 6."
  },

  {
    tag: "Cerita Pembagian",
    level: "hard",
    type: "fill",
    text: "Ibu membeli 3 kotak donat. Setiap kotak berisi 6 donat. Semua donat dibagikan sama banyak kepada 2 anak.<br>Berapa donat yang diterima setiap anak?",
    visual: { kind: "groups", wadah: "kotak", ico: "🍩", isi: [6, 6, 6] },
    layout: [tanda("3 × 6 ="), kotak(18), BARIS, kotak(18), tanda(": 2 ="), kotak(9), BARIS, kata("Setiap anak menerima"), kotak(9), kata("donat.")],
    hint: "Hitung dulu semua donat, baru dibagi kepada 2 anak.",
    explain: "Semua donat: 3 × 6 = 18. Dibagi 2 anak: 18 : 2 = 9 donat."
  },

  {
    tag: "Cerita Pembagian",
    level: "normal",
    type: "fill",
    text: "Lengkapilah cerita pembagian berikut.",
    visual: { kind: "groups", wadah: "kotak", ico: "🖍️", isi: [10, 10, 10, 10] },
    layout: [kata("Ada"), kotak(40), kata("krayon seluruhnya."), BARIS, kata("Tiap kotak berisi"), kotak(10), kata("krayon."), BARIS,
      kotak(40), tanda(":"), kotak(10), tanda("="), kotak(4), BARIS, kata("Ada"), kotak(4), kata("kotak krayon.")],
    explain: "40 krayon, tiap kotak 10: 40 : 10 = 4. Ada 4 kotak krayon."
  },

  /* =========================================================
     4. PERKALIAN DAN PEMBAGIAN — 8 soal
     ========================================================= */

  {
    tag: "Perkalian dan Pembagian",
    level: "easy",
    type: "fill",
    text: "Ada 8 kue. Setiap kue berhias 3 lilin.<br>Lengkapilah kalimat perkalian dan pembagiannya.",
    visual: { kind: "groups", wadah: "piring", ico: "🕯️", isi: [3, 3, 3, 3, 3, 3, 3, 3] },
    layout: [tanda("8 ×"), kotak(3), tanda("="), kotak(24), BARIS, kotak(24), tanda(": 8 ="), kotak(3)],
    explain: "8 × 3 = 24, maka 24 : 8 = 3. Perkalian dan pembagian saling berhubungan."
  },

  {
    tag: "Perkalian dan Pembagian",
    level: "easy",
    type: "fill",
    text: "Ada 4 sisir pisang. Setiap sisir berisi 3 pisang.<br>Lengkapilah.",
    visual: { kind: "groups", ico: "🍌", isi: [3, 3, 3, 3] },
    layout: [tanda("4 × 3 ="), kotak(12), BARIS, tanda("12 : 4 ="), kotak(3), BARIS, tanda("12 : 3 ="), kotak(4)],
    explain: "4 × 3 = 12, maka 12 : 4 = 3 dan 12 : 3 = 4."
  },

  {
    tag: "Perkalian dan Pembagian",
    level: "normal",
    type: "fill",
    text: "Bilangan <b>15</b>, <b>5</b>, dan <b>3</b> saling berhubungan.<br>Lengkapilah.",
    visual: { kind: "groups", wadah: "piring", ico: "🍇", isi: [5, 5, 5] },
    layout: [tanda("3 × 5 ="), kotak(15), BARIS, tanda("5 × 3 ="), kotak(15), BARIS, kotak(15), tanda(": 3 = 5"), BARIS, kotak(15), tanda(": 5 = 3")],
    explain: "3 × 5 = 15 dan 5 × 3 = 15, maka 15 : 3 = 5 dan 15 : 5 = 3."
  },

  {
    tag: "Perkalian dan Pembagian",
    level: "normal",
    type: "fill",
    text: "Bilangan <b>16</b>, <b>8</b>, dan <b>2</b> saling berhubungan.<br>Lengkapilah.",
    visual: { kind: "groups", ico: "🍑", isi: [2, 2, 2, 2, 2, 2, 2, 2] },
    layout: [tanda("8 × 2 ="), kotak(16), BARIS, tanda("16 : 8 ="), kotak(2), BARIS, tanda("16 : 2 ="), kotak(8)],
    explain: "8 × 2 = 16, maka 16 : 8 = 2 dan 16 : 2 = 8."
  },

  {
    tag: "Perkalian dan Pembagian",
    level: "normal",
    type: "match",
    text: "Pasangkan kalimat perkalian dengan kalimat pembagian yang berhubungan.",
    pairs: [
      { a: "9 × 3 = 27", b: "27 : 3 = 9" },
      { a: "7 × 4 = 28", b: "28 : 4 = 7" },
      { a: "4 × 5 = 20", b: "20 : 5 = 4" },
      { a: "8 × 4 = 32", b: "32 : 4 = 8" }
    ],
    explain: "Bilangan pada perkalian dan pembagiannya sama: 9, 3, 27 · 7, 4, 28 · 4, 5, 20 · 8, 4, 32."
  },

  {
    tag: "Perkalian dan Pembagian",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Jika <b>6 × 4 = 24</b>, maka <b>24 : 4</b> = ...",
    visual: { kind: "groups", wadah: "kantong", ico: "🍫", isi: [4, 4, 4, 4, 4, 4] },
    options: ["6", "4", "20", "28"],
    answer: 0,
    explain: "6 × 4 = 24, maka 24 : 4 = 6."
  },

  {
    tag: "Perkalian dan Pembagian",
    level: "hard",
    type: "mcq",
    grid: true,
    text: "Kalimat pembagian yang berhubungan dengan <b>7 × 3 = 21</b> adalah ...",
    visual: { kind: "groups", ico: "🍡", isi: [3, 3, 3, 3, 3, 3, 3] },
    options: ["21 : 3 = 7", "21 : 7 = 4", "21 − 3 = 18", "7 : 3 = 21"],
    answer: 0,
    explain: "7 × 3 = 21 berhubungan dengan 21 : 3 = 7 dan 21 : 7 = 3."
  },

  {
    tag: "Perkalian dan Pembagian",
    level: "hard",
    type: "fill",
    text: "Ada 30 kue cokelat dalam 5 baris. Gunakan perkalian untuk mencari hasil pembagian.",
    visual: { kind: "array", ico: "🍪", rows: 5, cols: 6 },
    layout: [tanda("5 ×"), kotak(6), tanda("= 30"), BARIS, kata("Jadi,"), tanda("30 : 5 ="), kotak(6)],
    hint: "5 dikali berapa yang hasilnya 30?",
    explain: "5 × 6 = 30, jadi 30 : 5 = 6."
  },

  /* =========================================================
     5. FAKTA BILANGAN 2, 5, 10 — 10 soal
     ========================================================= */

  {
    tag: "Fakta Bilangan 2, 5, 10",
    level: "easy",
    type: "fill",
    text: "Ada 3 pasang jepit rambut. Tulislah kalimat perkaliannya.",
    visual: { kind: "groups", ico: "📎", isi: [2, 2, 2] },
    layout: [kotak(3), tanda("× 2 ="), kotak(6)],
    explain: "3 pasang, tiap pasang 2: 3 × 2 = 6 jepit rambut."
  },

  {
    tag: "Fakta Bilangan 2, 5, 10",
    level: "easy",
    type: "fill",
    text: "Ada 4 pasang sarung tangan. Tulislah kalimat perkaliannya.",
    visual: { kind: "groups", ico: "🧤", isi: [2, 2, 2, 2] },
    layout: [kotak(4), tanda("× 2 ="), kotak(8)],
    explain: "4 pasang, tiap pasang 2: 4 × 2 = 8 sarung tangan."
  },

  {
    tag: "Fakta Bilangan 2, 5, 10",
    level: "easy",
    type: "fill",
    text: "Ada 5 pasang sumpit. Tulislah kalimat perkaliannya.",
    visual: { kind: "groups", ico: "🥢", isi: [2, 2, 2, 2, 2] },
    layout: [kotak(5), tanda("× 2 ="), kotak(10)],
    explain: "5 pasang, tiap pasang 2: 5 × 2 = 10 sumpit."
  },

  {
    tag: "Fakta Bilangan 2, 5, 10",
    level: "easy",
    type: "fill",
    text: "Hitung loncat 2.",
    visual: { kind: "array", ico: "🐸", rows: 1, cols: 10 },
    layout: [tanda("2, 4, 6, 8,"), kotak(10), tanda(","), kotak(12), tanda(", 14, 16,"), kotak(18), tanda(", 20")],
    explain: "Hitung loncat 2: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20."
  },

  {
    tag: "Fakta Bilangan 2, 5, 10",
    level: "easy",
    type: "fill",
    text: "Ada 6 pak pulpen. Setiap pak berisi 2 pulpen.<br>Berapa banyak pulpen seluruhnya?",
    visual: { kind: "groups", wadah: "kotak", ico: "🖊️", isi: [2, 2, 2, 2, 2, 2] },
    layout: [kotak(6), tanda("×"), kotak(2), tanda("="), kotak(12), BARIS, kata("Ada"), kotak(12), kata("pulpen seluruhnya.")],
    explain: "6 pak isi 2: 6 × 2 = 12 pulpen."
  },

  {
    tag: "Fakta Bilangan 2, 5, 10",
    level: "normal",
    type: "fill",
    text: "Satu pasang sepatu ada 2. Lengkapilah kalimat perkalian berikut.",
    visual: { kind: "groups", ico: "👟", isi: [2, 2, 2, 2, 2, 2, 2] },
    layout: [tanda("7 × 2 ="), kotak(14), BARIS, tanda("9 × 2 ="), kotak(18), BARIS, tanda("10 × 2 ="), kotak(20)],
    explain: "7 × 2 = 14, 9 × 2 = 18, 10 × 2 = 20. Hitung loncat 2 sebanyak 7, 9, dan 10 kali."
  },

  {
    tag: "Fakta Bilangan 2, 5, 10",
    level: "normal",
    type: "fill",
    text: "Hitung loncat 5.",
    visual: { kind: "groups", ico: "⭐", isi: [5, 5, 5] },
    layout: [tanda("5, 10, 15,"), kotak(20), tanda(","), kotak(25), tanda(", 30,"), kotak(35)],
    explain: "Hitung loncat 5: 5, 10, 15, 20, 25, 30, 35."
  },

  {
    tag: "Fakta Bilangan 2, 5, 10",
    level: "normal",
    type: "fill",
    text: "Lengkapilah kalimat perkalian berikut.",
    layout: [tanda("6 × 5 ="), kotak(30), BARIS, tanda("8 × 5 ="), kotak(40), BARIS, tanda("4 × 10 ="), kotak(40)],
    hint: "Perkalian dengan 10: tambahkan angka 0 di belakang. 4 × 10 = 40.",
    explain: "6 × 5 = 30, 8 × 5 = 40, dan 4 × 10 = 40."
  },

  {
    tag: "Fakta Bilangan 2, 5, 10",
    level: "normal",
    type: "fill",
    text: "Lengkapilah kalimat pembagian berikut.",
    layout: [tanda("16 : 2 ="), kotak(8), BARIS, tanda("35 : 5 ="), kotak(7), BARIS, tanda("70 : 10 ="), kotak(7)],
    hint: "Ingat perkaliannya: 8 × 2 = 16, 7 × 5 = 35, 7 × 10 = 70.",
    explain: "16 : 2 = 8, 35 : 5 = 7, dan 70 : 10 = 7."
  },

  {
    tag: "Fakta Bilangan 2, 5, 10",
    level: "hard",
    type: "mcq",
    grid: true,
    text: "Satu tangan mempunyai 5 jari.<br>Berapa banyak jari pada 7 tangan?",
    visual: { kind: "array", ico: "🖐️", rows: 1, cols: 7 },
    options: ["35", "12", "30", "40"],
    answer: 0,
    explain: "7 tangan, tiap tangan 5 jari: 7 × 5 = 35 jari."
  },

  /* =========================================================
     6. SOAL HOTS — 7 soal
     ========================================================= */

  {
    tag: "Soal HOTS",
    level: "hard",
    type: "fill",
    text: "Ayam berkaki 2. Di kandang terlihat 18 jejak kaki ayam.<br>Ada berapa ekor ayam?",
    visual: { kind: "array", ico: "🐾", rows: 2, cols: 9 },
    layout: [tanda("18 : 2 ="), kotak(9), BARIS, kata("Ada"), kotak(9), kata("ekor ayam.")],
    explain: "Setiap ayam berkaki 2, jadi 18 : 2 = 9 ekor ayam."
  },

  {
    tag: "Soal HOTS",
    level: "hard",
    type: "mcq",
    grid: true,
    text: "Kambing 🐐 berkaki 4. Di kandang ada 24 kaki kambing.<br>Ada berapa ekor kambing?",
    options: ["6", "8", "20", "28"],
    answer: 0,
    explain: "24 : 4 = 6, karena 6 × 4 = 24. Ada 6 ekor kambing."
  },

  {
    tag: "Soal HOTS",
    level: "hard",
    type: "mcq",
    grid: true,
    text: "Aku sebuah bilangan. Jika aku dibagi 3, hasilnya 5.<br>Bilangan berapakah aku?",
    options: ["15", "8", "2", "53"],
    answer: 0,
    explain: "Bilangan : 3 = 5, maka bilangannya 3 × 5 = 15. Cek: 15 : 3 = 5."
  },

  {
    tag: "Soal HOTS",
    level: "hard",
    type: "fill",
    text: "Aku sebuah bilangan. Jika aku dikali 2, hasilnya 16.<br>Bilangan berapakah aku?",
    visual: { kind: "array", ico: "🍉", rows: 2, cols: 8 },
    layout: [kotak(8), tanda("× 2 = 16"), BARIS, kata("Aku adalah"), kotak(8)],
    hint: "16 : 2 = ?",
    explain: "16 : 2 = 8, jadi bilangannya 8. Cek: 8 × 2 = 16."
  },

  {
    tag: "Soal HOTS",
    level: "hard",
    type: "mcq",
    text: "30 kelereng akan dibagi <b>sama banyak tanpa sisa</b>.<br>Cara mana yang <b>tidak bisa</b>?",
    visual: { kind: "array", ico: "🔵", rows: 3, cols: 10 },
    options: ["Dibagi kepada 4 anak", "Dibagi kepada 2 anak", "Dibagi kepada 3 anak", "Dibagi kepada 5 anak"],
    answer: 0,
    explain: "30 : 2 = 15, 30 : 3 = 10, 30 : 5 = 6. Tetapi 30 tidak bisa dibagi 4 sama banyak: 4 × 7 = 28 masih sisa 2."
  },

  {
    tag: "Soal HOTS",
    level: "hard",
    type: "fill",
    text: "Rina punya 12 roti dan Dodi punya 8 roti. Roti mereka digabung, lalu dibagi sama banyak kepada 4 anak.<br>Berapa roti yang diterima setiap anak?",
    visual: { kind: "groups", wadah: "piring", ico: "🥐", isi: [12, 8] },
    layout: [tanda("12 + 8 ="), kotak(20), BARIS, kotak(20), tanda(": 4 ="), kotak(5)],
    explain: "Roti digabung: 12 + 8 = 20. Dibagi 4 anak: 20 : 4 = 5 roti."
  },

  {
    tag: "Soal HOTS",
    level: "hard",
    type: "fill",
    text: "Ani punya 20 stiker. Stiker itu dibagi sama banyak kepada 4 teman. Lalu setiap teman memberikan 2 stikernya kepada adiknya.<br>Berapa stiker yang masih dimiliki setiap teman?",
    visual: { kind: "array", ico: "🌟", rows: 2, cols: 10 },
    layout: [tanda("20 : 4 ="), kotak(5), BARIS, tanda("5 − 2 ="), kotak(3)],
    hint: "Bagi dulu stikernya, baru dikurangi 2.",
    explain: "20 : 4 = 5 stiker per teman. Diberikan 2 kepada adik: 5 − 2 = 3 stiker."
  },

  /* =========================================================
     MODEL BATANG PEMBAGIAN (Singapore Math) — 7 soal
     ========================================================= */

  {
    tag: "Model Batang Pembagian",
    level: "easy",
    type: "fill",
    text: "12 kue dibagi sama banyak kepada 3 anak.<br>Berapa kue yang diterima setiap anak?",
    visual: { kind: "bar", total: "12", rows: [{ parts: batangSatuan(3, "?", { ghost: true }) }] },
    layout: [kotak(12), tanda(":"), kotak(3), tanda("="), kotak(4), BARIS, kata("Setiap anak mendapat"), kotak(4), kata("kue.")],
    hint: "Batang 12 dipotong menjadi 3 bagian sama panjang.",
    explain: "12 : 3 = 4. Setiap potong batang bernilai 4."
  },

  {
    tag: "Model Batang Pembagian",
    level: "easy",
    type: "fill",
    text: "20 apel dimasukkan ke kantong. Tiap kantong berisi 5 apel.<br>Ada berapa kantong?",
    visual: { kind: "bar", total: "20", rows: [{ parts: batangSatuan(4, "5", { c: "green" }) }] },
    layout: [kotak(20), tanda(":"), kotak(5), tanda("="), kotak(4), BARIS, kata("Ada"), kotak(4), kata("kantong.")],
    explain: "Batang 20 dipotong-potong, tiap potong 5. Ada 4 potong, jadi 20 : 5 = 4 kantong."
  },

  {
    tag: "Model Batang Pembagian",
    level: "normal",
    type: "fill",
    text: "18 pensil dimasukkan sama banyak ke 2 kotak.<br>Berapa pensil di setiap kotak?",
    visual: { kind: "bar", total: "18", rows: [{ parts: batangSatuan(2, "?", { ghost: true }) }] },
    layout: [kotak(18), tanda(":"), kotak(2), tanda("="), kotak(9)],
    explain: "18 : 2 = 9 pensil di setiap kotak."
  },

  {
    tag: "Model Batang Pembagian",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Model batang ini cocok untuk kalimat ...",
    visual: { kind: "bar", total: "30", rows: [{ parts: batangSatuan(5, "?", { ghost: true }) }] },
    options: ["30 : 5", "30 × 5", "30 − 5", "30 + 5"],
    answer: 0,
    explain: "Keseluruhan 30 dibagi menjadi 5 bagian sama panjang: 30 : 5 = 6."
  },

  {
    tag: "Model Batang Pembagian",
    level: "normal",
    type: "fill",
    text: "Pita 40 cm dipotong menjadi 4 bagian sama panjang.<br>Berapa cm panjang setiap potong?",
    visual: { kind: "bar", total: "40 cm", rows: [{ parts: batangSatuan(4, "?", { ghost: true }) }] },
    layout: [tanda("40 : 4 ="), kotak(10), kata("cm")],
    explain: "40 : 4 = 10. Setiap potong pita panjangnya 10 cm."
  },

  {
    tag: "Model Batang Pembagian",
    level: "hard",
    type: "fill",
    text: "24 buku disusun sama banyak di 4 rak.<br>Lalu 2 buku diambil dari <b>setiap</b> rak.<br>Berapa buku di setiap rak sekarang?",
    visual: { kind: "bar", total: "24", rows: [{ parts: batangSatuan(4, "?", { ghost: true }) }] },
    layout: [tanda("24 : 4 ="), kotak(6), BARIS, tanda("6 − 2 ="), kotak(4)],
    explain: "24 : 4 = 6 buku per rak. Setelah diambil 2: 6 − 2 = 4 buku."
  },

  {
    tag: "Model Batang Pembagian",
    level: "hard",
    type: "fill",
    text: "Tali merah panjangnya 15 meter.<br>Tali merah <b>3 kali</b> panjang tali biru.<br>Berapa meter panjang tali biru?",
    visual: { kind: "bar", max: 3, total: "15 m", rows: [
      { nm: "Biru", parts: [{ v: 1, label: "?", ghost: true }] },
      { nm: "Merah", parts: batangSatuan(3, "", { c: "red" }) }] },
    layout: [tanda("15 : 3 ="), kotak(5), kata("meter")],
    hint: "Batang merah terdiri dari 3 batang biru.",
    explain: "15 : 3 = 5. Tali biru panjangnya 5 meter."
  }
];
