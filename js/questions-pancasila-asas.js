/* ============================================================
   BANK SOAL — UJIAN ASAS I PENDIDIKAN PANCASILA
   Kelas 2 SD. Disusun mengikuti kisi-kisi ASAS Pancasila:
    1. Dasar negara Indonesia
    2. Arti Pancasila
    3. Arti warna bendera merah putih
    4. Bunyi sila Pancasila ke-1 sampai ke-5
    5. Lambang sila Pancasila ke-1 sampai ke-5
    6. Pengamalan sila Pancasila ke-1 sampai ke-5
    7. Pencipta lagu Indonesia Raya
    8. Perumus Pancasila dan teladan para pahlawan
    9. Sikap saat upacara bendera dan menyanyikan Indonesia Raya
   10. Jumlah bulu pada lambang negara (Garuda Pancasila)
   11. Ciri fisik dan nonfisik
   12. Aturan di rumah dan di sekolah
   13. Manfaat menaati aturan di rumah dan di sekolah

   Pengayaan diambil dari lembar "Latihan Soal Pendidikan
   Pancasila Kelas 2 SD" (PG, PG kompleks, isian, uraian).
   Pada lembar itu PG memakai 3 pilihan; di sini ditambah satu
   pengecoh supaya sama dengan format ujian (A–D).

   BENTUK SOAL sama dengan Ujian ASAS PAI dan Bahasa Indonesia:
   - mcq   : Pilihan Ganda A–D (answer = indeks jawaban benar)
   - mcqm  : PG Kompleks (answers = daftar indeks yang benar)
   - text  : Isian kata singkat (answers = jawaban yang diterima)
   - fill  : Isian angka
   - essay : dinilai dari kata kunci (kunci, min, model)
   ============================================================ */

const MATERI_PANCASILA_ASAS = [
  { ico: "🇮🇩", nm: "Dasar Negara", ds: "Pancasila adalah dasar negara Indonesia" },
  { ico: "5️⃣", nm: "Arti Pancasila", ds: "Panca artinya lima, sila artinya dasar" },
  { ico: "🚩", nm: "Bendera Merah Putih", ds: "Merah berarti berani, putih berarti suci" },
  { ico: "📜", nm: "Bunyi Sila", ds: "Bunyi sila kesatu sampai kelima" },
  { ico: "⭐", nm: "Lambang Sila", ds: "Bintang, rantai, pohon beringin, kepala banteng, padi dan kapas" },
  { ico: "🤝", nm: "Pengamalan Sila", ds: "Contoh perbuatan untuk tiap sila" },
  { ico: "🎵", nm: "Lagu Indonesia Raya", ds: "Lagu kebangsaan ciptaan W.R. Supratman" },
  { ico: "🧑‍⚖️", nm: "Perumus Pancasila", ds: "Ir. Soekarno, Mohammad Yamin, Soepomo, dan teladannya" },
  { ico: "🫡", nm: "Sikap Upacara", ds: "Sikap baik saat upacara dan menyanyikan Indonesia Raya" },
  { ico: "🦅", nm: "Bulu Garuda", ds: "Sayap 17, ekor 8, pangkal ekor 19, leher 45" },
  { ico: "🧒", nm: "Ciri Fisik dan Nonfisik", ds: "Ciri yang terlihat dan sifat yang tidak terlihat" },
  { ico: "📋", nm: "Aturan Rumah dan Sekolah", ds: "Contoh aturan di rumah dan di sekolah" },
  { ico: "🌈", nm: "Manfaat Aturan", ds: "Hidup tertib, aman, nyaman, dan disiplin" }
];

