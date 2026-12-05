/* ============================================================
   BANK SOAL — PENDIDIKAN AGAMA ISLAM, Kelas 2 SD
   Bab III "Membiasakan Akhlak Terpuji". 70 soal, 11 materi.
   Setiap sesi menampilkan 20 soal acak sesuai tingkat.

   Sumber: buku Pendidikan Agama Islam dan Budi Pekerti SD
   Kelas II, Bab III (hlm. 38–54): tilawah Surah At-Takāṡur,
   akhlakulkarimah, menyayangi sesama (orang tua, saudara, guru,
   teman, fakir miskin, tumbuhan, binatang), empati, berkata
   lembut, jujur, manfaat akhlak terpuji, tokoh K.H. Imam
   Zarkasyi, uji kompetensi, dan soal AKM lomba di TPA.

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

/* lafal Arab: basmalah dan Surah At-Takāṡur ayat 1–6 */
const AR_AKH_BASMALAH = '<span class="ar">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</span>';
const AR_TKS_1 = '<span class="ar">أَلْهٰىكُمُ التَّكَاثُرُ</span>';
const AR_TKS_2 = '<span class="ar">حَتّٰى زُرْتُمُ الْمَقَابِرَ</span>';
const AR_TKS_3 = '<span class="ar">كَلَّا سَوْفَ تَعْلَمُوْنَ</span>';
const AR_TKS_5 = '<span class="ar">كَلَّا لَوْ تَعْلَمُوْنَ عِلْمَ الْيَقِيْنِ</span>';
const AR_TKS_6 = '<span class="ar">لَتَرَوُنَّ الْجَحِيْمَ</span>';

const MATERI_PAI_AKHLAK = [
  { ico: "🌟", nm: "Akhlakulkarimah", ds: "Akhlak yang baik atau akhlak terpuji" },
  { ico: "💞", nm: "Menyayangi Sesama", ds: "Rahmat bagi alam semesta, basmalah, masuk surga" },
  { ico: "👨‍👩‍👧", nm: "Orang Tua dan Saudara", ds: "Mendengarkan nasihat, membantu, rukun dan bahagia" },
  { ico: "🏫", nm: "Guru dan Teman", ds: "Guru orang tua di sekolah, menjenguk dan menghibur teman" },
  { ico: "🌱", nm: "Fakir Miskin, Tumbuhan, Binatang", ds: "Sedekah, menyiram tanaman, memberi makan binatang" },
  { ico: "🤝", nm: "Empati", ds: "Ikut merasakan bahagia, sedih, marah, dan kecewa" },
  { ico: "🗣️", nm: "Berkata Lembut", ds: "Berkata baik dan sopan, menjaga lisan" },
  { ico: "✅", nm: "Jujur", ds: "Berkata benar, lawannya bohong" },
  { ico: "🎁", nm: "Manfaat Akhlak Terpuji", ds: "Pahala, persatuan, tolong-menolong, percaya diri" },
  { ico: "📜", nm: "Surah At-Takāṡur", ds: "Tilawah ayat 1–6: lafal Arab, Latin, dan arti" },
  { ico: "📖", nm: "Tokoh dan Bacaan", ds: "K.H. Imam Zarkasyi dan lomba menghafal di TPA" }
];

/* cerita yang dipakai bersama beberapa soal */
const CERITA_NISA_KAKEK = {
  kind: "story",
  title: "Nisa dan Kakek",
  lines: [
    "Nisa berjalan kaki pulang sekolah.",
    "Nisa bertemu seorang kakek di pinggir jalan. Kakek itu terlihat lemas.",
    "Nisa memberikan roti kepada kakek.",
    "Kakek mengucapkan terima kasih."
  ]
};

const CERITA_LOMBA_TPA = {
  kind: "story",
  title: "Lomba Menghafal di TPA",
  lines: [
    "Hari ini pengumuman lomba menghafal Al-Qur'an di TPA.",
    "Kak Amar mendapatkan juara satu. Nisa mendapatkan juara dua.",
    "Teman-teman bersorak gembira. Ustaz Alha mengucapkan selamat kepada mereka.",
    "Teman-teman juga mengucapkan selamat. Reno tidak mau mengucapkan selamat.",
    "Ustaz Alha menasihati Reno. Reno mengucapkan selamat kepada mereka."
  ]
};

const KISAH_ZARKASYI = {
  kind: "story",
  title: "K.H. Imam Zarkasyi",
  lines: [
    "K.H. Imam Zarkasyi lahir di Ponorogo, Jawa Timur.",
    "Beliau lahir pada 21 Maret 1910 dan wafat pada 30 Maret 1985.",
    "Beliau merupakan pengembang pesantren Gontor."
  ]
};

