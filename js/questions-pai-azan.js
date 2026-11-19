/* ============================================================
   BANK SOAL — PENDIDIKAN AGAMA ISLAM, Kelas 2 SD
   Bab IV "Azan dan Ikamah". 70 soal, 10 materi.
   Setiap sesi menampilkan 20 soal acak sesuai tingkat.

   Sumber: buku Pendidikan Agama Islam dan Budi Pekerti SD
   Kelas II, Bab IV (hlm. 57–72): pengertian azan, penggunaan
   azan, ketentuan azan, lafal azan dan jawabannya, doa setelah
   azan, keutamaan muazin, Bilal bin Rabah, ikamah, dan soal
   AKM cerita Reno di TPQ.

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

/* lafal Arab yang dipakai berulang */
const AR_TAKBIR  = '<span class="ar">اللهُ أَكْبَرُ، اللهُ أَكْبَرُ</span>';
const AR_TAUHID  = '<span class="ar">لَا إِلَٰهَ إِلَّا اللهُ</span>';
const AR_SYAHADAT_RASUL = '<span class="ar">أَشْهَدُ أَنَّ مُحَمَّدًا رَسُوْلُ اللهِ</span>';
const AR_HAYYA_SALAH = '<span class="ar">حَيَّ عَلَى الصَّلَاةِ</span>';
const AR_HAYYA_FALAH = '<span class="ar">حَيَّ عَلَى الْفَلَاحِ</span>';
const AR_KHAIRUM = '<span class="ar">اَلصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ</span>';
const AR_QAD_QAMAT = '<span class="ar">قَدْ قَامَتِ الصَّلَاةُ</span>';
const AR_HAUQALAH = '<span class="ar">لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ</span>';
const AR_SADAQTA = '<span class="ar">صَدَقْتَ وَبَرَرْتَ</span>';
const AR_DOA_AZAN = '<span class="ar">اَللّٰهُمَّ رَبَّ هٰذِهِ الدَّعْوَةِ التَّامَّةِ</span>';
const AR_QAIMAH = '<span class="ar">وَالصَّلَاةِ الْقَائِمَةِ</span>';

const MATERI_PAI_AZAN = [
  { ico: "📢", nm: "Pengertian Azan", ds: "Seruan waktu salat, hukum sunah muakad, muazin" },
  { ico: "👶", nm: "Penggunaan Azan", ds: "Waktu salat, bayi lahir, jenazah, angin kencang, haji" },
  { ico: "🧭", nm: "Ketentuan Azan", ds: "Menghadap kiblat, suci, berdiri, menengok kanan-kiri" },
  { ico: "📜", nm: "Lafal Azan", ds: "Bacaan azan, artinya, dan tulisan Arabnya" },
  { ico: "👂", nm: "Menjawab Azan", ds: "Mendengarkan dan menjawab seperti muazin" },
  { ico: "🤲", nm: "Doa Setelah Azan", ds: "Dibaca setelah muazin selesai azan" },
  { ico: "🏅", nm: "Keutamaan Muazin", ds: "Pahala, ampunan, dan kemuliaan muazin" },
  { ico: "⭐", nm: "Bilal bin Rabah", ds: "Orang pertama yang mengumandangkan azan" },
  { ico: "🔔", nm: "Ikamah", ds: "Tanda salat segera dimulai, lafal ikamah, imam dan makmum" },
  { ico: "📖", nm: "Memahami Bacaan", ds: "Cerita Reno dan Kak Amar belajar di TPQ" }
];

/* cerita yang dipakai bersama beberapa soal */
const CERITA_TPQ = {
  kind: "story",
  title: "Lomba Azan di TPQ",
  lines: [
    "Setiap sore anak-anak belajar di TPQ. Di TPQ akan ada lomba azan dan ikamah.",
    "Reno melafalkan azan. Anak-anak menyimak bacaan Reno.",
    "Kak Amar melafalkan ikamah. Anak-anak menyimak bacaan Kak Amar.",
    "Ustaz Alha menjelaskan bahwa azan dan ikamah adalah seruan melaksanakan salat.",
    "Azan berisi kalimat pujian bagi Allah. Ikamah dilakukan setelah azan."
  ]
};

const KISAH_BILAL = {
  kind: "story",
  title: "Azan Pertama Kali",
  lines: [
    "Kaum Quraisy suka menyiksa orang Islam.",
    "Bilal bin Rabah disiksa kaum Quraisy. Majikan Bilal termasuk kaum Quraisy.",
    "Bilal bin Rabah memiliki iman yang kuat dan memiliki keistimewaan.",
    "Rasulullah saw. menunjuk Bilal bin Rabah menjadi muazin.",
    "Ia adalah orang pertama yang mengumandangkan azan."
  ]
};

