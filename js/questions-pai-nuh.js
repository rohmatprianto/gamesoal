/* ============================================================
   BANK SOAL — PENDIDIKAN AGAMA ISLAM, Kelas 2 SD
   Bab VI "Kisah Nabi Nuh A.s.". 70 soal, 11 materi.
   Setiap sesi menampilkan 20 soal acak sesuai tingkat.

   Sumber: buku Pendidikan Agama Islam dan Budi Pekerti SD
   Kelas II, Bab VI (hlm. ±97–114): tilawah Surah Az-Zalzalah,
   mengenal Nabi Nuh, Bani Rasib, pengikut Nabi Nuh, mukjizat
   kapal dan selamat dari banjir besar, meneladani sikap Nabi Nuh
   (rendah hati, penyabar, amanah, kerja keras), Ayo Membaca
   awal mula menyembah patung, Sekilas Info kendaraan, tokoh
   K.H. Abdul Syakur, uji kompetensi, dan soal AKM.

   Lafal Arab ditulis dalam <span class="ar">...</span> agar
   memakai font Arab dan arah tulisan kanan-ke-kiri.

   Banyak soal memakai "kecuali", "bukan", "yang salah", atau
   "yang benar" tanpa dicetak tebal, untuk melatih anak membaca
   pertanyaan dengan teliti.

   Setiap soal menuliskan tingkatnya sendiri lewat "level":
   - easy   : mengingat pengertian dan fakta dasar   (20 soal)
   - normal : soal "kecuali", menjodohkan, mengurutkan (30 soal)
   - hard   : lafal Arab, cerita, dan menalar        (20 soal)

   TIPE SOAL: mcq / match / order / group / fill
   ============================================================ */

/* lafal Arab Surah Az-Zalzalah ayat 1–5 */
const AR_ZLZ_1 = '<span class="ar">إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا</span>';
const AR_ZLZ_2 = '<span class="ar">وَأَخْرَجَتِ الْأَرْضُ أَثْقَالَهَا</span>';
const AR_ZLZ_3 = '<span class="ar">وَقَالَ الْإِنْسَانُ مَا لَهَا</span>';
const AR_ZLZ_4 = '<span class="ar">يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا</span>';
const AR_ZLZ_5 = '<span class="ar">بِأَنَّ رَبَّكَ أَوْحٰى لَهَا</span>';

const MATERI_PAI_NUH = [
  { ico: "👳", nm: "Mengenal Nabi Nuh", ds: "Putra Lamik, cucu Nabi Idris, nabi ketiga, nabi pada usia 480 tahun" },
  { ico: "🗿", nm: "Bani Rasib", ds: "Kaum yang zalim, sombong, dan menyembah berhala" },
  { ico: "👥", nm: "Pengikut Nabi Nuh", ds: "80 orang dari kalangan orang miskin" },
  { ico: "🚢", nm: "Kapal Nabi Nuh", ds: "Mukjizat kapal besar, manusia pertama yang membuat kapal" },
  { ico: "🌊", nm: "Banjir Besar", ds: "Azab bagi Bani Rasib, Kan'an tenggelam, Nabi Nuh selamat" },
  { ico: "🙇", nm: "Rendah Hati", ds: "Tidak membalas hinaan, tidak memilih-milih teman" },
  { ico: "⏳", nm: "Penyabar", ds: "Sabar menghadapi musibah dan menjalankan perintah Allah" },
  { ico: "🤝", nm: "Amanah", ds: "Harus dijalankan, tidak boleh dikhianati" },
  { ico: "💪", nm: "Kerja Keras", ds: "Tidak ada keberhasilan tanpa kerja keras" },
  { ico: "📜", nm: "Surah Az-Zalzalah", ds: "Tilawah ayat 1–5: lafal Arab, Latin, dan arti" },
  { ico: "📖", nm: "Bacaan dan Tokoh", ds: "Awal mula menyembah patung, kendaraan, K.H. Abdul Syakur" }
];

/* cerita yang dipakai bersama beberapa soal */
const CERITA_NUH_BANJIR = {
  kind: "story",
  title: "Banjir Besar",
  lines: [
    "Bani Rasib menantang Nabi Nuh a.s. untuk mendatangkan azab.",
    "Allah mengeluarkan air dari dalam tanah. Nabi Nuh mengajak pengikutnya dan hewan-hewan menaiki kapal.",
    "Nabi Nuh tetap mengajak Bani Rasib dan Kan'an menyembah Allah, tetapi mereka menolak.",
    "Mereka memilih menyelamatkan diri ke puncak gunung. Allah menurunkan hujan lebat dari langit.",
    "Banjir besar menenggelamkan Bani Rasib. Kan'an juga ikut tenggelam.",
    "Nabi Nuh memohon agar Allah meredakan banjir. Nabi Nuh dan pengikutnya selamat lalu bersujud syukur."
  ]
};

