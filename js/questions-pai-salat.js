/* ============================================================
   BANK SOAL — PENDIDIKAN AGAMA ISLAM, Kelas 2 SD
   Bab V "Salat Fardu". 70 soal, 12 materi.
   Setiap sesi menampilkan 20 soal acak sesuai tingkat.

   Sumber: buku Pendidikan Agama Islam dan Budi Pekerti SD
   Kelas II, Bab V (hlm. 75–98): pengertian dan manfaat salat,
   syarat wajib, syarat sah, hal yang membatalkan salat, lima
   salat fardu dan rakaatnya, waktu salat, niat salat, gerakan
   dan bacaan salat, hikmah salat, pakaian muslim, dan soal AKM.

   Lafal Arab ditulis dalam <span class="ar">...</span>.
   Banyak soal memakai "kecuali", "bukan", "yang salah", atau
   "yang benar" tanpa dicetak tebal untuk melatih ketelitian.

   Setiap soal menuliskan tingkatnya sendiri lewat "level":
   - easy   : mengingat pengertian dan fakta dasar   (20 soal)
   - normal : soal "kecuali", menjodohkan, mengurutkan (30 soal)
   - hard   : lafal Arab, cerita, dan menalar        (20 soal)

   TIPE SOAL: mcq / match / order / group / fill
   ============================================================ */

const AR_NIAT_SUBUH = '<span class="ar">أُصَلِّيْ فَرْضَ الصُّبْحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلّٰهِ تَعَالَى</span>';
const AR_SUJUD = '<span class="ar">سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ</span>';
const AR_RUKUK = '<span class="ar">سُبْحَانَ رَبِّيَ الْعَظِيْمِ وَبِحَمْدِهِ</span>';
const AR_IKTIDAL = '<span class="ar">سَمِعَ اللهُ لِمَنْ حَمِدَهُ</span>';
const AR_SALAM = '<span class="ar">اَلسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ</span>';
const AR_DUDUK = '<span class="ar">رَبِّ اغْفِرْ لِيْ وَارْحَمْنِيْ وَاجْبُرْنِيْ وَارْفَعْنِيْ</span>';

const MATERI_PAI_SALAT = [
  { ico: "🕌", nm: "Pengertian Salat", ds: "Rukun Islam kedua, tiang agama, dan manfaat salat" },
  { ico: "✅", nm: "Syarat Wajib Salat", ds: "Islam, berakal sehat, dan balig" },
  { ico: "💧", nm: "Syarat Sah Salat", ds: "Suci dari hadas, masuk waktu, menutup aurat, menghadap kiblat" },
  { ico: "⛔", nm: "Pembatal Salat", ds: "Hal-hal yang membuat salat harus diulang" },
  { ico: "🔢", nm: "Salat Fardu dan Rakaat", ds: "Lima waktu: Subuh 2, Zuhur 4, Asar 4, Magrib 3, Isya 4" },
  { ico: "🌅", nm: "Waktu Salat", ds: "Fajar, matahari bergeser, bayangan panjang, terbenam, malam" },
  { ico: "💭", nm: "Niat Salat", ds: "Dibaca dalam hati ketika berdiri tegak" },
  { ico: "🧎", nm: "Gerakan Salat", ds: "Takbiratulihram sampai salam, tasyahud, dan kunut" },
  { ico: "📜", nm: "Bacaan Salat", ds: "Bacaan rukuk, iktidal, sujud, duduk, dan salam" },
  { ico: "🌟", nm: "Hikmah Salat", ds: "Disiplin, tertib, rendah hati, dan mengingat Allah" },
  { ico: "👕", nm: "Pakaian Muslim", ds: "Sarung, baju koko, dan baju surjan" },
  { ico: "📖", nm: "Memahami Bacaan", ds: "Cerita Reno belajar rukun Islam" }
];

const CERITA_RENO_SALAT = {
  kind: "story",
  title: "Reno Belajar Salat",
  lines: [
    "Reno adalah siswa kelas dua SD. Reno sedang belajar rukun Islam.",
    "Rukun Islam yang kedua adalah mendirikan salat.",
    "Ibu guru menjelaskan ketentuan salat, lima salat fardu, dan gerakannya.",
    "Reno dan teman-temannya memperhatikan dengan saksama.",
    "Reno dan teman-temannya mulai mempraktikkan salat."
  ]
};