const SOAL_PAI_AZAN = [

  /* =========================================================
     1. PENGERTIAN AZAN — 8 soal
     ========================================================= */

  {
    tag: "Pengertian Azan",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Azan adalah seruan waktu ...",
    options: ["Salat", "Makan", "Bermain", "Tidur"],
    answer: 0,
    explain: "Azan adalah seruan waktu salat."
  },

  {
    tag: "Pengertian Azan",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Orang yang azan disebut ...",
    options: ["Muazin", "Mustamik", "Imam", "Makmum"],
    answer: 0,
    explain: "Orang yang mengumandangkan azan disebut muazin."
  },

  {
    tag: "Pengertian Azan",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Azan berarti seruan atau ajakan untuk ...",
    options: ["Melaksanakan salat", "Tidur", "Berwudu", "Bermain"],
    answer: 0,
    explain: "Azan mengajak kita untuk melaksanakan salat."
  },

  {
    tag: "Pengertian Azan",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Azan dikumandangkan dengan suara ...",
    options: ["Keras", "Berbisik", "Pelan sekali", "Marah"],
    answer: 0,
    explain: "Azan dikumandangkan dengan suara keras agar terdengar oleh banyak orang."
  },

  {
    tag: "Pengertian Azan",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Muazin harus bersuara ...",
    options: ["Indah dan merdu", "Kasar", "Sumbang", "Serak"],
    answer: 0,
    explain: "Muazin harus bersuara indah dan merdu."
  },

  {
    tag: "Pengertian Azan",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Hukum melakukan azan adalah ...",
    options: ["Sunah muakad", "Wajib", "Fardu", "Makruh"],
    answer: 0,
    hint: "Muakad artinya sangat dianjurkan.",
    explain: "Melakukan azan hukumnya sunah muakad, yaitu sunah yang sangat dianjurkan."
  },

  {
    tag: "Pengertian Azan",
    level: "normal",
    type: "mcq",
    text: "Pernyataan tentang azan yang salah adalah ...",
    options: [
      "Azan dikumandangkan dengan suara pelan",
      "Azan adalah seruan waktu salat",
      "Orang yang azan disebut muazin",
      "Azan berisi kalimat pujian bagi Allah"
    ],
    answer: 0,
    hint: "Yang ditanyakan adalah pernyataan yang salah.",
    explain: "Azan dikumandangkan dengan suara keras, bukan pelan."
  },

  {
    tag: "Pengertian Azan",
    level: "hard",
    type: "mcq",
    text: "Azan itu berisi kalimat pujian bagi Allah. Apakah kamu setuju?<br>Jawaban dan alasan yang tepat adalah ...",
    options: [
      "Setuju, karena azan berisi Allāhu Akbar (Allah Mahabesar)",
      "Tidak setuju, karena azan berisi nama muazin",
      "Tidak setuju, karena azan berisi lagu anak-anak",
      "Setuju, karena azan dibaca dengan berbisik"
    ],
    answer: 0,
    explain: "Azan berisi kalimat pujian bagi Allah, contohnya Allāhu Akbar yang artinya Allah Mahabesar."
  },

  /* =========================================================
     2. PENGGUNAAN AZAN — 6 soal
     ========================================================= */

  {
    tag: "Penggunaan Azan",
    level: "easy",
    type: "mcq",
    text: "Azan dikumandangkan artinya ...",
    options: [
      "Waktu salat sudah tiba",
      "Salat sudah selesai",
      "Waktunya pulang sekolah",
      "Waktunya makan siang"
    ],
    answer: 0,
    explain: "Azan dikumandangkan artinya waktu salat sudah tiba."
  },

  {
    tag: "Penggunaan Azan",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Selain menandakan waktu salat, azan juga digunakan ketika ...",
    options: ["Bayi baru lahir", "Bangun tidur", "Mau belajar", "Mau makan"],
    answer: 0,
    explain: "Azan juga dikumandangkan ketika bayi baru lahir."
  },

  {
    tag: "Penggunaan Azan",
    level: "normal",
    type: "mcq",
    text: "Selain untuk waktu salat, azan juga dikumandangkan pada saat berikut, kecuali ...",
    options: [
      "Merayakan ulang tahun",
      "Jenazah dimasukkan ke liang kubur",
      "Ada musibah angin kencang",
      "Mengantar dan menjemput orang berhaji"
    ],
    answer: 0,
    hint: "Kata kecuali artinya carilah yang bukan penggunaan azan.",
    explain: "Azan digunakan ketika bayi lahir, jenazah dimasukkan ke liang kubur, ada angin kencang, dan mengantar atau menjemput orang berhaji. Ulang tahun tidak termasuk."
  },

  {
    tag: "Penggunaan Azan",
    level: "normal",
    type: "group",
    text: "Kapan saja azan dikumandangkan? Kelompokkan.",
    bins: [
      { id: "ya", nm: "Dikumandangkan Azan", ico: "📢" },
      { id: "tidak", nm: "Tidak Ada Azan", ico: "❌" }
    ],
    items: [
      { v: "Bayi baru lahir", ico: "👶", bin: "ya" },
      { v: "Jenazah ke liang kubur", bin: "ya" },
      { v: "Angin kencang", ico: "🌪️", bin: "ya" },
      { v: "Menjemput orang berhaji", ico: "🕋", bin: "ya" },
      { v: "Pertandingan bola", ico: "⚽", bin: "tidak" },
      { v: "Pesta ulang tahun", ico: "🎂", bin: "tidak" }
    ],
    explain: "Selain waktu salat, azan dikumandangkan ketika bayi lahir, jenazah dimasukkan ke liang kubur, ada angin kencang, dan mengantar atau menjemput orang berhaji."
  },

  {
    tag: "Penggunaan Azan",
    level: "normal",
    type: "mcq",
    text: "Adik Rani baru saja lahir. Ayah mendekatkan mulutnya ke telinga adik.<br>Yang dikumandangkan ayah adalah ...",
    options: ["Azan", "Lagu anak-anak", "Dongeng", "Pengumuman"],
    answer: 0,
    grid: true,
    explain: "Azan juga digunakan ketika bayi baru lahir."
  },

  {
    tag: "Penggunaan Azan",
    level: "hard",
    type: "mcq",
    text: "Terjadi angin kencang di kampung Doni. Pak Ustaz lalu mengumandangkan azan.<br>Mengapa Pak Ustaz mengumandangkan azan?",
    options: [
      "Karena azan juga digunakan ketika ada musibah angin kencang",
      "Karena sudah waktunya tidur",
      "Untuk memanggil anak-anak bermain",
      "Karena ada pesta di kampung"
    ],
    answer: 0,
    explain: "Selain waktu salat, azan juga dikumandangkan ketika ada musibah angin kencang."
  },

  /* =========================================================
     3. KETENTUAN AZAN — 7 soal
     ========================================================= */

  {
    tag: "Ketentuan Azan",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Muazin mengumandangkan azan menghadap ke ...",
    options: ["Kiblat", "Utara", "Timur", "Selatan"],
    answer: 0,
    explain: "Salah satu ketentuan azan adalah menghadap kiblat."
  },

  {
    tag: "Ketentuan Azan",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Sebelum melakukan azan dan ikamah, sebaiknya muslim melakukan ...",
    options: ["Wudu", "Cuci muka", "Cuci kaki", "Makan"],
    answer: 0,
    explain: "Muazin harus suci dari hadas, jadi sebaiknya berwudu dahulu."
  },

  {
    tag: "Ketentuan Azan",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Azan dilakukan dengan cara ...",
    options: ["Berdiri", "Duduk", "Berbaring", "Berlari"],
    answer: 0,
    explain: "Azan dilakukan dengan berdiri."
  },

  {
    tag: "Ketentuan Azan",
    level: "normal",
    type: "mcq",
    text: "Reno pergi ke masjid. Reno ingin mengumandangkan azan.<br>Pakaian Reno sebaiknya ...",
    options: ["Pakaian menutup aurat", "Pakaian mahal", "Pakaian modern", "Pakaian renang"],
    answer: 0,
    grid: true,
    explain: "Muazin memakai pakaian yang bersih dan menutup aurat."
  },

  {
    tag: "Ketentuan Azan",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Saat mengucapkan Ḥayya 'alaṣ-ṣalāh, muazin menengok ke ...",
    options: ["Kanan", "Kiri", "Atas", "Belakang"],
    answer: 0,
    hint: "Ḥayya 'alaṣ-ṣalāh ke kanan, Ḥayya 'alal-falāḥ ke kiri.",
    explain: "Muazin menengok ke kanan sambil mengucapkan Ḥayya 'alaṣ-ṣalāh."
  },

  {
    tag: "Ketentuan Azan",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Saat mengucapkan Ḥayya 'alal-falāḥ, muazin menengok ke ...",
    options: ["Kiri", "Kanan", "Atas", "Bawah"],
    answer: 0,
    hint: "Bacalah lafalnya dengan teliti: 'alal-falāḥ, bukan 'alaṣ-ṣalāh.",
    explain: "Muazin menengok ke kiri sambil mengucapkan Ḥayya 'alal-falāḥ."
  },

  {
    tag: "Ketentuan Azan",
    level: "hard",
    type: "mcq",
    text: "Berikut ini ketentuan mengumandangkan azan, kecuali ...",
    options: [
      "Azan dilakukan sambil duduk santai",
      "Menghadap kiblat",
      "Suci dari hadas",
      "Menengok ke kanan saat Ḥayya 'alaṣ-ṣalāh"
    ],
    answer: 0,
    hint: "Ketentuan azan: menghadap kiblat, suci, berdiri, menengok kanan dan kiri.",
    explain: "Azan dilakukan dengan berdiri, bukan duduk santai."
  },

  /* =========================================================
     4. LAFAL AZAN — 12 soal
     ========================================================= */

  {
    tag: "Lafal Azan",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Azan dimulai dengan lafal ...",
    options: ["Allāhu Akbar", "Lā ilāha illallāh", "Ḥayya 'alal-falāḥ", "Qad qāmatiṣ-ṣalāh"],
    answer: 0,
    explain: "Azan dimulai dengan Allāhu Akbar Allāhu Akbar."
  },

  {
    tag: "Lafal Azan",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Allāhu Akbar artinya ...",
    options: ["Allah Mahabesar", "Allah Mahatahu", "Tidak ada Tuhan selain Allah", "Marilah kita salat"],
    answer: 0,
    explain: "Allāhu Akbar artinya Allah Mahabesar."
  },

  {
    tag: "Lafal Azan",
    level: "normal",
    type: "match",
    text: "Jodohkan lafal azan dengan artinya.",
    pairs: [
      { a: "Allāhu Akbar", b: "Allah Mahabesar" },
      { a: "Ḥayya 'alaṣ-ṣalāh", b: "Marilah kita menunaikan salat" },
      { a: "Ḥayya 'alal-falāḥ", b: "Marilah kita menuju kemenangan" },
      { a: "Lā ilāha illallāh", b: "Tidak ada Tuhan selain Allah" }
    ],
    explain: "Lafal azan berisi pujian bagi Allah dan ajakan untuk salat."
  },

  {
    tag: "Lafal Azan",
    level: "normal",
    type: "order",
    text: "Urutkan lafal azan berikut.",
    items: [
      "Allāhu Akbar",
      "Asyhadu allā ilāha illallāh",
      "Asyhadu anna muḥammadar-rasūlullāh",
      "Ḥayya 'alaṣ-ṣalāh",
      "Ḥayya 'alal-falāḥ",
      "Lā ilāha illallāh"
    ],
    answer: [
      "Allāhu Akbar",
      "Asyhadu allā ilāha illallāh",
      "Asyhadu anna muḥammadar-rasūlullāh",
      "Ḥayya 'alaṣ-ṣalāh",
      "Ḥayya 'alal-falāḥ",
      "Lā ilāha illallāh"
    ],
    note: "Ketuk kartu sesuai urutan",
    hint: "Azan dimulai dengan Allāhu Akbar dan diakhiri Lā ilāha illallāh.",
    explain: "Urutan azan: Allāhu Akbar, dua kalimat syahadat, Ḥayya 'alaṣ-ṣalāh, Ḥayya 'alal-falāḥ, Allāhu Akbar, lalu Lā ilāha illallāh."
  },

  {
    tag: "Lafal Azan",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Lafal Aṣ-ṣalātu khairum-minan-naum hanya dibaca ketika azan ...",
    options: ["Subuh", "Zuhur", "Asar", "Isya"],
    answer: 0,
    explain: "Aṣ-ṣalātu khairum-minan-naum hanya dibaca ketika azan Subuh."
  },

  {
    tag: "Lafal Azan",
    level: "normal",
    type: "fill",
    text: "Dalam azan, lafal Ḥayya 'alaṣ-ṣalāh dibaca sebanyak ... kali",
    layout: [{ t: "slot", ans: 2, max: 1 }],
    hint: "Lihat tanda (2×) di tabel lafal azan.",
    explain: "Ḥayya 'alaṣ-ṣalāh dibaca 2 kali."
  },

  {
    tag: "Lafal Azan",
    level: "normal",
    type: "match",
    text: "Jodohkan tulisan Arab dengan bacaan Latinnya.",
    pairs: [
      { a: AR_TAKBIR, b: "Allāhu Akbar Allāhu Akbar" },
      { a: AR_HAYYA_FALAH, b: "Ḥayya 'alal-falāḥ" },
      { a: AR_TAUHID, b: "Lā ilāha illallāh" }
    ],
    explain: "Perhatikan bentuk tulisan Arabnya: Allāhu Akbar, Ḥayya 'alal-falāḥ, dan Lā ilāha illallāh."
  },

  {
    tag: "Lafal Azan",
    level: "hard",
    type: "mcq",
    text: `${AR_HAYYA_SALAH}<br>Lafal di atas artinya ...`,
    options: [
      "Marilah kita menunaikan salat",
      "Marilah kita belajar",
      "Marilah kita ke masjid",
      "Marilah kita menuju kemenangan"
    ],
    answer: 0,
    hint: "Aṣ-ṣalāh artinya salat.",
    explain: "Ḥayya 'alaṣ-ṣalāh artinya marilah kita menunaikan salat."
  },

  {
    tag: "Lafal Azan",
    level: "hard",
    type: "mcq",
    text: `${AR_KHAIRUM}<br>Lafal di atas artinya ...`,
    options: [
      "Sungguh salat itu lebih baik daripada tidur",
      "Sungguh salat itu lebih baik daripada main",
      "Sungguh salat itu lebih baik daripada makan",
      "Sungguh salat akan segera didirikan"
    ],
    answer: 0,
    hint: "An-naum artinya tidur.",
    explain: "Aṣ-ṣalātu khairum-minan-naum artinya sungguh salat itu lebih baik daripada tidur."
  },

  {
    tag: "Lafal Azan",
    level: "hard",
    type: "mcq",
    text: `${AR_TAUHID}<br>Lafal di atas artinya ...`,
    options: [
      "Tidak ada Tuhan selain Allah",
      "Allah Mahabesar",
      "Allah Mahatahu",
      "Marilah kita menuju kemenangan"
    ],
    answer: 0,
    explain: "Lā ilāha illallāh artinya tidak ada Tuhan selain Allah. Lafal ini menjadi penutup azan."
  },

  {
    tag: "Lafal Azan",
    level: "hard",
    type: "mcq",
    text: `${AR_SYAHADAT_RASUL}<br>Lafal di atas artinya ...`,
    options: [
      "Aku bersaksi bahwa Nabi Muhammad itu utusan Allah",
      "Aku bersaksi bahwa tidak ada Tuhan selain Allah",
      "Marilah kita menunaikan salat",
      "Allah Mahabesar, Allah Mahabesar"
    ],
    answer: 0,
    hint: "Perhatikan kata مُحَمَّدًا (Muhammad).",
    explain: "Asyhadu anna muḥammadar-rasūlullāh artinya aku bersaksi bahwa Nabi Muhammad itu utusan Allah."
  },

  {
    tag: "Lafal Azan",
    level: "hard",
    type: "mcq",
    text: "Salah satu lafal azan adalah ...",
    options: [AR_TAUHID, AR_QAD_QAMAT, AR_QAIMAH, AR_HAUQALAH],
    answer: 0,
    hint: "Ada lafal ikamah, lafal doa, dan lafal jawaban azan. Carilah lafal azan.",
    explain: "Lā ilāha illallāh adalah lafal azan. Qad qāmatiṣ-ṣalāh adalah lafal ikamah, sedangkan yang lain lafal doa dan jawaban azan."
  },

  /* =========================================================
     5. MENJAWAB AZAN — 8 soal
     ========================================================= */

  {
    tag: "Menjawab Azan",
    level: "easy",
    type: "mcq",
    text: "Sikap muslim ketika azan dikumandangkan adalah ...",
    options: [
      "Mendengar dan menjawabnya",
      "Berbicara dengan teman",
      "Tetap bermain",
      "Menyalakan musik keras-keras"
    ],
    answer: 0,
    explain: "Muslim harus mendengarkan dan menjawab azan."
  },

  {
    tag: "Menjawab Azan",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "\"Apabila kalian mendengar azan, maka ucapkanlah seperti yang diucapkan ...\" (HR. Bukhari)",
    options: ["Muazin", "Teman", "Guru", "Imam"],
    answer: 0,
    explain: "Hadis riwayat Bukhari mengajarkan kita menjawab azan seperti yang diucapkan muazin."
  },

  {
    tag: "Menjawab Azan",
    level: "normal",
    type: "mcq",
    text: "Ketika muazin mengucapkan Ḥayya 'alal-falāḥ, kita menjawab ...",
    options: [
      "Lā ḥaula wa lā quwwata illā billāh",
      "Ḥayya 'alal-falāḥ",
      "Allāhu Akbar",
      "Ṣadaqta wa bararta"
    ],
    answer: 0,
    hint: "Lafal Ḥayya dijawab dengan bacaan yang berbeda.",
    explain: "Ḥayya 'alaṣ-ṣalāh dan Ḥayya 'alal-falāḥ dijawab dengan Lā ḥaula wa lā quwwata illā billāh."
  },

  {
    tag: "Menjawab Azan",
    level: "normal",
    type: "mcq",
    text: "Jawaban untuk lafal Aṣ-ṣalātu khairum-minan-naum adalah ...",
    options: [
      "Ṣadaqta wa bararta wa ana 'alā żālika minasy-syāhidīn",
      "Lā ḥaula wa lā quwwata illā billāh",
      "Allāhu Akbar Allāhu Akbar",
      "Lā ilāha illallāh"
    ],
    answer: 0,
    explain: "Aṣ-ṣalātu khairum-minan-naum dijawab dengan Ṣadaqta wa bararta wa ana 'alā żālika minasy-syāhidīn. Keduanya hanya ada saat azan Subuh."
  },

  {
    tag: "Menjawab Azan",
    level: "normal",
    type: "group",
    text: "Bagaimana kita menjawab lafal azan berikut? Kelompokkan.",
    bins: [
      { id: "sama", nm: "Dijawab Sama", ico: "🔁" },
      { id: "beda", nm: "Dijawab Berbeda", ico: "🔀" }
    ],
    items: [
      { v: "Allāhu Akbar", bin: "sama" },
      { v: "Asyhadu allā ilāha illallāh", bin: "sama" },
      { v: "Lā ilāha illallāh", bin: "sama" },
      { v: "Ḥayya 'alaṣ-ṣalāh", bin: "beda" },
      { v: "Ḥayya 'alal-falāḥ", bin: "beda" },
      { v: "Aṣ-ṣalātu khairum-minan-naum", bin: "beda" }
    ],
    hint: "Lafal yang diawali Ḥayya dan lafal khusus Subuh dijawab berbeda.",
    explain: "Kebanyakan lafal dijawab sama seperti muazin. Ḥayya 'alaṣ-ṣalāh dan Ḥayya 'alal-falāḥ dijawab Lā ḥaula wa lā quwwata illā billāh, sedangkan Aṣ-ṣalātu khairum-minan-naum dijawab Ṣadaqta wa bararta."
  },

  {
    tag: "Menjawab Azan",
    level: "hard",
    type: "mcq",
    text: `Muazin mengucapkan ${AR_HAYYA_SALAH}<br>Jawaban kita adalah ...`,
    options: [AR_HAUQALAH, AR_HAYYA_SALAH, AR_SADAQTA, AR_QAD_QAMAT],
    answer: 0,
    explain: "Ḥayya 'alaṣ-ṣalāh dijawab dengan Lā ḥaula wa lā quwwata illā billāh."
  },

  {
    tag: "Menjawab Azan",
    level: "hard",
    type: "mcq",
    text: "Pernyataan yang salah tentang menjawab azan adalah ...",
    options: [
      "Lafal Ḥayya 'alaṣ-ṣalāh dijawab dengan Ḥayya 'alaṣ-ṣalāh juga",
      "Lafal Allāhu Akbar dijawab dengan Allāhu Akbar",
      "Lafal Lā ilāha illallāh dijawab dengan Lā ilāha illallāh",
      "Muslim harus mendengarkan dan menjawab azan"
    ],
    answer: 0,
    hint: "Yang ditanyakan adalah pernyataan yang salah.",
    explain: "Ḥayya 'alaṣ-ṣalāh dijawab dengan Lā ḥaula wa lā quwwata illā billāh, bukan dengan lafal yang sama."
  },

  {
    tag: "Menjawab Azan",
    level: "hard",
    type: "mcq",
    text: "Azan Asar terdengar dari masjid. Dimas sedang asyik menonton televisi.<br>Sikap Dimas yang paling tepat adalah ...",
    options: [
      "Mematikan televisi, lalu mendengar dan menjawab azan",
      "Membesarkan suara televisi",
      "Terus menonton sampai acara selesai",
      "Pindah ke kamar dan bermain gim"
    ],
    answer: 0,
    explain: "Ketika azan berkumandang, kita berhenti dari kegiatan, mendengarkan, dan menjawab azan."
  },

  /* =========================================================
     6. DOA SETELAH AZAN — 4 soal
     ========================================================= */

  {
    tag: "Doa Setelah Azan",
    level: "easy",
    type: "mcq",
    text: "Ketika muazin selesai mengumandangkan azan, muslim membaca ...",
    options: ["Doa setelah azan", "Doa sebelum makan", "Doa sebelum tidur", "Doa naik kendaraan"],
    answer: 0,
    explain: "Setelah azan selesai, kita membaca doa setelah azan."
  },

  {
    tag: "Doa Setelah Azan",
    level: "normal",
    type: "order",
    text: "Urutkan yang kita lakukan saat ada azan.",
    items: ["Mendengarkan azan", "Menjawab azan", "Membaca basmalah", "Membaca doa setelah azan"],
    answer: ["Mendengarkan azan", "Menjawab azan", "Membaca basmalah", "Membaca doa setelah azan"],
    note: "Ketuk kartu sesuai urutan",
    hint: "Sebelum berdoa, jangan lupa membaca basmalah.",
    explain: "Kita mendengarkan dan menjawab azan, lalu membaca basmalah dan doa setelah azan."
  },

  {
    tag: "Doa Setelah Azan",
    level: "hard",
    type: "mcq",
    text: "Doa setelah azan dimulai dengan bacaan ...",
    options: [AR_DOA_AZAN, AR_QAD_QAMAT, AR_KHAIRUM, AR_HAYYA_FALAH],
    answer: 0,
    hint: "Doa biasanya dimulai dengan kata Allāhumma (Ya Allah).",
    explain: "Doa setelah azan dimulai dengan Allāhumma Rabba hāżihid-da'watit-tāmmah."
  },

  {
    tag: "Doa Setelah Azan",
    level: "hard",
    type: "mcq",
    text: "Allāhumma Rabba hāżihid-da'watit-tāmmah artinya ...",
    options: [
      "Ya Allah, Tuhan yang memiliki panggilan yang sempurna",
      "Marilah kita menunaikan salat",
      "Sungguh salat akan segera didirikan",
      "Allah Mahabesar, Allah Mahabesar"
    ],
    answer: 0,
    explain: "Allāhumma Rabba hāżihid-da'watit-tāmmah artinya Ya Allah, Tuhan yang memiliki panggilan yang sempurna."
  },

  /* =========================================================
     7. KEUTAMAAN MUAZIN — 4 soal
     ========================================================= */

  {
    tag: "Keutamaan Muazin",
    level: "easy",
    type: "mcq",
    text: "Muazin mendapatkan pahala seperti orang yang ...",
    options: ["Salat", "Tidur", "Makan", "Bermain"],
    answer: 0,
    grid: true,
    explain: "Salah satu keutamaan muazin adalah mendapatkan pahala seperti orang yang salat."
  },

  {
    tag: "Keutamaan Muazin",
    level: "normal",
    type: "mcq",
    text: "Keutamaan muazin adalah ...",
    options: [
      "Didoakan Rasulullah saw.",
      "Mendapatkan balasan uang",
      "Mendapatkan hadiah mainan",
      "Boleh tidak ikut salat"
    ],
    answer: 0,
    explain: "Muazin didoakan Rasulullah saw. Itu salah satu keutamaan muazin."
  },

  {
    tag: "Keutamaan Muazin",
    level: "normal",
    type: "mcq",
    text: "Berikut ini keutamaan muazin, kecuali ...",
    options: [
      "Menjadi juara kelas",
      "Diampuni dosanya",
      "Mendapat kemuliaan di akhirat",
      "Dibanggakan Allah di hadapan malaikat"
    ],
    answer: 0,
    hint: "Kata kecuali artinya carilah yang bukan keutamaan muazin.",
    explain: "Keutamaan muazin: pahala seperti orang salat, diampuni dosanya, mulia di akhirat, dibanggakan Allah di hadapan malaikat, didoakan Rasulullah, dan disaksikan semua yang mendengar azan."
  },

  {
    tag: "Keutamaan Muazin",
    level: "hard",
    type: "mcq",
    text: "Kakek berkata, \"Muazin akan disaksikan oleh semua yang mendengarkan azan.\"<br>Kalimat kakek menjelaskan tentang ...",
    options: [
      "Keutamaan muazin",
      "Ketentuan azan",
      "Lafal ikamah",
      "Doa setelah azan"
    ],
    answer: 0,
    explain: "Disaksikan oleh semua yang mendengarkan azan adalah salah satu keutamaan muazin."
  },

  /* =========================================================
     8. BILAL BIN RABAH — 5 soal
     ========================================================= */

  {
    tag: "Bilal bin Rabah",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Muslim yang pertama mengumandangkan azan adalah ...",
    options: ["Bilal bin Rabah", "Nabi Muhammad saw.", "Reno", "Kak Amar"],
    answer: 0,
    explain: "Azan pertama kali dikumandangkan oleh Bilal bin Rabah."
  },

  {
    tag: "Bilal bin Rabah",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Yang menunjuk Bilal bin Rabah menjadi muazin adalah ...",
    options: ["Rasulullah saw.", "Kaum Quraisy", "Majikan Bilal", "Ustaz Alha"],
    answer: 0,
    explain: "Rasulullah saw. menunjuk Bilal bin Rabah menjadi muazin."
  },

  {
    tag: "Bilal bin Rabah",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Bilal bin Rabah pernah disiksa oleh ...",
    options: ["Kaum Quraisy", "Rasulullah saw.", "Para sahabat", "Kaum muslimin"],
    answer: 0,
    explain: "Kaum Quraisy suka menyiksa orang Islam, termasuk Bilal bin Rabah."
  },

  {
    tag: "Bilal bin Rabah",
    level: "hard",
    type: "mcq",
    text: "Bacalah kisahnya.<br>Pernyataan yang benar adalah ...",
    visual: KISAH_BILAL,
    options: [
      "Bilal tetap memiliki iman yang kuat walaupun disiksa",
      "Majikan Bilal adalah Rasulullah saw.",
      "Bilal menyiksa kaum Quraisy",
      "Bilal adalah orang terakhir yang mengumandangkan azan"
    ],
    answer: 0,
    hint: "Cocokkan setiap pilihan dengan isi kisah.",
    explain: "Bilal bin Rabah disiksa kaum Quraisy, tetapi imannya tetap kuat. Ia orang pertama yang mengumandangkan azan."
  },

  {
    tag: "Bilal bin Rabah",
    level: "hard",
    type: "mcq",
    text: "Bacalah kisahnya.<br>Sikap Bilal bin Rabah yang dapat kita teladani adalah ...",
    visual: KISAH_BILAL,
    options: [
      "Beriman kuat dan tidak mudah menyerah",
      "Suka membalas dendam",
      "Mudah marah kepada orang lain",
      "Malas mengumandangkan azan"
    ],
    answer: 0,
    explain: "Bilal tetap beriman walaupun disiksa. Kita meneladani imannya yang kuat."
  },

  /* =========================================================
     9. IKAMAH — 12 soal
     ========================================================= */

  {
    tag: "Ikamah",
    level: "easy",
    type: "mcq",
    text: "Ikamah artinya ...",
    options: [
      "Panggilan tanda salat akan segera dimulai",
      "Seruan salat sunah",
      "Seruan waktu salat",
      "Doa setelah salat"
    ],
    answer: 0,
    hint: "Seruan waktu salat adalah azan.",
    explain: "Ikamah adalah panggilan tanda salat akan segera dimulai."
  },

  {
    tag: "Ikamah",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Ikamah dilakukan ... azan",
    options: ["Setelah", "Sebelum", "Bersamaan dengan", "Tanpa"],
    answer: 0,
    explain: "Ikamah dilakukan setelah azan."
  },

  {
    tag: "Ikamah",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Mengumandangkan ikamah hukumnya ...",
    options: ["Sunah", "Wajib", "Makruh", "Haram"],
    answer: 0,
    explain: "Mengumandangkan ikamah hukumnya sunah."
  },

  {
    tag: "Ikamah",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Ketika salat berjemaah, makmum berdiri di ...",
    options: ["Belakang imam", "Depan imam", "Samping imam", "Luar masjid"],
    answer: 0,
    explain: "Makmum berdiri di belakang imam."
  },

  {
    tag: "Ikamah",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Ikamah hanya dilakukan pada salat ...",
    options: ["Berjemaah", "Sendirian", "Sunah di rumah", "Ketika sakit"],
    answer: 0,
    explain: "Ikamah hanya dilakukan pada salat berjemaah."
  },

  {
    tag: "Ikamah",
    level: "normal",
    type: "mcq",
    text: "Imam adalah ...",
    options: [
      "Orang yang memimpin salat",
      "Orang yang memimpin azan",
      "Orang yang beriman",
      "Orang yang mengumandangkan ikamah"
    ],
    answer: 0,
    explain: "Imam adalah orang yang memimpin salat berjemaah."
  },

  {
    tag: "Ikamah",
    level: "normal",
    type: "fill",
    text: "Ikamah dikumandangkan ... menit setelah azan",
    layout: [{ t: "slot", ans: 10, max: 2 }],
    explain: "Ikamah dikumandangkan 10 menit setelah azan."
  },

  {
    tag: "Ikamah",
    level: "normal",
    type: "fill",
    text: "Salat sunah kabliah dilakukan sebanyak ... rakaat",
    layout: [{ t: "slot", ans: 2, max: 1 }],
    hint: "Kabliah dikerjakan di antara azan dan ikamah.",
    explain: "Setelah azan, jemaah salat sunah kabliah sebanyak dua rakaat."
  },

  {
    tag: "Ikamah",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Lafal yang ada pada ikamah tetapi tidak ada pada azan adalah ...",
    options: ["Qad qāmatiṣ-ṣalāh", "Allāhu Akbar", "Ḥayya 'alaṣ-ṣalāh", "Lā ilāha illallāh"],
    answer: 0,
    explain: "Qad qāmatiṣ-ṣalāh hanya ada pada ikamah."
  },

  {
    tag: "Ikamah",
    level: "normal",
    type: "order",
    text: "Urutkan kejadian di masjid.",
    items: ["Azan", "Salat sunah kabliah", "Ikamah", "Salat berjemaah"],
    answer: ["Azan", "Salat sunah kabliah", "Ikamah", "Salat berjemaah"],
    note: "Ketuk kartu sesuai urutan",
    explain: "Azan dikumandangkan, jemaah salat sunah kabliah, lalu ikamah, dan salat berjemaah dimulai."
  },

  {
    tag: "Ikamah",
    level: "hard",
    type: "mcq",
    text: `${AR_QAD_QAMAT}<br>Lafal di atas artinya ...`,
    options: [
      "Sungguh salat akan segera didirikan",
      "Sungguh salat itu lebih baik daripada tidur",
      "Marilah kita menunaikan salat",
      "Marilah kita menuju kemenangan"
    ],
    answer: 0,
    explain: "Qad qāmatiṣ-ṣalāh artinya sungguh salat akan segera didirikan."
  },

  {
    tag: "Ikamah",
    level: "hard",
    type: "mcq",
    text: "Pernyataan tentang ikamah yang salah adalah ...",
    options: [
      "Ikamah dikumandangkan sebelum azan",
      "Ikamah tanda salat akan segera dimulai",
      "Ikamah hukumnya sunah",
      "Ikamah dilakukan pada salat berjemaah"
    ],
    answer: 0,
    hint: "Yang ditanyakan adalah pernyataan yang salah.",
    explain: "Ikamah dikumandangkan setelah azan, bukan sebelum."
  },

  /* =========================================================
     10. MEMAHAMI BACAAN — 4 soal
     ========================================================= */

  {
    tag: "Memahami Bacaan",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Bacalah ceritanya.<br>Reno melafalkan azan. Reno disebut sebagai ...",
    visual: CERITA_TPQ,
    options: ["Muazin", "Imam", "Makmum", "Ustaz"],
    answer: 0,
    explain: "Orang yang mengumandangkan azan disebut muazin."
  },

  {
    tag: "Memahami Bacaan",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Bacalah ceritanya.<br>Siapa yang melafalkan ikamah?",
    visual: CERITA_TPQ,
    options: ["Kak Amar", "Reno", "Ustaz Alha", "Ayah"],
    answer: 0,
    explain: "Reno melafalkan azan, sedangkan Kak Amar melafalkan ikamah."
  },

  {
    tag: "Memahami Bacaan",
    level: "hard",
    type: "mcq",
    text: "Bacalah ceritanya.<br>Pernyataan yang salah sesuai bacaan adalah ...",
    visual: CERITA_TPQ,
    options: [
      "Ikamah dilakukan sebelum azan",
      "Anak-anak belajar di TPQ setiap sore",
      "Di TPQ akan ada lomba azan dan ikamah",
      "Azan berisi kalimat pujian bagi Allah"
    ],
    answer: 0,
    hint: "Cari kalimat terakhir pada cerita.",
    explain: "Dalam cerita disebutkan ikamah dilakukan setelah azan."
  },

  {
    tag: "Memahami Bacaan",
    level: "hard",
    type: "mcq",
    text: "Bacalah ceritanya.<br>Apa yang dilakukan anak-anak ketika Reno melafalkan azan?",
    visual: CERITA_TPQ,
    options: [
      "Menyimak bacaan Reno",
      "Bermain di halaman",
      "Melafalkan ikamah",
      "Pulang ke rumah"
    ],
    answer: 0,
    explain: "Anak-anak menyimak bacaan Reno. Itu sikap baik saat mendengar azan."
  }
];
