/* ============================================================
   BANK SOAL — PENDIDIKAN PANCASILA, Kelas 2 SD (bagian 2)
   Hobi dan Ciri Fisik/Non Fisik. 46 soal, 8 materi.

   Cakupan:
   - Materi "Apa itu Hobi?": pengertian hobi, waktu senggang,
     ciri-ciri hobi, contoh hobi, cara menemukan hobi, manfaat
     hobi, keberagaman hobi, dan menghargai hobi teman.
   - Ciri fisik (dapat dilihat: rambut, kulit, tinggi badan,
     bentuk wajah) dan ciri non fisik (tidak dapat dilihat:
     hobi, sifat, kesukaan, cita-cita).

   Banyak soal sengaja memakai kata "kecuali", "bukan", "yang
   benar", dan "yang salah" tanpa dicetak tebal, supaya anak
   terlatih membaca pertanyaan dengan teliti sebelum menjawab.

   Setiap soal menuliskan tingkatnya sendiri lewat "level":
   - easy   : mengingat pengertian dan contoh
   - normal : soal "kecuali/bukan", menjodohkan, mengelompokkan
   - hard   : memahami cerita dan menalar sikap yang tepat

   TIPE SOAL: mcq / match / order / group
   ============================================================ */

const MATERI_PANCASILA2 = [
  { ico: "🎨", nm: "Pengertian Hobi", ds: "Kegiatan yang disukai dan dilakukan dengan senang hati" },
  { ico: "⏰", nm: "Waktu Senggang", ds: "Waktu luang setelah belajar dan membantu orang tua" },
  { ico: "⭐", nm: "Ciri-Ciri Hobi", ds: "Senang hati, berulang-ulang, mengisi waktu luang" },
  { ico: "🚲", nm: "Contoh Hobi", ds: "Bersepeda, menggambar, membaca, memasak, dan lainnya" },
  { ico: "🔍", nm: "Menemukan Hobi", ds: "Mencoba berbagai kegiatan yang menyenangkan" },
  { ico: "🎁", nm: "Manfaat Hobi", ds: "Hati senang, kreatif, menambah teman" },
  { ico: "🤝", nm: "Menghargai Hobi Teman", ds: "Keberagaman hobi, mendengarkan, memberi pujian" },
  { ico: "🧒", nm: "Ciri Fisik dan Non Fisik", ds: "Yang dapat dilihat dan yang tidak dapat dilihat" }
];

/* cerita yang dipakai bersama beberapa soal */
const CERITA_HOBI = {
  kind: "story",
  title: "Hobi Teman Sekelas",
  lines: [
    "Dina suka menggambar. Ia menggambar setiap sore setelah mengerjakan PR.",
    "Raka suka bermain bola bersama teman di lapangan.",
    "Sinta suka memasak kue bersama ibunya pada hari Minggu.",
    "Mereka berbeda hobi, tetapi tetap berteman dengan rukun."
  ]
};

const CERITA_BAYU = {
  kind: "story",
  title: "Teman Baru",
  lines: [
    "Bayu adalah murid baru di kelas 2.",
    "Rambutnya ikal dan kulitnya sawo matang. Badannya tinggi.",
    "Bayu ramah dan suka menolong. Ia suka membaca buku cerita.",
    "Cita-cita Bayu menjadi dokter."
  ]
};

