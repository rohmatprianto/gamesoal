/* ============================================================
   BANK SOAL — PENDIDIKAN AGAMA ISLAM, Kelas 2 SD
   Bab I "Surah An-Nās". 70 soal, 10 materi.
   Setiap sesi menampilkan 20 soal acak sesuai tingkat.

   Sumber: buku Pendidikan Agama Islam dan Budi Pekerti SD
   Kelas II, Bab I (hlm. 1–19): mengenal Surah An-Nās, lafal dan
   arti, cara menghafal, kandungan, sikap meneladani, manfaat,
   huruf hijaiah bersambung, makhraj huruf, tokoh Islam
   Muhammad Abdul Rasyid, rukiah, uji kompetensi, dan soal AKM.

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

/* lafal Arab Surah An-Nās */
const AR_NAS_BASMALAH = '<span class="ar">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</span>';
const AR_NAS_1 = '<span class="ar">قُلْ أَعُوْذُ بِرَبِّ النَّاسِ</span>';
const AR_NAS_2 = '<span class="ar">مَلِكِ النَّاسِ</span>';
const AR_NAS_3 = '<span class="ar">إِلٰهِ النَّاسِ</span>';
const AR_NAS_4 = '<span class="ar">مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ</span>';
const AR_NAS_5 = '<span class="ar">الَّذِيْ يُوَسْوِسُ فِيْ صُدُوْرِ النَّاسِ</span>';
const AR_NAS_6 = '<span class="ar">مِنَ الْجِنَّةِ وَالنَّاسِ</span>';
const arNas = (t) => `<span class="ar">${t}</span>`;

const MATERI_PAI_ANNAS = [
  { ico: "📗", nm: "Mengenal Surah An-Nās", ds: "Artinya manusia, 6 ayat, Makkiyah, surah ke-114, juz 30" },
  { ico: "📜", nm: "Lafal Surah An-Nās", ds: "Bacaan ayat 1–6 dalam huruf Arab dan Latin" },
  { ico: "💬", nm: "Arti Surah An-Nās", ds: "Terjemahan setiap ayat Surah An-Nās" },
  { ico: "🧠", nm: "Menghafal Surah An-Nās", ds: "Guru membaca, siswa menyimak, lalu membaca berulang" },
  { ico: "🏠", nm: "Kandungan Surah An-Nās", ds: "Allah tempat berlindung, Allah Maha Esa, bisikan setan" },
  { ico: "🤲", nm: "Meneladani Surah An-Nās", ds: "Berlindung kepada Allah, membaca taawuz, amal baik" },
  { ico: "🌟", nm: "Manfaat Surah An-Nās", ds: "Dekat dengan Allah dan terhindar dari bisikan setan" },
  { ico: "✍️", nm: "Huruf Hijaiah Bersambung", ds: "29 huruf, bentuk bersambung, 6 huruf tidak bisa disambung" },
  { ico: "👄", nm: "Makhraj Huruf", ds: "Al-jauf, al-ḥalq, al-lisān, asy-syafatain, al-khaisyūm" },
  { ico: "📖", nm: "Tokoh dan Bacaan", ds: "Muhammad Abdul Rasyid, rukiah, dan cerita di TPQ" }
];

/* cerita yang dipakai bersama beberapa soal */
const CERITA_NAS_TPQ = {
  kind: "story",
  title: "Belajar Surah An-Nās di TPQ",
  lines: [
    "Setiap sore hari anak-anak mengaji di TPQ. Sore ini mereka belajar Surah An-Nās.",
    "Ustaz meminta mereka menghafalkannya secara bergantian.",
    "Kak Amar melafalkan Surah An-Nās. Reno menyimak bacaan Kak Amar.",
    "Anak-anak sudah hafal Surah An-Nās. Ustaz menjelaskan kandungan Surah An-Nās.",
    "Allah Swt. itu tempat berlindung. Allah Swt. itu Tuhan yang patut disembah."
  ]
};

const CERITA_NAS_RUMAH = {
  kind: "story",
  title: "Rumah Tempat Berlindung",
  lines: [
    "Rumah adalah tempat manusia berlindung.",
    "Rumah tempat berlindung dari panas dan hujan.",
    "Begitu pula dengan Allah. Allah itu tempat manusia berlindung.",
    "Tiada tempat berlindung selain Allah."
  ]
};

const KISAH_ABDUL_RASYID = {
  kind: "story",
  title: "Muhammad Abdul Rasyid",
  lines: [
    "Muhammad Abdul Rasyid lahir di Pekanbaru, Riau, pada 26 April 2007.",
    "Nama aslinya Gilang Sapta Prima. Ia menghafal Al-Qur'an sejak umur 5 tahun.",
    "Ia suka membaca Al-Qur'an dan sering menirukan bacaan imam masjid di Timur Tengah.",
    "Ia juga suka bermalam di masjid.",
    "Sehari-hari ia memakai gamis dan sorban, serta membawa Al-Qur'an ke mana pun ia pergi."
  ]
};