const SOAL_PAI_AKHLAK = [

  /* =========================================================
     1. AKHLAKULKARIMAH — 6 soal
     ========================================================= */

  {
    tag: "Akhlakulkarimah",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Akhlakulkarimah adalah ...",
    options: ["Akhlak yang baik", "Akhlak yang buruk", "Perkataan yang kasar", "Akhlak tercela"],
    answer: 0,
    explain: "Akhlakulkarimah adalah akhlak yang baik."
  },

  {
    tag: "Akhlakulkarimah",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Akhlak yang baik bisa disebut dengan akhlak ...",
    options: ["Terpuji", "Tercela", "Buruk", "Biasa saja"],
    answer: 0,
    explain: "Akhlak yang baik disebut akhlak terpuji."
  },

  {
    tag: "Akhlakulkarimah",
    level: "normal",
    type: "mcq",
    text: "Muslim yang berakhlak baik akan ...",
    options: [
      "Disayang Allah dan disukai banyak orang",
      "Dibenci banyak orang",
      "Dijauhi teman-teman",
      "Mendapat dosa"
    ],
    answer: 0,
    explain: "Muslim yang baik disayang Allah Swt. dan disukai oleh banyak orang."
  },

  {
    tag: "Akhlakulkarimah",
    level: "normal",
    type: "mcq",
    text: "Berakhlak terpuji bisa dilakukan melalui ...",
    options: [
      "Perkataan dan perbuatan",
      "Pakaian dan makanan",
      "Mainan dan hadiah",
      "Rumah dan kendaraan"
    ],
    answer: 0,
    explain: "Berakhlak terpuji bisa melalui perkataan dan perbuatan."
  },

  {
    tag: "Akhlakulkarimah",
    level: "normal",
    type: "group",
    text: "Kelompokkan akhlak berikut.",
    bins: [
      { id: "puji", nm: "Akhlak Terpuji", ico: "😊" },
      { id: "cela", nm: "Akhlak Tercela", ico: "🙁" }
    ],
    items: [
      { v: "Jujur", bin: "puji" },
      { v: "Berkata lembut", bin: "puji" },
      { v: "Empati", bin: "puji" },
      { v: "Bohong", bin: "cela" },
      { v: "Berkata kasar", bin: "cela" },
      { v: "Menyiksa binatang", bin: "cela" }
    ],
    explain: "Jujur, berkata lembut, dan empati adalah akhlak terpuji. Bohong, berkata kasar, dan menyiksa binatang adalah akhlak tercela."
  },

  {
    tag: "Akhlakulkarimah",
    level: "hard",
    type: "mcq",
    visual: CERITA_NISA_KAKEK,
    text: "Sikap Nisa dalam cerita tersebut termasuk ...",
    options: [
      "Akhlak terpuji, yaitu menyayangi sesama",
      "Akhlak tercela, karena berbicara dengan orang asing",
      "Sikap sombong",
      "Sikap biasa saja yang tidak berpahala"
    ],
    answer: 0,
    explain: "Nisa memberikan roti kepada kakek yang lemas. Itu akhlak terpuji, yaitu menyayangi sesama."
  },

  /* =========================================================
     2. MENYAYANGI SESAMA — 6 soal
     ========================================================= */

  {
    tag: "Menyayangi Sesama",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Menyayangi berarti merasa ...",
    options: ["Sayang", "Marah", "Kecewa", "Iri"],
    answer: 0,
    explain: "Menyayangi berarti merasa sayang."
  },

  {
    tag: "Menyayangi Sesama",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Muslim yang menyayangi sesama akan masuk ...",
    options: ["Surga", "Neraka", "Penjara", "Hutan"],
    answer: 0,
    explain: "Muslim yang menyayangi sesama akan disayangi Allah dan masuk surga."
  },

  {
    tag: "Menyayangi Sesama",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Bukti Allah bersifat Maha Pengasih dan Maha Penyayang terdapat dalam lafal ...",
    options: ["Basmalah", "Hamdalah", "Salam", "Taawuz"],
    answer: 0,
    explain: "Sifat Allah yang mengasihi dan menyayangi terdapat pada lafal basmalah."
  },

  {
    tag: "Menyayangi Sesama",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Mutiara hadis: \"Sayangilah yang ada di bumi niscaya kalian akan disayangi oleh Zat yang ada di ...\"",
    options: ["Langit", "Bumi", "Laut", "Gunung"],
    answer: 0,
    explain: "Sayangilah yang ada di bumi niscaya kalian akan disayangi oleh Zat yang ada di langit (HR. Abu Dawud)."
  },

  {
    tag: "Menyayangi Sesama",
    level: "hard",
    type: "mcq",
    text: "Perhatikan lafal berikut!" + AR_AKH_BASMALAH + "Lafal tersebut menunjukkan bahwa Allah bersifat ...",
    options: [
      "Maha Pengasih dan Maha Penyayang",
      "Maha Melihat dan Maha Mendengar",
      "Maha Memelihara",
      "Mahateliti"
    ],
    answer: 0,
    explain: "Basmalah artinya dengan nama Allah Yang Maha Pengasih, Maha Penyayang."
  },

  {
    tag: "Menyayangi Sesama",
    level: "hard",
    type: "mcq",
    text: "Pernyataan yang salah adalah ...",
    options: [
      "Kita cukup menyayangi keluarga sendiri saja",
      "Kita harus menyayangi binatang",
      "Kita harus menyayangi tumbuhan",
      "Kita harus menyayangi fakir miskin"
    ],
    answer: 0,
    explain: "Kita harus menyayangi orang tua, saudara, guru, teman, fakir miskin, tumbuhan, dan binatang."
  },

  /* =========================================================
     3. ORANG TUA DAN SAUDARA — 6 soal
     ========================================================= */

  {
    tag: "Orang Tua dan Saudara",
    level: "easy",
    type: "mcq",
    text: "Cara anak menyayangi orang tua adalah dengan ...",
    options: [
      "Mendengarkan nasihat",
      "Berkata seperlunya",
      "Tidur sepanjang hari",
      "Membantah perintahnya"
    ],
    answer: 0,
    explain: "Salah satu cara menyayangi orang tua adalah mendengarkan nasihatnya."
  },

  {
    tag: "Orang Tua dan Saudara",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Adik dan kakak saling menyayangi. Maka rumah akan terasa ...",
    options: ["Bahagia", "Sedih", "Sepi", "Terharu"],
    answer: 0,
    explain: "Menyayangi saudara membuat rumah terasa rukun dan bahagia."
  },

  {
    tag: "Orang Tua dan Saudara",
    level: "normal",
    type: "mcq",
    text: "Berikut cara menyayangi orang tua, kecuali ...",
    options: [
      "Membantah perintah orang tua",
      "Berkata yang baik kepada orang tua",
      "Mau membantu pekerjaan orang tua di rumah",
      "Bersikap lemah lembut kepada orang tua"
    ],
    answer: 0,
    explain: "Kita harus mematuhi perintah orang tua, bukan membantahnya."
  },

  {
    tag: "Orang Tua dan Saudara",
    level: "normal",
    type: "match",
    text: "Jodohkan dengan cara menyayanginya.",
    pairs: [
      { a: "Orang tua", b: "Mematuhi perintahnya" },
      { a: "Guru", b: "Memperhatikan ketika belajar" },
      { a: "Teman", b: "Menjenguk ketika sakit" },
      { a: "Fakir miskin", b: "Memberi sedekah" }
    ],
    explain: "Patuhi orang tua, perhatikan guru, jenguk teman yang sakit, dan beri sedekah kepada fakir miskin."
  },

  {
    tag: "Orang Tua dan Saudara",
    level: "hard",
    type: "mcq",
    text: "Nisa melihat ibu sedang sibuk memasak di dapur. Sikap Nisa yang benar adalah ...",
    options: [
      "Membantu pekerjaan ibu",
      "Bermain di luar rumah",
      "Pura-pura tidak melihat",
      "Meminta ibu membelikan mainan"
    ],
    answer: 0,
    explain: "Mau membantu pekerjaan orang tua di rumah adalah cara menyayangi orang tua."
  },

  {
    tag: "Orang Tua dan Saudara",
    level: "hard",
    type: "mcq",
    text: "Kakak menyayangi adik, adik juga menyayangi kakak. Sikap yang bukan menyayangi saudara adalah ...",
    options: [
      "Kakak berkata kasar kepada adik",
      "Adik berkata baik kepada kakak",
      "Kakak bersikap lemah lembut kepada adik",
      "Adik dan kakak hidup rukun"
    ],
    answer: 0,
    explain: "Berkata kasar bukan sikap menyayangi. Saudara harus saling menyayangi agar rumah rukun dan bahagia."
  },

  /* =========================================================
     4. GURU DAN TEMAN — 7 soal
     ========================================================= */

  {
    tag: "Guru dan Teman",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Guru adalah orang tua kita selama di ...",
    options: ["Sekolah", "Rumah", "Pasar", "Kebun"],
    answer: 0,
    explain: "Guru adalah orang tua selama di sekolah."
  },

  {
    tag: "Guru dan Teman",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Menyayangi teman membuat hidup terasa ...",
    options: ["Senang", "Sedih", "Takut", "Sepi"],
    answer: 0,
    explain: "Menyayangi teman membuat hidup terasa senang."
  },

  {
    tag: "Guru dan Teman",
    level: "normal",
    type: "mcq",
    text: "Guru merupakan orang yang mengajarkan ilmu. Reno menghormati guru. Karena guru adalah ...",
    options: ["Orang tua di sekolah", "Teman belajar", "Orang yang suka marah", "Tetangga"],
    answer: 0,
    explain: "Guru adalah orang tua kita selama di sekolah."
  },

  {
    tag: "Guru dan Teman",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Menyayangi guru membuat ilmu menjadi ...",
    options: ["Berkah", "Hilang", "Sulit", "Sedikit"],
    answer: 0,
    explain: "Menyayangi guru membuat ilmu menjadi berkah."
  },

  {
    tag: "Guru dan Teman",
    level: "normal",
    type: "mcq",
    text: "Berikut cara menyayangi teman, kecuali ...",
    options: [
      "Mengejek teman yang sakit",
      "Menjenguk teman yang sakit",
      "Berbagi makanan dengan teman",
      "Mendengarkan cerita teman"
    ],
    answer: 0,
    explain: "Teman yang sakit dijenguk dan didoakan, bukan diejek."
  },

  {
    tag: "Guru dan Teman",
    level: "hard",
    type: "mcq",
    text: "Reno tidak masuk sekolah karena sakit. Guru dan teman-teman menjenguk Reno. Sikap yang salah saat menjenguk adalah ...",
    options: [
      "Menertawakan Reno yang sakit",
      "Mendoakan Reno agar cepat sembuh",
      "Menghibur Reno",
      "Mendengarkan cerita Reno"
    ],
    answer: 0,
    explain: "Saat menjenguk teman yang sakit, kita mendoakan dan menghiburnya."
  },

  {
    tag: "Guru dan Teman",
    level: "hard",
    type: "group",
    text: "Kelompokkan cara menyayangi berikut.",
    bins: [
      { id: "guru", nm: "Menyayangi Guru", ico: "🧑‍🏫" },
      { id: "teman", nm: "Menyayangi Teman", ico: "🧒" }
    ],
    items: [
      { v: "Memberikan salam", bin: "guru" },
      { v: "Mengerjakan tugas yang diberikan", bin: "guru" },
      { v: "Memperhatikan ketika belajar", bin: "guru" },
      { v: "Berbagi makanan", bin: "teman" },
      { v: "Menghibur yang sedang sedih", bin: "teman" },
      { v: "Mendengarkan cerita", bin: "teman" }
    ],
    explain: "Menyayangi guru: memperhatikan, mengerjakan tugas, memberi salam. Menyayangi teman: berbagi makanan, mendengarkan cerita, menghibur yang sedih."
  },

  /* =========================================================
     5. FAKIR MISKIN, TUMBUHAN, BINATANG — 7 soal
     ========================================================= */

  {
    tag: "Fakir Miskin, Tumbuhan, Binatang",
    level: "easy",
    type: "mcq",
    text: "Cara yang benar dalam menyayangi tanaman adalah ...",
    options: [
      "Menyiram pagi dan sore hari",
      "Menebang pohon sembarangan",
      "Membakar sampah di dekat pohon",
      "Mengajak bermain"
    ],
    answer: 0,
    explain: "Menyayangi tumbuhan dengan menyiramnya di pagi dan sore hari."
  },

  {
    tag: "Fakir Miskin, Tumbuhan, Binatang",
    level: "easy",
    type: "mcq",
    text: "Nisa menyukai binatang. Nisa memelihara kucing. Setiap hari Minggu Nisa harus ...",
    options: ["Membersihkan kandang kucing", "Menebang pohon", "Mengurung kucing tanpa makan", "Memukul kucing"],
    answer: 0,
    explain: "Membersihkan tempat tinggal binatang adalah cara menyayangi binatang."
  },

  {
    tag: "Fakir Miskin, Tumbuhan, Binatang",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Di bawah ini yang termasuk makhluk hidup adalah ...",
    options: ["Bunga mawar", "Sekolah", "Masjid", "Meja"],
    answer: 0,
    explain: "Bunga mawar adalah tumbuhan, yaitu makhluk hidup yang harus kita sayangi."
  },

  {
    tag: "Fakir Miskin, Tumbuhan, Binatang",
    level: "normal",
    type: "mcq",
    text: "Rasulullah saw. sangat menyayangi fakir miskin. Berikut cara menyayangi fakir miskin, kecuali ...",
    options: ["Menghina fakir miskin", "Memberi sedekah", "Memberikan makanan", "Memberikan tempat tinggal"],
    answer: 0,
    explain: "Kita tidak boleh menghina fakir miskin."
  },

  {
    tag: "Fakir Miskin, Tumbuhan, Binatang",
    level: "normal",
    type: "group",
    text: "Kelompokkan perbuatan terhadap tumbuhan berikut.",
    bins: [
      { id: "sayang", nm: "Menyayangi", ico: "🌳" },
      { id: "rusak", nm: "Merusak", ico: "🪓" }
    ],
    items: [
      { v: "Memberikan pupuk", bin: "sayang" },
      { v: "Menanam hutan yang gundul", bin: "sayang" },
      { v: "Melestarikan tanaman", bin: "sayang" },
      { v: "Menebang pohon sembarangan", bin: "rusak" },
      { v: "Membakar sampah di dekat pohon", bin: "rusak" }
    ],
    explain: "Menyayangi tumbuhan: memberi pupuk, melestarikan, dan menanam hutan gundul. Jangan menebang sembarangan atau membakar sampah di dekat pohon."
  },

  {
    tag: "Fakir Miskin, Tumbuhan, Binatang",
    level: "normal",
    type: "mcq",
    text: "Cara menyayangi binatang yang salah adalah ...",
    options: [
      "Menyiksa binatang",
      "Memberikan binatang makan dan minum",
      "Menjaga kesehatan binatang",
      "Membersihkan tempat tinggal binatang"
    ],
    answer: 0,
    explain: "Menyayangi binatang berarti tidak menyiksanya."
  },

  {
    tag: "Fakir Miskin, Tumbuhan, Binatang",
    level: "hard",
    type: "mcq",
    text: "Ibu dan Kak Amar pergi ke pasar. Kak Amar melihat anak kucing kelaparan di jalan. Sikap Kak Amar sebaiknya ...",
    options: ["Memberinya makan", "Membiarkannya", "Mengejeknya", "Mengusirnya"],
    answer: 0,
    explain: "Anak saleh suka memberi makan binatang. Rasulullah saw. juga menyayangi binatang."
  },

  /* =========================================================
     6. EMPATI — 9 soal
     ========================================================= */

  {
    tag: "Empati",
    level: "easy",
    type: "mcq",
    text: "Empati artinya ...",
    options: [
      "Ikut merasakan perasaan orang lain",
      "Berkata jujur",
      "Tidak peduli perasaan orang lain",
      "Berkata kasar"
    ],
    answer: 0,
    explain: "Empati artinya ikut merasakan perasaan orang lain."
  },

  {
    tag: "Empati",
    level: "easy",
    type: "mcq",
    text: "Temanmu mendapat juara kelas. Cara berempati adalah ...",
    options: ["Mengucapkan selamat", "Diam saja", "Mengejeknya", "Pergi menjauh"],
    answer: 0,
    explain: "Ketika teman bahagia, kita mengucapkan selamat dengan perasaan bahagia."
  },

  {
    tag: "Empati",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Sedih bisa muncul karena ...",
    options: ["Kehilangan", "Mendapat hadiah", "Juara kelas", "Naik kelas"],
    answer: 0,
    explain: "Sedih bisa muncul karena kehilangan atau kesakitan."
  },

  {
    tag: "Empati",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Perasaan empati dapat menimbulkan rasa ... pada sesama",
    options: ["Peduli", "Iri", "Sombong", "Marah"],
    answer: 0,
    explain: "Perasaan empati dapat menimbulkan rasa peduli pada sesama."
  },

  {
    tag: "Empati",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Jika temanmu sedang bersedih, maka sebaiknya kamu bersikap ...",
    options: ["Menghiburnya", "Membiarkannya", "Mengejeknya", "Menertawakannya"],
    answer: 0,
    explain: "Kita menghibur teman yang sedang sedih."
  },

  {
    tag: "Empati",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Marah adalah perbuatan yang ... dalam Islam",
    options: ["Dilarang", "Dianjurkan", "Diwajibkan", "Disukai"],
    answer: 0,
    explain: "Marah adalah perbuatan yang dilarang dalam Islam."
  },

  {
    tag: "Empati",
    level: "normal",
    type: "match",
    text: "Jodohkan perasaan teman dengan cara berempati.",
    pairs: [
      { a: "😄 Bahagia", b: "Mengucapkan selamat" },
      { a: "😢 Sedih", b: "Mendengarkan cerita teman" },
      { a: "😠 Marah", b: "Menasihati dengan lembut" },
      { a: "😞 Kecewa", b: "Memberikan semangat" }
    ],
    explain: "Teman bahagia diberi selamat, teman sedih didengarkan, teman marah dinasihati dengan lembut, teman kecewa diberi semangat."
  },

  {
    tag: "Empati",
    level: "hard",
    type: "mcq",
    text: "Dani marah karena diganggu oleh Reno. Cara Reno berempati yang benar adalah ...",
    options: [
      "Meminta maaf karena telah salah",
      "Ikut marah kepada Dani",
      "Terus mengganggu Dani",
      "Menertawakan Dani"
    ],
    answer: 0,
    explain: "Ketika teman marah, kita memberi nasihat dengan lembut dan meminta maaf ketika salah."
  },

  {
    tag: "Empati",
    level: "hard",
    type: "group",
    text: "Kelompokkan sikap berikut.",
    bins: [
      { id: "benar", nm: "Sikap Empati", ico: "✅" },
      { id: "salah", nm: "Bukan Empati", ico: "❌" }
    ],
    items: [
      { v: "Mengucapkan selamat kepada teman", bin: "benar" },
      { v: "Menjenguk teman yang sakit", bin: "benar" },
      { v: "Memberikan hadiah sebagai rasa syukur", bin: "benar" },
      { v: "Berkata kasar kepada teman yang sakit", bin: "salah" },
      { v: "Mencaci maki fakir miskin", bin: "salah" },
      { v: "Menertawakan teman yang jatuh", bin: "salah" }
    ],
    explain: "Empati berarti ikut merasakan perasaan orang lain, sehingga kita peduli, bukan berkata kasar atau mencaci."
  },

  /* =========================================================
     7. BERKATA LEMBUT — 5 soal
     ========================================================= */

  {
    tag: "Berkata Lembut",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Berkata lembut artinya berkata ...",
    options: ["Baik dan sopan", "Keras dan kasar", "Bohong", "Sambil marah"],
    answer: 0,
    explain: "Berkata lembut artinya berkata baik dan sopan."
  },

  {
    tag: "Berkata Lembut",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Kalian harus berkata lembut kepada ...",
    options: ["Semua orang", "Orang tua saja", "Guru saja", "Teman saja"],
    answer: 0,
    explain: "Kita harus berkata lembut kepada orang tua, guru, saudara, tetangga, dan teman, yaitu semua orang."
  },

  {
    tag: "Berkata Lembut",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Berkata lembut berarti menjaga ...",
    options: ["Lisan", "Rumah", "Pakaian", "Tas"],
    answer: 0,
    explain: "Berkata lembut berarti menjaga lisan. Orang yang menjaga lisan akan selamat."
  },

  {
    tag: "Berkata Lembut",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Anak yang tidak mau berkata lembut akan ...",
    options: ["Tidak disukai Allah", "Mendapat hadiah", "Disayang orang tua", "Punya banyak teman"],
    answer: 0,
    explain: "Orang yang tidak mau berkata lembut tidak disukai Allah Swt."
  },

  {
    tag: "Berkata Lembut",
    level: "hard",
    type: "mcq",
    text: "Berikut bahaya bagi orang yang tidak mau berkata lembut, kecuali ...",
    options: [
      "Disukai banyak orang",
      "Tidak disukai Allah Swt.",
      "Tidak memiliki banyak teman",
      "Menyebabkan permusuhan"
    ],
    answer: 0,
    explain: "Orang yang tidak mau berkata lembut justru tidak disukai banyak orang."
  },

  /* =========================================================
     8. JUJUR — 6 soal
     ========================================================= */

  {
    tag: "Jujur",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Jujur adalah berkata ...",
    options: ["Benar", "Bohong", "Kasar", "Keras"],
    answer: 0,
    explain: "Jujur adalah berkata benar."
  },

  {
    tag: "Jujur",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Lawan kata jujur adalah ...",
    options: ["Bohong", "Empati", "Benar", "Sopan"],
    answer: 0,
    explain: "Lawan kata jujur adalah bohong."
  },

  {
    tag: "Jujur",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Orang yang jujur akan mendapat ...",
    options: ["Kepercayaan", "Dosa", "Musuh", "Hukuman"],
    answer: 0,
    explain: "Orang yang jujur akan mendapat kepercayaan."
  },

  {
    tag: "Jujur",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Pemimpin yang disukai rakyat adalah ...",
    options: ["Pemimpin yang jujur", "Pemimpin yang curang", "Pemimpin yang lalai", "Pemimpin yang sombong"],
    answer: 0,
    explain: "Allah menyukai orang yang jujur. Orang jujur juga mendapat kepercayaan."
  },

  {
    tag: "Jujur",
    level: "hard",
    type: "mcq",
    text: "Reno mengikuti ulangan di sekolah. Reno mendapat nilai jelek. Sikap Reno sebaiknya ...",
    options: [
      "Mengatakan jujur kepada orang tua",
      "Menyembunyikan nilainya",
      "Mengganti dengan nilai yang bagus",
      "Berbohong kepada orang tua"
    ],
    answer: 0,
    explain: "Reno harus jujur. Kejujuran membawa pada kebaikan."
  },

  {
    tag: "Jujur",
    level: "hard",
    type: "mcq",
    text: "Pernyataan yang benar adalah ...",
    options: [
      "Kejujuran akan menunjukkan jalan yang benar",
      "Orang yang jujur tempatnya di neraka",
      "Jujur merupakan akhlak tercela",
      "Orang yang berbohong mendapat pahala"
    ],
    answer: 0,
    explain: "Kejujuran menunjukkan jalan yang benar. Bohong adalah akhlak tercela dan mendapat dosa."
  },

  /* =========================================================
     9. MANFAAT AKHLAK TERPUJI — 5 soal
     ========================================================= */

  {
    tag: "Manfaat Akhlak Terpuji",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Setiap perbuatan akan mendapat balasan. Perbuatan baik mendapatkan ...",
    options: ["Pahala", "Dosa", "Hadiah", "Hukuman"],
    answer: 0,
    explain: "Perkataan dan perbuatan baik mendapat pahala. Perkataan dan perbuatan buruk mendapat dosa."
  },

  {
    tag: "Manfaat Akhlak Terpuji",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Perkataan lembut bernilai ...",
    options: ["Sedekah", "Dosa", "Hukuman", "Kerugian"],
    answer: 0,
    explain: "Manfaat berkata lembut: mendapat ampunan Allah, bernilai sedekah, dan menjauhkan permusuhan."
  },

  {
    tag: "Manfaat Akhlak Terpuji",
    level: "normal",
    type: "mcq",
    text: "Berikut manfaat bersikap empati, kecuali ...",
    options: [
      "Menjadi sombong",
      "Terbiasa tolong-menolong",
      "Melatih sikap peduli",
      "Mencegah sikap iri"
    ],
    answer: 0,
    explain: "Empati justru menjauhkan sikap egois dan sombong."
  },

  {
    tag: "Manfaat Akhlak Terpuji",
    level: "hard",
    type: "mcq",
    text: "Manfaat bersikap jujur yang salah adalah ...",
    options: [
      "Memiliki sedikit teman",
      "Membawa pada kebaikan",
      "Masuk surga",
      "Membuat perasaan tenang dan bahagia"
    ],
    answer: 0,
    explain: "Orang jujur justru memiliki banyak teman."
  },

  {
    tag: "Manfaat Akhlak Terpuji",
    level: "hard",
    type: "match",
    text: "Jodohkan akhlak dengan manfaatnya.",
    pairs: [
      { a: "Menyayangi sesama", b: "Mempererat persatuan" },
      { a: "Empati", b: "Mencegah sikap iri" },
      { a: "Berkata lembut", b: "Menjauhkan permusuhan" },
      { a: "Jujur", b: "Menjadikan percaya diri" }
    ],
    explain: "Menyayangi sesama mempererat persatuan, empati mencegah iri, berkata lembut menjauhkan permusuhan, jujur menjadikan percaya diri."
  },

  /* =========================================================
     10. SURAH AT-TAKĀṠUR — 7 soal
     ========================================================= */

  {
    tag: "Surah At-Takāṡur",
    level: "easy",
    type: "mcq",
    text: "Surah yang dibaca pada Tilāwatul Qur'ān bab ini adalah Surah ...",
    options: ["At-Takāṡur", "An-Nās", "Al-Humazah", "Al-'Asr"],
    answer: 0,
    explain: "Pada bab Membiasakan Akhlak Terpuji kita membaca Surah At-Takāṡur."
  },

  {
    tag: "Surah At-Takāṡur",
    level: "normal",
    type: "fill",
    text: "Surah At-Takāṡur adalah surah ke- ... dalam Al-Qur'an",
    layout: [{ t: "slot", ans: 102, max: 3 }],
    explain: "Surah At-Takāṡur adalah surah ke-102."
  },

  {
    tag: "Surah At-Takāṡur",
    level: "normal",
    type: "mcq",
    text: "Arti \"Ḥattā zurtumul-maqābir\" adalah ...",
    options: [
      "Sampai kamu masuk ke dalam kubur",
      "Pasti kamu benar-benar akan melihat (neraka) Jahim",
      "Sekali-kali tidak! Kelak kamu akan mengetahui",
      "Dengan nama Allah Yang Maha Pengasih, Maha Penyayang"
    ],
    answer: 0,
    explain: "Ḥattā zurtumul-maqābir artinya sampai kamu masuk ke dalam kubur."
  },

  {
    tag: "Surah At-Takāṡur",
    level: "normal",
    type: "order",
    text: "Urutkan ayat 1–4 Surah At-Takāṡur.",
    items: [
      "Al-hākumut-takāṡur",
      "Ḥattā zurtumul-maqābir",
      "Kallā saufa ta'lamūn",
      "Ṡumma kallā saufa ta'lamūn"
    ],
    answer: [
      "Al-hākumut-takāṡur",
      "Ḥattā zurtumul-maqābir",
      "Kallā saufa ta'lamūn",
      "Ṡumma kallā saufa ta'lamūn"
    ],
    explain: "Urutannya: Al-hākumut-takāṡur, Ḥattā zurtumul-maqābir, Kallā saufa ta'lamūn, Ṡumma kallā saufa ta'lamūn."
  },

  {
    tag: "Surah At-Takāṡur",
    level: "hard",
    type: "mcq",
    text: "Perhatikan lafal berikut!" + AR_TKS_1 + "Bacaan Latin yang benar adalah ...",
    options: [
      "Al-hākumut-takāṡur",
      "Ḥattā zurtumul-maqābir",
      "Latarawunnal-jaḥīm",
      "Kallā saufa ta'lamūn"
    ],
    answer: 0,
    explain: "Lafal tersebut dibaca Al-hākumut-takāṡur, ayat pertama Surah At-Takāṡur."
  },

  {
    tag: "Surah At-Takāṡur",
    level: "hard",
    type: "mcq",
    text: "Lanjutan ayat berikut adalah ..." + AR_TKS_1,
    options: [AR_TKS_2, AR_TKS_6, AR_TKS_5, AR_TKS_3],
    answer: 0,
    explain: "Setelah Al-hākumut-takāṡur, ayat berikutnya adalah Ḥattā zurtumul-maqābir."
  },

  {
    tag: "Surah At-Takāṡur",
    level: "hard",
    type: "mcq",
    text: "Arti lafal berikut adalah ..." + AR_TKS_6,
    options: [
      "Pasti kamu benar-benar akan melihat (neraka) Jahim",
      "Sampai kamu masuk ke dalam kubur",
      "Berbangga-bangga dalam memperbanyak dunia telah melalaikanmu",
      "Sekali-kali tidak! Kelak kamu akan mengetahui"
    ],
    answer: 0,
    explain: "Latarawunnal-jaḥīm artinya pasti kamu benar-benar akan melihat (neraka) Jahim."
  },

  /* =========================================================
     11. TOKOH DAN BACAAN — 6 soal
     ========================================================= */

  {
    tag: "Tokoh dan Bacaan",
    level: "easy",
    type: "mcq",
    grid: true,
    visual: CERITA_LOMBA_TPA,
    text: "Lomba yang diadakan di TPA adalah lomba ...",
    options: ["Menghafal Al-Qur'an", "Azan", "Menggambar", "Lari"],
    answer: 0,
    explain: "Hari itu pengumuman lomba menghafal Al-Qur'an di TPA."
  },

  {
    tag: "Tokoh dan Bacaan",
    level: "normal",
    type: "mcq",
    grid: true,
    visual: CERITA_LOMBA_TPA,
    text: "Yang mendapatkan juara satu adalah ...",
    options: ["Kak Amar", "Nisa", "Reno", "Ustaz Alha"],
    answer: 0,
    explain: "Kak Amar juara satu dan Nisa juara dua."
  },

  {
    tag: "Tokoh dan Bacaan",
    level: "normal",
    type: "mcq",
    grid: true,
    visual: CERITA_LOMBA_TPA,
    text: "Teman-teman mengucapkan selamat kepada Kak Amar dan Nisa. Maka teman-teman bersikap ...",
    options: ["Empati", "Sombong", "Iri", "Lemah"],
    answer: 0,
    explain: "Mengucapkan selamat kepada teman yang bahagia adalah sikap empati."
  },

  {
    tag: "Tokoh dan Bacaan",
    level: "hard",
    type: "mcq",
    visual: CERITA_LOMBA_TPA,
    text: "Pernyataan yang benar sesuai bacaan adalah ...",
    options: [
      "Reno akhirnya mengucapkan selamat setelah dinasihati Ustaz Alha",
      "Nisa mendapatkan juara satu",
      "Reno ikut bersorak gembira sejak awal",
      "Ustaz Alha tidak mengucapkan selamat"
    ],
    answer: 0,
    explain: "Reno awalnya tidak mau mengucapkan selamat. Setelah dinasihati Ustaz Alha, Reno mengucapkan selamat."
  },

  {
    tag: "Tokoh dan Bacaan",
    level: "normal",
    type: "mcq",
    visual: KISAH_ZARKASYI,
    text: "K.H. Imam Zarkasyi lahir di ...",
    options: ["Ponorogo, Jawa Timur", "Pekanbaru, Riau", "Makkah", "Madinah"],
    answer: 0,
    explain: "K.H. Imam Zarkasyi lahir di Ponorogo, Jawa Timur, dan merupakan pengembang pesantren Gontor."
  },

  {
    tag: "Tokoh dan Bacaan",
    level: "hard",
    type: "fill",
    visual: KISAH_ZARKASYI,
    text: "K.H. Imam Zarkasyi lahir pada tahun ...",
    layout: [{ t: "slot", ans: 1910, max: 4 }],
    explain: "K.H. Imam Zarkasyi lahir pada 21 Maret 1910 dan wafat pada 30 Maret 1985."
  }
];