const SOAL_PANCASILA2 = [

  /* =========================================================
     1. PENGERTIAN HOBI — 5 soal
     ========================================================= */

  {
    tag: "Pengertian Hobi",
    level: "easy",
    type: "mcq",
    text: "Hobi adalah ...",
    options: [
      "Kegiatan yang kita sukai dan dilakukan dengan senang hati",
      "Kegiatan yang dilakukan karena terpaksa",
      "Pekerjaan rumah dari guru",
      "Kegiatan yang membuat kita sedih"
    ],
    answer: 0,
    explain: "Hobi adalah kegiatan yang kita sukai dan dilakukan dengan senang hati."
  },

  {
    tag: "Pengertian Hobi",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Hobi membuat kita bahagia dan lebih ...",
    options: ["Kreatif", "Malas", "Sedih", "Mengantuk"],
    answer: 0,
    explain: "Hobi membuat kita bahagia dan lebih kreatif."
  },

  {
    tag: "Pengertian Hobi",
    level: "normal",
    type: "mcq",
    text: "Pernyataan tentang hobi yang benar adalah ...",
    options: [
      "Hobi dilakukan dengan senang hati",
      "Hobi harus sama dengan hobi teman",
      "Hobi dilakukan saat jam pelajaran",
      "Hobi hanya dimiliki orang dewasa"
    ],
    answer: 0,
    explain: "Hobi dilakukan dengan senang hati. Hobi boleh berbeda dengan teman, dilakukan di waktu senggang, dan dimiliki semua orang."
  },

  {
    tag: "Pengertian Hobi",
    level: "normal",
    type: "mcq",
    text: "Pernyataan tentang hobi yang salah adalah ...",
    options: [
      "Hobi membuat kita sedih dan bosan",
      "Hobi adalah kegiatan yang kita sukai",
      "Hobi membuat kita lebih kreatif",
      "Setiap orang boleh mempunyai hobi"
    ],
    answer: 0,
    hint: "Bacalah lagi: yang ditanyakan adalah pernyataan yang salah.",
    explain: "Hobi justru membuat kita senang, bukan sedih dan bosan."
  },

  {
    tag: "Pengertian Hobi",
    level: "hard",
    type: "mcq",
    text: "Lala membantu ibu menyapu karena disuruh, padahal ia ingin bermain.<br>Mengapa menyapu tidak bisa disebut hobi Lala?",
    options: [
      "Karena Lala tidak melakukannya dengan senang hati",
      "Karena menyapu dilakukan di rumah",
      "Karena menyapu memakai sapu",
      "Karena Lala masih kelas 2"
    ],
    answer: 0,
    explain: "Hobi dilakukan dengan senang hati. Lala menyapu karena disuruh, bukan karena suka."
  },

  /* =========================================================
     2. WAKTU SENGGANG — 6 soal
     ========================================================= */

  {
    tag: "Waktu Senggang",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Hobi dilakukan pada waktu ...",
    options: ["Senggang", "Ujian", "Pelajaran", "Upacara"],
    answer: 0,
    explain: "Hobi dilakukan pada waktu senggang, yaitu waktu luang."
  },

  {
    tag: "Waktu Senggang",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Waktu senggang disebut juga waktu ...",
    options: ["Luang", "Sibuk", "Belajar", "Tidur"],
    answer: 0,
    explain: "Waktu senggang adalah waktu luang."
  },

  {
    tag: "Waktu Senggang",
    level: "normal",
    type: "mcq",
    text: "Berikut ini contoh waktu senggang, kecuali ...",
    options: [
      "Saat guru sedang menjelaskan pelajaran",
      "Setelah pulang sekolah",
      "Setelah menyelesaikan pekerjaan rumah",
      "Pada hari libur"
    ],
    answer: 0,
    hint: "Kata kecuali artinya carilah yang bukan waktu senggang.",
    explain: "Saat guru menjelaskan pelajaran adalah waktu belajar, bukan waktu senggang."
  },

  {
    tag: "Waktu Senggang",
    level: "normal",
    type: "mcq",
    text: "Waktu yang bukan waktu senggang adalah ...",
    options: [
      "Saat sedang ulangan di kelas",
      "Sore hari setelah mengerjakan PR",
      "Setelah membantu orang tua",
      "Hari Minggu pagi"
    ],
    answer: 0,
    explain: "Saat ulangan kita harus fokus mengerjakan soal. Itu bukan waktu senggang."
  },

  {
    tag: "Waktu Senggang",
    level: "normal",
    type: "order",
    text: "Urutkan kegiatan Rafi sepulang sekolah agar tepat.",
    items: ["Pulang sekolah", "Mengerjakan PR", "Membantu ibu", "Bermain sepeda"],
    answer: ["Pulang sekolah", "Mengerjakan PR", "Membantu ibu", "Bermain sepeda"],
    note: "Ketuk kartu sesuai urutan",
    hint: "Hobi dilakukan setelah kewajiban selesai.",
    explain: "Rafi menyelesaikan kewajibannya dulu (PR dan membantu ibu), lalu melakukan hobinya di waktu senggang."
  },

  {
    tag: "Waktu Senggang",
    level: "hard",
    type: "mcq",
    text: "Toni sangat suka bermain gim. Ia bermain gim sampai lupa mengerjakan PR.<br>Sikap yang benar seharusnya ...",
    options: [
      "Mengerjakan PR dulu, lalu bermain di waktu senggang",
      "Terus bermain gim sampai malam",
      "Tidak usah mengerjakan PR",
      "Bermain gim saat pelajaran di kelas"
    ],
    answer: 0,
    explain: "Hobi dilakukan pada waktu senggang, setelah kewajiban seperti PR selesai."
  },

  /* =========================================================
     3. CIRI-CIRI HOBI — 5 soal
     ========================================================= */

  {
    tag: "Ciri-Ciri Hobi",
    level: "easy",
    type: "mcq",
    text: "Salah satu ciri hobi adalah ...",
    options: [
      "Dilakukan berulang-ulang",
      "Dilakukan satu kali saja",
      "Dilakukan dengan terpaksa",
      "Dilakukan saat ulangan"
    ],
    answer: 0,
    explain: "Hobi dilakukan berulang-ulang karena kita menyukainya."
  },

  {
    tag: "Ciri-Ciri Hobi",
    level: "normal",
    type: "mcq",
    text: "Berikut ini ciri-ciri hobi, kecuali ...",
    options: [
      "Dilakukan karena disuruh dan dipaksa",
      "Dilakukan dengan senang hati",
      "Dilakukan berulang-ulang",
      "Mengisi waktu luang dengan bermanfaat"
    ],
    answer: 0,
    hint: "Ada tiga ciri hobi. Carilah pilihan yang bukan salah satunya.",
    explain: "Ciri hobi: dilakukan dengan senang hati, berulang-ulang, dan mengisi waktu luang dengan bermanfaat. Hobi tidak dipaksa."
  },

  {
    tag: "Ciri-Ciri Hobi",
    level: "normal",
    type: "group",
    text: "Kelompokkan pernyataan berikut.",
    bins: [
      { id: "ya", nm: "Ciri Hobi", ico: "✅" },
      { id: "tidak", nm: "Bukan Ciri Hobi", ico: "❌" }
    ],
    items: [
      { v: "Senang hati", bin: "ya" },
      { v: "Berulang-ulang", bin: "ya" },
      { v: "Mengisi waktu luang", bin: "ya" },
      { v: "Karena dipaksa", bin: "tidak" },
      { v: "Membuat bosan", bin: "tidak" },
      { v: "Hanya sekali", bin: "tidak" }
    ],
    explain: "Hobi dilakukan dengan senang hati, berulang-ulang, dan mengisi waktu luang. Hobi tidak dipaksa, tidak membosankan, dan tidak hanya sekali."
  },

  {
    tag: "Ciri-Ciri Hobi",
    level: "hard",
    type: "mcq",
    text: "Kegiatan yang paling tepat disebut hobi adalah ...",
    options: [
      "Nisa menyanyi setiap sore karena ia sangat suka",
      "Nisa menyanyi sekali saat disuruh guru",
      "Nisa menyanyi sambil menangis karena takut",
      "Nisa menyanyi saat pelajaran matematika"
    ],
    answer: 0,
    explain: "Nisa menyanyi berulang-ulang (setiap sore) dan dengan senang hati. Itu ciri hobi."
  },

  {
    tag: "Ciri-Ciri Hobi",
    level: "hard",
    type: "mcq",
    text: "Pernyataan yang benar tentang ciri hobi adalah ...",
    options: [
      "Hobi mengisi waktu luang dengan kegiatan bermanfaat",
      "Hobi membuat kita melupakan kewajiban",
      "Hobi hanya boleh dilakukan satu kali",
      "Hobi selalu dilakukan sendirian"
    ],
    answer: 0,
    explain: "Hobi mengisi waktu luang dengan bermanfaat. Hobi tidak boleh membuat kita lupa kewajiban."
  },

  /* =========================================================
     4. CONTOH HOBI — 6 soal
     ========================================================= */

  {
    tag: "Contoh Hobi",
    level: "easy",
    type: "match",
    text: "Jodohkan hobi dengan alat yang dipakai.",
    pairs: [
      { a: "🚲 Bersepeda", b: "Sepeda" },
      { a: "🎨 Menggambar", b: "Pensil warna" },
      { a: "🍳 Memasak", b: "Wajan" },
      { a: "🌱 Berkebun", b: "Sekop" }
    ],
    explain: "Setiap hobi memakai alat yang berbeda: sepeda, pensil warna, wajan, dan sekop."
  },

  {
    tag: "Contoh Hobi",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Doni senang menendang bola di lapangan.<br>Hobi Doni adalah ...",
    options: ["Bermain bola", "Membaca", "Menyanyi", "Memasak"],
    answer: 0,
    explain: "Menendang bola di lapangan adalah hobi bermain bola."
  },

  {
    tag: "Contoh Hobi",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Berikut ini contoh hobi, kecuali ...",
    options: ["Mencontek", "Membaca", "Berkebun", "Menyanyi"],
    answer: 0,
    explain: "Mencontek adalah perbuatan tidak baik, bukan hobi. Membaca, berkebun, dan menyanyi adalah contoh hobi."
  },

  {
    tag: "Contoh Hobi",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Yang bukan termasuk hobi olahraga adalah ...",
    options: ["Menggambar", "Bermain bola", "Bersepeda", "Berenang"],
    answer: 0,
    hint: "Olahraga menggerakkan seluruh tubuh.",
    explain: "Menggambar adalah hobi seni, bukan olahraga."
  },

  {
    tag: "Contoh Hobi",
    level: "normal",
    type: "group",
    text: "Kelompokkan hobi berikut.",
    bins: [
      { id: "dalam", nm: "Di Dalam Rumah", ico: "🏠" },
      { id: "luar", nm: "Di Luar Rumah", ico: "🌳" }
    ],
    items: [
      { v: "Membaca", ico: "📖", bin: "dalam" },
      { v: "Memasak", ico: "🍳", bin: "dalam" },
      { v: "Menggambar", ico: "🎨", bin: "dalam" },
      { v: "Bersepeda", ico: "🚲", bin: "luar" },
      { v: "Bermain bola", ico: "⚽", bin: "luar" },
      { v: "Berkebun", ico: "🌱", bin: "luar" }
    ],
    explain: "Hobi bisa berbeda tempat melakukannya. Membaca, memasak, dan menggambar di dalam rumah. Bersepeda, bermain bola, dan berkebun di luar rumah."
  },

  {
    tag: "Contoh Hobi",
    level: "hard",
    type: "mcq",
    text: "Bacalah ceritanya.<br>Pernyataan yang salah adalah ...",
    visual: CERITA_HOBI,
    options: [
      "Hobi Sinta adalah bermain bola",
      "Hobi Dina adalah menggambar",
      "Raka bermain bola di lapangan",
      "Sinta memasak bersama ibunya"
    ],
    answer: 0,
    hint: "Yang ditanyakan adalah pernyataan yang salah.",
    explain: "Hobi Sinta adalah memasak kue. Yang suka bermain bola adalah Raka."
  },

  /* =========================================================
     5. MENEMUKAN HOBI — 5 soal
     ========================================================= */

  {
    tag: "Menemukan Hobi",
    level: "easy",
    type: "mcq",
    text: "Cara menemukan hobi adalah ...",
    options: [
      "Mencoba berbagai kegiatan yang menyenangkan",
      "Diam saja di rumah",
      "Meniru hobi teman tanpa mencoba",
      "Menunggu disuruh orang tua"
    ],
    answer: 0,
    explain: "Kita bisa menemukan hobi dengan mencoba berbagai kegiatan yang menyenangkan."
  },

  {
    tag: "Menemukan Hobi",
    level: "normal",
    type: "mcq",
    text: "Berikut cara menemukan hobi, kecuali ...",
    options: [
      "Menolak mencoba kegiatan baru",
      "Mencoba berbagai kegiatan",
      "Melihat kegiatan yang paling disukai",
      "Bertanya kepada diri sendiri"
    ],
    answer: 0,
    explain: "Untuk menemukan hobi kita justru perlu mencoba kegiatan baru, bukan menolaknya."
  },

  {
    tag: "Menemukan Hobi",
    level: "normal",
    type: "mcq",
    text: "Saat mencoba sebuah kegiatan, kita bisa bertanya kepada diri sendiri ...",
    options: [
      "\"Aku senang nggak ya saat melakukan ini?\"",
      "\"Siapa yang paling pintar di kelas?\"",
      "\"Kapan ulangan berikutnya?\"",
      "\"Berapa harga mainan itu?\""
    ],
    answer: 0,
    explain: "Bertanya \"Aku senang nggak ya saat melakukan ini?\" membantu kita mengenal hobi sendiri."
  },

  {
    tag: "Menemukan Hobi",
    level: "normal",
    type: "order",
    text: "Urutkan cara menemukan hobi.",
    items: ["Coba berbagai kegiatan", "Lihat yang paling disukai", "Lakukan terus dengan senang"],
    answer: ["Coba berbagai kegiatan", "Lihat yang paling disukai", "Lakukan terus dengan senang"],
    note: "Ketuk kartu sesuai urutan",
    explain: "Pertama mencoba berbagai kegiatan, lalu melihat yang paling disukai, kemudian melakukannya terus dengan senang hati."
  },

  {
    tag: "Menemukan Hobi",
    level: "hard",
    type: "mcq",
    text: "Mira sudah mencoba menari, menyanyi, dan menggambar. Ia paling senang dan ingin terus menggambar.<br>Kesimpulan yang benar adalah ...",
    options: [
      "Hobi Mira adalah menggambar",
      "Hobi Mira adalah menari",
      "Mira tidak mempunyai hobi",
      "Hobi Mira adalah menyanyi"
    ],
    answer: 0,
    explain: "Kegiatan yang paling disukai dan ingin dilakukan terus adalah hobi. Jadi hobi Mira menggambar."
  },

  /* =========================================================
     6. MANFAAT HOBI — 6 soal
     ========================================================= */

  {
    tag: "Manfaat Hobi",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Salah satu manfaat memiliki hobi adalah ...",
    options: ["Membuat hati senang", "Membuat hati sedih", "Membuat kita malas", "Membuat kita sakit"],
    answer: 0,
    explain: "Hobi membuat hati senang."
  },

  {
    tag: "Manfaat Hobi",
    level: "normal",
    type: "mcq",
    text: "Berikut ini manfaat memiliki hobi, kecuali ...",
    options: [
      "Membuat kita lupa belajar",
      "Menambah teman dan pengalaman",
      "Menjadi lebih terlatih dan kreatif",
      "Belajar mengenal diri sendiri"
    ],
    answer: 0,
    hint: "Ada empat manfaat hobi. Carilah yang bukan manfaat.",
    explain: "Manfaat hobi: hati senang, terlatih dan kreatif, menambah teman dan pengalaman, serta mengenal diri sendiri. Lupa belajar bukan manfaat."
  },

  {
    tag: "Manfaat Hobi",
    level: "normal",
    type: "mcq",
    text: "Pernyataan yang tidak benar tentang manfaat hobi adalah ...",
    options: [
      "Hobi membuat kita bertengkar dengan teman",
      "Hobi membuat kita lebih kreatif",
      "Hobi menambah teman",
      "Hobi membuat hati senang"
    ],
    answer: 0,
    explain: "Hobi justru bisa menambah teman, bukan membuat bertengkar."
  },

  {
    tag: "Manfaat Hobi",
    level: "normal",
    type: "match",
    text: "Jodohkan cerita dengan manfaat hobinya.",
    pairs: [
      { a: "Ikut klub sepak bola, punya banyak kawan", b: "Menambah teman" },
      { a: "Gambar Tia makin bagus", b: "Lebih terlatih" },
      { a: "Hati riang setelah bernyanyi", b: "Hati senang" },
      { a: "Andi tahu ia suka alam", b: "Mengenal diri" }
    ],
    explain: "Hobi bisa menambah teman, membuat kita terlatih, membuat hati senang, dan membantu mengenal diri sendiri."
  },

  {
    tag: "Manfaat Hobi",
    level: "hard",
    type: "mcq",
    text: "Setiap hari Rina berlatih menggambar. Sekarang gambarnya semakin rapi dan indah.<br>Manfaat hobi yang dirasakan Rina adalah ...",
    options: [
      "Menjadi lebih terlatih dan kreatif",
      "Menambah uang saku",
      "Tidak perlu belajar lagi",
      "Bisa tidur lebih lama"
    ],
    answer: 0,
    explain: "Berlatih setiap hari membuat Rina lebih terlatih dan kreatif."
  },

  {
    tag: "Manfaat Hobi",
    level: "hard",
    type: "mcq",
    text: "Bacalah ceritanya.<br>Pernyataan yang benar adalah ...",
    visual: CERITA_HOBI,
    options: [
      "Mereka berbeda hobi tetapi tetap rukun",
      "Mereka bertengkar karena hobinya berbeda",
      "Dina menggambar sebelum mengerjakan PR",
      "Semua anak memiliki hobi yang sama"
    ],
    answer: 0,
    explain: "Dina, Raka, dan Sinta berbeda hobi, tetapi tetap berteman dengan rukun. Dina menggambar setelah PR selesai."
  },

  /* =========================================================
     7. MENGHARGAI HOBI TEMAN — 6 soal
     ========================================================= */

  {
    tag: "Menghargai Hobi Teman",
    level: "easy",
    type: "mcq",
    text: "Perbedaan hobi membuat pertemanan menjadi ...",
    options: [
      "Lebih berwarna dan menyenangkan",
      "Membosankan",
      "Penuh pertengkaran",
      "Sepi dan sedih"
    ],
    answer: 0,
    explain: "Perbedaan hobi membuat pertemanan lebih berwarna dan menyenangkan."
  },

  {
    tag: "Menghargai Hobi Teman",
    level: "normal",
    type: "mcq",
    text: "Berikut cara menghargai hobi teman, kecuali ...",
    options: [
      "Mengejek hobi teman yang berbeda",
      "Mendengarkan saat teman bercerita",
      "Memberi pujian dan dukungan",
      "Belajar hal positif dari hobi teman"
    ],
    answer: 0,
    explain: "Mengejek hobi teman adalah sikap tidak menghargai."
  },

  {
    tag: "Menghargai Hobi Teman",
    level: "normal",
    type: "mcq",
    text: "Sikap yang bukan menghargai perbedaan hobi adalah ...",
    options: [
      "Memaksa teman ikut hobi kita",
      "Memuji gambar buatan teman",
      "Menonton teman bermain musik",
      "Bertanya tentang hobi teman"
    ],
    answer: 0,
    explain: "Setiap orang boleh punya hobi berbeda. Memaksa teman ikut hobi kita bukan sikap menghargai."
  },

  {
    tag: "Menghargai Hobi Teman",
    level: "normal",
    type: "group",
    text: "Kelompokkan sikap berikut.",
    bins: [
      { id: "baik", nm: "Menghargai", ico: "😊" },
      { id: "buruk", nm: "Tidak Menghargai", ico: "😞" }
    ],
    items: [
      { v: "Memberi pujian", bin: "baik" },
      { v: "Mendengarkan cerita", bin: "baik" },
      { v: "Memberi dukungan", bin: "baik" },
      { v: "Mengejek", bin: "buruk" },
      { v: "Menertawakan", bin: "buruk" },
      { v: "Merusak alat hobi", bin: "buruk" }
    ],
    explain: "Memberi pujian, mendengarkan, dan mendukung adalah sikap menghargai. Mengejek, menertawakan, dan merusak adalah sikap tidak menghargai."
  },

  {
    tag: "Menghargai Hobi Teman",
    level: "hard",
    type: "mcq",
    text: "Sari suka menari, sedangkan kamu suka bermain bola. Sari menunjukkan tarian barunya kepadamu.<br>Sikap yang paling tepat adalah ...",
    options: [
      "Menonton dan memberi pujian kepada Sari",
      "Pergi karena menari bukan hobimu",
      "Menertawakan tarian Sari",
      "Menyuruh Sari bermain bola saja"
    ],
    answer: 0,
    explain: "Walaupun hobi kita berbeda, kita tetap menghargai dengan menonton dan memberi pujian."
  },

  {
    tag: "Menghargai Hobi Teman",
    level: "hard",
    type: "mcq",
    text: "Pernyataan yang benar adalah ...",
    options: [
      "Hobi bisa berbeda jenis, cara, dan tempat melakukannya",
      "Hobi yang baik hanya bermain bola",
      "Hobi teman yang berbeda boleh diejek",
      "Semua orang harus mempunyai hobi yang sama"
    ],
    answer: 0,
    explain: "Setiap orang mempunyai hobi yang tidak sama. Hobi bisa berbeda jenis, cara, dan tempat melakukannya."
  },

  /* =========================================================
     8. CIRI FISIK DAN NON FISIK — 7 soal
     ========================================================= */

  {
    tag: "Ciri Fisik dan Non Fisik",
    level: "easy",
    type: "mcq",
    text: "Ciri fisik adalah ciri yang ...",
    options: [
      "Dapat dilihat dengan mata",
      "Tidak dapat dilihat",
      "Hanya dapat didengar",
      "Hanya ada di dalam hati"
    ],
    answer: 0,
    explain: "Ciri fisik dapat dilihat, misalnya warna kulit, bentuk rambut, dan tinggi badan."
  },

  {
    tag: "Ciri Fisik dan Non Fisik",
    level: "easy",
    type: "mcq",
    grid: true,
    text: "Contoh ciri non fisik adalah ...",
    options: ["Hobi", "Warna kulit", "Bentuk rambut", "Tinggi badan"],
    answer: 0,
    explain: "Hobi tidak dapat dilihat dari tubuh, jadi termasuk ciri non fisik."
  },

  {
    tag: "Ciri Fisik dan Non Fisik",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Berikut ini termasuk ciri fisik, kecuali ...",
    options: ["Sifat ramah", "Rambut lurus", "Kulit sawo matang", "Badan tinggi"],
    answer: 0,
    hint: "Ciri fisik dapat dilihat. Mana yang tidak dapat dilihat?",
    explain: "Sifat ramah tidak dapat dilihat dari tubuh, jadi termasuk ciri non fisik."
  },

  {
    tag: "Ciri Fisik dan Non Fisik",
    level: "normal",
    type: "mcq",
    grid: true,
    text: "Yang bukan ciri non fisik adalah ...",
    options: ["Mata sipit", "Hobi membaca", "Suka menolong", "Cita-cita menjadi guru"],
    answer: 0,
    explain: "Mata sipit dapat dilihat, jadi termasuk ciri fisik, bukan non fisik."
  },

  {
    tag: "Ciri Fisik dan Non Fisik",
    level: "normal",
    type: "group",
    text: "Kelompokkan ciri berikut.",
    bins: [
      { id: "fisik", nm: "Ciri Fisik", ico: "👀" },
      { id: "non", nm: "Ciri Non Fisik", ico: "💭" }
    ],
    items: [
      { v: "Rambut keriting", bin: "fisik" },
      { v: "Kulit putih", bin: "fisik" },
      { v: "Badan pendek", bin: "fisik" },
      { v: "Hobi menyanyi", bin: "non" },
      { v: "Sifat sabar", bin: "non" },
      { v: "Suka makan sayur", bin: "non" }
    ],
    hint: "Ciri fisik dapat dilihat. Ciri non fisik tidak dapat dilihat.",
    explain: "Rambut, kulit, dan tinggi badan adalah ciri fisik. Hobi, sifat, dan kesukaan adalah ciri non fisik."
  },

  {
    tag: "Ciri Fisik dan Non Fisik",
    level: "hard",
    type: "mcq",
    text: "Bacalah ceritanya.<br>Yang termasuk ciri non fisik Bayu adalah ...",
    visual: CERITA_BAYU,
    options: [
      "Suka membaca buku cerita",
      "Rambut ikal",
      "Kulit sawo matang",
      "Badan tinggi"
    ],
    answer: 0,
    explain: "Suka membaca adalah hobi, ciri yang tidak dapat dilihat. Rambut ikal, kulit sawo matang, dan badan tinggi adalah ciri fisik."
  },

  {
    tag: "Ciri Fisik dan Non Fisik",
    level: "hard",
    type: "mcq",
    text: "Bacalah ceritanya.<br>Pernyataan yang salah tentang Bayu adalah ...",
    visual: CERITA_BAYU,
    options: [
      "Cita-cita Bayu termasuk ciri fisik",
      "Rambut ikal Bayu termasuk ciri fisik",
      "Sifat ramah Bayu termasuk ciri non fisik",
      "Hobi membaca Bayu termasuk ciri non fisik"
    ],
    answer: 0,
    hint: "Cita-cita bisa dilihat dari tubuh atau tidak?",
    explain: "Cita-cita tidak dapat dilihat dari tubuh, jadi termasuk ciri non fisik."
  }
];
