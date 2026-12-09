/* ============================================================
   BANK SOAL — UJIAN ASAS I MATEMATIKA Kelas 2 SD
   Kisi-kisi:
    1. Memahami bilangan
    2. Nilai tempat
    3. Membandingkan 2 bilangan
    4. Mengurutkan bilangan
    5. Pola bilangan
    6. Penjumlahan dan pengurangan (tanpa regrup dan regrup)
    7. Perkalian
    8. Pembagian

   Skema mengikuti lembar "Latihan Soal Matematika Kelas 2 SD"
   (contoh soal Pembagian diambil dari lembar itu):
   A. Pilihan Ganda           : mcq, 3 pilihan A–C
   B. Pilihan Ganda Kompleks  : mcqm, centang semua yang benar
   C. Isian                   : fill, jawaban angka
   D. Uraian / cerita         : fill bertingkat dengan bentuk "essay"
                                (a. jawaban, b. kalimat matematika)

   Pendekatan Singapore Math: gambar benda, ikatan bilangan,
   model batang, dan keluarga fakta perkalian–pembagian.
   Penyingkat kata(), tanda(), kotak(), BARIS, batangSatuan()
   diambil dari questions-matematika3.js.
   ============================================================ */

const MATERI_MTK_ASAS = [
  { ico: "🔤", nm: "Memahami Bilangan", ds: "Membaca dan menulis bilangan sampai 1.000" },
  { ico: "🏠", nm: "Nilai Tempat", ds: "Ratusan, puluhan, satuan, dan bentuk panjang" },
  { ico: "⚖️", nm: "Membandingkan Bilangan", ds: "Lebih besar, lebih kecil, tanda > dan <" },
  { ico: "📊", nm: "Mengurutkan Bilangan", ds: "Dari terkecil atau dari terbesar" },
  { ico: "🔢", nm: "Pola Bilangan", ds: "Loncat 2, 5, 10, 100 maju dan mundur" },
  { ico: "➕", nm: "Penjumlahan & Pengurangan", ds: "Tanpa regrup dan dengan regrup" },
  { ico: "✖️", nm: "Perkalian", ds: "Kelompok sama banyak dan penjumlahan berulang" },
  { ico: "➗", nm: "Pembagian", ds: "Membagi sama banyak dan hubungannya dengan perkalian" }
];

/* soal uraian: isian bertingkat yang masuk bagian D */
const uraian = (q) => ({ ...q, type: "fill", bentuk: "essay" });