const CERITA_PATUNG = {
  kind: "story",
  title: "Awal Mula Menyembah Patung",
  lines: [
    "Pada zaman Nabi Nuh a.s. terdapat orang-orang saleh, yaitu Wad, Suwa, Yaghust, Ya'uq, dan Nashr.",
    "Mereka sangat dicintai masyarakat. Suatu ketika mereka meninggal dunia.",
    "Masyarakat sangat sedih, lalu membuat patung-patung yang diberi nama orang-orang saleh itu.",
    "Lalu masyarakat menganggap patung-patung itu sebagai Tuhan dan menyembahnya."
  ]
};

const SOAL_PAI_NUH = [

  /* =========================================================
     1. MENGENAL NABI NUH — 8 soal
     ========================================================= */

  {
    tag: "Mengenal Nabi Nuh",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Nabi Nuh a.s. adalah putra dari ...",
    options: ["Lamik", "Idris", "Kan'an", "Rasib"],
    answer: 0,
    explain: "Nabi Nuh a.s. adalah putra dari Lamik."
  },

  {
    tag: "Mengenal Nabi Nuh",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Nabi Nuh a.s. adalah cucu dari ...",
    options: ["Nabi Idris a.s.", "Nabi Ibrahim a.s.", "Nabi Hud a.s.", "Nabi Musa a.s."],
    answer: 0,
    explain: "Nabi Nuh a.s. merupakan cucu Nabi Idris a.s."
  },

  {
    tag: "Mengenal Nabi Nuh",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Nabi Nuh a.s. adalah nabi yang ...",
    options: ["Ketiga", "Pertama", "Kedua", "Keempat"],
    answer: 0,
    explain: "Nabi Nuh a.s. adalah nabi yang ketiga."
  },

  {
    tag: "Mengenal Nabi Nuh",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Nabi Nuh a.s. diangkat menjadi nabi pada usia ...",
    options: ["480 tahun", "950 tahun", "450 tahun", "80 tahun"],
    answer: 0,
    explain: "Nabi Nuh a.s. menjadi nabi pada usia 480 tahun."
  },

  {
    tag: "Mengenal Nabi Nuh",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Beriman kepada nabi dan rasul adalah rukun iman ke- ...",
    options: ["Empat", "Dua", "Lima", "Enam"],
    answer: 0,
    explain: "Beriman kepada nabi dan rasul adalah rukun iman keempat."
  },

  {
    tag: "Mengenal Nabi Nuh",
    level: "normal",
    type: "match",
    text: "Jodohkan tentang Nabi Nuh a.s.",
    pairs: [
      { a: "Ayahnya", b: "Lamik" },
      { a: "Kakeknya", b: "Nabi Idris a.s." },
      { a: "Kaumnya", b: "Bani Rasib" },
      { a: "Anak yang menolak dakwah", b: "Kan'an" }
    ],
    explain: "Nabi Nuh putra Lamik, cucu Nabi Idris, kaumnya Bani Rasib, dan anaknya yang menolak dakwah adalah Kan'an."
  },

  {
    tag: "Mengenal Nabi Nuh",
    level: "hard",
    type: "fill",
    text: "Nabi Nuh a.s. menjadi nabi pada usia ... tahun",
    layout: [{ t: "slot", ans: 480, max: 3 }],
    explain: "Nabi Nuh a.s. menjadi nabi pada usia 480 tahun."
  },

  {
    tag: "Mengenal Nabi Nuh",
    level: "hard",
    type: "mcq",
    text: "Pernyataan yang salah tentang Nabi Nuh a.s. adalah ...",
    options: [
      "Nabi Nuh adalah nabi yang pertama",
      "Nabi Nuh adalah putra dari Lamik",
      "Nabi Nuh adalah cucu Nabi Idris a.s.",
      "Nabi Nuh menjadi nabi pada usia 480 tahun"
    ],
    answer: 0,
    explain: "Nabi Nuh adalah nabi yang ketiga, bukan nabi yang pertama."
  },

  /* =========================================================
     2. BANI RASIB — 7 soal
     ========================================================= */

  {
    tag: "Bani Rasib",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Kaum Nabi Nuh a.s. bernama ...",
    options: ["Bani Rasib", "Bani Israil", "Bani Hasim", "Bani Lamik"],
    answer: 0,
    explain: "Kaum Nabi Nuh a.s. bernama Bani Rasib."
  },

  {
    tag: "Bani Rasib",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Bani Rasib suka menyembah ...",
    options: ["Berhala", "Allah Swt.", "Matahari", "Laut"],
    answer: 0,
    explain: "Bani Rasib adalah kaum yang zalim, sombong, dan suka menyembah berhala."
  },

  {
    tag: "Bani Rasib",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Sifat Bani Rasib adalah berikut, kecuali ...",
    options: ["Rendah hati", "Zalim", "Sombong", "Suka menyembah berhala"],
    answer: 0,
    explain: "Bani Rasib zalim, sombong, dan suka menyembah berhala. Yang rendah hati adalah Nabi Nuh."
  },

  {
    tag: "Bani Rasib",
    level: "normal",
    type: "mcq",
    text: "Nabi Nuh a.s. mengajak Bani Rasib agar ...",
    options: [
      "Menyembah Allah Swt.",
      "Menyembah berhala",
      "Membuat patung",
      "Pindah ke gunung"
    ],
    answer: 0,
    explain: "Nabi Nuh mengajak Bani Rasib menyembah Allah, meninggalkan perbuatan buruk, dan melakukan perbuatan baik."
  },

  {
    tag: "Bani Rasib",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Bani Rasib menghina Nabi Nuh a.s. sebagai ...",
    options: ["Manusia miskin", "Manusia aneh", "Manusia biasa", "Manusia kaya"],
    answer: 0,
    explain: "Bani Rasib menghina Nabi Nuh sebagai orang miskin."
  },

  {
    tag: "Bani Rasib",
    level: "hard",
    type: "mcq",
    text: "Bani Rasib mendapatkan azab dari Allah karena ...",
    options: [
      "Menolak menyembah Allah dan menantang Nabi Nuh mendatangkan azab",
      "Membantu Nabi Nuh membuat kapal",
      "Menjadi pengikut Nabi Nuh",
      "Bersujud syukur kepada Allah"
    ],
    answer: 0,
    explain: "Bani Rasib menolak dakwah Nabi Nuh dan menantang Nabi Nuh untuk mendatangkan azab."
  },

  {
    tag: "Bani Rasib",
    level: "hard",
    type: "group",
    text: "Kelompokkan ajakan Nabi Nuh kepada Bani Rasib.",
    bins: [
      { id: "lakukan", nm: "Dilakukan", ico: "✅" },
      { id: "tinggal", nm: "Ditinggalkan", ico: "❌" }
    ],
    items: [
      { v: "Menyembah Allah Swt.", bin: "lakukan" },
      { v: "Melakukan perbuatan baik", bin: "lakukan" },
      { v: "Menyembah berhala", bin: "tinggal" },
      { v: "Bersikap sombong", bin: "tinggal" },
      { v: "Berbuat zalim", bin: "tinggal" }
    ],
    explain: "Nabi Nuh mengajak menyembah Allah dan berbuat baik, serta meninggalkan perbuatan buruk seperti menyembah berhala, sombong, dan zalim."
  },

  /* =========================================================
     3. PENGIKUT NABI NUH — 4 soal
     ========================================================= */

  {
    tag: "Pengikut Nabi Nuh",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Jumlah pengikut Nabi Nuh a.s. adalah ... orang",
    options: ["80", "90", "480", "8"],
    answer: 0,
    explain: "Pengikut Nabi Nuh a.s. hanya berjumlah 80 orang."
  },

  {
    tag: "Pengikut Nabi Nuh",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Para pengikut Nabi Nuh a.s. berasal dari kalangan ...",
    options: ["Orang miskin", "Orang kaya", "Orang yatim", "Raja"],
    answer: 0,
    explain: "Pengikut Nabi Nuh a.s. berasal dari kalangan orang miskin."
  },

  {
    tag: "Pengikut Nabi Nuh",
    level: "normal",
    type: "mcq",
    text: "Nabi Nuh a.s. tidak memiliki banyak pengikut karena ...",
    options: [
      "Bani Rasib menolak dakwahnya",
      "Nabi Nuh tidak mau berdakwah",
      "Nabi Nuh sombong",
      "Nabi Nuh tinggal di gunung"
    ],
    answer: 0,
    explain: "Bani Rasib suka menghina dan menolak dakwah Nabi Nuh, sehingga pengikutnya sedikit."
  },

  {
    tag: "Pengikut Nabi Nuh",
    level: "hard",
    type: "mcq",
    text: "Pernyataan yang benar tentang pengikut Nabi Nuh a.s. adalah ...",
    options: [
      "Mereka mau menerima ajakan Nabi Nuh dan hanya menyembah Allah",
      "Mereka berasal dari kalangan orang kaya",
      "Jumlah mereka banyak tidak terhitung",
      "Mereka ikut tenggelam dalam banjir besar"
    ],
    answer: 0,
    explain: "Pengikut Nabi Nuh berjumlah 80 orang dari kalangan orang miskin, hanya menyembah Allah, dan selamat dari banjir."
  },

  /* =========================================================
     4. KAPAL NABI NUH — 8 soal
     ========================================================= */

  {
    tag: "Kapal Nabi Nuh",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Mukjizat Nabi Nuh a.s. berupa ...",
    options: ["Kapal yang besar", "Tongkat", "Unta", "Api"],
    answer: 0,
    explain: "Mukjizat Nabi Nuh a.s. berupa kapal yang besar."
  },

  {
    tag: "Kapal Nabi Nuh",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Manusia pertama yang membuat kapal adalah ...",
    options: ["Nabi Nuh a.s.", "Nabi Yusuf a.s.", "Nabi Musa a.s.", "Nabi Idris a.s."],
    answer: 0,
    explain: "Nabi Nuh a.s. adalah manusia pertama yang membuat kapal."
  },

  {
    tag: "Kapal Nabi Nuh",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Allah memerintahkan Nabi Nuh a.s. untuk membuat ...",
    options: ["Kapal", "Gunung", "Bintang", "Patung"],
    answer: 0,
    explain: "Allah Swt. memerintahkan Nabi Nuh a.s. membuat kapal."
  },

  {
    tag: "Kapal Nabi Nuh",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Kapal Nabi Nuh dibuat atas bimbingan ...",
    options: ["Wahyu Allah", "Bani Rasib", "Kan'an", "Raja"],
    answer: 0,
    explain: "Kapal itu dibuat atas bimbingan wahyu Allah."
  },

  {
    tag: "Kapal Nabi Nuh",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Kapal Nabi Nuh a.s. dinaiki oleh ...",
    options: ["Pengikut Nabi Nuh a.s.", "Bani Rasib", "Kan'an", "Para penyembah berhala"],
    answer: 0,
    explain: "Kapal Nabi Nuh dinaiki oleh pengikut Nabi Nuh dan hewan-hewan."
  },

  {
    tag: "Kapal Nabi Nuh",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Kapal Nabi Nuh diselesaikan dengan ...",
    options: ["Kerja keras", "Bermalas-malasan", "Bantuan Bani Rasib", "Marah-marah"],
    answer: 0,
    explain: "Kapal Nabi Nuh diselesaikan dengan kerja keras."
  },

  {
    tag: "Kapal Nabi Nuh",
    level: "hard",
    type: "mcq",
    grid: true,
    text: "Ketika terjadi banjir besar, kapal Nabi Nuh a.s. dinaiki oleh ...",
    options: ["Manusia dan hewan", "Manusia saja", "Hewan saja", "Bani Rasib"],
    answer: 0,
    explain: "Kapal itu berisi pengikut Nabi Nuh dan hewan-hewan."
  },

  {
    tag: "Kapal Nabi Nuh",
    level: "hard",
    type: "mcq",
    text: "Saat Nabi Nuh membuat kapal, Bani Rasib menghina Nabi Nuh dan pengikutnya. Sikap Nabi Nuh kepada Bani Rasib adalah ...",
    options: [
      "Tetap sabar dan tidak membalas",
      "Membalas menghina",
      "Berhenti membuat kapal",
      "Tidak peduli kepada pengikutnya"
    ],
    answer: 0,
    explain: "Nabi Nuh dan pengikutnya tetap sabar membuat kapal dan tidak membalas perbuatan Bani Rasib."
  },

  /* =========================================================
     5. BANJIR BESAR — 9 soal
     ========================================================= */

  {
    tag: "Banjir Besar",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Azab yang diberikan Allah kepada Bani Rasib adalah ...",
    options: ["Banjir besar", "Kapal besar", "Berhala", "Angin kencang"],
    answer: 0,
    explain: "Allah memberikan azab kepada Bani Rasib berupa banjir besar."
  },

  {
    tag: "Banjir Besar",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Putra Nabi Nuh a.s. yang menolak dakwahnya bernama ...",
    options: ["Kan'an", "Yafits", "Sam", "Ham"],
    answer: 0,
    explain: "Kan'an adalah putra Nabi Nuh yang menolak dakwahnya."
  },

  {
    tag: "Banjir Besar",
    level: "easy",
    type: "mcq",
    text: "Setelah selamat dari banjir, Nabi Nuh dan pengikutnya ...",
    options: ["Bersujud syukur", "Menyembah patung", "Marah-marah", "Pergi ke gunung"],
    answer: 0,
    explain: "Nabi Nuh dan pengikutnya bersujud syukur kepada Allah."
  },

  {
    tag: "Banjir Besar",
    level: "normal",
    type: "fill",
    text: "Nabi Nuh a.s. memiliki ... orang anak",
    layout: [{ t: "slot", ans: 4, max: 1 }],
    explain: "Anak Nabi Nuh ada empat: Kan'an, Yafits, Sam, dan Ham."
  },

  {
    tag: "Banjir Besar",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Berikut anak Nabi Nuh a.s., kecuali ...",
    options: ["Lamik", "Kan'an", "Yafits", "Ham"],
    answer: 0,
    explain: "Lamik adalah ayah Nabi Nuh. Anak Nabi Nuh adalah Kan'an, Yafits, Sam, dan Ham."
  },

  {
    tag: "Banjir Besar",
    level: "normal",
    type: "mcq",
    grid: true,
    visual: CERITA_NUH_BANJIR,
    text: "Bani Rasib dan Kan'an menyelamatkan diri ke ...",
    options: ["Puncak gunung", "Dalam kapal", "Dalam gua", "Dalam rumah"],
    answer: 0,
    explain: "Mereka menolak naik kapal dan memilih menyelamatkan diri ke puncak gunung."
  },

  {
    tag: "Banjir Besar",
    level: "hard",
    type: "mcq",
    visual: CERITA_NUH_BANJIR,
    text: "Air banjir besar pada zaman Nabi Nuh berasal dari ...",
    options: [
      "Hujan lebat dari langit dan air dari dalam bumi",
      "Air laut saja",
      "Air sungai saja",
      "Air yang dibawa Bani Rasib"
    ],
    answer: 0,
    explain: "Allah mengeluarkan air dari dalam tanah dan menurunkan hujan lebat dari langit."
  },

  {
    tag: "Banjir Besar",
    level: "hard",
    type: "order",
    text: "Urutkan kisah banjir besar berikut.",
    items: [
      "Bani Rasib menantang Nabi Nuh mendatangkan azab",
      "Allah menurunkan banjir besar",
      "Bani Rasib dan Kan'an tenggelam",
      "Banjir besar mulai surut",
      "Nabi Nuh dan pengikutnya bersujud syukur"
    ],
    answer: [
      "Bani Rasib menantang Nabi Nuh mendatangkan azab",
      "Allah menurunkan banjir besar",
      "Bani Rasib dan Kan'an tenggelam",
      "Banjir besar mulai surut",
      "Nabi Nuh dan pengikutnya bersujud syukur"
    ],
    explain: "Bani Rasib menantang azab, banjir datang, mereka tenggelam, banjir surut, lalu Nabi Nuh dan pengikutnya bersujud syukur."
  },

  {
    tag: "Banjir Besar",
    level: "hard",
    type: "mcq",
    visual: CERITA_NUH_BANJIR,
    text: "Pernyataan yang benar sesuai kisah adalah ...",
    options: [
      "Kan'an ikut tenggelam bersama Bani Rasib",
      "Kan'an ikut menaiki kapal Nabi Nuh",
      "Bani Rasib selamat di puncak gunung",
      "Nabi Nuh tidak mengajak Kan'an"
    ],
    answer: 0,
    explain: "Kan'an menolak ajakan Nabi Nuh dan ikut tenggelam bersama Bani Rasib."
  },

  /* =========================================================
     6. RENDAH HATI — 5 soal
     ========================================================= */

  {
    tag: "Rendah Hati",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Nabi Nuh dihina sebagai orang miskin, tetapi tidak membalas. Nabi Nuh bersikap ...",
    options: ["Rendah hati", "Sombong", "Pemarah", "Malas"],
    answer: 0,
    explain: "Nabi Nuh a.s. adalah sosok yang rendah hati."
  },

  {
    tag: "Rendah Hati",
    level: "easy",
    type: "mcq",
    text: "Contoh sikap rendah hati adalah ...",
    options: [
      "Mau mendengarkan saran dari teman",
      "Mengejek teman",
      "Memilih-milih teman",
      "Merasa paling pintar"
    ],
    answer: 0,
    explain: "Contoh rendah hati: mau mendengarkan saran teman, menghormati orang lain, dan tidak memilih-milih teman."
  },

  {
    tag: "Rendah Hati",
    level: "normal",
    type: "mcq",
    text: "Berikut contoh sikap rendah hati, kecuali ...",
    options: [
      "Memilih-milih teman",
      "Mau mendengarkan saran dari teman",
      "Menghormati orang lain",
      "Tidak membalas hinaan"
    ],
    answer: 0,
    explain: "Orang yang rendah hati tidak memilih-milih teman."
  },

  {
    tag: "Rendah Hati",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Kak Amar suka bermain bersama teman-teman. Kak Amar tidak memilih-milih teman. Kak Amar bersikap ...",
    options: ["Rendah hati", "Penyabar", "Amanah", "Sombong"],
    answer: 0,
    explain: "Tidak memilih-milih teman adalah contoh sikap rendah hati."
  },

  {
    tag: "Rendah Hati",
    level: "hard",
    type: "mcq",
    text: "Sikap yang bukan rendah hati adalah ...",
    options: [
      "Tidak mau berteman dengan teman yang miskin",
      "Menghormati orang lain",
      "Mendengarkan saran dari teman",
      "Bermain bersama semua teman"
    ],
    answer: 0,
    explain: "Anak saleh bersikap rendah hati dan tidak memilih-milih dalam berteman."
  },

  /* =========================================================
     7. PENYABAR — 6 soal
     ========================================================= */

  {
    tag: "Penyabar",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Reno salat berjemaah di masjid. Reno berwudu secara bergantian. Reno menunjukkan sikap ...",
    options: ["Penyabar", "Sombong", "Pemarah", "Malas"],
    answer: 0,
    explain: "Sabar dalam mengantre wudu adalah contoh sikap penyabar."
  },

  {
    tag: "Penyabar",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Mutiara hadis: \"Sesungguhnya sabar adalah ketika di awal ...\"",
    options: ["Musibah", "Pagi", "Pelajaran", "Perjalanan"],
    answer: 0,
    explain: "Sesungguhnya sabar adalah ketika di awal musibah (HR. Bukhari)."
  },

  {
    tag: "Penyabar",
    level: "normal",
    type: "mcq",
    text: "Berikut contoh sikap penyabar, kecuali ...",
    options: [
      "Menyerobot antrean wudu",
      "Sabar dalam mengerjakan tugas",
      "Sabar dalam berdoa",
      "Sabar mengikuti aturan di sekolah"
    ],
    answer: 0,
    explain: "Orang yang sabar mau mengantre wudu, tidak menyerobot."
  },

  {
    tag: "Penyabar",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Sikap teladan yang dicontohkan Nabi Nuh a.s. adalah ...",
    options: ["Penyabar", "Pemarah", "Sombong", "Pelit"],
    answer: 0,
    explain: "Nabi Nuh adalah nabi yang memiliki kesabaran dan berdakwah dengan penuh kesabaran."
  },

  {
    tag: "Penyabar",
    level: "hard",
    type: "mcq",
    text: "Kisah Nabi Nuh a.s. mengajarkan manusia untuk bersabar dalam ...",
    options: [
      "Menghadapi musibah dan menjalankan perintah Allah",
      "Membalas hinaan orang lain",
      "Menyembah berhala",
      "Bermain sepanjang hari"
    ],
    answer: 0,
    explain: "Kisah Nabi Nuh mengajarkan sabar menghadapi musibah dan menjalankan perintah Allah."
  },

  {
    tag: "Penyabar",
    level: "hard",
    type: "mcq",
    text: "Dani mengantre wudu di masjid. Tiba-tiba ada teman yang menyerobot antrean. Sikap sabar Dani adalah ...",
    options: [
      "Tetap mengantre dengan tenang",
      "Mendorong teman itu",
      "Pulang tanpa salat",
      "Berteriak marah"
    ],
    answer: 0,
    explain: "Orang yang sabar tetap tenang dan mengikuti aturan."
  },

  /* =========================================================
     8. AMANAH — 5 soal
     ========================================================= */

  {
    tag: "Amanah",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Amanah itu harus ...",
    options: ["Dijalankan", "Dikhianati", "Dilupakan", "Ditinggalkan"],
    answer: 0,
    explain: "Amanah harus dijalankan dan tidak boleh dikhianati."
  },

  {
    tag: "Amanah",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Reno terpilih menjadi ketua kelas. Reno harus bersikap ...",
    options: ["Amanah", "Sombong", "Keras kepala", "Malas"],
    answer: 0,
    explain: "Ketua kelas harus amanah menjalankan tugasnya."
  },

  {
    tag: "Amanah",
    level: "normal",
    type: "mcq",
    text: "Berikut contoh sikap amanah, kecuali ...",
    options: [
      "Menyontek waktu ujian",
      "Melaksanakan salat lima waktu",
      "Menjaga barang milik teman",
      "Menyelesaikan tugas sekolah tepat waktu"
    ],
    answer: 0,
    explain: "Orang yang amanah tidak menyontek waktu ujian."
  },

  {
    tag: "Amanah",
    level: "hard",
    type: "mcq",
    grid: true,
    text: "Nabi Nuh a.s. bersikap amanah dalam ...",
    options: ["Berdakwah", "Menyembah berhala", "Membalas hinaan", "Berdagang"],
    answer: 0,
    explain: "Seperti Nabi Nuh yang amanah dalam berdakwah."
  },

  {
    tag: "Amanah",
    level: "hard",
    type: "match",
    text: "Jodohkan perbuatan dengan sikapnya.",
    pairs: [
      { a: "Mendengarkan saran teman", b: "Rendah hati" },
      { a: "Mengantre wudu", b: "Penyabar" },
      { a: "Tidak menyontek", b: "Amanah" },
      { a: "Menabung", b: "Kerja keras" }
    ],
    explain: "Mendengarkan saran = rendah hati, mengantre wudu = sabar, tidak menyontek = amanah, menabung = kerja keras."
  },

  /* =========================================================
     9. KERJA KERAS — 5 soal
     ========================================================= */

  {
    tag: "Kerja Keras",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Tidak ada keberhasilan yang diraih tanpa ...",
    options: ["Kerja keras", "Bermain", "Tidur", "Bermalas-malasan"],
    answer: 0,
    explain: "Tidak ada keberhasilan yang diraih tanpa kerja keras."
  },

  {
    tag: "Kerja Keras",
    level: "normal",
    type: "mcq",
    text: "Tas sekolah milik Nisa rusak. Nisa ingin membeli tas baru. Maka Nisa harus ...",
    options: ["Menabung", "Meminta tas baru kepada orang tua", "Menangis", "Mengambil tas teman"],
    answer: 0,
    explain: "Menabung untuk masa depan adalah contoh kerja keras."
  },

  {
    tag: "Kerja Keras",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Manusia bekerja keras untuk meraih ...",
    options: ["Cita-cita", "Hukuman", "Kemalasan", "Dosa"],
    answer: 0,
    explain: "Manusia bekerja keras untuk meraih cita-cita."
  },

  {
    tag: "Kerja Keras",
    level: "normal",
    type: "mcq",
    text: "Berikut contoh sikap kerja keras, kecuali ...",
    options: [
      "Malu bertanya pelajaran pada guru",
      "Menabung untuk masa depan",
      "Belajar tanpa diperintahkan orang tua",
      "Selalu hadir tepat waktu di sekolah"
    ],
    answer: 0,
    explain: "Anak yang bekerja keras tidak malu bertanya pelajaran pada guru."
  },

  {
    tag: "Kerja Keras",
    level: "hard",
    type: "mcq",
    text: "Pernyataan yang salah tentang kerja keras adalah ...",
    options: [
      "Keberhasilan bisa diraih tanpa kerja keras",
      "Manusia dianjurkan untuk bekerja keras",
      "Kerja keras untuk meraih cita-cita",
      "Belajar rajin di sekolah dan di rumah"
    ],
    answer: 0,
    explain: "Tidak ada keberhasilan yang diraih tanpa kerja keras."
  },

  /* =========================================================
     10. SURAH AZ-ZALZALAH — 7 soal
     ========================================================= */

  {
    tag: "Surah Az-Zalzalah",
    level: "easy",
    type: "mcq",
    text: "Surah yang dibaca pada Tilāwatul Qur'ān bab Kisah Nabi Nuh adalah Surah ...",
    options: ["Az-Zalzalah", "An-Nās", "At-Takāṡur", "Al-Humazah"],
    answer: 0,
    explain: "Pada bab Kisah Nabi Nuh kita membaca Surah Az-Zalzalah ayat 1–5."
  },

  {
    tag: "Surah Az-Zalzalah",
    level: "normal",
    type: "fill",
    text: "Surah Az-Zalzalah adalah surah ke- ... dalam Al-Qur'an",
    layout: [{ t: "slot", ans: 99, max: 2 }],
    explain: "Surah Az-Zalzalah adalah surah ke-99."
  },

  {
    tag: "Surah Az-Zalzalah",
    level: "normal",
    type: "order",
    text: "Urutkan ayat 1–4 Surah Az-Zalzalah.",
    items: [
      "Iżā zulzilatil-arḍu zilzālahā",
      "Wa akhrajatil-arḍu aṡqālahā",
      "Wa qālal-insānu mā lahā",
      "Yauma'iżin tuḥaddiṡu akhbārahā"
    ],
    answer: [
      "Iżā zulzilatil-arḍu zilzālahā",
      "Wa akhrajatil-arḍu aṡqālahā",
      "Wa qālal-insānu mā lahā",
      "Yauma'iżin tuḥaddiṡu akhbārahā"
    ],
    explain: "Urutannya: Iżā zulzilatil-arḍu zilzālahā, Wa akhrajatil-arḍu aṡqālahā, Wa qālal-insānu mā lahā, Yauma'iżin tuḥaddiṡu akhbārahā."
  },

  {
    tag: "Surah Az-Zalzalah",
    level: "normal",
    type: "mcq",
    text: "Arti \"Iżā zulzilatil-arḍu zilzālahā\" adalah ...",
    options: [
      "Apabila bumi diguncangkan dengan guncangan yang dahsyat",
      "Bumi mengeluarkan isi perutnya",
      "Dan manusia bertanya, \"Apa yang terjadi dengannya?\"",
      "Karena sesungguhnya Tuhanmu telah memerintahkan kepadanya"
    ],
    answer: 0,
    explain: "Ayat 1 artinya apabila bumi diguncangkan dengan guncangan yang dahsyat."
  },

  {
    tag: "Surah Az-Zalzalah",
    level: "hard",
    type: "mcq",
    text: "Perhatikan lafal berikut!" + AR_ZLZ_1 + "Bacaan Latin yang benar adalah ...",
    options: [
      "Iżā zulzilatil-arḍu zilzālahā",
      "Wa akhrajatil-arḍu aṡqālahā",
      "Wa qālal-insānu mā lahā",
      "Bi'anna rabbaka auḥā lahā"
    ],
    answer: 0,
    explain: "Lafal tersebut dibaca Iżā zulzilatil-arḍu zilzālahā, ayat pertama Surah Az-Zalzalah."
  },

  {
    tag: "Surah Az-Zalzalah",
    level: "hard",
    type: "mcq",
    text: "Lanjutan ayat berikut adalah ..." + AR_ZLZ_1,
    options: [AR_ZLZ_2, AR_ZLZ_3, AR_ZLZ_5, AR_ZLZ_4],
    answer: 0,
    explain: "Setelah Iżā zulzilatil-arḍu zilzālahā, ayat berikutnya adalah Wa akhrajatil-arḍu aṡqālahā."
  },

  {
    tag: "Surah Az-Zalzalah",
    level: "hard",
    type: "mcq",
    text: "Arti lafal berikut adalah ..." + AR_ZLZ_3,
    options: [
      "Dan manusia bertanya, \"Apa yang terjadi dengannya (bumi)?\"",
      "Bumi mengeluarkan isi perutnya",
      "Apabila bumi diguncangkan dengan guncangan yang dahsyat",
      "Pada hari itu (bumi) menyampaikan berita"
    ],
    answer: 0,
    explain: "Wa qālal-insānu mā lahā artinya dan manusia bertanya, \"Apa yang terjadi dengannya (bumi)?\""
  },

  /* =========================================================
     11. BACAAN DAN TOKOH — 6 soal
     ========================================================= */

  {
    tag: "Bacaan dan Tokoh",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Keluarga Reno berlibur ke luar pulau. Reno teringat kapal Nabi Nuh karena keluarganya menaiki ...",
    options: ["Kapal", "Pesawat", "Kereta", "Mobil"],
    answer: 0,
    explain: "Keluarga Reno menaiki kapal, sehingga Reno teringat kapal Nabi Nuh yang sangat besar."
  },

  {
    tag: "Bacaan dan Tokoh",
    level: "easy",
    type: "mcq",
    text: "K.H. Abdul Syakur adalah sosok yang ...",
    options: ["Rendah hati dan hidup sederhana", "Sombong", "Pemarah", "Suka bermewah-mewahan"],
    answer: 0,
    explain: "K.H. Abdul Syakur adalah ulama yang rendah hati dan hidup sederhana."
  },

  {
    tag: "Bacaan dan Tokoh",
    level: "normal",
    type: "mcq",
    visual: CERITA_PATUNG,
    text: "Patung-patung yang dibuat masyarakat diberi nama ...",
    options: ["Orang-orang saleh", "Nabi Nuh", "Bani Rasib", "Hewan-hewan"],
    answer: 0,
    explain: "Patung-patung itu diberi nama orang-orang saleh yang telah meninggal."
  },

  {
    tag: "Bacaan dan Tokoh",
    level: "normal",
    type: "mcq",
    text: "Alat transportasi terdiri dari tiga macam, yaitu ...",
    options: ["Darat, laut, dan udara", "Darat, hutan, dan gunung", "Laut, sungai, dan danau", "Udara, awan, dan langit"],
    answer: 0,
    explain: "Alat transportasi terdiri dari tiga macam, yaitu darat, laut, dan udara."
  },

  {
    tag: "Bacaan dan Tokoh",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "K.H. Abdul Syakur lahir di ...",
    options: ["Indramayu, Jawa Barat", "Ponorogo, Jawa Timur", "Pekanbaru, Riau", "Makkah"],
    answer: 0,
    explain: "K.H. Abdul Syakur lahir di Indramayu, Jawa Barat, pada 12 November 1960."
  },

  {
    tag: "Bacaan dan Tokoh",
    level: "hard",
    type: "mcq",
    visual: CERITA_PATUNG,
    text: "Berikut nama orang-orang saleh pada zaman Nabi Nuh, kecuali ...",
    options: ["Lamik", "Wad", "Suwa", "Nashr"],
    answer: 0,
    explain: "Orang-orang saleh itu adalah Wad, Suwa, Yaghust, Ya'uq, dan Nashr. Lamik adalah ayah Nabi Nuh."
  }
];