const SOAL_PANCASILA_ASAS = [

  /* =========================================================
     1. DASAR NEGARA
     ========================================================= */
  {
    tag: "Dasar Negara", type: "mcq", grid: true,
    text: "Dasar negara Indonesia adalah ...",
    options: ["Pancasila", "Garuda", "Merah Putih", "Indonesia Raya"], answer: 0,
    explain: "Dasar negara Indonesia adalah Pancasila. Garuda adalah lambang negara, Merah Putih bendera negara, dan Indonesia Raya lagu kebangsaan."
  },
  {
    tag: "Dasar Negara", type: "mcq",
    text: "Pancasila menjadi pedoman atau pegangan hidup bagi ...",
    options: ["Seluruh rakyat Indonesia", "Guru saja", "Presiden saja", "Anak-anak saja"], answer: 0,
    explain: "Pancasila adalah dasar negara dan pedoman hidup seluruh rakyat Indonesia."
  },
  {
    tag: "Dasar Negara", type: "mcq", grid: true,
    text: "Hari Lahir Pancasila diperingati setiap tanggal ...",
    options: ["1 Juni", "17 Agustus", "2 Mei", "28 Oktober"], answer: 0,
    explain: "Pada 1 Juni 1945, Ir. Soekarno menyampaikan gagasan dasar negara. Tanggal itu diperingati sebagai Hari Lahir Pancasila."
  },
  {
    tag: "Dasar Negara", type: "mcq",
    text: "Tokoh yang menyampaikan gagasan dasar negara pada tanggal 1 Juni 1945 adalah ...",
    options: ["Ir. Soekarno", "Ki Hajar Dewantara", "R.A. Kartini", "Pattimura"], answer: 0,
    explain: "Ir. Soekarno menyampaikan gagasan dasar negara pada 1 Juni 1945. Ia juga presiden pertama Indonesia."
  },
  {
    tag: "Dasar Negara", type: "mcq",
    text: "Sebagai dasar negara, Pancasila harus ...",
    options: ["Diamalkan dalam kehidupan sehari-hari", "Dihafal saja tanpa dilakukan", "Disimpan di lemari", "Dilupakan setelah dewasa"], answer: 0,
    explain: "Pancasila tidak cukup dihafal, tetapi harus diamalkan dalam kehidupan sehari-hari di rumah, sekolah, dan masyarakat."
  },
  {
    tag: "Dasar Negara", type: "mcqm",
    text: "Pilih semua pernyataan yang benar tentang Pancasila.",
    options: ["Pancasila adalah dasar negara Indonesia.", "Pancasila memiliki lima sila.", "Pancasila adalah lagu kebangsaan.", "Pancasila adalah nama sebuah kota."],
    answers: [0, 1],
    explain: "Pancasila adalah dasar negara dan memiliki lima sila. Lagu kebangsaan kita adalah Indonesia Raya."
  },
  {
    tag: "Dasar Negara", type: "text",
    text: "Dasar negara Indonesia adalah ...",
    answers: ["pancasila"],
    explain: "Dasar negara Indonesia adalah Pancasila."
  },
  {
    tag: "Dasar Negara", type: "essay",
    text: "Apa dasar negara Indonesia? Mengapa kita harus mengamalkannya?",
    kunci: [["pancasila"], ["pedoman", "pegangan", "rukun", "damai", "baik", "aman", "tertib", "dasar"]],
    model: "Dasar negara Indonesia adalah Pancasila. Kita mengamalkannya supaya hidup rukun dan damai karena Pancasila adalah pedoman hidup.",
    explain: "Pancasila adalah dasar negara dan pedoman hidup. Dengan mengamalkannya kita bisa hidup rukun, damai, dan tertib."
  },

  /* =========================================================
     2. ARTI PANCASILA
     ========================================================= */
  {
    tag: "Arti Pancasila", type: "mcq", grid: true,
    text: "Kata \"panca\" dalam Pancasila artinya ...",
    options: ["Lima", "Tiga", "Dasar", "Satu"], answer: 0,
    explain: "Panca artinya lima, dan sila artinya dasar. Jadi Pancasila artinya lima dasar."
  },
  {
    tag: "Arti Pancasila", type: "mcq", grid: true,
    text: "Kata \"sila\" dalam Pancasila artinya ...",
    options: ["Dasar", "Lima", "Burung", "Negara"], answer: 0,
    explain: "Sila artinya dasar atau aturan. Panca artinya lima."
  },
  {
    tag: "Arti Pancasila", type: "mcq", grid: true,
    text: "Pancasila artinya ...",
    options: ["Lima dasar", "Lima burung", "Tiga dasar", "Satu negara"], answer: 0,
    explain: "Panca = lima, sila = dasar. Pancasila artinya lima dasar."
  },
  {
    tag: "Arti Pancasila", type: "mcq", grid: true,
    text: "Jumlah sila dalam Pancasila ada ...",
    options: ["5", "3", "4", "17"], answer: 0,
    explain: "Pancasila memiliki lima sila, sesuai arti kata panca yaitu lima."
  },
  {
    tag: "Arti Pancasila", type: "mcqm",
    text: "Pilih semua pernyataan yang benar tentang arti Pancasila.",
    options: ["Panca artinya lima.", "Sila artinya dasar.", "Pancasila artinya lima dasar.", "Panca artinya tiga."],
    answers: [0, 1, 2],
    explain: "Panca artinya lima, sila artinya dasar, jadi Pancasila artinya lima dasar. Panca bukan tiga."
  },
  {
    tag: "Arti Pancasila", type: "fill",
    text: "Pancasila terdiri dari berapa sila?",
    layout: [{ t: "slot", ans: 5, max: 1 }, { t: "word", v: "sila" }],
    explain: "Pancasila terdiri dari 5 sila."
  },
  {
    tag: "Arti Pancasila", type: "text",
    text: "Panca artinya lima, sila artinya ...",
    answers: ["dasar", "prinsip", "aturan"],
    explain: "Sila artinya dasar. Pancasila artinya lima dasar."
  },
  {
    tag: "Arti Pancasila", type: "essay",
    text: "Apa arti kata Pancasila?",
    kunci: [["lima", "5"], ["dasar", "prinsip", "aturan"]],
    model: "Panca artinya lima dan sila artinya dasar, jadi Pancasila artinya lima dasar.",
    explain: "Panca artinya lima, sila artinya dasar. Pancasila artinya lima dasar."
  },

  /* =========================================================
     3. BENDERA MERAH PUTIH
     ========================================================= */
  {
    tag: "Bendera Merah Putih", type: "mcq", grid: true,
    text: "Bendera negara Indonesia berwarna ...",
    options: ["Merah dan putih", "Merah dan biru", "Putih dan hijau", "Biru dan putih"], answer: 0,
    explain: "Bendera Indonesia berwarna merah di atas dan putih di bawah."
  },
  {
    tag: "Bendera Merah Putih", type: "mcq", grid: true,
    text: "Warna merah pada bendera Indonesia artinya ...",
    options: ["Berani", "Suci", "Sedih", "Lemah"], answer: 0,
    explain: "Merah artinya berani, putih artinya suci."
  },
  {
    tag: "Bendera Merah Putih", type: "mcq", grid: true,
    text: "Warna putih pada bendera Indonesia artinya ...",
    options: ["Suci", "Berani", "Marah", "Takut"], answer: 0,
    explain: "Putih artinya suci, merah artinya berani."
  },
  {
    tag: "Bendera Merah Putih", type: "mcq",
    text: "Susunan warna bendera Indonesia yang benar adalah ...",
    options: ["Merah di atas, putih di bawah", "Putih di atas, merah di bawah", "Merah di kiri, putih di kanan", "Putih di kiri, merah di kanan"], answer: 0,
    explain: "Bendera Merah Putih: merah di bagian atas dan putih di bagian bawah."
  },
  {
    tag: "Bendera Merah Putih", type: "mcq", grid: true,
    text: "Bendera Indonesia disebut Sang ...",
    options: ["Saka Merah Putih", "Garuda", "Pancasila", "Bhinneka"], answer: 0,
    explain: "Bendera Indonesia disebut Sang Saka Merah Putih."
  },
  {
    tag: "Bendera Merah Putih", type: "mcq",
    text: "Sikap berani sesuai arti warna merah ditunjukkan oleh ...",
    options: ["Dina berani mengakui kesalahannya", "Rudi takut bertanya kepada guru", "Sinta menyontek saat ulangan", "Bayu bersembunyi saat disuruh maju"], answer: 0,
    explain: "Berani berbuat benar, misalnya berani mengakui kesalahan, sesuai arti warna merah."
  },
  {
    tag: "Bendera Merah Putih", type: "mcqm",
    text: "Pilih semua pernyataan yang benar tentang bendera Indonesia.",
    options: ["Bendera Indonesia berwarna merah putih.", "Merah artinya berani.", "Putih artinya suci.", "Bendera Indonesia berwarna biru putih."],
    answers: [0, 1, 2],
    explain: "Bendera Indonesia berwarna merah putih. Merah artinya berani, putih artinya suci."
  },
  {
    tag: "Bendera Merah Putih", type: "text",
    text: "Warna merah pada bendera Indonesia artinya ...",
    answers: ["berani", "keberanian"],
    explain: "Merah artinya berani."
  },
  {
    tag: "Bendera Merah Putih", type: "text",
    text: "Warna putih pada bendera Indonesia artinya ...",
    answers: ["suci", "kesucian", "bersih"],
    explain: "Putih artinya suci."
  },
  {
    tag: "Bendera Merah Putih", type: "essay",
    text: "Sebutkan warna bendera negara Indonesia dan artinya!",
    kunci: [["merah"], ["putih"], ["berani"], ["suci"]],
    model: "Merah dan putih. Merah artinya berani, putih artinya suci.",
    explain: "Bendera Indonesia berwarna merah dan putih. Merah artinya berani, putih artinya suci."
  },

  /* =========================================================
     4. BUNYI SILA
     ========================================================= */
  {
    tag: "Bunyi Sila", type: "mcq",
    text: "Bunyi sila pertama Pancasila adalah ...",
    options: ["Ketuhanan Yang Maha Esa", "Persatuan Indonesia", "Kemanusiaan yang adil dan beradab", "Keadilan sosial bagi seluruh rakyat Indonesia"], answer: 0,
    explain: "Sila pertama: Ketuhanan Yang Maha Esa."
  },
  {
    tag: "Bunyi Sila", type: "mcq",
    text: "Bunyi sila kedua Pancasila adalah ...",
    options: ["Kemanusiaan yang adil dan beradab", "Ketuhanan Yang Maha Esa", "Persatuan Indonesia", "Keadilan sosial bagi seluruh rakyat Indonesia"], answer: 0,
    explain: "Sila kedua: Kemanusiaan yang adil dan beradab."
  },
  {
    tag: "Bunyi Sila", type: "mcq",
    text: "\"Persatuan Indonesia\" adalah bunyi sila ke ...",
    options: ["Tiga", "Satu", "Dua", "Lima"], answer: 0,
    explain: "Sila ketiga berbunyi Persatuan Indonesia."
  },
  {
    tag: "Bunyi Sila", type: "mcq",
    text: "Bunyi sila keempat Pancasila adalah ...",
    options: [
      "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan",
      "Keadilan sosial bagi seluruh rakyat Indonesia",
      "Persatuan Indonesia",
      "Kemanusiaan yang adil dan beradab"
    ], answer: 0,
    explain: "Sila keempat: Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan."
  },
  {
    tag: "Bunyi Sila", type: "mcq",
    text: "\"Keadilan sosial bagi seluruh rakyat Indonesia\" adalah bunyi sila ke ...",
    options: ["Lima", "Empat", "Tiga", "Dua"], answer: 0,
    explain: "Sila kelima berbunyi Keadilan sosial bagi seluruh rakyat Indonesia."
  },
  {
    tag: "Bunyi Sila", type: "mcq",
    text: "\"Ketuhanan Yang Maha Esa\" adalah bunyi sila ke ...",
    options: ["Satu", "Dua", "Tiga", "Empat"], answer: 0,
    explain: "Ketuhanan Yang Maha Esa adalah sila pertama (kesatu)."
  },
  {
    tag: "Bunyi Sila", type: "mcqm",
    text: "Pilih semua yang merupakan bunyi sila Pancasila.",
    options: ["Ketuhanan Yang Maha Esa", "Persatuan Indonesia", "Bhinneka Tunggal Ika", "Indonesia Raya"],
    answers: [0, 1],
    explain: "Ketuhanan Yang Maha Esa (sila 1) dan Persatuan Indonesia (sila 3) adalah bunyi sila. Bhinneka Tunggal Ika adalah semboyan, Indonesia Raya adalah lagu kebangsaan."
  },
  {
    tag: "Bunyi Sila", type: "text",
    text: "Sila ketiga Pancasila berbunyi ...",
    answers: ["persatuan indonesia"],
    explain: "Sila ketiga berbunyi Persatuan Indonesia."
  },
  {
    tag: "Bunyi Sila", type: "text",
    text: "Sila pertama Pancasila berbunyi ...",
    answers: ["ketuhanan yang maha esa", "ketuhanan yang mahaesa"],
    explain: "Sila pertama berbunyi Ketuhanan Yang Maha Esa."
  },
  {
    tag: "Bunyi Sila", type: "essay",
    text: "Tuliskan bunyi sila kedua dan sila kelima Pancasila!",
    kunci: [["kemanusiaan"], ["adil dan beradab", "beradab"], ["keadilan sosial"], ["seluruh rakyat"]],
    model: "Sila kedua: Kemanusiaan yang adil dan beradab. Sila kelima: Keadilan sosial bagi seluruh rakyat Indonesia.",
    explain: "Sila kedua: Kemanusiaan yang adil dan beradab. Sila kelima: Keadilan sosial bagi seluruh rakyat Indonesia."
  },

  /* =========================================================
     5. LAMBANG SILA
     ========================================================= */
  {
    tag: "Lambang Sila", type: "mcq", grid: true,
    text: "Lambang sila pertama Pancasila adalah ...",
    options: ["⭐ Bintang", "⛓️ Rantai", "🌳 Pohon beringin", "🐃 Kepala banteng"], answer: 0,
    explain: "Sila pertama dilambangkan dengan bintang."
  },
  {
    tag: "Lambang Sila", type: "mcq", grid: true,
    text: "Lambang sila kedua Pancasila adalah ...",
    options: ["⛓️ Rantai", "⭐ Bintang", "🌾 Padi dan kapas", "🌳 Pohon beringin"], answer: 0,
    explain: "Sila kedua dilambangkan dengan rantai."
  },
  {
    tag: "Lambang Sila", type: "mcq", grid: true,
    text: "Pohon beringin adalah lambang sila ke ...",
    options: ["Tiga", "Satu", "Dua", "Lima"], answer: 0,
    explain: "Pohon beringin melambangkan sila ketiga, Persatuan Indonesia."
  },
  {
    tag: "Lambang Sila", type: "mcq", grid: true,
    text: "Lambang sila keempat Pancasila adalah ...",
    options: ["🐃 Kepala banteng", "🌳 Pohon beringin", "⛓️ Rantai", "⭐ Bintang"], answer: 0,
    explain: "Sila keempat dilambangkan dengan kepala banteng."
  },
  {
    tag: "Lambang Sila", type: "mcq", grid: true,
    text: "Padi dan kapas adalah lambang sila ke ...",
    options: ["Lima", "Empat", "Tiga", "Dua"], answer: 0,
    explain: "Padi dan kapas melambangkan sila kelima, Keadilan sosial bagi seluruh rakyat Indonesia."
  },
  {
    tag: "Lambang Sila", type: "mcq",
    text: "Perisai pada dada burung Garuda melambangkan ...",
    options: ["Pancasila", "Lagu daerah", "Pakaian adat", "Rumah adat"], answer: 0,
    explain: "Perisai di dada Garuda berisi lima lambang sila, jadi melambangkan Pancasila."
  },
  {
    tag: "Lambang Sila", type: "mcq",
    text: "Urutan lambang sila Pancasila dari sila pertama yang benar adalah ...",
    options: [
      "Bintang, rantai, pohon beringin, kepala banteng, padi dan kapas",
      "Rantai, bintang, kepala banteng, pohon beringin, padi dan kapas",
      "Bintang, pohon beringin, rantai, padi dan kapas, kepala banteng",
      "Padi dan kapas, kepala banteng, pohon beringin, rantai, bintang"
    ], answer: 0,
    explain: "Urutannya: bintang (1), rantai (2), pohon beringin (3), kepala banteng (4), padi dan kapas (5)."
  },
  {
    tag: "Lambang Sila", type: "mcqm",
    text: "Pilih semua yang merupakan lambang sila Pancasila.",
    options: ["Bintang", "Rantai", "Bunga melati", "Kepala banteng", "Komodo"],
    answers: [0, 1, 3],
    explain: "Lambang sila: bintang, rantai, pohon beringin, kepala banteng, padi dan kapas. Bunga melati dan komodo bukan lambang sila."
  },
  {
    tag: "Lambang Sila", type: "mcqm",
    text: "Pilih semua pernyataan yang benar tentang Garuda Pancasila.",
    options: ["Lambang negara Indonesia.", "Memiliki perisai di dada.", "Mencengkeram pita bertuliskan Bhinneka Tunggal Ika.", "Memiliki empat kaki."],
    answers: [0, 1, 2],
    explain: "Garuda Pancasila adalah lambang negara, memiliki perisai di dada, dan mencengkeram pita bertuliskan Bhinneka Tunggal Ika. Garuda tidak berkaki empat."
  },
  {
    tag: "Lambang Sila", type: "text",
    text: "Lambang negara Indonesia adalah burung ...",
    answers: ["garuda", "garuda pancasila"],
    explain: "Lambang negara Indonesia adalah Garuda Pancasila."
  },
  {
    tag: "Lambang Sila", type: "text",
    text: "Sila pertama Pancasila dilambangkan dengan gambar ...",
    answers: ["bintang"],
    explain: "Sila pertama dilambangkan dengan bintang."
  },
  {
    tag: "Lambang Sila", type: "essay",
    text: "Sebutkan lambang sila ketiga, keempat, dan kelima Pancasila!",
    kunci: [["beringin"], ["banteng"], ["padi", "kapas"]],
    model: "Sila ketiga pohon beringin, sila keempat kepala banteng, sila kelima padi dan kapas.",
    explain: "Sila ketiga: pohon beringin. Sila keempat: kepala banteng. Sila kelima: padi dan kapas."
  },

  /* =========================================================
     6. PENGAMALAN SILA
     ========================================================= */
  {
    tag: "Pengamalan Sila", type: "mcq",
    text: "Berdoa sebelum dan sesudah belajar adalah pengamalan sila ke ...",
    options: ["Satu", "Dua", "Tiga", "Empat"], answer: 0,
    explain: "Berdoa dan beribadah adalah pengamalan sila pertama, Ketuhanan Yang Maha Esa."
  },
  {
    tag: "Pengamalan Sila", type: "mcq",
    text: "Menolong teman yang terjatuh adalah pengamalan sila ke ...",
    options: ["Dua", "Satu", "Empat", "Lima"], answer: 0,
    explain: "Menolong dan menyayangi sesama adalah pengamalan sila kedua, Kemanusiaan yang adil dan beradab."
  },
  {
    tag: "Pengamalan Sila", type: "mcq",
    text: "Bermain bersama teman yang berbeda suku dan agama adalah pengamalan sila ke ...",
    options: ["Tiga", "Satu", "Dua", "Lima"], answer: 0,
    explain: "Rukun dan bersatu walaupun berbeda adalah pengamalan sila ketiga, Persatuan Indonesia."
  },
  {
    tag: "Pengamalan Sila", type: "mcq",
    text: "Memilih ketua kelas dengan musyawarah adalah pengamalan sila ke ...",
    options: ["Empat", "Tiga", "Dua", "Satu"], answer: 0,
    explain: "Musyawarah adalah pengamalan sila keempat."
  },
  {
    tag: "Pengamalan Sila", type: "mcq",
    text: "Membagi kue sama rata kepada adik dan kakak adalah pengamalan sila ke ...",
    options: ["Lima", "Empat", "Tiga", "Dua"], answer: 0,
    explain: "Bersikap adil adalah pengamalan sila kelima, Keadilan sosial bagi seluruh rakyat Indonesia."
  },
  {
    tag: "Pengamalan Sila", type: "mcq",
    text: "Contoh pengamalan sila pertama di rumah adalah ...",
    options: ["Salat bersama keluarga", "Bertengkar dengan adik", "Bermain gim sampai larut", "Mengambil mainan adik"], answer: 0,
    explain: "Beribadah bersama keluarga adalah pengamalan sila pertama."
  },
  {
    tag: "Pengamalan Sila", type: "mcq",
    text: "Saat rapat kelas, pendapat Dimas tidak dipilih. Sikap Dimas sebaiknya ...",
    options: ["Menerima hasil musyawarah dengan lapang dada", "Marah dan keluar kelas", "Mengejek teman yang pendapatnya dipilih", "Tidak mau ikut kegiatan"], answer: 0,
    explain: "Menerima hasil musyawarah dengan ikhlas adalah pengamalan sila keempat."
  },
  {
    tag: "Pengamalan Sila", type: "mcqm",
    text: "Pilih semua contoh pengamalan sila kedua (Kemanusiaan yang adil dan beradab).",
    options: ["Menjenguk teman yang sakit", "Menolong orang yang terkena musibah", "Mengejek teman yang berbeda", "Berbagi makanan dengan teman"],
    answers: [0, 1, 3],
    explain: "Menjenguk, menolong, dan berbagi adalah sikap saling menyayangi sesama manusia (sila kedua). Mengejek teman tidak sesuai Pancasila."
  },
  {
    tag: "Pengamalan Sila", type: "text",
    text: "Memutuskan sesuatu bersama-sama dengan cara ... adalah pengamalan sila keempat.",
    answers: ["musyawarah", "bermusyawarah"],
    explain: "Sila keempat diamalkan dengan musyawarah."
  },
  {
    tag: "Pengamalan Sila", type: "fill",
    text: "Kerja bakti membersihkan lingkungan bersama warga yang berbeda-beda adalah pengamalan sila ke berapa?",
    layout: [{ t: "word", v: "sila ke-" }, { t: "slot", ans: 3, max: 1 }],
    explain: "Bergotong royong dan bersatu bersama warga adalah pengamalan sila ketiga, Persatuan Indonesia."
  },
  {
    tag: "Pengamalan Sila", type: "essay",
    text: "Tuliskan satu contoh pengamalan sila pertama di rumah!",
    kunci: [["berdoa", "doa", "salat", "sholat", "solat", "shalat", "ibadah", "mengaji", "ngaji", "puasa", "gereja", "quran"]],
    model: "Berdoa sebelum makan dan salat bersama keluarga.",
    explain: "Contoh pengamalan sila pertama: berdoa, salat, mengaji, dan beribadah sesuai agama."
  },
  {
    tag: "Pengamalan Sila", type: "essay",
    text: "Tuliskan satu contoh pengamalan sila kelima di sekolah!",
    kunci: [["adil", "sama rata", "berbagi", "bergantian", "antre", "antri", "menghargai hasil", "hak"]],
    model: "Bergantian memakai alat tulis dan membagi tugas piket dengan adil.",
    explain: "Sila kelima diamalkan dengan bersikap adil, misalnya bergantian, berbagi, dan antre."
  },

  /* =========================================================
     7. LAGU INDONESIA RAYA
     ========================================================= */
  {
    tag: "Lagu Indonesia Raya", type: "mcq", grid: true,
    text: "Lagu kebangsaan Indonesia adalah ...",
    options: ["Indonesia Raya", "Garuda Pancasila", "Hari Merdeka", "Bangun Pemudi Pemuda"], answer: 0,
    explain: "Lagu kebangsaan Indonesia adalah Indonesia Raya."
  },
  {
    tag: "Lagu Indonesia Raya", type: "mcq", grid: true,
    text: "Pencipta lagu Indonesia Raya adalah ...",
    options: ["W.R. Supratman", "Ibu Sud", "Ismail Marzuki", "Ir. Soekarno"], answer: 0,
    explain: "Lagu Indonesia Raya diciptakan oleh W.R. Supratman (Wage Rudolf Supratman)."
  },
  {
    tag: "Lagu Indonesia Raya", type: "mcq",
    text: "Kepanjangan W.R. pada nama W.R. Supratman adalah ...",
    options: ["Wage Rudolf", "Wahyu Rudi", "Wira Rahman", "Wage Rahmat"], answer: 0,
    explain: "W.R. Supratman adalah Wage Rudolf Supratman, pencipta lagu Indonesia Raya."
  },
  {
    tag: "Lagu Indonesia Raya", type: "mcq",
    text: "Lagu Indonesia Raya dinyanyikan pertama kali pada peristiwa ...",
    options: ["Sumpah Pemuda", "Hari Ibu", "Hari Pendidikan", "Hari Kartini"], answer: 0,
    explain: "Lagu Indonesia Raya pertama kali diperdengarkan saat Kongres Pemuda II (Sumpah Pemuda) tahun 1928."
  },
  {
    tag: "Lagu Indonesia Raya", type: "mcq",
    text: "Lagu Indonesia Raya biasanya dinyanyikan saat ...",
    options: ["Upacara bendera", "Tidur siang", "Bermain bola", "Makan bersama"], answer: 0,
    explain: "Indonesia Raya dinyanyikan saat upacara bendera, misalnya ketika bendera dikibarkan."
  },
  {
    tag: "Lagu Indonesia Raya", type: "mcq",
    text: "Lagu Indonesia Raya sebaiknya dinyanyikan dengan ...",
    options: ["Semangat dan khidmat", "Sambil bercanda", "Asal-asalan", "Sambil tertawa"], answer: 0,
    explain: "Indonesia Raya adalah lagu kebangsaan, jadi dinyanyikan dengan semangat dan khidmat."
  },
  {
    tag: "Lagu Indonesia Raya", type: "mcqm",
    text: "Pilih semua pernyataan yang benar tentang lagu dan bendera Indonesia.",
    options: ["Lagu kebangsaan Indonesia adalah Indonesia Raya.", "Bendera Indonesia berwarna merah putih.", "Lagu Indonesia Raya diciptakan oleh W.R. Supratman.", "Bendera Indonesia berwarna biru putih."],
    answers: [0, 1, 2],
    explain: "Lagu kebangsaan Indonesia Raya diciptakan W.R. Supratman, dan bendera Indonesia berwarna merah putih."
  },
  {
    tag: "Lagu Indonesia Raya", type: "text",
    text: "Lagu kebangsaan Indonesia berjudul ...",
    answers: ["indonesia raya"],
    explain: "Lagu kebangsaan Indonesia berjudul Indonesia Raya."
  },
  {
    tag: "Lagu Indonesia Raya", type: "text",
    text: "Lagu Indonesia Raya diciptakan oleh W.R. ...",
    answers: ["supratman", "soepratman"],
    explain: "Pencipta lagu Indonesia Raya adalah W.R. Supratman."
  },
  {
    tag: "Lagu Indonesia Raya", type: "essay",
    text: "Apa judul lagu kebangsaan Indonesia dan siapa penciptanya?",
    kunci: [["indonesia raya"], ["supratman", "soepratman"]],
    model: "Indonesia Raya, diciptakan oleh W.R. Supratman.",
    explain: "Lagu kebangsaan Indonesia adalah Indonesia Raya, ciptaan W.R. Supratman."
  },

  /* =========================================================
     8. PERUMUS PANCASILA DAN TELADAN PAHLAWAN
     ========================================================= */
  {
    tag: "Perumus Pancasila", type: "mcq", grid: true,
    text: "Salah satu tokoh perumus Pancasila adalah ...",
    options: ["Mohammad Yamin", "Cut Nyak Dien", "Pattimura", "Ibu Sud"], answer: 0,
    explain: "Tokoh perumus Pancasila antara lain Ir. Soekarno, Mohammad Yamin, dan Soepomo."
  },
  {
    tag: "Perumus Pancasila", type: "mcq", grid: true,
    text: "Tokoh perumus Pancasila yang juga menjadi presiden pertama Indonesia adalah ...",
    options: ["Ir. Soekarno", "Soepomo", "Mohammad Yamin", "W.R. Supratman"], answer: 0,
    explain: "Ir. Soekarno adalah perumus Pancasila sekaligus presiden pertama Indonesia."
  },
  {
    tag: "Perumus Pancasila", type: "mcq", grid: true,
    text: "Berikut yang bukan tokoh perumus Pancasila adalah ...",
    options: ["W.R. Supratman", "Ir. Soekarno", "Mohammad Yamin", "Soepomo"], answer: 0,
    explain: "W.R. Supratman adalah pencipta lagu Indonesia Raya, bukan perumus Pancasila."
  },
  {
    tag: "Perumus Pancasila", type: "mcq",
    text: "Sikap para perumus Pancasila yang dapat kita teladani adalah ...",
    options: ["Cinta tanah air dan rela berkorban", "Mudah menyerah", "Mementingkan diri sendiri", "Suka bertengkar"], answer: 0,
    explain: "Para pahlawan perumus Pancasila cinta tanah air, rela berkorban, dan mendahulukan kepentingan bangsa."
  },
  {
    tag: "Perumus Pancasila", type: "mcq",
    text: "Para perumus Pancasila saling menghargai pendapat saat bermusyawarah. Contoh meneladani sikap itu di kelas adalah ...",
    options: ["Mendengarkan pendapat teman saat diskusi", "Memotong pembicaraan teman", "Memaksakan pendapat sendiri", "Mengejek pendapat teman"], answer: 0,
    explain: "Mendengarkan dan menghargai pendapat teman adalah teladan dari para perumus Pancasila."
  },
  {
    tag: "Perumus Pancasila", type: "mcq",
    text: "Cara kita menghargai jasa para pahlawan adalah ...",
    options: ["Belajar dengan rajin", "Bermalas-malasan", "Bermain saat upacara", "Tidak mau sekolah"], answer: 0,
    explain: "Kita menghargai jasa pahlawan dengan belajar rajin, mengikuti upacara dengan khidmat, dan mengamalkan Pancasila."
  },
  {
    tag: "Perumus Pancasila", type: "mcqm",
    text: "Pilih semua tokoh yang berperan dalam perumusan Pancasila.",
    options: ["Ir. Soekarno", "Mohammad Yamin", "Soepomo", "W.R. Supratman"],
    answers: [0, 1, 2],
    explain: "Ir. Soekarno, Mohammad Yamin, dan Soepomo adalah perumus Pancasila. W.R. Supratman pencipta lagu Indonesia Raya."
  },
  {
    tag: "Perumus Pancasila", type: "mcqm",
    text: "Pilih semua sikap pahlawan yang patut kita teladani.",
    options: ["Berani membela kebenaran", "Cinta tanah air", "Pantang menyerah", "Suka berbohong"],
    answers: [0, 1, 2],
    explain: "Pahlawan berani, cinta tanah air, dan pantang menyerah. Berbohong bukan sikap pahlawan."
  },
  {
    tag: "Perumus Pancasila", type: "text",
    text: "Perumus Pancasila yang menjadi presiden pertama Indonesia adalah Ir. ...",
    answers: ["soekarno", "sukarno"],
    explain: "Ir. Soekarno adalah presiden pertama Indonesia dan perumus Pancasila."
  },
  {
    tag: "Perumus Pancasila", type: "essay",
    text: "Sebutkan tiga tokoh perumus Pancasila!",
    kunci: [["soekarno", "sukarno", "bungkarno"], ["yamin"], ["soepomo", "supomo"], ["hatta"]], min: 3,
    model: "Ir. Soekarno, Mohammad Yamin, dan Soepomo.",
    explain: "Tokoh perumus Pancasila: Ir. Soekarno, Mohammad Yamin, dan Soepomo."
  },
  {
    tag: "Perumus Pancasila", type: "essay",
    text: "Sebutkan dua sikap pahlawan yang dapat kamu teladani!",
    kunci: [["cinta tanah air", "cinta indonesia"], ["rela berkorban", "berkorban"], ["berani"], ["pantang menyerah", "semangat", "kerja keras"], ["menghargai pendapat", "musyawarah"], ["jujur"], ["rajin"]], min: 2,
    model: "Cinta tanah air dan rela berkorban.",
    explain: "Contoh sikap pahlawan: cinta tanah air, rela berkorban, berani, pantang menyerah, dan menghargai pendapat."
  },

  /* =========================================================
     9. SIKAP UPACARA
     ========================================================= */
  {
    tag: "Sikap Upacara", type: "mcq",
    text: "Saat bendera Merah Putih dikibarkan, sikap kita adalah ...",
    options: ["Berdiri tegak dan memberi hormat", "Duduk sambil mengobrol", "Bercanda dengan teman", "Berlari ke kelas"], answer: 0,
    explain: "Saat bendera dikibarkan kita berdiri tegak dan memberi hormat kepada bendera."
  },
  {
    tag: "Sikap Upacara", type: "mcq",
    text: "Saat menyanyikan lagu Indonesia Raya, kita harus ...",
    options: ["Berdiri tegak dengan sikap sempurna", "Sambil makan", "Sambil berbicara", "Duduk santai"], answer: 0,
    explain: "Indonesia Raya dinyanyikan dengan berdiri tegak, sikap sempurna, dan khidmat."
  },
  {
    tag: "Sikap Upacara", type: "mcq",
    text: "Saat upacara, Doni mengajak Bimo bercanda. Sikap Bimo sebaiknya ...",
    options: ["Menolak dan tetap mengikuti upacara dengan tertib", "Ikut bercanda", "Tertawa keras", "Pindah barisan"], answer: 0,
    explain: "Upacara harus diikuti dengan tertib dan khidmat, jadi Bimo sebaiknya tidak ikut bercanda."
  },
  {
    tag: "Sikap Upacara", type: "mcq",
    text: "Upacara bendera di sekolah biasanya dilaksanakan setiap hari ...",
    options: ["Senin", "Rabu", "Jumat", "Minggu"], answer: 0,
    explain: "Upacara bendera di sekolah biasanya dilaksanakan setiap hari Senin pagi."
  },
  {
    tag: "Sikap Upacara", type: "mcq",
    text: "Mengikuti upacara bendera dengan tertib menunjukkan sikap ...",
    options: ["Cinta tanah air", "Malas", "Sombong", "Tidak peduli"], answer: 0,
    explain: "Mengikuti upacara dengan tertib adalah wujud cinta tanah air dan menghargai jasa pahlawan."
  },
  {
    tag: "Sikap Upacara", type: "mcq",
    text: "Pakaian yang dipakai saat upacara di sekolah sebaiknya ...",
    options: ["Seragam yang rapi dan lengkap", "Baju tidur", "Baju bermain", "Seragam yang kotor"], answer: 0,
    explain: "Saat upacara kita memakai seragam yang rapi dan lengkap, misalnya dengan topi dan dasi."
  },
  {
    tag: "Sikap Upacara", type: "mcq",
    text: "Berikut sikap yang tidak boleh dilakukan saat upacara, kecuali ...",
    options: ["Berdiri tegak dan tenang", "Mengobrol dengan teman", "Bermain di barisan", "Bercanda saat lagu dinyanyikan"], answer: 0,
    explain: "Berdiri tegak dan tenang adalah sikap yang benar. Mengobrol, bermain, dan bercanda tidak boleh dilakukan."
  },
  {
    tag: "Sikap Upacara", type: "mcqm",
    text: "Pilih semua sikap yang baik saat upacara bendera.",
    options: ["Berbaris dengan rapi", "Memberi hormat saat bendera dikibarkan", "Menyanyikan Indonesia Raya dengan semangat", "Mengobrol dengan teman"],
    answers: [0, 1, 2],
    explain: "Berbaris rapi, hormat kepada bendera, dan bernyanyi dengan semangat adalah sikap yang baik. Mengobrol tidak boleh."
  },
  {
    tag: "Sikap Upacara", type: "text",
    text: "Saat bendera dikibarkan, kita memberi ... kepada bendera.",
    answers: ["hormat", "penghormatan"],
    explain: "Kita memberi hormat kepada bendera Merah Putih saat dikibarkan."
  },
  {
    tag: "Sikap Upacara", type: "essay",
    text: "Bagaimana sikap yang baik saat menyanyikan lagu Indonesia Raya? Sebutkan dua!",
    kunci: [["tegak", "sempurna", "berdiri"], ["semangat", "lantang"], ["khidmat", "tenang", "serius", "tertib"], ["tidak berbicara", "tidak bercanda", "tidak mengobrol", "tidak main", "tidak bermain", "diam"]], min: 2,
    model: "Berdiri tegak dengan sikap sempurna, bernyanyi dengan semangat, dan tidak bercanda.",
    explain: "Saat menyanyikan Indonesia Raya kita berdiri tegak, bernyanyi dengan semangat dan khidmat, serta tidak berbicara atau bercanda."
  },
  {
    tag: "Sikap Upacara", type: "essay",
    text: "Mengapa kita harus mengikuti upacara bendera dengan tertib?",
    kunci: [["pahlawan", "cinta tanah air", "cinta indonesia", "menghormati", "menghargai", "disiplin", "khidmat", "bangsa"]],
    model: "Untuk menghormati bendera dan menghargai jasa para pahlawan, serta menunjukkan cinta tanah air.",
    explain: "Upacara yang tertib menunjukkan cinta tanah air, menghormati bendera, dan menghargai jasa pahlawan."
  },

  /* =========================================================
     10. BULU GARUDA
     ========================================================= */
  {
    tag: "Bulu Garuda", type: "mcq", grid: true,
    text: "Jumlah bulu pada masing-masing sayap burung Garuda adalah ...",
    options: ["17 helai", "8 helai", "45 helai", "19 helai"], answer: 0,
    explain: "Setiap sayap Garuda memiliki 17 helai bulu, melambangkan tanggal 17."
  },
  {
    tag: "Bulu Garuda", type: "mcq", grid: true,
    text: "Jumlah bulu pada ekor burung Garuda adalah ...",
    options: ["8 helai", "17 helai", "45 helai", "19 helai"], answer: 0,
    explain: "Ekor Garuda memiliki 8 helai bulu, melambangkan bulan Agustus (bulan ke-8)."
  },
  {
    tag: "Bulu Garuda", type: "mcq", grid: true,
    text: "Jumlah bulu pada leher burung Garuda adalah ...",
    options: ["45 helai", "17 helai", "8 helai", "19 helai"], answer: 0,
    explain: "Leher Garuda memiliki 45 helai bulu, melambangkan tahun (19)45."
  },
  {
    tag: "Bulu Garuda", type: "mcq", grid: true,
    text: "Jumlah bulu pada pangkal ekor burung Garuda adalah ...",
    options: ["19 helai", "17 helai", "8 helai", "45 helai"], answer: 0,
    explain: "Pangkal ekor Garuda memiliki 19 helai bulu. Bersama bulu leher (45), membentuk tahun 1945."
  },
  {
    tag: "Bulu Garuda", type: "mcq",
    text: "Jumlah bulu Garuda melambangkan tanggal ...",
    options: ["Kemerdekaan Indonesia, 17 Agustus 1945", "Hari Lahir Pancasila, 1 Juni 1945", "Sumpah Pemuda, 28 Oktober 1928", "Hari Pendidikan, 2 Mei"], answer: 0,
    explain: "Sayap 17, ekor 8, pangkal ekor 19, dan leher 45 melambangkan 17 Agustus 1945, hari kemerdekaan Indonesia."
  },
  {
    tag: "Bulu Garuda", type: "mcq",
    text: "Bulu ekor Garuda berjumlah 8 helai. Angka 8 melambangkan bulan ...",
    options: ["Agustus", "Juni", "Oktober", "Mei"], answer: 0,
    explain: "Agustus adalah bulan ke-8. Indonesia merdeka pada 17 Agustus 1945."
  },
  {
    tag: "Bulu Garuda", type: "mcqm",
    text: "Pilih semua pasangan jumlah bulu Garuda yang benar.",
    options: ["Sayap: 17 helai", "Ekor: 8 helai", "Leher: 45 helai", "Ekor: 17 helai"],
    answers: [0, 1, 2],
    explain: "Sayap 17, ekor 8, leher 45. Ekor tidak berjumlah 17."
  },
  {
    tag: "Bulu Garuda", type: "fill",
    text: "Jumlah bulu pada leher burung Garuda adalah ... helai.",
    layout: [{ t: "slot", ans: 45, max: 2 }, { t: "word", v: "helai" }],
    explain: "Bulu leher Garuda berjumlah 45 helai."
  },
  {
    tag: "Bulu Garuda", type: "fill",
    text: "Tuliskan jumlah bulu Garuda pada bagian berikut!",
    layout: [
      { t: "word", v: "Sayap" }, { t: "slot", ans: 17, max: 2 }, { t: "br" },
      { t: "word", v: "Ekor" }, { t: "slot", ans: 8, max: 1 }, { t: "br" },
      { t: "word", v: "Leher" }, { t: "slot", ans: 45, max: 2 }
    ],
    explain: "Sayap 17, ekor 8, dan leher 45 helai, melambangkan 17 Agustus 1945."
  },
  {
    tag: "Bulu Garuda", type: "essay",
    text: "Jumlah bulu Garuda melambangkan apa? Jelaskan!",
    kunci: [["17"], ["8", "agustus"], ["1945", "45"]],
    model: "Melambangkan hari kemerdekaan Indonesia 17 Agustus 1945: sayap 17, ekor 8, pangkal ekor 19, dan leher 45.",
    explain: "Bulu Garuda melambangkan 17 Agustus 1945: sayap 17, ekor 8, pangkal ekor 19, dan leher 45."
  },

  /* =========================================================
     11. CIRI FISIK DAN NONFISIK
     ========================================================= */
  {
    tag: "Ciri Fisik dan Nonfisik", type: "mcq", grid: true,
    text: "Rambut keriting, kulit sawo matang, dan mata sipit termasuk ciri-ciri ...",
    options: ["Fisik", "Nonfisik", "Hobi", "Sifat"], answer: 0,
    explain: "Ciri fisik adalah ciri tubuh yang bisa dilihat, seperti rambut, kulit, dan mata."
  },
  {
    tag: "Ciri Fisik dan Nonfisik", type: "mcq", grid: true,
    text: "Sifat rajin dan jujur termasuk ciri-ciri ...",
    options: ["Nonfisik", "Fisik", "Tubuh", "Wajah"], answer: 0,
    explain: "Ciri nonfisik adalah sifat atau kebiasaan yang tidak terlihat dari bentuk tubuh, misalnya rajin dan jujur."
  },
  {
    tag: "Ciri Fisik dan Nonfisik", type: "mcq", grid: true,
    text: "Contoh ciri fisik adalah ...",
    options: ["Tinggi badan", "Sabar", "Suka membaca", "Rajin"], answer: 0,
    explain: "Tinggi badan bisa dilihat, jadi termasuk ciri fisik. Sabar, suka membaca, dan rajin adalah ciri nonfisik."
  },
  {
    tag: "Ciri Fisik dan Nonfisik", type: "mcq", grid: true,
    text: "Contoh ciri nonfisik adalah ...",
    options: ["Suka menolong", "Rambut lurus", "Kulit putih", "Hidung mancung"], answer: 0,
    explain: "Suka menolong adalah sifat, jadi termasuk ciri nonfisik."
  },
  {
    tag: "Ciri Fisik dan Nonfisik", type: "mcq",
    text: "Setiap orang memiliki ciri fisik dan nonfisik yang berbeda. Sikap kita sebaiknya ...",
    options: ["Saling menghargai perbedaan", "Mengejek teman yang berbeda", "Hanya berteman dengan yang sama", "Menjauhi teman yang berbeda"], answer: 0,
    explain: "Perbedaan ciri adalah ciptaan Tuhan. Kita harus saling menghargai dan tetap berteman."
  },
  {
    tag: "Ciri Fisik dan Nonfisik", type: "mcq",
    text: "Bentuk hidung dan warna kulit termasuk ciri-ciri ...",
    options: ["Fisik", "Nonfisik", "Sifat", "Kebiasaan"], answer: 0,
    explain: "Bentuk hidung dan warna kulit bisa dilihat, jadi termasuk ciri fisik."
  },
  {
    tag: "Ciri Fisik dan Nonfisik", type: "mcq",
    text: "Sinta selalu sabar menunggu giliran. Sabar termasuk ciri ...",
    options: ["Nonfisik", "Fisik", "Tubuh", "Rambut"], answer: 0,
    explain: "Sabar adalah sifat, jadi termasuk ciri nonfisik."
  },
  {
    tag: "Ciri Fisik dan Nonfisik", type: "mcqm",
    text: "Pilih semua yang termasuk ciri-ciri fisik seseorang.",
    options: ["Tinggi badan", "Warna kulit", "Suka menolong", "Bentuk rambut"],
    answers: [0, 1, 3],
    explain: "Tinggi badan, warna kulit, dan bentuk rambut adalah ciri fisik. Suka menolong adalah ciri nonfisik."
  },
  {
    tag: "Ciri Fisik dan Nonfisik", type: "mcqm",
    text: "Pilih semua yang termasuk ciri-ciri nonfisik seseorang.",
    options: ["Rajin", "Rambut lurus", "Suka membaca", "Sabar"],
    answers: [0, 2, 3],
    explain: "Rajin, suka membaca, dan sabar adalah ciri nonfisik. Rambut lurus adalah ciri fisik."
  },
  {
    tag: "Ciri Fisik dan Nonfisik", type: "text",
    text: "Bentuk hidung dan warna kulit termasuk ciri-ciri ...",
    answers: ["fisik"],
    explain: "Ciri yang bisa dilihat dari tubuh disebut ciri fisik."
  },
  {
    tag: "Ciri Fisik dan Nonfisik", type: "text",
    text: "Sifat rajin dan jujur termasuk ciri-ciri ...",
    answers: ["nonfisik", "non fisik"],
    explain: "Sifat seperti rajin dan jujur adalah ciri nonfisik."
  },
  {
    tag: "Ciri Fisik dan Nonfisik", type: "essay",
    text: "Tuliskan masing-masing dua contoh ciri fisik dan ciri nonfisik!",
    kunci: [["rambut", "kulit", "tinggi", "hidung", "mata", "badan", "wajah", "pendek", "gemuk", "kurus"], ["jujur", "rajin", "sabar", "menolong", "membaca", "ramah", "pemalu", "periang", "baik hati", "sopan", "pemberani"]],
    model: "Fisik: rambut lurus dan kulit sawo matang. Nonfisik: jujur dan sabar.",
    explain: "Ciri fisik: rambut, kulit, tinggi badan, bentuk hidung. Ciri nonfisik: jujur, rajin, sabar, suka menolong."
  },
  {
    tag: "Ciri Fisik dan Nonfisik", type: "essay",
    text: "Apa perbedaan ciri fisik dan ciri nonfisik?",
    kunci: [["dilihat", "terlihat", "tubuh", "badan"], ["sifat", "kebiasaan", "perilaku", "watak"]],
    model: "Ciri fisik adalah ciri tubuh yang bisa dilihat, sedangkan ciri nonfisik adalah sifat atau kebiasaan seseorang.",
    explain: "Ciri fisik bisa dilihat dari tubuh. Ciri nonfisik adalah sifat atau kebiasaan."
  },

  /* =========================================================
     12. ATURAN RUMAH DAN SEKOLAH
     ========================================================= */
  {
    tag: "Aturan Rumah dan Sekolah", type: "mcq",
    text: "Contoh aturan di rumah adalah ...",
    options: ["Merapikan tempat tidur setelah bangun", "Memakai seragam sekolah", "Mengikuti upacara bendera", "Piket kelas"], answer: 0,
    explain: "Merapikan tempat tidur adalah aturan di rumah. Seragam, upacara, dan piket kelas adalah aturan di sekolah."
  },
  {
    tag: "Aturan Rumah dan Sekolah", type: "mcq",
    text: "Contoh aturan di sekolah adalah ...",
    options: ["Datang ke sekolah tepat waktu", "Tidur siang", "Membantu ibu memasak", "Merapikan kamar tidur"], answer: 0,
    explain: "Datang tepat waktu adalah aturan di sekolah."
  },
  {
    tag: "Aturan Rumah dan Sekolah", type: "mcq",
    text: "Setelah bermain, Rina harus ...",
    options: ["Merapikan mainannya kembali", "Membiarkan mainan berserakan", "Menyuruh adik merapikan", "Membuang mainannya"], answer: 0,
    explain: "Aturan di rumah: setelah bermain, mainan dirapikan kembali."
  },
  {
    tag: "Aturan Rumah dan Sekolah", type: "mcq",
    text: "Saat guru menjelaskan pelajaran, kita harus ...",
    options: ["Mendengarkan dengan baik", "Mengobrol dengan teman", "Bermain di kelas", "Tidur di meja"], answer: 0,
    explain: "Aturan di kelas: mendengarkan guru dengan baik saat menjelaskan."
  },
  {
    tag: "Aturan Rumah dan Sekolah", type: "mcq",
    text: "Sampah bekas jajan sebaiknya ...",
    options: ["Dibuang ke tempat sampah", "Dibuang di laci meja", "Dibuang di halaman", "Dibuang ke selokan"], answer: 0,
    explain: "Aturan di rumah dan sekolah: buang sampah pada tempatnya."
  },
  {
    tag: "Aturan Rumah dan Sekolah", type: "mcq",
    text: "Sebelum berangkat sekolah, Andi berpamitan kepada orang tua. Andi melaksanakan aturan di ...",
    options: ["Rumah", "Sekolah", "Jalan", "Pasar"], answer: 0,
    explain: "Berpamitan kepada orang tua sebelum pergi adalah aturan di rumah."
  },
  {
    tag: "Aturan Rumah dan Sekolah", type: "mcq",
    text: "Dodi mendapat jadwal piket hari Selasa. Pada hari itu Dodi harus ...",
    options: ["Membersihkan kelas bersama teman piket", "Pulang lebih cepat", "Bermain di halaman", "Menyuruh teman lain"], answer: 0,
    explain: "Melaksanakan piket kelas sesuai jadwal adalah aturan di sekolah."
  },
  {
    tag: "Aturan Rumah dan Sekolah", type: "mcqm",
    text: "Pilih semua contoh aturan di rumah.",
    options: ["Bangun pagi", "Merapikan tempat tidur", "Meletakkan sepatu di rak", "Memakai seragam sekolah"],
    answers: [0, 1, 2],
    explain: "Bangun pagi, merapikan tempat tidur, dan meletakkan sepatu di rak adalah aturan di rumah. Memakai seragam adalah aturan di sekolah."
  },
  {
    tag: "Aturan Rumah dan Sekolah", type: "mcqm",
    text: "Pilih semua contoh aturan di sekolah.",
    options: ["Memakai seragam yang rapi", "Tidak menyontek saat ulangan", "Melaksanakan piket kelas", "Membantu ibu mencuci piring"],
    answers: [0, 1, 2],
    explain: "Seragam rapi, tidak menyontek, dan piket kelas adalah aturan di sekolah. Membantu ibu mencuci piring dilakukan di rumah."
  },
  {
    tag: "Aturan Rumah dan Sekolah", type: "text",
    text: "Kegiatan membersihkan kelas secara bergiliran disebut ...",
    answers: ["piket", "piket kelas"],
    explain: "Membersihkan kelas secara bergiliran disebut piket kelas."
  },
  {
    tag: "Aturan Rumah dan Sekolah", type: "essay",
    text: "Sebutkan dua contoh aturan di rumah!",
    kunci: [["bangun pagi"], ["merapikan", "rapikan", "membereskan"], ["belajar"], ["tidur"], ["sampah"], ["mandi", "gosok gigi", "sikat gigi"], ["pamit"], ["membantu", "menolong"], ["makan"], ["salat", "sholat", "berdoa"]], min: 2,
    model: "Bangun pagi, merapikan tempat tidur, dan belajar setiap malam.",
    explain: "Contoh aturan di rumah: bangun pagi, merapikan tempat tidur, belajar, membuang sampah pada tempatnya, dan berpamitan sebelum pergi."
  },
  {
    tag: "Aturan Rumah dan Sekolah", type: "essay",
    text: "Sebutkan dua contoh aturan di sekolah!",
    kunci: [["tepat waktu", "tidak terlambat"], ["seragam"], ["piket"], ["sampah"], ["menyontek", "mencontek"], ["mendengarkan guru", "memperhatikan guru", "mendengarkan"], ["upacara"], ["berdoa"]], min: 2,
    model: "Datang tepat waktu, memakai seragam, dan melaksanakan piket kelas.",
    explain: "Contoh aturan di sekolah: datang tepat waktu, memakai seragam, piket kelas, tidak menyontek, dan mendengarkan guru."
  },

  /* =========================================================
     13. MANFAAT ATURAN
     ========================================================= */
  {
    tag: "Manfaat Aturan", type: "mcq",
    text: "Manfaat menaati aturan di rumah adalah ...",
    options: ["Rumah menjadi rapi dan nyaman", "Rumah menjadi berantakan", "Keluarga sering bertengkar", "Kita sering terlambat"], answer: 0,
    explain: "Menaati aturan di rumah membuat rumah rapi, nyaman, dan keluarga hidup rukun."
  },
  {
    tag: "Manfaat Aturan", type: "mcq",
    text: "Manfaat menaati aturan di sekolah adalah ...",
    options: ["Kegiatan belajar menjadi tertib dan lancar", "Kelas menjadi gaduh", "Banyak siswa terlambat", "Kelas menjadi kotor"], answer: 0,
    explain: "Menaati aturan sekolah membuat kegiatan belajar tertib, aman, dan lancar."
  },
  {
    tag: "Manfaat Aturan", type: "mcq",
    text: "Akibat jika kita tidak menaati aturan adalah ...",
    options: ["Mendapat hukuman dan merugikan diri sendiri", "Mendapat hadiah", "Disayang semua orang", "Menjadi juara kelas"], answer: 0,
    explain: "Melanggar aturan bisa mendapat hukuman (sanksi) dan merugikan diri sendiri serta orang lain."
  },
  {
    tag: "Manfaat Aturan", type: "mcq",
    text: "Rudi selalu bangun pagi sesuai aturan di rumah. Akibatnya Rudi ...",
    options: ["Tidak terlambat ke sekolah", "Sering terlambat", "Dimarahi guru", "Ketinggalan pelajaran"], answer: 0,
    explain: "Bangun pagi membuat Rudi tidak terlambat ke sekolah."
  },
  {
    tag: "Manfaat Aturan", type: "mcq",
    text: "Jika semua siswa membuang sampah pada tempatnya, sekolah akan menjadi ...",
    options: ["Bersih dan sehat", "Kotor dan bau", "Banyak nyamuk", "Berantakan"], answer: 0,
    explain: "Membuang sampah pada tempatnya membuat sekolah bersih dan sehat."
  },
  {
    tag: "Manfaat Aturan", type: "mcq",
    text: "Sikap selalu menaati aturan disebut ...",
    options: ["Disiplin", "Malas", "Ceroboh", "Sombong"], answer: 0,
    explain: "Orang yang selalu menaati aturan disebut disiplin."
  },
  {
    tag: "Manfaat Aturan", type: "mcq",
    text: "Banu sering terlambat masuk kelas. Akibatnya Banu ...",
    options: ["Ketinggalan pelajaran", "Menjadi juara kelas", "Mendapat pujian guru", "Lebih pintar"], answer: 0,
    explain: "Terlambat masuk kelas membuat Banu ketinggalan pelajaran. Karena itu kita perlu menaati aturan datang tepat waktu."
  },
  {
    tag: "Manfaat Aturan", type: "mcqm",
    text: "Pilih semua manfaat menaati aturan.",
    options: ["Hidup menjadi tertib", "Merasa aman dan nyaman", "Belajar menjadi disiplin", "Sering mendapat hukuman"],
    answers: [0, 1, 2],
    explain: "Menaati aturan membuat hidup tertib, aman, nyaman, dan disiplin. Justru melanggar aturan yang membuat kita dihukum."
  },
  {
    tag: "Manfaat Aturan", type: "text",
    text: "Anak yang selalu menaati aturan disebut anak yang ...",
    answers: ["disiplin", "tertib", "patuh", "taat"],
    explain: "Anak yang selalu menaati aturan disebut anak yang disiplin."
  },
  {
    tag: "Manfaat Aturan", type: "essay",
    text: "Apa manfaat menaati aturan di sekolah? Sebutkan dua!",
    kunci: [["tertib", "teratur"], ["aman"], ["nyaman"], ["disiplin"], ["bersih", "sehat"], ["lancar", "tidak terlambat"], ["rukun"], ["hukuman", "dihukum", "sanksi"], ["pintar", "pandai"]], min: 2,
    model: "Kegiatan belajar menjadi tertib, aman, dan nyaman, serta kita menjadi disiplin.",
    explain: "Manfaat menaati aturan sekolah: tertib, aman, nyaman, bersih, dan kita menjadi disiplin."
  },
  {
    tag: "Manfaat Aturan", type: "essay",
    text: "Apa yang terjadi jika kita tidak menaati aturan di rumah?",
    kunci: [["hukuman", "dihukum", "sanksi", "dimarahi", "ditegur"], ["berantakan", "kotor", "rugi", "terlambat", "bertengkar", "sakit", "tidak nyaman", "tidak rapi", "kacau"]], min: 1,
    model: "Rumah menjadi berantakan dan kita bisa dimarahi atau ditegur orang tua.",
    explain: "Jika tidak menaati aturan, rumah bisa berantakan, kita bisa terlambat atau sakit, dan bisa mendapat teguran atau hukuman."
  }
];