const SOAL_MTK_ASAS = [

  /* =========================================================
     1. MEMAHAMI BILANGAN
     ========================================================= */
  {
    tag: "Memahami Bilangan", type: "mcq",
    text: "Bilangan <b>457</b> dibaca ...",
    options: ["Empat ratus lima puluh tujuh", "Empat lima tujuh", "Empat ratus tujuh puluh lima"], answer: 0,
    explain: "457 = 4 ratusan, 5 puluhan, 7 satuan, dibaca empat ratus lima puluh tujuh."
  },
  {
    tag: "Memahami Bilangan", type: "mcq",
    text: "Lambang bilangan <b>tiga ratus delapan</b> adalah ...",
    options: ["380", "308", "3008"], answer: 1,
    explain: "Tiga ratus delapan = 3 ratusan, 0 puluhan, 8 satuan = 308."
  },
  {
    tag: "Memahami Bilangan", type: "mcq",
    text: "Bilangan yang ditunjukkan blok berikut adalah ...",
    visual: { kind: "blocks", h: 2, t: 3, o: 5 },
    options: ["253", "325", "235"], answer: 2,
    explain: "2 ratusan + 3 puluhan + 5 satuan = 235."
  },
  {
    tag: "Memahami Bilangan", type: "mcq",
    text: "Lambang bilangan <b>sembilan ratus sembilan puluh</b> adalah ...",
    options: ["990", "909", "999"], answer: 0,
    explain: "Sembilan ratus sembilan puluh = 900 + 90 = 990."
  },
  {
    tag: "Memahami Bilangan", type: "mcqm",
    text: "Pasangan bilangan dan cara membaca yang benar adalah ...",
    options: ["120 = seratus dua puluh", "506 = lima ratus enam", "711 = tujuh ratus sebelas", "840 = delapan ratus empat"],
    answers: [0, 1, 2],
    explain: "840 dibaca delapan ratus empat puluh, bukan delapan ratus empat."
  },
  {
    tag: "Memahami Bilangan", type: "mcqm",
    text: "Manakah yang sama dengan bilangan <b>300</b>?",
    options: ["3 ratusan", "30 puluhan", "300 satuan", "3 puluhan"],
    answers: [0, 1, 2],
    explain: "300 = 3 ratusan = 30 puluhan = 300 satuan. Sedangkan 3 puluhan hanya 30."
  },
  {
    tag: "Memahami Bilangan", type: "fill",
    text: "Tulislah lambang bilangan <b>enam ratus empat puluh dua</b>.",
    layout: [kotak(642)],
    explain: "Enam ratus empat puluh dua = 642."
  },
  {
    tag: "Memahami Bilangan", type: "fill",
    text: "Berapa kelereng seluruhnya?",
    visual: { kind: "jars", h: 4, t: 0, o: 6 },
    layout: [kotak(406), kata("kelereng")],
    explain: "4 toples (400) + 0 kantong + 6 butir = 406 kelereng."
  },
  {
    tag: "Memahami Bilangan", type: "fill",
    text: "Tulislah lambang bilangan <b>dua ratus lima belas</b>.",
    layout: [kotak(215)],
    explain: "Dua ratus lima belas = 200 + 15 = 215."
  },
  uraian({
    tag: "Memahami Bilangan",
    text: "Ani menghitung kelereng: 3 toples berisi 100, 5 kantong berisi 10, dan 8 butir.<br>a. Berapa kelereng Ani seluruhnya?<br>b. Tuliskan bentuk panjangnya!",
    visual: { kind: "jars", h: 3, t: 5, o: 8 },
    layout: [kata("a."), kotak(358), kata("kelereng"), BARIS, kata("b."), tanda("358 ="), kotak(300), tanda("+"), kotak(50), tanda("+"), kotak(8)],
    explain: "300 + 50 + 8 = 358 kelereng."
  }),
  uraian({
    tag: "Memahami Bilangan",
    text: "Dina menyusun 6 papan ratusan, 1 batang puluhan, dan 9 kubus satuan.<br>a. Bilangan berapa yang dibuat Dina?<br>b. Jika ditambah 1 batang puluhan lagi, bilangannya menjadi berapa?",
    visual: { kind: "blocks", h: 6, t: 1, o: 9 },
    layout: [kata("a."), kotak(619), BARIS, kata("b."), kotak(629)],
    explain: "600 + 10 + 9 = 619. Ditambah 1 puluhan: 619 + 10 = 629."
  }),

  /* =========================================================
     2. NILAI TEMPAT
     ========================================================= */
  {
    tag: "Nilai Tempat", type: "mcq",
    text: "Nilai angka <b>7</b> pada bilangan 375 adalah ...",
    options: ["7", "70", "700"], answer: 1,
    explain: "Angka 7 berada di tempat puluhan, jadi nilainya 70."
  },
  {
    tag: "Nilai Tempat", type: "mcq",
    text: "Angka yang menempati <b>ratusan</b> pada bilangan 864 adalah ...",
    options: ["8", "6", "4"], answer: 0,
    explain: "864: angka 8 di ratusan, 6 di puluhan, 4 di satuan."
  },
  {
    tag: "Nilai Tempat", type: "mcq",
    text: "Bentuk panjang dari <b>529</b> adalah ...",
    options: ["5 + 2 + 9", "500 + 2 + 9", "500 + 20 + 9"], answer: 2,
    explain: "529 = 500 + 20 + 9."
  },
  {
    tag: "Nilai Tempat", type: "mcq",
    text: "Bilangan yang tepat untuk lingkaran kosong adalah ...",
    visual: { kind: "bond", whole: "425", parts: ["400", "?", "5"] },
    options: ["2", "20", "200"], answer: 1,
    explain: "425 = 400 + 20 + 5."
  },
  {
    tag: "Nilai Tempat", type: "mcqm",
    text: "Pernyataan yang benar tentang bilangan <b>643</b> adalah ...",
    options: ["Angka 6 menempati ratusan", "Nilai angka 4 adalah 40", "Angka 3 menempati satuan", "Nilai angka 6 adalah 6"],
    answers: [0, 1, 2],
    explain: "643 = 600 + 40 + 3. Nilai angka 6 adalah 600, bukan 6."
  },
  {
    tag: "Nilai Tempat", type: "mcqm",
    text: "Bilangan yang mempunyai angka 5 di tempat <b>puluhan</b> adalah ...",
    options: ["152", "356", "950", "505"],
    answers: [0, 1, 2],
    explain: "152, 356, dan 950 puluhannya 5. Pada 505 puluhannya 0."
  },
  {
    tag: "Nilai Tempat", type: "fill",
    text: "Nilai angka 8 pada bilangan <b>283</b> adalah ...",
    layout: [kotak(80)],
    explain: "Angka 8 di tempat puluhan, nilainya 80."
  },
  {
    tag: "Nilai Tempat", type: "fill",
    text: "Lengkapilah bentuk panjang berikut.",
    layout: [tanda("716 ="), kotak(700), tanda("+"), kotak(10), tanda("+ 6")],
    explain: "716 = 700 + 10 + 6."
  },
  {
    tag: "Nilai Tempat", type: "fill",
    text: "Berapa bilangan keseluruhannya?",
    visual: { kind: "bond", whole: "?", parts: ["300", "60", "4"] },
    layout: [kotak(364)],
    explain: "300 + 60 + 4 = 364."
  },
  uraian({
    tag: "Nilai Tempat",
    text: "Perhatikan tabel nilai tempat berikut.<br>a. Bilangan berapakah itu?<br>b. Berapa nilai angka 4?<br>c. Berapa nilai angka 7?",
    visual: { kind: "pvtable", digits: [4, 7, 2] },
    layout: [kata("a."), kotak(472), BARIS, kata("b."), kotak(400), BARIS, kata("c."), kotak(70)],
    explain: "472 = 400 + 70 + 2. Nilai angka 4 adalah 400 dan nilai angka 7 adalah 70."
  }),
  uraian({
    tag: "Nilai Tempat",
    text: "Aku bilangan tiga angka. Ratusanku 5, puluhanku 0, dan satuanku 9.<br>a. Bilangan berapakah aku?<br>b. Tuliskan bentuk panjangnya!",
    layout: [kata("a."), kotak(509), BARIS, kata("b."), tanda("509 ="), kotak(500), tanda("+"), kotak(9)],
    explain: "5 ratusan, 0 puluhan, 9 satuan = 509 = 500 + 9."
  }),

  /* =========================================================
     3. MEMBANDINGKAN BILANGAN
     ========================================================= */
  {
    tag: "Membandingkan Bilangan", type: "mcq",
    text: "Tanda yang tepat untuk <b>456 ... 465</b> adalah ...",
    options: ["<", ">", "="], answer: 0,
    explain: "Ratusannya sama (4). Puluhan 5 lebih kecil dari 6, jadi 456 < 465."
  },
  {
    tag: "Membandingkan Bilangan", type: "mcq",
    text: "Bilangan yang <b>lebih besar</b> dari 699 adalah ...",
    options: ["696", "701", "609"], answer: 1,
    explain: "701 punya 7 ratusan, lebih besar dari 699."
  },
  {
    tag: "Membandingkan Bilangan", type: "mcq",
    text: "Kelereng Andi 245 butir. Kelereng Budi 254 butir.<br>Pernyataan yang benar adalah ...",
    options: ["Kelereng Andi lebih banyak", "Kelereng mereka sama banyak", "Kelereng Budi lebih banyak"], answer: 2,
    explain: "254 > 245, karena puluhan 5 lebih besar dari 4. Kelereng Budi lebih banyak."
  },
  {
    tag: "Membandingkan Bilangan", type: "mcq",
    text: "Bilangan <b>terkecil</b> dari 812, 128, dan 281 adalah ...",
    options: ["128", "281", "812"], answer: 0,
    explain: "Bandingkan ratusannya: 1 < 2 < 8. Jadi yang terkecil 128."
  },
  {
    tag: "Membandingkan Bilangan", type: "mcqm",
    text: "Pernyataan yang benar adalah ...",
    options: ["345 < 354", "800 > 799", "610 < 601", "450 > 540"],
    answers: [0, 1],
    explain: "345 < 354 dan 800 > 799 benar. Yang benar 610 > 601 dan 450 < 540."
  },
  {
    tag: "Membandingkan Bilangan", type: "mcqm",
    text: "Bilangan yang <b>lebih kecil</b> dari 500 adalah ...",
    options: ["499", "450", "505", "398"],
    answers: [0, 1, 3],
    explain: "499, 450, dan 398 kurang dari 500. Sedangkan 505 lebih dari 500."
  },
  {
    tag: "Membandingkan Bilangan", type: "fill",
    text: "Di antara 703 dan 730, bilangan yang lebih besar adalah ...",
    layout: [kotak(730)],
    explain: "Ratusannya sama 7. Puluhan 3 lebih besar dari 0, jadi 730 lebih besar."
  },
  {
    tag: "Membandingkan Bilangan", type: "fill",
    text: "Bilangan <b>terbesar</b> yang dapat disusun dari kartu angka 4, 9, dan 2 adalah ...",
    layout: [kotak(942)],
    explain: "Taruh angka terbesar di ratusan: 9, lalu 4, lalu 2. Jadi 942."
  },
  {
    tag: "Membandingkan Bilangan", type: "fill",
    text: "Bilangan <b>terkecil</b> yang dapat disusun dari kartu angka 7, 1, dan 5 adalah ...",
    layout: [kotak(157)],
    explain: "Taruh angka terkecil di ratusan: 1, lalu 5, lalu 7. Jadi 157."
  },
  uraian({
    tag: "Membandingkan Bilangan",
    text: "Toko A menjual 375 roti. Toko B menjual 357 roti.<br>a. Berapa roti yang dijual toko yang lebih banyak?<br>b. Berapa selisihnya?",
    visual: { kind: "bar", rows: [
      { nm: "Toko A", parts: [{ v: 357, label: "357" }, { v: 18, label: "?", ghost: true }] },
      { nm: "Toko B", parts: [{ v: 357, label: "357", c: "orange" }] }] },
    layout: [kata("a."), kotak(375), kata("roti"), BARIS, kata("b."), kotak(375), tanda("−"), kotak(357), tanda("="), kotak(18)],
    explain: "375 > 357, jadi Toko A lebih banyak. Selisihnya 375 − 357 = 18 roti."
  }),
  uraian({
    tag: "Membandingkan Bilangan",
    text: "Rina punya 128 stiker. Dodi punya 182 stiker.<br>a. Berapa stiker milik anak yang lebih sedikit?<br>b. Berapa stiker lebih banyak milik Dodi?",
    visual: { kind: "bar", rows: [
      { nm: "Rina", parts: [{ v: 128, label: "128", c: "orange" }] },
      { nm: "Dodi", parts: [{ v: 128, label: "128" }, { v: 54, label: "?", ghost: true }] }] },
    layout: [kata("a."), kotak(128), kata("stiker"), BARIS, kata("b."), tanda("182 − 128 ="), kotak(54)],
    explain: "128 < 182, jadi stiker Rina lebih sedikit. Dodi punya 182 − 128 = 54 stiker lebih banyak."
  }),

  /* =========================================================
     4. MENGURUTKAN BILANGAN
     ========================================================= */
  {
    tag: "Mengurutkan Bilangan", type: "mcq",
    text: "Urutan dari yang <b>terkecil</b> untuk 352, 325, 532 adalah ...",
    options: ["352, 325, 532", "325, 352, 532", "532, 352, 325"], answer: 1,
    explain: "325 < 352 < 532."
  },
  {
    tag: "Mengurutkan Bilangan", type: "mcq",
    text: "Urutan dari yang <b>terbesar</b> untuk 609, 690, 96 adalah ...",
    options: ["690, 609, 96", "96, 609, 690", "609, 690, 96"], answer: 0,
    explain: "690 > 609 > 96. Ingat, 96 hanya punya dua angka."
  },
  {
    tag: "Mengurutkan Bilangan", type: "mcq",
    text: "Tinggi Ani 125 cm, Budi 132 cm, dan Cici 118 cm.<br>Siapa yang paling tinggi?",
    options: ["Ani", "Cici", "Budi"], answer: 2,
    explain: "132 > 125 > 118, jadi Budi paling tinggi."
  },
  {
    tag: "Mengurutkan Bilangan", type: "mcqm",
    text: "Urutan dari <b>terkecil ke terbesar</b> yang benar adalah ...",
    options: ["101, 110, 111", "450, 405, 504", "199, 200, 201", "760, 670, 706"],
    answers: [0, 2],
    explain: "101 < 110 < 111 dan 199 < 200 < 201 benar. Yang lain urutannya salah."
  },
  {
    tag: "Mengurutkan Bilangan", type: "mcqm",
    text: "Urutan dari <b>terbesar ke terkecil</b> yang benar adalah ...",
    options: ["900, 899, 890", "512, 521, 215", "333, 330, 303", "48, 84, 408"],
    answers: [0, 2],
    explain: "900 > 899 > 890 dan 333 > 330 > 303 benar."
  },
  {
    tag: "Mengurutkan Bilangan", type: "fill",
    text: "Bilangan yang terletak di antara 399 dan 401 adalah ...",
    layout: [kotak(400)],
    explain: "399, 400, 401. Bilangan di tengahnya 400."
  },
  {
    tag: "Mengurutkan Bilangan", type: "fill",
    text: "534, 345, dan 453 diurutkan dari yang terkecil.<br>Bilangan yang berada di <b>tengah</b> adalah ...",
    layout: [kotak(453)],
    explain: "Urutannya 345, 453, 534. Yang di tengah 453."
  },
  {
    tag: "Mengurutkan Bilangan", type: "fill",
    text: "Urutkan dari yang terkecil: 270, 207, 720.",
    layout: [kotak(207), tanda(","), kotak(270), tanda(","), kotak(720)],
    explain: "207 < 270 < 720."
  },
  uraian({
    tag: "Mengurutkan Bilangan",
    text: "Hasil panen jagung: Pak Ali 245 kg, Pak Budi 452 kg, Pak Cahyo 425 kg.<br>a. Berapa panen yang paling banyak?<br>b. Berapa panen yang paling sedikit?<br>c. Berapa selisih keduanya?",
    layout: [kata("a."), kotak(452), kata("kg"), BARIS, kata("b."), kotak(245), kata("kg"), BARIS, kata("c."), kotak(452), tanda("−"), kotak(245), tanda("="), kotak(207)],
    explain: "Paling banyak 452 kg (Pak Budi), paling sedikit 245 kg (Pak Ali). Selisihnya 452 − 245 = 207 kg."
  }),
  uraian({
    tag: "Mengurutkan Bilangan",
    text: "Buku di perpustakaan: buku cerita 318, buku sains 381, dan komik 183.<br>Urutkan banyak buku dari yang <b>terkecil</b>!",
    visual: { kind: "chart", title: "Buku di Perpustakaan", bars: [
      { nm: "Cerita", v: 318, ico: "📖" }, { nm: "Sains", v: 381, ico: "🔬" }, { nm: "Komik", v: 183, ico: "📚" }] },
    layout: [kotak(183), tanda(","), kotak(318), tanda(","), kotak(381)],
    explain: "Bandingkan ratusannya dulu: 183 paling kecil. 318 dan 381 sama-sama 3 ratusan, puluhan 1 < 8. Jadi 183, 318, 381."
  }),

  /* =========================================================
     5. POLA BILANGAN
     ========================================================= */
  {
    tag: "Pola Bilangan", type: "mcq",
    text: "2, 4, 6, 8, ...<br>Bilangan berikutnya adalah ...",
    options: ["9", "10", "12"], answer: 1,
    explain: "Polanya loncat 2: 8 + 2 = 10."
  },
  {
    tag: "Pola Bilangan", type: "mcq",
    text: "150, 160, 170, ...<br>Bilangan berikutnya adalah ...",
    options: ["180", "171", "270"], answer: 0,
    explain: "Polanya bertambah 10: 170 + 10 = 180."
  },
  {
    tag: "Pola Bilangan", type: "mcq",
    text: "Pola 300, 400, 500, ... bertambah ...",
    options: ["1", "10", "100"], answer: 2,
    explain: "Setiap bilangan bertambah 100."
  },
  {
    tag: "Pola Bilangan", type: "mcq",
    text: "25, 20, 15, 10, ...<br>Bilangan berikutnya adalah ...",
    options: ["5", "0", "15"], answer: 0,
    explain: "Polanya berkurang 5: 10 − 5 = 5."
  },
  {
    tag: "Pola Bilangan", type: "mcqm",
    text: "Pola bilangan <b>loncat 5</b> adalah ...",
    options: ["5, 10, 15, 20", "10, 15, 20, 25", "2, 4, 6, 8", "5, 6, 7, 8"],
    answers: [0, 1],
    explain: "5, 10, 15, 20 dan 10, 15, 20, 25 bertambah 5. Yang lain bertambah 2 dan 1."
  },
  {
    tag: "Pola Bilangan", type: "mcqm",
    text: "Pernyataan yang benar adalah ...",
    options: ["10 lebihnya dari 390 adalah 400", "100 kurangnya dari 500 adalah 400", "1 lebihnya dari 299 adalah 300", "10 kurangnya dari 200 adalah 100"],
    answers: [0, 1, 2],
    explain: "10 kurangnya dari 200 adalah 190, bukan 100."
  },
  {
    tag: "Pola Bilangan", type: "fill",
    text: "Lengkapilah pola bilangan berikut.",
    layout: [tanda("5, 10, 15,"), kotak(20), tanda(","), kotak(25), tanda(", 30")],
    explain: "Loncat 5: 5, 10, 15, 20, 25, 30."
  },
  {
    tag: "Pola Bilangan", type: "fill",
    text: "10 lebihnya dari <b>495</b> adalah ...",
    layout: [kotak(505)],
    explain: "495 + 10 = 505. Puluhannya penuh, jadi ratusannya bertambah."
  },
  {
    tag: "Pola Bilangan", type: "fill",
    text: "Lengkapilah pola bilangan berikut.",
    layout: [tanda("820, 720, 620,"), kotak(520), tanda(","), kotak(420)],
    explain: "Polanya berkurang 100: 620 − 100 = 520, 520 − 100 = 420."
  },
  uraian({
    tag: "Pola Bilangan",
    text: "Setiap hari Rani menabung 5 kelereng.<br>Hari ke-1: 5, hari ke-2: 10, hari ke-3: 15.<br>a. Berapa kelereng Rani pada hari ke-4?<br>b. Berapa kelereng Rani pada hari ke-6?",
    visual: { kind: "groups", ico: "🔵", isi: [5, 5, 5] },
    layout: [kata("a."), kotak(20), kata("kelereng"), BARIS, kata("b."), kotak(30), kata("kelereng")],
    explain: "Loncat 5: 5, 10, 15, 20, 25, 30. Hari ke-4 = 20 dan hari ke-6 = 30."
  }),
  uraian({
    tag: "Pola Bilangan",
    text: "Sekarang perpustakaan punya 350 buku. Setiap minggu ditambah 100 buku.<br>a. Berapa buku 1 minggu lagi?<br>b. Berapa buku 3 minggu lagi?",
    layout: [kata("a."), kotak(450), kata("buku"), BARIS, kata("b."), kotak(650), kata("buku")],
    explain: "350, 450, 550, 650. Satu minggu lagi 450 buku, tiga minggu lagi 650 buku."
  }),

  /* =========================================================
     6. PENJUMLAHAN & PENGURANGAN
     ========================================================= */
  {
    tag: "Penjumlahan & Pengurangan", type: "mcq",
    text: "234 + 152 = ...",
    options: ["376", "386", "486"], answer: 1,
    explain: "4 + 2 = 6, 3 + 5 = 8, 2 + 1 = 3. Hasilnya 386."
  },
  {
    tag: "Penjumlahan & Pengurangan", type: "mcq",
    text: "568 − 245 = ...",
    options: ["323", "313", "333"], answer: 0,
    explain: "8 − 5 = 3, 6 − 4 = 2, 5 − 2 = 3. Hasilnya 323."
  },
  {
    tag: "Penjumlahan & Pengurangan", type: "mcq",
    text: "47 + 38 = ...",
    options: ["75", "715", "85"], answer: 2,
    explain: "7 + 8 = 15, tulis 5 simpan 1 puluhan. 4 + 3 + 1 = 8. Hasilnya 85."
  },
  {
    tag: "Penjumlahan & Pengurangan", type: "mcq",
    text: "Ibu punya 250 telur. Sebanyak 125 telur terjual.<br>Sisa telur Ibu ada ...",
    options: ["125", "135", "375"], answer: 0,
    explain: "250 − 125 = 125 telur."
  },
  {
    tag: "Penjumlahan & Pengurangan", type: "mcqm",
    text: "Operasi hitung yang hasilnya <b>100</b> adalah ...",
    options: ["45 + 55", "130 − 30", "60 + 50", "200 − 110"],
    answers: [0, 1],
    explain: "45 + 55 = 100 dan 130 − 30 = 100. Sedangkan 60 + 50 = 110 dan 200 − 110 = 90."
  },
  {
    tag: "Penjumlahan & Pengurangan", type: "mcqm",
    text: "Penjumlahan yang perlu <b>me-regrup</b> (menyimpan) adalah ...",
    options: ["38 + 25", "124 + 31", "256 + 170", "402 + 115"],
    answers: [0, 2],
    explain: "38 + 25: satuan 8 + 5 = 13. 256 + 170: puluhan 5 + 7 = 12. Keduanya perlu me-regrup."
  },
  {
    tag: "Penjumlahan & Pengurangan", type: "fill",
    text: "325 + 248 = ...",
    layout: [kotak(573)],
    explain: "5 + 8 = 13, tulis 3 simpan 1. 2 + 4 + 1 = 7. 3 + 2 = 5. Hasilnya 573."
  },
  {
    tag: "Penjumlahan & Pengurangan", type: "fill",
    text: "700 − 365 = ...",
    layout: [kotak(335)],
    explain: "700 − 365 = 335. Cek: 335 + 365 = 700."
  },
  {
    tag: "Penjumlahan & Pengurangan", type: "fill",
    text: "Isilah bilangan yang hilang.",
    visual: { kind: "bond", whole: "80", parts: ["?", "25"] },
    layout: [kotak(55), tanda("+ 25 = 80")],
    explain: "80 − 25 = 55, jadi 55 + 25 = 80."
  },
  uraian({
    tag: "Penjumlahan & Pengurangan",
    text: "Kelas 2A mengumpulkan 235 botol bekas. Kelas 2B mengumpulkan 178 botol bekas.<br>a. Tuliskan kalimat matematikanya!<br>b. Berapa botol mereka seluruhnya?",
    visual: { kind: "bar", total: "?", rows: [{ parts: [{ v: 235, label: "235", c: "purple" }, { v: 178, label: "178", c: "orange" }] }] },
    layout: [kata("a."), kotak(235), tanda("+"), kotak(178), tanda("="), kotak(413), BARIS, kata("b."), kotak(413), kata("botol")],
    explain: "235 + 178 = 413 botol."
  }),
  uraian({
    tag: "Penjumlahan & Pengurangan",
    text: "Pak Tono punya 500 bibit pohon. Sebanyak 275 bibit sudah ditanam.<br>a. Tuliskan kalimat matematikanya!<br>b. Berapa bibit yang belum ditanam?",
    visual: { kind: "bar", total: "500", rows: [{ parts: [{ v: 275, label: "275", c: "green" }, { v: 225, label: "?", ghost: true }] }] },
    layout: [kata("a."), kotak(500), tanda("−"), kotak(275), tanda("="), kotak(225), BARIS, kata("b."), kotak(225), kata("bibit")],
    explain: "500 − 275 = 225 bibit."
  }),

  /* =========================================================
     7. PERKALIAN
     ========================================================= */
  {
    tag: "Perkalian", type: "mcq",
    text: "Kalimat perkalian yang sesuai dengan gambar adalah ...",
    visual: { kind: "groups", wadah: "piring", ico: "🍓", isi: [4, 4, 4] },
    options: ["4 + 3 = 7", "3 × 4 = 12", "3 × 3 = 9"], answer: 1,
    explain: "Ada 3 piring, tiap piring berisi 4 stroberi: 3 × 4 = 12."
  },
  {
    tag: "Perkalian", type: "mcq",
    text: "5 + 5 + 5 + 5 sama dengan ...",
    options: ["4 × 5", "5 × 5", "4 + 5"], answer: 0,
    explain: "Angka 5 dijumlahkan 4 kali, jadi 4 × 5."
  },
  {
    tag: "Perkalian", type: "mcq",
    text: "Hasil dari 6 × 2 adalah ...",
    options: ["8", "62", "12"], answer: 2,
    explain: "6 × 2 = 2 + 2 + 2 + 2 + 2 + 2 = 12."
  },
  {
    tag: "Perkalian", type: "mcq",
    text: "Satu sepeda mempunyai 2 roda.<br>Banyak roda pada 7 sepeda adalah ...",
    options: ["14", "9", "72"], answer: 0,
    explain: "7 × 2 = 14 roda."
  },
  {
    tag: "Perkalian", type: "mcqm",
    text: "Perkalian yang hasilnya <b>20</b> adalah ...",
    options: ["4 × 5", "2 × 10", "5 × 4", "3 × 6"],
    answers: [0, 1, 2],
    explain: "4 × 5, 2 × 10, dan 5 × 4 hasilnya 20. Sedangkan 3 × 6 = 18."
  },
  {
    tag: "Perkalian", type: "mcqm",
    text: "Pernyataan yang benar adalah ...",
    options: ["3 × 4 = 4 × 3", "2 × 5 = 5 + 5", "6 × 1 = 7", "5 × 2 = 10"],
    answers: [0, 1, 3],
    explain: "6 × 1 = 6, bukan 7."
  },
  {
    tag: "Perkalian", type: "fill",
    text: "8 × 5 = ...",
    layout: [kotak(40)],
    explain: "Hitung loncat 5 sebanyak 8 kali: 5, 10, 15, 20, 25, 30, 35, 40."
  },
  {
    tag: "Perkalian", type: "fill",
    text: "Tuliskan kalimat perkalian dari barisan berikut.",
    visual: { kind: "array", ico: "🧁", rows: 4, cols: 6 },
    layout: [kotak(4), tanda("×"), kotak(6), tanda("="), kotak(24)],
    explain: "Ada 4 baris, tiap baris 6 kue: 4 × 6 = 24."
  },
  {
    tag: "Perkalian", type: "fill",
    text: "Isilah bilangan yang hilang.",
    layout: [tanda("3 ×"), kotak(7), tanda("= 21")],
    explain: "3 × 7 = 21."
  },
  uraian({
    tag: "Perkalian",
    text: "Ibu membeli 4 kotak donat. Setiap kotak berisi 6 donat.<br>a. Tuliskan kalimat perkaliannya!<br>b. Berapa donat seluruhnya?",
    visual: { kind: "bar", total: "?", rows: [{ parts: batangSatuan(4, "6") }] },
    layout: [kata("a."), kotak(4), tanda("×"), kotak(6), tanda("="), kotak(24), BARIS, kata("b."), kotak(24), kata("donat")],
    explain: "4 × 6 = 24 donat."
  }),
  uraian({
    tag: "Perkalian",
    text: "Di kandang ada 5 kambing. Setiap kambing berkaki 4. Di kandang juga ada 2 ayam yang masing-masing berkaki 2.<br>a. Berapa kaki kambing seluruhnya?<br>b. Berapa kaki semua hewan di kandang?",
    layout: [kata("a."), kotak(5), tanda("×"), kotak(4), tanda("="), kotak(20), BARIS, kata("b."), tanda("20 + 4 ="), kotak(24)],
    hint: "Kaki 2 ayam: 2 × 2 = 4.",
    explain: "Kaki kambing 5 × 4 = 20. Kaki ayam 2 × 2 = 4. Seluruhnya 20 + 4 = 24 kaki."
  }),

  /* =========================================================
     8. PEMBAGIAN (sebagian besar dari lembar latihan)
     ========================================================= */
  {
    tag: "Pembagian", type: "mcq",
    text: "Ada 12 buah apel dikelompokkan menjadi 3 kelompok sama banyak.<br>Setiap kelompok berisi ... apel.",
    visual: { kind: "array", ico: "🍎", rows: 2, cols: 6 },
    options: ["3", "4", "5"], answer: 1,
    explain: "12 : 3 = 4 apel."
  },
  {
    tag: "Pembagian", type: "mcq",
    text: "Hasil dari 10 : 2 adalah ...",
    options: ["4", "5", "6"], answer: 1,
    explain: "10 : 2 = 5, karena 5 × 2 = 10."
  },
  {
    tag: "Pembagian", type: "mcq",
    text: "Ibu mempunyai 15 kue. Kue tersebut dibagikan kepada 5 anak sama banyak.<br>Setiap anak mendapatkan ... kue.",
    visual: { kind: "array", ico: "🧁", rows: 3, cols: 5 },
    options: ["2", "3", "4"], answer: 1,
    explain: "15 : 5 = 3 kue."
  },
  {
    tag: "Pembagian", type: "mcq",
    text: "Jika 3 × 4 = 12, maka 12 : 3 = ...",
    options: ["3", "4", "5"], answer: 1,
    explain: "3 × 4 = 12, maka 12 : 3 = 4."
  },
  {
    tag: "Pembagian", type: "mcq",
    text: "Hasil dari 16 : 4 adalah ...",
    options: ["2", "3", "4"], answer: 2,
    explain: "16 : 4 = 4, karena 4 × 4 = 16."
  },
  {
    tag: "Pembagian", type: "mcqm",
    text: "Operasi pembagian yang hasilnya <b>4</b> adalah ...",
    options: ["8 : 2", "12 : 3", "10 : 2", "16 : 4"],
    answers: [0, 1, 3],
    explain: "8 : 2 = 4, 12 : 3 = 4, 16 : 4 = 4. Sedangkan 10 : 2 = 5."
  },
  {
    tag: "Pembagian", type: "mcqm",
    text: "Jika 3 × 5 = 15, maka kalimat pembagian yang benar adalah ...",
    options: ["15 : 3 = 5", "15 : 5 = 3", "15 : 2 = 5", "15 : 3 = 3"],
    answers: [0, 1],
    explain: "Keluarga fakta 3, 5, 15: 15 : 3 = 5 dan 15 : 5 = 3."
  },
  {
    tag: "Pembagian", type: "mcqm",
    text: "Contoh kegiatan pembagian sama banyak adalah ...",
    options: [
      "12 permen dibagikan kepada 3 anak sama banyak",
      "10 pensil dimasukkan ke dalam 2 kotak sama banyak",
      "8 buku ditumpuk menjadi satu tumpukan",
      "15 jeruk dimasukkan ke dalam 5 keranjang sama banyak"
    ],
    answers: [0, 1, 3],
    explain: "Menumpuk 8 buku menjadi satu tumpukan tidak membagi menjadi beberapa bagian sama banyak."
  },
  {
    tag: "Pembagian", type: "mcqm",
    text: "Pernyataan yang benar tentang hubungan perkalian dan pembagian adalah ...",
    options: [
      "Pembagian merupakan kebalikan dari perkalian",
      "2 × 5 = 10, maka 10 : 2 = 5",
      "3 × 4 = 12, maka 12 : 3 = 3",
      "4 × 2 = 8, maka 8 : 4 = 2"
    ],
    answers: [0, 1, 3],
    explain: "3 × 4 = 12, maka 12 : 3 = 4, bukan 3."
  },
  {
    tag: "Pembagian", type: "mcqm",
    text: "Hasil pembagian yang benar adalah ...",
    options: ["12 : 4 = 3", "18 : 3 = 6", "20 : 5 = 5", "10 : 2 = 5"],
    answers: [0, 1, 3],
    explain: "20 : 5 = 4, bukan 5."
  },
  {
    tag: "Pembagian", type: "fill",
    text: "8 : 2 = ...",
    layout: [kotak(4)],
    explain: "8 : 2 = 4, karena 4 × 2 = 8."
  },
  {
    tag: "Pembagian", type: "fill",
    text: "15 : 3 = ...",
    layout: [kotak(5)],
    explain: "15 : 3 = 5, karena 5 × 3 = 15."
  },
  {
    tag: "Pembagian", type: "fill",
    text: "20 : 4 = ...",
    layout: [kotak(5)],
    explain: "20 : 4 = 5, karena 5 × 4 = 20."
  },
  {
    tag: "Pembagian", type: "fill",
    text: "Jika 4 × 3 = 12, maka 12 : 4 = ...",
    layout: [kotak(3)],
    explain: "4 × 3 = 12, maka 12 : 4 = 3."
  },
  {
    tag: "Pembagian", type: "fill",
    text: "Ada 18 permen yang dikelompokkan menjadi 3 kelompok sama banyak.<br>Setiap kelompok berisi ... permen.",
    visual: { kind: "array", ico: "🍬", rows: 3, cols: 6 },
    layout: [kotak(6), kata("permen")],
    explain: "18 : 3 = 6 permen."
  },
  uraian({
    tag: "Pembagian",
    text: "Budi mempunyai 12 buah jeruk. Jeruk tersebut dimasukkan ke dalam 3 keranjang sama banyak.<br>a. Berapa jeruk dalam setiap keranjang?<br>b. Tuliskan kalimat matematikanya!",
    visual: { kind: "bar", total: "12", rows: [{ parts: batangSatuan(3, "?", { ghost: true }) }] },
    layout: [kata("a."), kotak(4), kata("jeruk"), BARIS, kata("b."), kotak(12), tanda(":"), kotak(3), tanda("="), kotak(4)],
    explain: "12 : 3 = 4. Setiap keranjang berisi 4 jeruk."
  }),
  uraian({
    tag: "Pembagian",
    text: "Ibu mempunyai 20 buah kue. Kue tersebut dibagikan kepada 5 anak sama banyak.<br>a. Berapa kue yang diterima setiap anak?<br>b. Tuliskan kalimat matematikanya!",
    visual: { kind: "bar", total: "20", rows: [{ parts: batangSatuan(5, "?", { ghost: true }) }] },
    layout: [kata("a."), kotak(4), kata("kue"), BARIS, kata("b."), kotak(20), tanda(":"), kotak(5), tanda("="), kotak(4)],
    explain: "20 : 5 = 4. Setiap anak menerima 4 kue."
  }),
  uraian({
    tag: "Pembagian",
    text: "Perhatikan hubungan perkalian berikut!<br><b>4 × 5 = 20</b><br>Tuliskan dua kalimat pembagiannya!",
    layout: [tanda("20 : 4 ="), kotak(5), BARIS, tanda("20 : 5 ="), kotak(4)],
    explain: "Keluarga fakta 4, 5, 20: 20 : 4 = 5 dan 20 : 5 = 4."
  }),
  uraian({
    tag: "Pembagian",
    text: "Ayah membeli 16 pensil. Pensil tersebut dibagi menjadi 4 kelompok sama banyak.<br>a. Tuliskan kalimat matematikanya!<br>b. Berapa pensil setiap kelompok?",
    visual: { kind: "groups", ico: "✏️", isi: [4, 4, 4, 4] },
    layout: [kata("a."), kotak(16), tanda(":"), kotak(4), tanda("="), kotak(4), BARIS, kata("b."), kotak(4), kata("pensil")],
    explain: "16 : 4 = 4 pensil setiap kelompok."
  }),
  uraian({
    tag: "Pembagian",
    text: "Lengkapilah cerita pembagian dari gambar berikut!",
    visual: { kind: "groups", wadah: "kotak", ico: "🌷", isi: [5, 5, 5, 5, 5] },
    layout: [kata("Ada"), kotak(25), kata("bunga seluruhnya."), BARIS, kata("Bunga dibagi ke dalam"), kotak(5), kata("pot."), BARIS,
      kotak(25), tanda(":"), kotak(5), tanda("="), kotak(5), BARIS, kata("Setiap pot berisi"), kotak(5), kata("bunga.")],
    explain: "25 bunga di 5 pot: 25 : 5 = 5 bunga di setiap pot."
  })
];