const SOAL_PAI_ANNAS = [

  /* =========================================================
     1. MENGENAL SURAH AN-NĀS — 9 soal
     ========================================================= */

  {
    tag: "Mengenal Surah An-Nās",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "An-Nās artinya ...",
    options: ["Manusia", "Setan", "Malaikat", "Jin"],
    answer: 0,
    explain: "An-Nās artinya manusia."
  },

  {
    tag: "Mengenal Surah An-Nās",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Surah An-Nās berjumlah ... ayat",
    options: ["Enam", "Empat", "Lima", "Tujuh"],
    answer: 0,
    explain: "Surah An-Nās terdiri atas 6 (enam) ayat."
  },

  {
    tag: "Mengenal Surah An-Nās",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Surah An-Nās diturunkan di kota ...",
    options: ["Makkah", "Madinah", "Kairo", "Pekanbaru"],
    answer: 0,
    explain: "Surah An-Nās turun di kota Makkah sehingga termasuk surah Makkiyah."
  },

  {
    tag: "Mengenal Surah An-Nās",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Surah An-Nās terdapat pada juz ke- ...",
    options: ["30", "1", "29", "114"],
    answer: 0,
    explain: "Surah An-Nās terdapat pada juz ke-30."
  },

  {
    tag: "Mengenal Surah An-Nās",
    level: "normal",
    type: "fill",
    text: "Surah An-Nās adalah surah ke- ... dalam Al-Qur'an",
    layout: [{ t: "slot", ans: 114, max: 3 }],
    hint: "Surah An-Nās adalah surah terakhir dalam Al-Qur'an.",
    explain: "Surah An-Nās adalah surah ke-114 dalam Al-Qur'an."
  },

  {
    tag: "Mengenal Surah An-Nās",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Surah An-Nās termasuk golongan surah ...",
    options: ["Makkiyah", "Madaniyah", "Juz 1", "Hijaiah"],
    answer: 0,
    explain: "Surah An-Nās termasuk golongan surah Makkiyah, yaitu turun di kota Makkah."
  },

  {
    tag: "Mengenal Surah An-Nās",
    level: "normal",
    type: "match",
    text: "Jodohkan tentang Surah An-Nās.",
    pairs: [
      { a: "Artinya", b: "Manusia" },
      { a: "Jumlah ayat", b: "6 ayat" },
      { a: "Nomor surah", b: "114" },
      { a: "Juz ke", b: "30" }
    ],
    explain: "An-Nās artinya manusia, berjumlah 6 ayat, surah ke-114, dan terdapat pada juz ke-30."
  },

  {
    tag: "Mengenal Surah An-Nās",
    level: "normal",
    type: "mcq",
    text: "Berikut ini benar tentang Surah An-Nās, kecuali ...",
    options: [
      "Terdapat pada juz ke-1",
      "Termasuk surah Makkiyah",
      "Berjumlah enam ayat",
      "Surah ke-114 dalam Al-Qur'an"
    ],
    answer: 0,
    explain: "Surah An-Nās terdapat pada juz ke-30, bukan juz ke-1."
  },

  {
    tag: "Mengenal Surah An-Nās",
    level: "hard",
    type: "mcq",
    text: "Pernyataan yang salah tentang Surah An-Nās adalah ...",
    options: [
      "Surah An-Nās terdiri atas tujuh ayat",
      "An-Nās artinya manusia",
      "Surah An-Nās turun di kota Makkah",
      "Surah An-Nās adalah surah ke-114"
    ],
    answer: 0,
    explain: "Surah An-Nās terdiri atas enam ayat, bukan tujuh ayat."
  },

  /* =========================================================
     2. LAFAL SURAH AN-NĀS — 11 soal
     ========================================================= */

  {
    tag: "Lafal Surah An-Nās",
    level: "easy",
    type: "mcq",
    text: "Surah An-Nās dimulai dengan ...",
    options: [
      "Qul a'ūżu birabbin-nās",
      "Qul huwallāhu aḥad",
      "Alḥamdu lillāhi rabbil-'ālamīn",
      "Wailul likulli humazatil lumazah"
    ],
    answer: 0,
    explain: "Ayat pertama Surah An-Nās adalah Qul a'ūżu birabbin-nās."
  },

  {
    tag: "Lafal Surah An-Nās",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Lafal \"Malikin-nās\" adalah Surah An-Nās ayat ke- ...",
    options: ["2", "1", "3", "5"],
    answer: 0,
    explain: "Malikin-nās adalah ayat kedua Surah An-Nās."
  },

  {
    tag: "Lafal Surah An-Nās",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Perhatikan lafal berikut!" + AR_NAS_3 + "Lafal di atas Surah An-Nās ayat ke- ...",
    options: ["3", "1", "2", "6"],
    answer: 0,
    explain: "Ilāhin-nās adalah Surah An-Nās ayat ketiga."
  },

  {
    tag: "Lafal Surah An-Nās",
    level: "normal",
    type: "mcq",
    text: "Lafal berikut yang bukan bagian dari Surah An-Nās adalah ...",
    options: [
      "Wailul likulli humazatil lumazah",
      "Malikin-nās",
      "Ilāhin-nās",
      "Minal-jinnati wan-nās"
    ],
    answer: 0,
    explain: "Wailul likulli humazatil lumazah adalah ayat pertama Surah Al-Humazah, bukan Surah An-Nās."
  },

  {
    tag: "Lafal Surah An-Nās",
    level: "normal",
    type: "order",
    text: "Urutkan ayat 1–4 Surah An-Nās.",
    items: [
      "Qul a'ūżu birabbin-nās",
      "Malikin-nās",
      "Ilāhin-nās",
      "Min syarril-waswāsil-khannās"
    ],
    answer: [
      "Qul a'ūżu birabbin-nās",
      "Malikin-nās",
      "Ilāhin-nās",
      "Min syarril-waswāsil-khannās"
    ],
    explain: "Urutannya: Qul a'ūżu birabbin-nās, Malikin-nās, Ilāhin-nās, Min syarril-waswāsil-khannās."
  },

  {
    tag: "Lafal Surah An-Nās",
    level: "normal",
    type: "match",
    text: "Jodohkan ayat dengan lafalnya.",
    pairs: [
      { a: "Ayat 2", b: "Malikin-nās" },
      { a: "Ayat 3", b: "Ilāhin-nās" },
      { a: "Ayat 6", b: "Minal-jinnati wan-nās" }
    ],
    explain: "Ayat 2 Malikin-nās, ayat 3 Ilāhin-nās, ayat 6 Minal-jinnati wan-nās."
  },

  {
    tag: "Lafal Surah An-Nās",
    level: "hard",
    type: "mcq",
    text: "Perhatikan lafal berikut!" + AR_NAS_1 + "Bacaan Latin yang benar adalah ...",
    options: [
      "Qul a'ūżu birabbin-nās",
      "Malikin-nās",
      "Minal-jinnati wan-nās",
      "Allażī yuwaswisu fī ṣudūrin-nās"
    ],
    answer: 0,
    explain: "Lafal tersebut dibaca Qul a'ūżu birabbin-nās, ayat pertama Surah An-Nās."
  },

  {
    tag: "Lafal Surah An-Nās",
    level: "hard",
    type: "mcq",
    grid: true,
    text: "Perhatikan lafal berikut!" + AR_NAS_5 + "Lafal di atas Surah An-Nās ayat ke- ...",
    options: ["5", "4", "6", "2"],
    answer: 0,
    explain: "Allażī yuwaswisu fī ṣudūrin-nās adalah Surah An-Nās ayat kelima."
  },

  {
    tag: "Lafal Surah An-Nās",
    level: "hard",
    type: "mcq",
    text: "Lanjutan ayat berikut adalah ..." + AR_NAS_1,
    options: [AR_NAS_2, AR_NAS_3, AR_NAS_6, AR_NAS_4],
    answer: 0,
    explain: "Setelah Qul a'ūżu birabbin-nās, ayat berikutnya adalah Malikin-nās."
  },

  {
    tag: "Lafal Surah An-Nās",
    level: "hard",
    type: "match",
    text: "Jodohkan lafal Arab dengan bacaan Latinnya.",
    pairs: [
      { a: AR_NAS_2, b: "Malikin-nās" },
      { a: AR_NAS_3, b: "Ilāhin-nās" },
      { a: AR_NAS_6, b: "Minal-jinnati wan-nās" }
    ],
    explain: "Malikin-nās, Ilāhin-nās, dan Minal-jinnati wan-nās adalah ayat 2, 3, dan 6."
  },

  {
    tag: "Lafal Surah An-Nās",
    level: "hard",
    type: "order",
    text: "Urutkan ayat 3–6 Surah An-Nās.",
    items: [
      "Ilāhin-nās",
      "Min syarril-waswāsil-khannās",
      "Allażī yuwaswisu fī ṣudūrin-nās",
      "Minal-jinnati wan-nās"
    ],
    answer: [
      "Ilāhin-nās",
      "Min syarril-waswāsil-khannās",
      "Allażī yuwaswisu fī ṣudūrin-nās",
      "Minal-jinnati wan-nās"
    ],
    explain: "Ayat 3 Ilāhin-nās, ayat 4 Min syarril-waswāsil-khannās, ayat 5 Allażī yuwaswisu fī ṣudūrin-nās, ayat 6 Minal-jinnati wan-nās."
  },

  /* =========================================================
     3. ARTI SURAH AN-NĀS — 8 soal
     ========================================================= */

  {
    tag: "Arti Surah An-Nās",
    level: "easy",
    type: "mcq",
    text: "Arti \"Bismillāhir-raḥmānir-raḥīm\" adalah ...",
    options: [
      "Dengan nama Allah Yang Maha Pengasih, Maha Penyayang",
      "Aku berlindung kepada Tuhan manusia",
      "Raja manusia",
      "Dari golongan jin dan manusia"
    ],
    answer: 0,
    explain: "Bismillāhir-raḥmānir-raḥīm artinya dengan nama Allah Yang Maha Pengasih, Maha Penyayang."
  },

  {
    tag: "Arti Surah An-Nās",
    level: "easy",
    type: "mcq",
    text: "Arti \"Qul a'ūżu birabbin-nās\" adalah ...",
    options: [
      "Katakanlah, \"Aku berlindung kepada Tuhan manusia\"",
      "Raja manusia",
      "Sembahan manusia",
      "Dari golongan jin dan manusia"
    ],
    answer: 0,
    explain: "Qul a'ūżu birabbin-nās artinya katakanlah (Nabi Muhammad), \"Aku berlindung kepada Tuhan manusia\"."
  },

  {
    tag: "Arti Surah An-Nās",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "\"Malikin-nās\" artinya ...",
    options: ["Raja manusia", "Sembahan manusia", "Dada manusia", "Jin dan manusia"],
    answer: 0,
    explain: "Malikin-nās artinya raja manusia."
  },

  {
    tag: "Arti Surah An-Nās",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "\"Ilāhin-nās\" artinya ...",
    options: ["Sembahan manusia", "Raja manusia", "Tuhan setan", "Dada manusia"],
    answer: 0,
    explain: "Ilāhin-nās artinya sembahan manusia."
  },

  {
    tag: "Arti Surah An-Nās",
    level: "normal",
    type: "match",
    text: "Jodohkan lafal dengan artinya.",
    pairs: [
      { a: "Malikin-nās", b: "Raja manusia" },
      { a: "Ilāhin-nās", b: "Sembahan manusia" },
      { a: "Minal-jinnati wan-nās", b: "Dari golongan jin dan manusia" }
    ],
    explain: "Malikin-nās = raja manusia, Ilāhin-nās = sembahan manusia, Minal-jinnati wan-nās = dari (golongan) jin dan manusia."
  },

  {
    tag: "Arti Surah An-Nās",
    level: "normal",
    type: "mcq",
    text: "Menurut ayat keenam, pembisik kejahatan berasal dari golongan ...",
    options: ["Jin dan manusia", "Malaikat dan manusia", "Malaikat dan jin", "Nabi dan rasul"],
    answer: 0,
    explain: "Ayat 6 artinya dari (golongan) jin dan manusia."
  },

  {
    tag: "Arti Surah An-Nās",
    level: "hard",
    type: "mcq",
    grid: true,
    text: "\"Yang membisikkan (kejahatan) ke dalam dada manusia\" adalah arti Surah An-Nās ayat ke- ...",
    options: ["5", "4", "6", "3"],
    answer: 0,
    explain: "Ayat 5, Allażī yuwaswisu fī ṣudūrin-nās, artinya yang membisikkan (kejahatan) ke dalam dada manusia."
  },

  {
    tag: "Arti Surah An-Nās",
    level: "hard",
    type: "mcq",
    text: "Arti lafal berikut adalah ..." + AR_NAS_4,
    options: [
      "Dari kejahatan (setan) pembisik yang bersembunyi",
      "Yang membisikkan (kejahatan) ke dalam dada manusia",
      "Dari (golongan) jin dan manusia",
      "Sembahan manusia"
    ],
    answer: 0,
    explain: "Min syarril-waswāsil-khannās artinya dari kejahatan (setan) pembisik yang bersembunyi."
  },

  /* =========================================================
     4. MENGHAFAL SURAH AN-NĀS — 2 soal
     ========================================================= */

  {
    tag: "Menghafal Surah An-Nās",
    level: "normal",
    type: "order",
    text: "Urutkan langkah menghafal Surah An-Nās.",
    items: [
      "Guru membaca ayat 1",
      "Siswa menyimak bacaan guru",
      "Siswa membaca ayat 1 sebanyak 7 kali",
      "Guru membaca ayat 2"
    ],
    answer: [
      "Guru membaca ayat 1",
      "Siswa menyimak bacaan guru",
      "Siswa membaca ayat 1 sebanyak 7 kali",
      "Guru membaca ayat 2"
    ],
    explain: "Guru membaca satu ayat, siswa menyimak, siswa membaca 7 kali, lalu lanjut ke ayat berikutnya."
  },

  {
    tag: "Menghafal Surah An-Nās",
    level: "normal",
    type: "fill",
    text: "Saat menghafal, siswa membaca setiap ayat sebanyak ... kali",
    layout: [{ t: "slot", ans: 7, max: 1 }],
    explain: "Setelah menyimak bacaan guru, siswa membaca ayat itu sebanyak 7 kali."
  },

  /* =========================================================
     5. KANDUNGAN SURAH AN-NĀS — 8 soal
     ========================================================= */

  {
    tag: "Kandungan Surah An-Nās",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Allah Swt. adalah tempat manusia ...",
    options: ["Berlindung", "Bermain", "Bertengkar", "Bermalas-malasan"],
    answer: 0,
    explain: "Allah Swt. itu tempat manusia berlindung. Tiada tempat berlindung selain Allah."
  },

  {
    tag: "Kandungan Surah An-Nās",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Makhluk Allah yang paling jahat adalah ...",
    options: ["Setan", "Malaikat", "Manusia", "Nabi"],
    answer: 0,
    explain: "Setan itu makhluk Allah yang jahat."
  },

  {
    tag: "Kandungan Surah An-Nās",
    level: "normal",
    type: "mcq",
    text: "Allah Maha Esa artinya ...",
    options: [
      "Allah itu satu",
      "Allah itu tempat berlindung",
      "Allah itu perkasa",
      "Allah itu raja manusia"
    ],
    answer: 0,
    explain: "Allah Maha Esa artinya Allah itu satu. Tiada Tuhan selain Allah."
  },

  {
    tag: "Kandungan Surah An-Nās",
    level: "normal",
    type: "mcq",
    text: "Setan bertugas ...",
    options: [
      "Membisikkan manusia untuk berbuat dosa",
      "Membantu manusia berbuat baik",
      "Mengajak manusia salat",
      "Melindungi manusia"
    ],
    answer: 0,
    explain: "Setan bertugas membisikkan manusia untuk berbuat dosa."
  },

  {
    tag: "Kandungan Surah An-Nās",
    level: "normal",
    type: "mcq",
    text: "Berikut ini kandungan Surah An-Nās, kecuali ...",
    options: [
      "Manusia menyembah patung",
      "Allah Swt. itu tempat berlindung",
      "Tiada Tuhan yang patut disembah selain Allah Swt.",
      "Setan bertugas membisikkan manusia"
    ],
    answer: 0,
    explain: "Manusia hanya menyembah Allah Swt., bukan patung."
  },

  {
    tag: "Kandungan Surah An-Nās",
    level: "hard",
    type: "mcq",
    visual: CERITA_NAS_RUMAH,
    text: "Rumah melindungi kita dari panas dan hujan. Allah melindungi manusia dari ...",
    options: [
      "Kejahatan dan bisikan setan",
      "Panas dan hujan saja",
      "Teman yang baik",
      "Pahala"
    ],
    answer: 0,
    explain: "Allah itu tempat berlindung dari kejahatan dan bisikan setan."
  },

  {
    tag: "Kandungan Surah An-Nās",
    level: "hard",
    type: "group",
    text: "Kelompokkan pernyataan berikut.",
    bins: [
      { id: "ya", nm: "Kandungan An-Nās", ico: "✅" },
      { id: "tidak", nm: "Bukan Kandungan", ico: "❌" }
    ],
    items: [
      { v: "Manusia harus menyembah Allah Swt.", bin: "ya" },
      { v: "Malas itu godaan dari setan", bin: "ya" },
      { v: "Allah Swt. tempat berlindung", bin: "ya" },
      { v: "Manusia menyembah patung", bin: "tidak" },
      { v: "Manusia meminta pertolongan dari polisi", bin: "tidak" },
      { v: "Setan itu makhluk yang baik", bin: "tidak" }
    ],
    explain: "Kandungan Surah An-Nās: Allah tempat berlindung, hanya Allah yang disembah, dan setan membisikkan manusia, misalnya rasa malas."
  },

  {
    tag: "Kandungan Surah An-Nās",
    level: "hard",
    type: "mcq",
    text: "Dani merasa malas belajar. Sikap yang benar menurut kandungan Surah An-Nās adalah ...",
    options: [
      "Mengambil wudu dan membaca taawuz, lalu belajar",
      "Tidur saja karena malas",
      "Menunda belajar sampai besok",
      "Mengajak teman bermain"
    ],
    answer: 0,
    explain: "Malas datang dari setan. Kita berlindung dari bisikan setan dengan mengambil wudu sebelum belajar dan membaca taawuz."
  },

  /* =========================================================
     6. MENELADANI SURAH AN-NĀS — 10 soal
     ========================================================= */

  {
    tag: "Meneladani Surah An-Nās",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Taawuz dapat mengusir ...",
    options: ["Bisikan setan", "Teman", "Rasa lapar", "Hujan"],
    answer: 0,
    explain: "Taawuz dapat mengusir bisikan setan."
  },

  {
    tag: "Meneladani Surah An-Nās",
    level: "easy",
    type: "mcq",
    text: "Contoh berbuat baik kepada orang lain adalah ...",
    options: [
      "Membantu orang yang sedang kesulitan",
      "Mengejek teman",
      "Mengganggu teman yang belajar",
      "Berbicara kasar"
    ],
    answer: 0,
    explain: "Membantu orang yang sedang kesulitan adalah perbuatan baik kepada orang lain."
  },

  {
    tag: "Meneladani Surah An-Nās",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Reno mengajak temannya salat berjemaah di masjid. Reno mendapatkan ...",
    options: ["Pahala", "Dosa", "Hukuman", "Marah"],
    answer: 0,
    explain: "Mengajak salat berjemaah adalah perbuatan baik, maka Reno mendapatkan pahala."
  },

  {
    tag: "Meneladani Surah An-Nās",
    level: "easy",
    type: "mcq",
    text: "Anak saleh selalu mengucap ...",
    options: ["Taawuz dan basmalah", "Kata-kata kasar", "Ejekan", "Kata-kata bohong"],
    answer: 0,
    explain: "Anak saleh hanya memohon perlindungan kepada Allah dan selalu mengucap taawuz dan basmalah."
  },

  {
    tag: "Meneladani Surah An-Nās",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Sebelum membaca Al-Qur'an sebaiknya membaca ...",
    options: ["Taawuz", "Iqro", "Hamdalah", "Salam"],
    answer: 0,
    explain: "Sebelum membaca Al-Qur'an sebaiknya membaca taawuz."
  },

  {
    tag: "Meneladani Surah An-Nās",
    level: "normal",
    type: "mcq",
    text: "Kegiatan yang sebaiknya diawali dengan membaca taawuz adalah berikut, kecuali ...",
    options: ["Bertengkar dengan teman", "Membaca Al-Qur'an", "Memulai salat", "Belajar"],
    answer: 0,
    explain: "Taawuz dibaca sebelum membaca Al-Qur'an, memulai salat, belajar, dan tidur. Bertengkar bukan perbuatan baik."
  },

  {
    tag: "Meneladani Surah An-Nās",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Reno mengantuk ketika belajar. Reno izin ke kamar mandi untuk ...",
    options: ["Wudu", "Tidur", "Bermain", "Bersembunyi"],
    answer: 0,
    explain: "Mengambil wudu sebelum belajar membantu kita berlindung dari rasa malas dan kantuk."
  },

  {
    tag: "Meneladani Surah An-Nās",
    level: "normal",
    type: "group",
    text: "Kelompokkan perbuatan berikut.",
    bins: [
      { id: "baik", nm: "Amal Baik", ico: "😊" },
      { id: "buruk", nm: "Bukan Amal Baik", ico: "🙁" }
    ],
    items: [
      { v: "Berbicara baik dan sopan", bin: "baik" },
      { v: "Mengajak teman mengaji bersama", bin: "baik" },
      { v: "Menjaga kebersihan lingkungan", bin: "baik" },
      { v: "Mengganggu teman belajar", bin: "buruk" },
      { v: "Membuang sampah sembarangan", bin: "buruk" },
      { v: "Berbicara kasar", bin: "buruk" }
    ],
    explain: "Berbicara sopan, mengajak mengaji, dan menjaga kebersihan adalah cara berbuat baik kepada orang lain."
  },

  {
    tag: "Meneladani Surah An-Nās",
    level: "hard",
    type: "mcq",
    text: "Sikap meneladani Surah An-Nās yang salah adalah ...",
    options: [
      "Meminta perlindungan kepada patung",
      "Berdoa dengan menyebut nama Allah",
      "Membaca taawuz sebelum belajar",
      "Membantu orang yang sedang kesulitan"
    ],
    answer: 0,
    explain: "Manusia berlindung hanya kepada Allah Swt., bukan kepada patung."
  },

  {
    tag: "Meneladani Surah An-Nās",
    level: "hard",
    type: "mcq",
    text: "Sebelum tidur, Sinta membaca taawuz. Sinta melakukannya agar ...",
    options: [
      "Terhindar dari bisikan setan",
      "Cepat bangun pagi",
      "Mendapat hadiah",
      "Dipuji teman"
    ],
    answer: 0,
    explain: "Taawuz dibaca sebelum tidur agar kita dilindungi Allah dari bisikan setan."
  },

  /* =========================================================
     7. MANFAAT MEMPELAJARI SURAH AN-NĀS — 2 soal
     ========================================================= */

  {
    tag: "Manfaat Surah An-Nās",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Mempelajari Surah An-Nās membuat kita selalu dekat dengan ...",
    options: ["Allah Swt.", "Setan", "Patung", "Jin"],
    answer: 0,
    explain: "Salah satu manfaat mempelajari Surah An-Nās adalah selalu dekat dengan Allah Swt."
  },

  {
    tag: "Manfaat Surah An-Nās",
    level: "normal",
    type: "mcq",
    text: "Manfaat mempelajari Surah An-Nās adalah berikut, kecuali ...",
    options: [
      "Terbiasa mengajak keburukan",
      "Selalu dekat dengan Allah Swt.",
      "Selalu memohon pertolongan Allah Swt.",
      "Selalu terhindar dari bisikan setan"
    ],
    answer: 0,
    explain: "Manfaatnya: dekat dengan Allah, memohon pertolongan Allah, terhindar dari bisikan setan, dan terbiasa mengajak kebaikan."
  },

  /* =========================================================
     8. HURUF HIJAIAH BERSAMBUNG — 6 soal
     ========================================================= */

  {
    tag: "Huruf Hijaiah Bersambung",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Huruf hijaiah berjumlah ...",
    options: ["29", "39", "19", "30"],
    answer: 0,
    explain: "Huruf hijaiah berjumlah 29."
  },

  {
    tag: "Huruf Hijaiah Bersambung",
    level: "normal",
    type: "fill",
    text: "Huruf hijaiah yang tidak bisa disambung dengan huruf setelahnya ada ... huruf",
    layout: [{ t: "slot", ans: 6, max: 1 }],
    explain: "Ada enam huruf yang tidak bisa disambung dengan huruf setelahnya: alif, dal, żal, ra, zai, dan wau."
  },

  {
    tag: "Huruf Hijaiah Bersambung",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Huruf berikut tidak bisa disambung dengan huruf setelahnya, kecuali ...",
    options: [arNas("ب"), arNas("ا"), arNas("د"), arNas("ر")],
    answer: 0,
    explain: "Huruf ba bisa disambung. Alif, dal, dan ra tidak bisa disambung dengan huruf setelahnya."
  },

  {
    tag: "Huruf Hijaiah Bersambung",
    level: "normal",
    type: "group",
    text: "Kelompokkan huruf berikut.",
    bins: [
      { id: "bisa", nm: "Bisa Disambung", ico: "🔗" },
      { id: "tidak", nm: "Tidak Bisa Disambung", ico: "✂️" }
    ],
    items: [
      { v: arNas("ب"), bin: "bisa" },
      { v: arNas("م"), bin: "bisa" },
      { v: arNas("ن"), bin: "bisa" },
      { v: arNas("ا"), bin: "tidak" },
      { v: arNas("د"), bin: "tidak" },
      { v: arNas("و"), bin: "tidak" }
    ],
    explain: "Alif, dal, żal, ra, zai, dan wau tidak bisa disambung dengan huruf setelahnya. Ba, mim, dan nun bisa disambung."
  },

  {
    tag: "Huruf Hijaiah Bersambung",
    level: "hard",
    type: "mcq",
    grid: true,
    text: "Huruf hijaiah bersambung dari " + arNas("ن ا س") + " adalah ...",
    options: [arNas("ناس"), arNas("نسا"), arNas("سان"), arNas("اسن")],
    answer: 0,
    explain: "Nun, alif, dan sin bersambung menjadi ناس (nās)."
  },

  {
    tag: "Huruf Hijaiah Bersambung",
    level: "hard",
    type: "mcq",
    grid: true,
    text: "Huruf hijaiah bersambung dari " + arNas("ص د و ر") + " adalah ...",
    options: [arNas("صدور"), arNas("صودر"), arNas("صرود"), arNas("دصور")],
    answer: 0,
    explain: "Ṣad, dal, wau, dan ra bersambung menjadi صدور (ṣudūr)."
  },

  /* =========================================================
     9. MAKHRAJ HURUF — 7 soal
     ========================================================= */

  {
    tag: "Makhraj Huruf",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Al-jauf artinya ...",
    options: ["Rongga mulut", "Lidah", "Tenggorokan", "Dua bibir"],
    answer: 0,
    explain: "Al-jauf artinya rongga mulut."
  },

  {
    tag: "Makhraj Huruf",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Al-khaisyūm artinya ...",
    options: ["Pangkal hidung", "Tenggorokan", "Lisan", "Dua bibir"],
    answer: 0,
    explain: "Al-khaisyūm artinya pangkal hidung."
  },

  {
    tag: "Makhraj Huruf",
    level: "normal",
    type: "mcq",
    text: "Makhraj huruf artinya ...",
    options: [
      "Tempat keluar huruf hijaiah",
      "Huruf dari rongga mulut",
      "Huruf dari tenggorokan",
      "Huruf yang disambung"
    ],
    answer: 0,
    explain: "Makhraj huruf artinya tempat keluarnya huruf hijaiah saat dibaca."
  },

  {
    tag: "Makhraj Huruf",
    level: "normal",
    type: "fill",
    text: "Tempat keluarnya huruf hijaiah ada ... tempat",
    layout: [{ t: "slot", ans: 5, max: 1 }],
    explain: "Ada lima tempat keluarnya huruf hijaiah: al-jauf, al-ḥalq, al-lisān, asy-syafatain, dan al-khaisyūm."
  },

  {
    tag: "Makhraj Huruf",
    level: "normal",
    type: "match",
    text: "Jodohkan makhraj dengan artinya.",
    pairs: [
      { a: "Al-ḥalq", b: "Tenggorokan" },
      { a: "Al-lisān", b: "Lidah" },
      { a: "Asy-syafatain", b: "Dua bibir" },
      { a: "Al-jauf", b: "Rongga mulut" }
    ],
    explain: "Al-ḥalq = tenggorokan, al-lisān = lidah, asy-syafatain = dua bibir, al-jauf = rongga mulut."
  },

  {
    tag: "Makhraj Huruf",
    level: "hard",
    type: "mcq",
    text: "Huruf yang keluar dari dua bibir (asy-syafatain) adalah ...",
    options: [
      arNas("ف ب م و"),
      arNas("ء ه ع ح"),
      arNas("ا و ي"),
      arNas("غ خ ع ح")
    ],
    answer: 0,
    explain: "Empat huruf yang keluar dari dua bibir adalah fa, ba, mim, dan wau."
  },

  {
    tag: "Makhraj Huruf",
    level: "hard",
    type: "mcq",
    text: "Bacaan inna, ṡumma, dan ming qabli adalah contoh makhraj ...",
    options: ["Al-khaisyūm (pangkal hidung)", "Al-ḥalq (tenggorokan)", "Al-jauf (rongga mulut)", "Asy-syafatain (dua bibir)"],
    answer: 0,
    explain: "Inna, ṡumma, dan ming qabli adalah contoh makhraj al-khaisyūm, yaitu huruf yang keluar dari pangkal hidung."
  },

  /* =========================================================
     10. TOKOH DAN BACAAN — 7 soal
     ========================================================= */

  {
    tag: "Tokoh dan Bacaan",
    level: "easy",
    type: "mcq",
    grid: true,
    visual: CERITA_NAS_TPQ,
    text: "Sore itu anak-anak di TPQ belajar surah ...",
    options: ["An-Nās", "Al-Humazah", "Al-'Asr", "Al-Fātiḥah"],
    answer: 0,
    explain: "Sore itu anak-anak di TPQ belajar Surah An-Nās."
  },

  {
    tag: "Tokoh dan Bacaan",
    level: "normal",
    type: "mcq",
    grid: true,
    visual: CERITA_NAS_TPQ,
    text: "Yang menyimak bacaan Kak Amar adalah ...",
    options: ["Reno", "Ustaz", "Dani", "Sinta"],
    answer: 0,
    explain: "Kak Amar melafalkan Surah An-Nās dan Reno menyimak bacaannya."
  },

  {
    tag: "Tokoh dan Bacaan",
    level: "hard",
    type: "mcq",
    visual: CERITA_NAS_TPQ,
    text: "Menurut penjelasan Ustaz, pernyataan yang benar adalah ...",
    options: [
      "Allah Swt. itu tempat berlindung dan Tuhan yang patut disembah",
      "Anak-anak belum hafal Surah An-Nās",
      "Reno yang melafalkan, Kak Amar yang menyimak",
      "Anak-anak mengaji setiap pagi hari"
    ],
    answer: 0,
    explain: "Ustaz menjelaskan bahwa Allah Swt. itu tempat berlindung dan Tuhan yang patut disembah."
  },

  {
    tag: "Tokoh dan Bacaan",
    level: "normal",
    type: "mcq",
    text: "Rukiah dilakukan dengan membaca ...",
    options: ["Ayat Al-Qur'an", "Cerita dongeng", "Kata-kata kasar", "Lagu anak"],
    answer: 0,
    explain: "Rukiah adalah bentuk memohon perlindungan Allah dengan membaca ayat Al-Qur'an."
  },

  {
    tag: "Tokoh dan Bacaan",
    level: "normal",
    type: "mcq",
    visual: KISAH_ABDUL_RASYID,
    text: "Nama asli Muhammad Abdul Rasyid adalah ...",
    options: ["Gilang Sapta Prima", "Bilal bin Rabah", "Amar", "Reno"],
    answer: 0,
    explain: "Nama asli Muhammad Abdul Rasyid adalah Gilang Sapta Prima."
  },

  {
    tag: "Tokoh dan Bacaan",
    level: "hard",
    type: "fill",
    visual: KISAH_ABDUL_RASYID,
    text: "Muhammad Abdul Rasyid menghafal Al-Qur'an sejak umur ... tahun",
    layout: [{ t: "slot", ans: 5, max: 1 }],
    explain: "Muhammad Abdul Rasyid menghafal Al-Qur'an sejak umur 5 tahun."
  },

  {
    tag: "Tokoh dan Bacaan",
    level: "hard",
    type: "mcq",
    visual: KISAH_ABDUL_RASYID,
    text: "Berikut kebiasaan Muhammad Abdul Rasyid, kecuali ...",
    options: [
      "Malas membaca Al-Qur'an",
      "Suka bermalam di masjid",
      "Membawa Al-Qur'an ke mana pun ia pergi",
      "Menirukan bacaan imam masjid di Timur Tengah"
    ],
    answer: 0,
    explain: "Muhammad Abdul Rasyid justru suka membaca Al-Qur'an."
  }
];