const SOAL_PAI_SALAT = [

  /* =========================================================
     1. PENGERTIAN SALAT — 6 soal
     ========================================================= */

  {
    tag: "Pengertian Salat",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Mendirikan salat adalah rukun Islam yang ke- ...",
    options: ["2", "1", "3", "5"],
    answer: 0,
    explain: "Salat adalah rukun Islam yang kedua."
  },

  {
    tag: "Pengertian Salat",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Rukun Islam berjumlah ...",
    options: ["Lima", "Enam", "Tujuh belas", "Tiga"],
    answer: 0,
    hint: "Tujuh belas adalah jumlah rakaat salat fardu.",
    explain: "Rukun Islam berjumlah lima."
  },

  {
    tag: "Pengertian Salat",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Ibadah yang akan dihitung pertama kali di akhirat adalah ...",
    options: ["Salat", "Puasa", "Zakat", "Haji"],
    answer: 0,
    explain: "Salat adalah ibadah yang dihitung pertama kali."
  },

  {
    tag: "Pengertian Salat",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Jika agama adalah bangunan, maka salat adalah ...",
    options: ["Tiang agama", "Dasar agama", "Atap agama", "Pintu agama"],
    answer: 0,
    hint: "Rukun Islam adalah dasar agama.",
    explain: "Rukun Islam adalah dasar agama, dan salat adalah tiang agama. Agama akan roboh tanpa salat."
  },

  {
    tag: "Pengertian Salat",
    level: "normal",
    type: "mcq",
    text: "Berikut ini manfaat salat, kecuali ...",
    options: [
      "Membuat kita malas",
      "Menguatkan agama",
      "Mencegah perbuatan keji dan mungkar",
      "Memohon kepada Allah"
    ],
    answer: 0,
    explain: "Manfaat salat adalah menguatkan agama dan mencegah perbuatan keji dan mungkar. Salat juga seperti berdoa, memohon kepada Allah."
  },

  {
    tag: "Pengertian Salat",
    level: "hard",
    type: "mcq",
    text: "\"Mendirikan salat itu syarat masuk Islam.\"<br>Apakah kamu setuju? Jawaban yang tepat adalah ...",
    options: [
      "Tidak setuju, karena salat adalah rukun Islam kedua, bukan syarat masuk Islam",
      "Setuju, karena salat adalah rukun Islam pertama",
      "Setuju, karena salat dilakukan lima waktu",
      "Tidak setuju, karena salat tidak wajib"
    ],
    answer: 0,
    hint: "Ingat urutan rukun Islam. Salat urutan keberapa?",
    explain: "Rukun Islam pertama adalah syahadat. Salat adalah rukun Islam kedua dan wajib bagi setiap muslim."
  },

  /* =========================================================
     2. SYARAT WAJIB SALAT — 4 soal
     ========================================================= */

  {
    tag: "Syarat Wajib Salat",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Salah satu syarat wajib salat adalah ...",
    options: ["Berakal sehat", "Memakai baju baru", "Kaya", "Pandai bernyanyi"],
    answer: 0,
    explain: "Syarat wajib salat: Islam, berakal sehat, dan balig."
  },

  {
    tag: "Syarat Wajib Salat",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Berikut ini yang bukan syarat wajib salat adalah ...",
    options: ["Memakai baju koko", "Islam", "Balig", "Berakal sehat"],
    answer: 0,
    hint: "Ada tiga syarat wajib salat. Carilah yang bukan salah satunya.",
    explain: "Memakai baju koko bukan syarat wajib salat. Syarat wajibnya Islam, berakal sehat, dan balig."
  },

  {
    tag: "Syarat Wajib Salat",
    level: "normal",
    type: "group",
    text: "Kelompokkan syarat salat berikut.",
    bins: [
      { id: "wajib", nm: "Syarat Wajib", ico: "✅" },
      { id: "sah", nm: "Syarat Sah", ico: "💧" }
    ],
    items: [
      { v: "Islam", bin: "wajib" },
      { v: "Berakal sehat", bin: "wajib" },
      { v: "Balig", bin: "wajib" },
      { v: "Suci dari hadas", bin: "sah" },
      { v: "Menutup aurat", bin: "sah" },
      { v: "Menghadap kiblat", bin: "sah" }
    ],
    explain: "Syarat wajib: Islam, berakal sehat, balig. Syarat sah: suci dari hadas, masuk waktu salat, menutup aurat, menghadap kiblat."
  },

  {
    tag: "Syarat Wajib Salat",
    level: "hard",
    type: "mcq",
    text: "Tiga syarat wajib salat yang benar adalah ...",
    options: [
      "Islam, berakal sehat, dan balig",
      "Islam, kaya, dan balig",
      "Suci, menutup aurat, dan menghadap kiblat",
      "Islam, berakal sehat, dan memakai sarung"
    ],
    answer: 0,
    hint: "Hati-hati, ada pilihan yang berisi syarat sah salat.",
    explain: "Syarat wajib salat adalah Islam, berakal sehat, dan balig. Suci, menutup aurat, dan menghadap kiblat adalah syarat sah."
  },

  /* =========================================================
     3. SYARAT SAH SALAT — 6 soal
     ========================================================= */

  {
    tag: "Syarat Sah Salat",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Ketika terkena hadas kecil, sebaiknya kita ...",
    options: ["Berwudu", "Mandi", "Cuci muka", "Cuci kaki"],
    answer: 0,
    explain: "Berwudu dapat menghilangkan hadas kecil."
  },

  {
    tag: "Syarat Sah Salat",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Ketika melaksanakan salat, sebaiknya menghadap ke ...",
    options: ["Kiblat", "Arah mata angin", "Barat saja", "Matahari"],
    answer: 0,
    explain: "Muslim salat menghadap kiblat, yaitu Kakbah."
  },

  {
    tag: "Syarat Sah Salat",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Kakbah terletak di Masjidilharam di kota ...",
    options: ["Makkah", "Madinah", "Jakarta", "Yaman"],
    answer: 0,
    explain: "Kiblat muslim adalah Kakbah. Kakbah terletak di Masjidilharam di kota Makkah."
  },

  {
    tag: "Syarat Sah Salat",
    level: "normal",
    type: "mcq",
    text: "Aurat laki-laki adalah ...",
    options: [
      "Dari pusar sampai lutut",
      "Seluruh badan kecuali muka",
      "Dari kepala sampai kaki",
      "Hanya kedua tangan"
    ],
    answer: 0,
    explain: "Aurat laki-laki dari pusar sampai lutut. Aurat perempuan seluruh badan kecuali muka dan telapak tangan."
  },

  {
    tag: "Syarat Sah Salat",
    level: "normal",
    type: "mcq",
    text: "Berikut ini yang bukan aurat perempuan adalah ...",
    options: [
      "Muka dan kedua telapak tangan",
      "Rambut",
      "Kedua kaki",
      "Leher"
    ],
    answer: 0,
    hint: "Aurat perempuan adalah seluruh badan, kecuali dua bagian.",
    explain: "Aurat perempuan adalah seluruh badan. Muka dan telapak tangan bukan aurat perempuan."
  },

  {
    tag: "Syarat Sah Salat",
    level: "normal",
    type: "mcq",
    text: "Berikut ini syarat sah salat, kecuali ...",
    options: [
      "Memakai sajadah baru",
      "Suci dari hadas",
      "Menutup aurat",
      "Menghadap kiblat"
    ],
    answer: 0,
    explain: "Syarat sah salat: suci dari hadas, masuk waktu salat, menutup aurat, dan menghadap kiblat. Sajadah tidak harus baru."
  },

  /* =========================================================
     4. PEMBATAL SALAT — 5 soal
     ========================================================= */

  {
    tag: "Pembatal Salat",
    level: "easy",
    type: "mcq",
    text: "Batal salat artinya ...",
    options: [
      "Salat tidak diterima oleh Allah dan harus diulang",
      "Salat diterima oleh Allah",
      "Salat sudah selesai",
      "Salat dikerjakan berjemaah"
    ],
    answer: 0,
    explain: "Batal salat artinya salat tidak diterima oleh Allah. Salat harus diulang kembali."
  },

  {
    tag: "Pembatal Salat",
    level: "normal",
    type: "mcq",
    text: "Berikut hal yang membatalkan salat, kecuali ...",
    options: [
      "Membaca Surah Al-Fātiḥah",
      "Makan dan minum ketika salat",
      "Berbicara selain bacaan salat",
      "Membelakangi kiblat"
    ],
    answer: 0,
    explain: "Membaca Al-Fātiḥah adalah bacaan wajib dalam salat, bukan pembatal salat."
  },

  {
    tag: "Pembatal Salat",
    level: "normal",
    type: "group",
    text: "Kelompokkan perbuatan berikut saat salat.",
    bins: [
      { id: "batal", nm: "Membatalkan", ico: "⛔" },
      { id: "boleh", nm: "Tidak Membatalkan", ico: "✅" }
    ],
    items: [
      { v: "Makan dan minum", bin: "batal" },
      { v: "Banyak bergerak", bin: "batal" },
      { v: "Mendahului imam", bin: "batal" },
      { v: "Membaca doa iftitah", bin: "boleh" },
      { v: "Rukuk dengan tumakninah", bin: "boleh" },
      { v: "Menghadap kiblat", bin: "boleh" }
    ],
    explain: "Makan dan minum, banyak bergerak, dan mendahului imam membatalkan salat. Doa iftitah, rukuk dengan tumakninah, dan menghadap kiblat adalah bagian dari salat."
  },

  {
    tag: "Pembatal Salat",
    level: "hard",
    type: "mcq",
    grid: true,
    text: "Keluarga Reno salat Magrib berjemaah di rumah. Reno dan Amar bercanda ketika salat.<br>Hukum salat Reno dan Amar adalah ...",
    options: ["Tidak sah", "Sah", "Sunah", "Wajib"],
    answer: 0,
    explain: "Bercanda berarti berbicara dan banyak bergerak selain gerakan salat. Salat mereka tidak sah dan harus diulang."
  },

  {
    tag: "Pembatal Salat",
    level: "hard",
    type: "mcq",
    text: "Nisa buang angin ketika salat.<br>Sebaiknya Nisa ...",
    options: [
      "Berwudu dan mengulang salat",
      "Melanjutkan salat",
      "Tidur saja",
      "Pindah tempat lalu melanjutkan salat"
    ],
    answer: 0,
    explain: "Buang angin adalah hadas kecil yang membatalkan salat. Nisa harus berwudu lagi dan mengulang salatnya."
  },

  /* =========================================================
     5. SALAT FARDU DAN RAKAAT — 8 soal
     ========================================================= */

  {
    tag: "Salat Fardu dan Rakaat",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Melaksanakan salat fardu hukumnya ...",
    options: ["Wajib", "Sunah", "Boleh", "Makruh"],
    answer: 0,
    explain: "Salat fardu hukumnya wajib. Muslim wajib melakukan salat fardu."
  },

  {
    tag: "Salat Fardu dan Rakaat",
    level: "easy",
    type: "fill",
    text: "Salat fardu dalam sehari semalam ada ... waktu",
    layout: [{ t: "slot", ans: 5, max: 1 }],
    explain: "Salat fardu ada lima waktu: Subuh, Zuhur, Asar, Magrib, dan Isya."
  },

  {
    tag: "Salat Fardu dan Rakaat",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Salat Magrib berjumlah ... rakaat",
    options: ["Tiga", "Dua", "Empat", "Lima"],
    answer: 0,
    explain: "Salat Magrib dilakukan sebanyak tiga rakaat."
  },

  {
    tag: "Salat Fardu dan Rakaat",
    level: "normal",
    type: "match",
    text: "Jodohkan salat dengan jumlah rakaatnya.",
    pairs: [
      { a: "🌄 Subuh", b: "2 rakaat" },
      { a: "🌇 Magrib", b: "3 rakaat" },
      { a: "🌙 Isya", b: "4 rakaat" }
    ],
    explain: "Salat Subuh dua rakaat. Zuhur, Asar, Isya empat rakaat. Magrib tiga rakaat."
  },

  {
    tag: "Salat Fardu dan Rakaat",
    level: "normal",
    type: "mcq",
    text: "Salat yang dilakukan sebanyak empat rakaat adalah ...",
    options: [
      "Salat Asar, Zuhur, dan Isya",
      "Salat Subuh, Zuhur, dan Asar",
      "Salat Asar, Magrib, dan Isya",
      "Salat Subuh, Magrib, dan Isya"
    ],
    answer: 0,
    hint: "Periksa ketiga salat di setiap pilihan.",
    explain: "Zuhur, Asar, dan Isya masing-masing empat rakaat. Subuh dua rakaat dan Magrib tiga rakaat."
  },

  {
    tag: "Salat Fardu dan Rakaat",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Salat fardu yang memiliki rakaat paling sedikit adalah ...",
    options: ["Subuh", "Magrib", "Isya", "Zuhur"],
    answer: 0,
    explain: "Salat Subuh hanya dua rakaat, paling sedikit di antara salat fardu."
  },

  {
    tag: "Salat Fardu dan Rakaat",
    level: "hard",
    type: "fill",
    text: "Jumlah rakaat salat fardu dalam sehari semalam adalah ... rakaat",
    layout: [{ t: "slot", ans: 17, max: 2 }],
    hint: "2 + 4 + 4 + 3 + 4",
    explain: "Subuh 2 + Zuhur 4 + Asar 4 + Magrib 3 + Isya 4 = 17 rakaat."
  },

  {
    tag: "Salat Fardu dan Rakaat",
    level: "hard",
    type: "mcq",
    text: "Pernyataan yang salah adalah ...",
    options: [
      "Salat Magrib dilakukan sebanyak empat rakaat",
      "Salat Subuh dilakukan sebanyak dua rakaat",
      "Salat Asar dilakukan sebanyak empat rakaat",
      "Salat Isya dilakukan sebanyak empat rakaat"
    ],
    answer: 0,
    hint: "Ingat lagu: Subuh dua rakaat, Zuhur Asar empat rakaat, Magrib tiga rakaat...",
    explain: "Salat Magrib dilakukan sebanyak tiga rakaat, bukan empat."
  },

  /* =========================================================
     6. WAKTU SALAT — 8 soal
     ========================================================= */

  {
    tag: "Waktu Salat",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Salat yang dilakukan pada siang hari adalah salat ...",
    options: ["Zuhur", "Subuh", "Isya", "Magrib"],
    answer: 0,
    explain: "Salat Zuhur dikerjakan pada siang hari."
  },

  {
    tag: "Waktu Salat",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Salat yang dilakukan pada malam hari adalah salat ...",
    options: ["Isya", "Zuhur", "Asar", "Subuh"],
    answer: 0,
    explain: "Salat Isya dikerjakan pada malam hari."
  },

  {
    tag: "Waktu Salat",
    level: "normal",
    type: "mcq",
    text: "Waktu salat Subuh ditandai dengan ...",
    options: [
      "Munculnya fajar",
      "Terbitnya matahari",
      "Bergesernya matahari",
      "Terbenamnya matahari"
    ],
    answer: 0,
    hint: "Terbitnya matahari adalah akhir waktu Subuh.",
    explain: "Waktu Subuh ditandai munculnya fajar dan berakhir ketika matahari terbit."
  },

  {
    tag: "Waktu Salat",
    level: "normal",
    type: "match",
    text: "Jodohkan salat dengan tanda waktunya.",
    pairs: [
      { a: "Subuh", b: "Munculnya fajar" },
      { a: "Zuhur", b: "Matahari bergeser ke barat" },
      { a: "Asar", b: "Bayangan lebih panjang dari benda" },
      { a: "Magrib", b: "Matahari terbenam" }
    ],
    explain: "Subuh ditandai fajar, Zuhur matahari bergeser ke barat, Asar bayangan benda lebih panjang dari bendanya, Magrib matahari terbenam."
  },

  {
    tag: "Waktu Salat",
    level: "normal",
    type: "order",
    text: "Urutkan salat fardu mulai dari pagi hari.",
    items: ["Subuh", "Zuhur", "Asar", "Magrib", "Isya"],
    answer: ["Subuh", "Zuhur", "Asar", "Magrib", "Isya"],
    note: "Ketuk kartu sesuai urutan",
    explain: "Subuh di pagi hari, Zuhur siang, Asar sore, Magrib menjelang malam, Isya malam hari."
  },

  {
    tag: "Waktu Salat",
    level: "hard",
    type: "mcq",
    text: "Akhir waktu salat Subuh adalah ketika ...",
    options: [
      "Matahari terbit",
      "Fajar muncul",
      "Tengah hari",
      "Matahari terbenam"
    ],
    answer: 0,
    hint: "Yang ditanyakan akhir waktunya, bukan awalnya.",
    explain: "Salat Subuh dimulai saat fajar muncul dan berakhir ketika matahari terbit."
  },

  {
    tag: "Waktu Salat",
    level: "hard",
    type: "mcq",
    grid: true,
    text: "Sore hari, bayangan pohon sudah lebih panjang daripada pohonnya. Matahari belum terbenam.<br>Salat yang dikerjakan adalah ...",
    options: ["Asar", "Zuhur", "Magrib", "Isya"],
    answer: 0,
    explain: "Waktu Asar ditandai bayangan benda lebih panjang dari bendanya, dan berakhir sebelum matahari terbenam."
  },

  {
    tag: "Waktu Salat",
    level: "hard",
    type: "mcq",
    grid: true,
    text: "Awan kemerah-merahan di langit sudah hilang.<br>Waktu salat yang telah tiba adalah ...",
    options: ["Isya", "Magrib", "Asar", "Subuh"],
    answer: 0,
    explain: "Akhir waktu Magrib ditandai hilangnya awan kemerah-merahan. Saat itu waktu Isya tiba."
  },

  /* =========================================================
     7. NIAT SALAT — 6 soal
     ========================================================= */

  {
    tag: "Niat Salat",
    level: "easy",
    type: "mcq",
    text: "Niat salat dibaca ...",
    options: ["Dalam hati", "Dengan berteriak", "Setelah salam", "Sambil berjalan"],
    answer: 0,
    grid: true,
    explain: "Niat salat dibaca dalam hati."
  },

  {
    tag: "Niat Salat",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Niat salat dibacakan ketika ...",
    options: ["Berdiri tegak", "Sujud", "Rukuk", "Duduk"],
    answer: 0,
    explain: "Niat dibacakan dalam hati ketika berdiri tegak menghadap kiblat."
  },

  {
    tag: "Niat Salat",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Uṣallī farḍal-magribi ṡalāṡa raka'ātin ...<br>Artinya: Aku berniat salat fardu Magrib ... rakaat",
    options: ["Tiga", "Dua", "Empat", "Lima"],
    answer: 0,
    explain: "Ṡalāṡa raka'ātin artinya tiga rakaat. Salat Magrib tiga rakaat."
  },

  {
    tag: "Niat Salat",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Dalam niat salat, mustaqbilal-qiblati artinya ...",
    options: ["Menghadap kiblat", "Karena Allah taala", "Dua rakaat", "Salat fardu"],
    answer: 0,
    explain: "Mustaqbilal-qiblati artinya menghadap kiblat."
  },

  {
    tag: "Niat Salat",
    level: "hard",
    type: "mcq",
    grid: true,
    text: `${AR_NIAT_SUBUH}<br>Lafal di atas adalah niat salat ...`,
    options: ["Subuh", "Zuhur", "Magrib", "Isya"],
    answer: 0,
    hint: "رَكْعَتَيْنِ (rak'ataini) artinya dua rakaat.",
    explain: "Uṣallī farḍaṣ-ṣubḥi rak'ataini artinya aku berniat salat fardu Subuh dua rakaat."
  },

  {
    tag: "Niat Salat",
    level: "hard",
    type: "mcq",
    text: "Bacaan niat salat Isya yang benar adalah ...",
    options: [
      "Uṣallī farḍal-'isyā'i arba'a raka'ātin",
      "Uṣallī farḍal-'isyā'i ṡalāṡa raka'ātin",
      "Uṣallī farḍaṣ-ṣubḥi arba'a raka'ātin",
      "Uṣallī farḍal-magribi arba'a raka'ātin"
    ],
    answer: 0,
    hint: "Perhatikan nama salat dan jumlah rakaatnya. Arba'a = empat.",
    explain: "Salat Isya empat rakaat, jadi niatnya Uṣallī farḍal-'isyā'i arba'a raka'ātin."
  },

  /* =========================================================
     8. GERAKAN SALAT — 9 soal
     ========================================================= */

  {
    tag: "Gerakan Salat",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Membungkukkan badan 90 derajat dan kedua tangan memegang lutut merupakan gerakan ...",
    options: ["Rukuk", "Sujud", "Iktidal", "Salam"],
    answer: 0,
    explain: "Rukuk dilakukan dengan membungkukkan badan hingga membentuk sudut 90 derajat dan memegang lutut."
  },

  {
    tag: "Gerakan Salat",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Sujud yaitu menempelkan ... ke sajadah",
    options: ["Wajah", "Punggung", "Siku saja", "Lutut saja"],
    answer: 0,
    explain: "Sujud yaitu menempelkan wajah ke sajadah. Telapak tangan di samping wajah."
  },

  {
    tag: "Gerakan Salat",
    level: "easy",
    type: "mcq",
    text: "Salam dilakukan dengan menengokkan wajah ke ...",
    options: ["Kanan dan kiri", "Atas dan bawah", "Depan saja", "Belakang"],
    answer: 0,
    grid: true,
    explain: "Salam dilakukan dengan menengokkan wajah ke kanan dan kiri."
  },

  {
    tag: "Gerakan Salat",
    level: "normal",
    type: "order",
    text: "Urutkan gerakan dan bacaan salat berikut.",
    items: ["Takbiratulihram", "Doa iftitah", "Membaca Al-Fātiḥah", "Rukuk", "Iktidal", "Sujud"],
    answer: ["Takbiratulihram", "Doa iftitah", "Membaca Al-Fātiḥah", "Rukuk", "Iktidal", "Sujud"],
    note: "Ketuk kartu sesuai urutan",
    hint: "Salat diawali takbiratulihram.",
    explain: "Takbiratulihram, doa iftitah, membaca Al-Fātiḥah, rukuk, iktidal, lalu sujud."
  },

  {
    tag: "Gerakan Salat",
    level: "normal",
    type: "fill",
    text: "Sujud dilakukan ... kali dalam setiap rakaat salat",
    layout: [{ t: "slot", ans: 2, max: 1 }],
    explain: "Sujud dilakukan dua kali dalam setiap rakaat salat."
  },

  {
    tag: "Gerakan Salat",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Tasyahud awal dilakukan pada rakaat ...",
    options: ["Kedua", "Pertama", "Ketiga", "Keempat"],
    answer: 0,
    explain: "Tasyahud awal dilakukan pada rakaat kedua."
  },

  {
    tag: "Gerakan Salat",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Kunut hanya dilakukan saat salat ...",
    options: ["Subuh", "Zuhur", "Magrib", "Isya"],
    answer: 0,
    explain: "Kunut hukumnya sunah dan dilakukan hanya saat salat Subuh, setelah iktidal pada rakaat kedua."
  },

  {
    tag: "Gerakan Salat",
    level: "hard",
    type: "mcq",
    text: "Pernyataan yang salah tentang gerakan salat adalah ...",
    options: [
      "Sujud dilakukan satu kali dalam setiap rakaat",
      "Rukuk dilakukan dengan membungkukkan badan",
      "Salam dilakukan dengan menengok ke kanan dan kiri",
      "Tasyahud awal dilakukan pada rakaat kedua"
    ],
    answer: 0,
    hint: "Yang ditanyakan adalah pernyataan yang salah.",
    explain: "Sujud dilakukan dua kali dalam setiap rakaat, bukan satu kali."
  },

  {
    tag: "Gerakan Salat",
    level: "hard",
    type: "mcq",
    text: "\"Salatlah kalian sebagaimana kalian melihat aku salat.\" (HR. Al-Bukhari)<br>Maksud hadis tersebut adalah ...",
    options: [
      "Kita salat mengikuti cara salat Nabi Muhammad saw.",
      "Kita boleh salat dengan gerakan sesuka hati",
      "Kita salat hanya jika dilihat orang lain",
      "Kita cukup melihat orang lain salat"
    ],
    answer: 0,
    explain: "Rasulullah saw. mengajarkan agar kita salat dengan gerakan dan bacaan seperti yang beliau contohkan."
  },

  /* =========================================================
     9. BACAAN SALAT — 9 soal
     ========================================================= */

  {
    tag: "Bacaan Salat",
    level: "easy",
    type: "fill",
    text: "Bacaan Subḥāna rabbiyal 'aẓīmi wa biḥamdih ketika rukuk dibaca sebanyak ... kali",
    layout: [{ t: "slot", ans: 3, max: 1 }],
    explain: "Bacaan rukuk dibaca tiga kali (3×)."
  },

  {
    tag: "Bacaan Salat",
    level: "normal",
    type: "mcq",
    text: "Bacaan ketika rukuk adalah ...",
    options: [
      "Subḥāna rabbiyal 'aẓīmi wa biḥamdih",
      "Subḥāna rabbiyal a'lā wa biḥamdih",
      "Sami'allāhu liman ḥamidah",
      "Assalāmu'alaikum waraḥmatullāh"
    ],
    answer: 0,
    hint: "Rukuk: 'aẓīm (Mahaagung). Sujud: a'lā (Mahatinggi).",
    explain: "Bacaan rukuk adalah Subḥāna rabbiyal 'aẓīmi wa biḥamdih, artinya Mahasuci Tuhanku yang Mahaagung dan Maha Terpuji."
  },

  {
    tag: "Bacaan Salat",
    level: "normal",
    type: "match",
    text: "Jodohkan bacaan dengan gerakan salatnya.",
    pairs: [
      { a: "Subḥāna rabbiyal 'aẓīm", b: "Rukuk" },
      { a: "Sami'allāhu liman ḥamidah", b: "Iktidal" },
      { a: "Rabbigfirlī warḥamnī", b: "Duduk di antara dua sujud" },
      { a: "Assalāmu'alaikum", b: "Salam" }
    ],
    explain: "Setiap gerakan salat memiliki bacaannya sendiri."
  },

  {
    tag: "Bacaan Salat",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Setiap rakaat salat wajib membaca Surah ...",
    options: ["Al-Fātiḥah", "An-Nās", "Al-Falaq", "Al-Ikhlāṣ"],
    answer: 0,
    hint: "Surah lain boleh dibaca setelahnya.",
    explain: "Setiap rakaat salat wajib membaca Surah Al-Fātiḥah, lalu boleh dilanjutkan surah lain seperti An-Nās, Al-Falaq, dan Al-Ikhlāṣ."
  },

  {
    tag: "Bacaan Salat",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Doa iftitah dibaca setelah ...",
    options: ["Takbiratulihram", "Rukuk", "Sujud", "Salam"],
    answer: 0,
    explain: "Doa iftitah dibaca setelah takbiratulihram, ketika berdiri tegak dengan tangan dilipat di atas perut."
  },

  {
    tag: "Bacaan Salat",
    level: "hard",
    type: "mcq",
    grid: true,
    text: `${AR_SUJUD}<br>Bacaan di atas dibaca ketika ...`,
    options: ["Sujud", "Rukuk", "Iktidal", "Salam"],
    answer: 0,
    hint: "الْأَعْلَى (al-a'lā) artinya Yang Mahatinggi.",
    explain: "Subḥāna rabbiyal a'lā wa biḥamdih dibaca ketika sujud, artinya Mahasuci Tuhanku Yang Mahatinggi dan Maha Terpuji."
  },

  {
    tag: "Bacaan Salat",
    level: "hard",
    type: "mcq",
    text: `${AR_IKTIDAL}<br>Bacaan di atas artinya ...`,
    options: [
      "Semoga Allah mendengar orang yang memuji-Nya",
      "Mahasuci Tuhanku yang Mahaagung",
      "Keselamatan atas kamu dan rahmat Allah",
      "Ya Allah, ampunilah dosaku"
    ],
    answer: 0,
    explain: "Sami'allāhu liman ḥamidah dibaca saat iktidal, artinya semoga Allah mendengar orang yang memuji-Nya."
  },

  {
    tag: "Bacaan Salat",
    level: "hard",
    type: "mcq",
    text: `${AR_SALAM}<br>Bacaan di atas artinya ...`,
    options: [
      "Keselamatan atas kamu dan mendapatkan rahmat Allah",
      "Semoga Allah mendengar orang yang memuji-Nya",
      "Mahasuci Tuhanku Yang Mahatinggi",
      "Allah Mahabesar"
    ],
    answer: 0,
    explain: "Assalāmu'alaikum waraḥmatullāh dibaca saat salam, artinya keselamatan atas kamu dan mendapatkan rahmat Allah."
  },

  {
    tag: "Bacaan Salat",
    level: "hard",
    type: "mcq",
    text: `${AR_DUDUK} ...<br>Doa di atas dibaca ketika ...`,
    options: [
      "Duduk di antara dua sujud",
      "Rukuk",
      "Iktidal",
      "Berdiri membaca Al-Fātiḥah"
    ],
    answer: 0,
    explain: "Rabbigfirlī warḥamnī wajburnī warfa'nī ... dibaca ketika duduk di antara dua sujud. Artinya: Ya Allah, ampunilah dosaku dan sayangilah aku."
  },

  /* =========================================================
     10. HIKMAH SALAT — 4 soal
     ========================================================= */

  {
    tag: "Hikmah Salat",
    level: "easy",
    type: "mcq",
    text: "Muslim yang mengerjakan salat pertanda ...",
    options: ["Mengingat Allah", "Melupakan Allah", "Ingin dipuji teman", "Ingin bermain"],
    answer: 0,
    grid: true,
    explain: "Muslim yang mengerjakan salat pertanda mengingat Allah."
  },

  {
    tag: "Hikmah Salat",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Nisa selalu mengerjakan salat tepat waktu. Nisa melatih diri untuk ...",
    options: ["Disiplin", "Malas", "Sombong", "Terlambat"],
    answer: 0,
    explain: "Salat tepat waktu melatih diri untuk disiplin waktu."
  },

  {
    tag: "Hikmah Salat",
    level: "normal",
    type: "mcq",
    text: "Berikut ini hikmah mengerjakan salat, kecuali ...",
    options: [
      "Menjadi sombong",
      "Menenangkan hati dan pikiran",
      "Menjaga kebersihan dan kesucian diri",
      "Meraih pertolongan Allah"
    ],
    answer: 0,
    explain: "Salat melatih kita bersikap rendah hati, bukan sombong."
  },

  {
    tag: "Hikmah Salat",
    level: "hard",
    type: "mcq",
    text: "Dodi selalu berwudu sebelum salat dan memakai pakaian yang bersih.<br>Hikmah salat yang Dodi rasakan adalah ...",
    options: [
      "Menjaga kebersihan dan kesucian diri",
      "Meninggikan suara",
      "Menjadi juara lomba",
      "Mendapat banyak mainan"
    ],
    answer: 0,
    explain: "Berwudu dan berpakaian bersih untuk salat menjaga kebersihan dan kesucian diri."
  },

  /* =========================================================
     11. PAKAIAN MUSLIM — 3 soal
     ========================================================= */

  {
    tag: "Pakaian Muslim",
    level: "easy",
    type: "mcq",
    text: "Pakaian muslim yang biasa dipakai laki-laki ketika salat adalah ...",
    options: ["Sarung dan baju koko", "Baju renang", "Seragam olahraga", "Piyama"],
    answer: 0,
    explain: "Sarung dan baju koko merupakan pakaian muslim yang dipakai ketika salat."
  },

  {
    tag: "Pakaian Muslim",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Sarung berasal dari negara ...",
    options: ["Yaman", "Tiongkok", "Jepang", "Belanda"],
    answer: 0,
    explain: "Sarung berasal dari Yaman dan dibawa pedagang Arab ke Indonesia."
  },

  {
    tag: "Pakaian Muslim",
    level: "hard",
    type: "mcq",
    text: "Pernyataan yang salah tentang pakaian muslim adalah ...",
    options: [
      "Baju koko berasal dari Yaman",
      "Baju surjan diciptakan oleh Sunan Kalijaga",
      "Sarung dibawa pedagang Arab ke Indonesia",
      "Baju surjan juga dikenal dengan baju takwa"
    ],
    answer: 0,
    hint: "Yang berasal dari Yaman adalah sarung.",
    explain: "Baju koko berasal dari Tionghoa. Yang berasal dari Yaman adalah sarung."
  },

  /* =========================================================
     12. MEMAHAMI BACAAN — 2 soal
     ========================================================= */

  {
    tag: "Memahami Bacaan",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Bacalah ceritanya.<br>Rukun Islam yang kedua adalah ...",
    visual: CERITA_RENO_SALAT,
    options: ["Mendirikan salat", "Berpuasa", "Membayar zakat", "Pergi haji"],
    answer: 0,
    explain: "Rukun Islam yang kedua adalah mendirikan salat."
  },

  {
    tag: "Memahami Bacaan",
    level: "hard",
    type: "mcq",
    text: "Bacalah ceritanya.<br>Pernyataan yang salah sesuai bacaan adalah ...",
    visual: CERITA_RENO_SALAT,
    options: [
      "Reno adalah siswa kelas tiga SD",
      "Reno sedang belajar rukun Islam",
      "Ibu guru menjelaskan lima salat fardu",
      "Reno dan teman-temannya mempraktikkan salat"
    ],
    answer: 0,
    hint: "Baca lagi kalimat pertama cerita.",
    explain: "Dalam cerita, Reno adalah siswa kelas dua SD, bukan kelas tiga."
  }
];
