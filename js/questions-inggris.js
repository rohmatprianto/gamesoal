/* ============================================================
   BANK SOAL — BAHASA INGGRIS, Kelas 2 SD
   Mengikuti kisi-kisi 5 bab dan buku paket Unit 1–5:

   Bab 1  Greeting and Self Introduction   (Unit 1 Good Morning!)
   Bab 2  Classroom Commands               (Unit 2 Close The Door)
   Bab 3  Family Members & Possessive      (Unit 3 The Bike Is Mine)
   Bab 4  Clothes                          (Unit 4 Are You Wearing A New Jacket?)
   Bab 5  Bathroom & Living Room, in/on/under (Unit 5 Where's The Shower?)

   Gambar soal ada di img/en: sebagian besar Twemoji (CC-BY 4.0,
   https://github.com/jdecked/twemoji), sisanya digambar sendiri
   untuk benda yang tidak punya emoji (belt, sweater, towel, sink,
   mat, fan, table, board, bookcase, cupboard, armchair, rug, ...).

   Isian dibandingkan tanpa membedakan huruf besar-kecil, spasi,
   dan tanda baca. Tingkat soal:
   - easy   : mengenal kosakata dari gambar dan arti kata
   - normal : memilih kalimat yang tepat, menjodohkan, bacaan pendek
   - hard   : menyusun kalimat, menulis kata, menjawab dengan kalimat
   ============================================================ */

const P = (n) => `<img class="pic" src="img/en/${n}.svg" alt="" draggable="false">`;
const gbr = (...items) => ({ kind: "pics", items });
const letak = (benda, pos, tempat) => ({ kind: "prep", benda, pos, tempat });

/* "What is this?" + gambar, jawaban benar ditulis pertama */
function tebakGambar(tag, level, n, kata, salah, arti, banyak) {
  return {
    tag, level, type: "mcq", grid: true,
    text: banyak ? "What are these?" : "What is this?",
    visual: gbr(n),
    options: [kata, ...salah], answer: 0,
    explain: `${kata[0].toUpperCase() + kata.slice(1)} artinya ${arti}.`
  };
}

/* menulis nama benda pada gambar */
function tulisGambar(tag, n, kata, arti, lain = []) {
  return {
    tag, level: "hard", type: "text",
    text: "Tulis nama benda ini dalam bahasa Inggris.",
    visual: gbr(n),
    answers: [kata, ...lain],
    explain: `${kata[0].toUpperCase() + kata.slice(1)} artinya ${arti}.`
  };
}

/* ============================================================
   BAB 1 — GREETING AND SELF INTRODUCTION
   ============================================================ */
const MATERI_INGGRIS1 = [
  { ico: "👋", nm: "Greeting", ds: "Good morning, good afternoon, good night, goodbye, see you later!" },
  { ico: "📛", nm: "Name & Spell", ds: "What is your name? My name is ... · How do you spell your name? L-U-C-Y" },
  { ico: "🎂", nm: "Age", ds: "How old are you? / What is your age? I am seven years old." },
  { ico: "🏠", nm: "Where Do You Live?", ds: "Where do you live? I live at/on Green Street. house, apartment, street, road" }
];

const BACAAN_GREETINGS = {
  kind: "story",
  title: "Friendly Greetings",
  lines: [
    "In my apartment, I get out of bed.",
    "I say, \"Good morning\" to mom and dad.",
    "\"See you after school!\" So please don't be sad.",
    "What is your full name? I ask my friend Pete.",
    "It's P-E-T-E W-H-I-T-E, he spells.",
    "Our feet run on the street."
  ]
};

const KARTU_LUCY = {
  kind: "story",
  title: "NEW STUDENT",
  lines: ["Full name: <b>Lucy Jones</b>", "Lives at: <b>15 Green Street</b>", "Age: <b>7</b>"]
};

const DIALOG_BIMA = {
  kind: "story",
  title: "Perkenalan",
  lines: [
    "<b>Teacher:</b> Good morning! What is your name?",
    "<b>Boy:</b> My name is Bima.",
    "<b>Teacher:</b> How old are you?",
    "<b>Boy:</b> I am eight years old.",
    "<b>Teacher:</b> Where do you live?",
    "<b>Boy:</b> I live at Jalan Anggrek."
  ]
};

const SOAL_INGGRIS1 = [
  /* ---------- Greeting ---------- */
  {
    tag: "Greeting", level: "easy", type: "mcq", grid: true,
    text: "Matahari baru terbit. Kita menyapa ayah dan ibu dengan ...",
    visual: gbr("sunrise"),
    options: ["Good morning!", "Good night!", "Goodbye!", "Good afternoon!"], answer: 0,
    explain: "Good morning = selamat pagi, diucapkan pada pagi hari."
  },
  {
    tag: "Greeting", level: "easy", type: "mcq", grid: true,
    text: "Sudah malam dan waktunya tidur. Kita berkata ...",
    visual: gbr("moon"),
    options: ["Good night!", "Good morning!", "Good afternoon!", "Hello!"], answer: 0,
    explain: "Good night = selamat malam, diucapkan saat malam atau mau tidur."
  },
  {
    tag: "Greeting", level: "easy", type: "mcq", grid: true,
    text: "Siang hari pulang sekolah, kita menyapa ibu dengan ...",
    visual: gbr("afternoon"),
    options: ["Good afternoon!", "Good night!", "Good morning!", "Thank you!"], answer: 0,
    explain: "Good afternoon = selamat siang/sore."
  },
  {
    tag: "Greeting", level: "easy", type: "mcq", grid: true,
    text: "Anak itu melambaikan tangan saat berpisah dengan temannya. Ia berkata ...",
    visual: gbr("wave"),
    options: ["Goodbye!", "Good morning!", "Sit down!", "Thank you!"], answer: 0,
    explain: "Goodbye = selamat tinggal, diucapkan saat berpisah."
  },
  {
    tag: "Greeting", level: "easy", type: "mcq", grid: true,
    text: "\"See you later!\" artinya ...",
    options: ["Sampai jumpa nanti!", "Selamat pagi!", "Siapa namamu?", "Terima kasih!"], answer: 0,
    explain: "See you later = sampai jumpa nanti. Later = nanti."
  },
  {
    tag: "Greeting", level: "easy", type: "match",
    text: "Jodohkan sapaan dengan artinya.",
    pairs: [
      { a: "Good morning", b: "Selamat pagi" },
      { a: "Good afternoon", b: "Selamat siang" },
      { a: "Good night", b: "Selamat malam" },
      { a: "Goodbye", b: "Selamat tinggal" }
    ],
    explain: "Good morning pagi, good afternoon siang, good night malam, goodbye saat berpisah."
  },
  {
    tag: "Greeting", level: "normal", type: "match",
    text: "Jodohkan gambar dengan sapaannya.",
    pairs: [
      { a: P("sunrise"), b: "Good morning!" },
      { a: P("afternoon"), b: "Good afternoon!" },
      { a: P("moon"), b: "Good night!" }
    ],
    explain: "Pagi: good morning. Siang: good afternoon. Malam: good night."
  },
  {
    tag: "Greeting", level: "normal", type: "mcq",
    text: "Hari ini Selasa 17, besok Rabu 18. \"Tomorrow\" artinya ...",
    visual: gbr("calendar"),
    options: ["Besok", "Hari ini", "Nanti", "Sekarang"], answer: 0,
    explain: "Today = hari ini, tomorrow = besok, later = nanti, now = sekarang."
  },
  {
    tag: "Greeting", level: "normal", type: "mcq",
    text: "Lengkapi: \"Goodbye! See you ...!\" (sampai jumpa besok)",
    options: ["tomorrow", "today", "morning", "name"], answer: 0,
    explain: "See you tomorrow = sampai jumpa besok."
  },
  {
    tag: "Greeting", level: "normal", type: "mcq",
    text: "Bacalah, lalu jawab: Siapa yang disapa \"Good morning\"?",
    visual: BACAAN_GREETINGS,
    options: ["Mom and dad", "Pete", "The teacher", "Lucy"], answer: 0,
    explain: "I say, \"Good morning\" to mom and dad."
  },
  {
    tag: "Greeting", level: "hard", type: "mcq",
    text: "Bacalah, lalu jawab: Do I live in a house or an apartment?",
    visual: BACAAN_GREETINGS,
    options: ["I live in an apartment.", "I live in a house.", "I live in a school.", "I live on the bus."], answer: 0,
    explain: "Kalimat pertama: In my apartment, I get out of bed."
  },
  {
    tag: "Greeting", level: "hard", type: "mcq",
    text: "Bacalah, lalu jawab: Do we ride bikes or run to school?",
    visual: BACAAN_GREETINGS,
    options: ["We run to school.", "We ride bikes to school.", "We go by car.", "We walk to the park."], answer: 0,
    explain: "Our feet run on the street = kami berlari ke sekolah."
  },
  {
    tag: "Greeting", level: "hard", type: "text",
    text: "Lengkapi: \"See you ...!\" (sampai jumpa nanti)",
    answers: ["later"],
    explain: "See you later = sampai jumpa nanti."
  },
  {
    tag: "Greeting", level: "hard", type: "text",
    text: "Lengkapi: \"Good ..., Mom!\" (diucapkan siang hari)",
    visual: gbr("afternoon"),
    answers: ["afternoon"],
    explain: "Good afternoon = selamat siang."
  },

  /* ---------- Name & spell ---------- */
  {
    tag: "Name & Spell", level: "easy", type: "mcq",
    text: "\"What is your name?\" artinya ...",
    options: ["Siapa namamu?", "Berapa umurmu?", "Di mana kamu tinggal?", "Apa kabar?"], answer: 0,
    explain: "What is your name? = siapa namamu? Dijawab: My name is ..."
  },
  {
    tag: "Name & Spell", level: "easy", type: "mcq",
    text: "\"What is your name?\" Jawaban yang tepat adalah ...",
    options: ["My name is Dina.", "I am seven years old.", "I live at Jalan Melati.", "Good night."], answer: 0,
    explain: "Pertanyaan nama dijawab dengan My name is ... (nama saya ...)."
  },
  {
    tag: "Name & Spell", level: "normal", type: "mcq",
    text: "\"How do you spell your name?\" Jawaban yang tepat adalah ...",
    options: ["B-I-L-L.", "My name is Bill.", "I am seven years old.", "Good morning!"], answer: 0,
    explain: "Spell = mengeja. Nama dieja huruf demi huruf: B-I-L-L."
  },
  {
    tag: "Name & Spell", level: "normal", type: "mcq",
    text: "\"What is your full name?\" Jawaban yang tepat adalah ...",
    options: ["My full name is Eva Smith.", "E-V-A.", "I live on Grace Street.", "I am eight years old."], answer: 0,
    explain: "Full name = nama lengkap. My full name is Eva Smith."
  },
  {
    tag: "Name & Spell", level: "normal", type: "mcq",
    text: "Lihat kartu murid baru. What is her full name?",
    visual: KARTU_LUCY,
    options: ["Lucy Jones", "Green Street", "Seven", "Pete White"], answer: 0,
    explain: "Full name: Lucy Jones."
  },
  {
    tag: "Name & Spell", level: "normal", type: "mcq",
    text: "Lengkapi dialog. A: \"What is your ...?\" B: \"My name is Sari.\"",
    options: ["name", "age", "house", "street"], answer: 0,
    explain: "What is your name? My name is Sari."
  },
  {
    tag: "Name & Spell", level: "hard", type: "mcq",
    text: "Bacalah, lalu jawab: What is Pete's full name?",
    visual: BACAAN_GREETINGS,
    options: ["Pete White", "Pete Jones", "Lucy White", "Pete Smith"], answer: 0,
    explain: "It's P-E-T-E W-H-I-T-E = Pete White."
  },
  {
    tag: "Name & Spell", level: "hard", type: "order",
    text: "Susun menjadi kalimat tanya yang benar.",
    note: "Ketuk kata berurutan dari awal kalimat",
    items: ["What", "is", "your", "name?"],
    answer: ["What", "is", "your", "name?"],
    explain: "What is your name? = Siapa namamu?"
  },
  {
    tag: "Name & Spell", level: "hard", type: "order",
    text: "Susun menjadi kalimat yang benar.",
    note: "Ketuk kata berurutan dari awal kalimat",
    items: ["My", "name", "is", "Raka."],
    answer: ["My", "name", "is", "Raka."],
    explain: "My name is Raka. = Nama saya Raka."
  },
  {
    tag: "Name & Spell", level: "hard", type: "text",
    text: "Lengkapi: \"My ... is Raka.\"",
    answers: ["name"],
    explain: "My name is Raka. = Nama saya Raka."
  },
  {
    tag: "Name & Spell", level: "hard", type: "essay",
    text: "Jawab dalam bahasa Inggris: \"What is your name?\"",
    kunci: [["my name is", "my name's", "i am", "i'm"]],
    model: "My name is Dina.",
    explain: "Jawab dengan My name is ... lalu sebutkan namamu."
  },

  /* ---------- Age ---------- */
  {
    tag: "Age", level: "easy", type: "mcq",
    text: "\"How old are you?\" artinya ...",
    options: ["Berapa umurmu?", "Siapa namamu?", "Di mana kamu tinggal?", "Apa kabar?"], answer: 0,
    explain: "How old are you? = berapa umurmu? Dijawab: I am ... years old."
  },
  {
    tag: "Age", level: "easy", type: "mcq",
    text: "\"How old are you?\" Jawaban yang tepat adalah ...",
    options: ["I am eight years old.", "My name is Raka.", "I live in Bogor.", "Good morning!"], answer: 0,
    explain: "Pertanyaan umur dijawab I am ... years old."
  },
  {
    tag: "Age", level: "easy", type: "mcq", grid: true,
    text: "Umur Raka tujuh tahun. Raka berkata: \"I am ... years old.\"",
    options: ["seven", "eight", "six", "ten"], answer: 0,
    explain: "Seven = tujuh. I am seven years old."
  },
  {
    tag: "Age", level: "normal", type: "mcq",
    text: "\"What is your age?\" artinya sama dengan ...",
    options: ["How old are you?", "What is your name?", "Where do you live?", "How do you spell your name?"], answer: 0,
    explain: "Age = umur. What is your age? sama dengan How old are you?"
  },
  {
    tag: "Age", level: "normal", type: "mcq",
    text: "Pertanyaan yang tepat untuk jawaban \"I am nine years old.\" adalah ...",
    options: ["How old are you?", "What is your name?", "Where do you live?", "How are you?"], answer: 0,
    explain: "I am nine years old menjawab pertanyaan umur: How old are you?"
  },
  {
    tag: "Age", level: "normal", type: "mcq",
    text: "Bacalah dialog. How old is Bima?",
    visual: DIALOG_BIMA,
    options: ["Eight years old", "Seven years old", "Nine years old", "Ten years old"], answer: 0,
    explain: "Bima berkata: I am eight years old."
  },
  {
    tag: "Age", level: "normal", type: "mcq",
    text: "Lengkapi dialog. A: \"How ... are you?\" B: \"I am seven years old.\"",
    options: ["old", "name", "live", "where"], answer: 0,
    explain: "How old are you? = berapa umurmu?"
  },
  {
    tag: "Age", level: "hard", type: "order",
    text: "Susun menjadi kalimat yang benar.",
    note: "Ketuk kata berurutan dari awal kalimat",
    items: ["I", "am", "seven", "years", "old."],
    answer: ["I", "am", "seven", "years", "old."],
    explain: "I am seven years old. = Umur saya tujuh tahun."
  },
  {
    tag: "Age", level: "hard", type: "order",
    text: "Susun menjadi kalimat tanya yang benar.",
    note: "Ketuk kata berurutan dari awal kalimat",
    items: ["How", "old", "are", "you?"],
    answer: ["How", "old", "are", "you?"],
    explain: "How old are you? = Berapa umurmu?"
  },
  {
    tag: "Age", level: "hard", type: "text",
    text: "Lengkapi: \"I am eight years ...\"",
    answers: ["old"],
    explain: "I am eight years old. = Umur saya delapan tahun."
  },
  {
    tag: "Age", level: "hard", type: "text",
    text: "Tulis angka 8 dalam bahasa Inggris: \"I am ... years old.\"",
    answers: ["eight"],
    explain: "8 = eight. I am eight years old."
  },

  /* ---------- Where do you live? ---------- */
  {
    tag: "Where Do You Live?", level: "easy", type: "mcq",
    text: "\"Where do you live?\" artinya ...",
    options: ["Di mana kamu tinggal?", "Berapa umurmu?", "Siapa namamu?", "Kamu mau ke mana?"], answer: 0,
    explain: "Where do you live? = di mana kamu tinggal?"
  },
  tebakGambar("Where Do You Live?", "easy", "house", "house", ["apartment", "school", "street"], "rumah"),
  tebakGambar("Where Do You Live?", "easy", "apartment", "apartment", ["house", "road", "playground"], "apartemen"),
  {
    tag: "Where Do You Live?", level: "normal", type: "mcq",
    text: "\"Where do you live?\" Jawaban yang tepat adalah ...",
    options: ["I live on Brown Road.", "I am seven years old.", "My name is Sari.", "Good afternoon!"], answer: 0,
    explain: "Pertanyaan tempat tinggal dijawab I live at/on ... (Saya tinggal di ...)."
  },
  {
    tag: "Where Do You Live?", level: "normal", type: "mcq",
    text: "Lihat kartu murid baru. Where does Lucy live?",
    visual: KARTU_LUCY,
    options: ["15 Green Street", "Lucy Jones", "Seven", "Brown Road"], answer: 0,
    explain: "Lives at: 15 Green Street."
  },
  {
    tag: "Where Do You Live?", level: "normal", type: "mcq",
    text: "Bacalah dialog. Where does Bima live?",
    visual: DIALOG_BIMA,
    options: ["Jalan Anggrek", "Jalan Mawar", "Green Street", "Brown Road"], answer: 0,
    explain: "Bima berkata: I live at Jalan Anggrek."
  },
  {
    tag: "Where Do You Live?", level: "normal", type: "mcq",
    text: "\"The playground is near my house.\" Kata \"near\" artinya ...",
    visual: gbr("playground", "house"),
    options: ["Dekat", "Jauh dari", "Di dalam", "Di bawah"], answer: 0,
    explain: "Near = dekat, far from = jauh dari."
  },
  {
    tag: "Where Do You Live?", level: "normal", type: "mcqm",
    text: "Pilih SEMUA kalimat untuk memperkenalkan diri. (boleh lebih dari satu)",
    options: ["My name is Ani.", "I am seven years old.", "I live at Jalan Melati.", "Close the door, please!"],
    answers: [0, 1, 2],
    explain: "Memperkenalkan diri: nama, umur, dan tempat tinggal."
  },
  {
    tag: "Where Do You Live?", level: "normal", type: "mcqm",
    text: "Pilih SEMUA pertanyaan perkenalan. (boleh lebih dari satu)",
    options: ["What is your name?", "How old are you?", "Where do you live?", "Is he wearing a cap?"],
    answers: [0, 1, 2],
    explain: "What is your name?, How old are you?, dan Where do you live? adalah pertanyaan perkenalan."
  },
  {
    tag: "Where Do You Live?", level: "normal", type: "match",
    text: "Jodohkan pertanyaan dengan jawabannya.",
    pairs: [
      { a: "What is your name?", b: "My name is Raka." },
      { a: "How old are you?", b: "I am eight years old." },
      { a: "Where do you live?", b: "I live at Jalan Kenanga." }
    ],
    explain: "Nama: My name is ... Umur: I am ... years old. Tempat tinggal: I live at ..."
  },
  {
    tag: "Where Do You Live?", level: "hard", type: "order",
    text: "Susun menjadi kalimat tanya yang benar.",
    note: "Ketuk kata berurutan dari awal kalimat",
    items: ["Where", "do", "you", "live?"],
    answer: ["Where", "do", "you", "live?"],
    explain: "Where do you live? = Di mana kamu tinggal?"
  },
  {
    tag: "Where Do You Live?", level: "hard", type: "order",
    text: "Susun menjadi kalimat yang benar.",
    note: "Ketuk kata berurutan dari awal kalimat",
    items: ["I", "live", "on", "Green", "Street."],
    answer: ["I", "live", "on", "Green", "Street."],
    explain: "I live on Green Street. = Saya tinggal di Jalan Green."
  },
  {
    tag: "Where Do You Live?", level: "hard", type: "text",
    text: "Lengkapi: \"Where do you ...?\" (di mana kamu tinggal?)",
    answers: ["live"],
    explain: "Where do you live? = Di mana kamu tinggal?"
  },
  {
    tag: "Where Do You Live?", level: "hard", type: "essay",
    text: "Perkenalkan dirimu dalam bahasa Inggris: tulis nama dan umurmu.",
    kunci: [["name", "i am", "i'm"], ["years old", "year old"]],
    model: "My name is Dina. I am seven years old.",
    explain: "Nama: My name is ... Umur: I am ... years old."
  }
];

/* ============================================================
   BAB 2 — CLASSROOM COMMANDS
   ============================================================ */
const MATERI_INGGRIS2 = [
  { ico: "🗣️", nm: "Command Words", ds: "open, close, sit down, stand up, write, read, put, look at" },
  { ico: "🏫", nm: "Classroom Things", ds: "classroom, door, window, board, bookcase, wall, floor, page" },
  { ico: "🖼️", nm: "Sentence from Picture", ds: "Close the door, please! Open your books to page 12." },
  { ico: "📖", nm: "Things in the Classroom", ds: "Bacaan: Miss Williams, Tim, dan Amy di kelas" }
];

const BACAAN_KELAS = {
  kind: "story",
  title: "Things In The Classroom",
  lines: [
    "<b>Teacher:</b> Good morning students! Put your school bag on your chair and get your books. Tim, close the door. Amy, open the window.",
    "<b>Tim:</b> Yes, Miss Williams.",
    "<b>Amy:</b> Please help me, David!",
    "<b>Teacher:</b> Thank you, please sit down now."
  ]
};

const SOAL_INGGRIS2 = [
  /* ---------- Command words ---------- */
  {
    tag: "Command Words", level: "easy", type: "mcq", grid: true,
    text: "Perintah yang sesuai dengan gambar adalah ...",
    visual: gbr("sit"),
    options: ["Sit down!", "Stand up!", "Write!", "Open!"], answer: 0,
    explain: "Sit down = duduk."
  },
  {
    tag: "Command Words", level: "easy", type: "mcq", grid: true,
    text: "Perintah yang sesuai dengan gambar adalah ...",
    visual: gbr("stand"),
    options: ["Stand up!", "Sit down!", "Read!", "Close!"], answer: 0,
    explain: "Stand up = berdiri."
  },
  {
    tag: "Command Words", level: "easy", type: "mcq", grid: true,
    text: "Perintah yang sesuai dengan gambar adalah ...",
    visual: gbr("write"),
    options: ["Write!", "Read!", "Sit down!", "Stand up!"], answer: 0,
    explain: "Write = menulis."
  },
  {
    tag: "Command Words", level: "easy", type: "mcq", grid: true,
    text: "\"... your book!\" Buku pada gambar sedang dibuka.",
    visual: gbr("book-open"),
    options: ["Open", "Close", "Sit", "Stand"], answer: 0,
    explain: "Open your book! = Bukalah bukumu!"
  },
  {
    tag: "Command Words", level: "easy", type: "mcq", grid: true,
    text: "\"... your book!\" Buku pada gambar sudah ditutup.",
    visual: gbr("book-closed"),
    options: ["Close", "Open", "Write", "Stand"], answer: 0,
    explain: "Close your book! = Tutuplah bukumu!"
  },
  {
    tag: "Command Words", level: "easy", type: "mcq", grid: true,
    text: "\"Sit down\" artinya ...",
    options: ["Duduk", "Berdiri", "Menulis", "Membaca"], answer: 0,
    explain: "Sit down = duduk, stand up = berdiri."
  },
  {
    tag: "Command Words", level: "easy", type: "mcq", grid: true,
    text: "\"Read\" artinya ...",
    options: ["Membaca", "Menulis", "Menutup", "Membuka"], answer: 0,
    explain: "Read = membaca, write = menulis."
  },
  {
    tag: "Command Words", level: "easy", type: "mcq", grid: true,
    text: "\"Put\" artinya ...",
    options: ["Letakkan", "Bukalah", "Tutuplah", "Bacalah"], answer: 0,
    explain: "Put = meletakkan/menaruh. Put the book in the bookcase."
  },
  {
    tag: "Command Words", level: "easy", type: "match",
    text: "Jodohkan gambar dengan perintahnya.",
    pairs: [
      { a: P("sit"), b: "Sit down" },
      { a: P("stand"), b: "Stand up" },
      { a: P("write"), b: "Write" },
      { a: P("book-open"), b: "Read" }
    ],
    explain: "Sit down duduk, stand up berdiri, write menulis, read membaca."
  },
  {
    tag: "Command Words", level: "easy", type: "match",
    text: "Jodohkan kata perintah dengan artinya.",
    pairs: [
      { a: "Open", b: "Buka" },
      { a: "Close", b: "Tutup" },
      { a: "Put", b: "Letakkan" },
      { a: "Look at", b: "Lihat" }
    ],
    explain: "Open buka, close tutup, put letakkan, look at lihatlah."
  },
  {
    tag: "Command Words", level: "normal", type: "mcq",
    text: "Lawan kata \"open\" adalah ...",
    options: ["close", "read", "put", "sit"], answer: 0,
    explain: "Open (buka) lawannya close (tutup)."
  },
  {
    tag: "Command Words", level: "normal", type: "mcq",
    text: "Lawan kata \"stand up\" adalah ...",
    options: ["sit down", "open", "write", "look at"], answer: 0,
    explain: "Stand up (berdiri) lawannya sit down (duduk)."
  },
  {
    tag: "Command Words", level: "normal", type: "mcqm",
    text: "Pilih SEMUA kata perintah di kelas. (boleh lebih dari satu)",
    options: ["open", "write", "sit down", "grandmother"],
    answers: [0, 1, 2],
    explain: "Open, write, dan sit down kata perintah. Grandmother artinya nenek."
  },
  {
    tag: "Command Words", level: "normal", type: "mcqm",
    text: "Pilih SEMUA kata perintah di kelas. (boleh lebih dari satu)",
    options: ["stand up", "read", "close", "sneakers"],
    answers: [0, 1, 2],
    explain: "Stand up, read, dan close kata perintah. Sneakers artinya sepatu kets."
  },
  {
    tag: "Command Words", level: "hard", type: "text",
    text: "Lengkapi: \"... up, please!\" (berdirilah)",
    visual: gbr("stand"),
    answers: ["stand"],
    explain: "Stand up, please! = Silakan berdiri!"
  },
  {
    tag: "Command Words", level: "hard", type: "text",
    text: "Lengkapi: \"Sit ..., please!\" (duduklah)",
    visual: gbr("sit"),
    answers: ["down"],
    explain: "Sit down, please! = Silakan duduk!"
  },
  {
    tag: "Command Words", level: "hard", type: "text",
    text: "Lengkapi: \"... your name on the board.\" (tulislah)",
    visual: gbr("write", "board"),
    answers: ["write"],
    explain: "Write your name on the board. = Tulis namamu di papan."
  },

  /* ---------- Classroom things ---------- */
  tebakGambar("Classroom Things", "easy", "door", "door", ["window", "board", "wall"], "pintu"),
  tebakGambar("Classroom Things", "easy", "window", "window", ["door", "bookcase", "floor"], "jendela"),
  tebakGambar("Classroom Things", "easy", "board", "board", ["door", "window", "bookcase"], "papan tulis"),
  tebakGambar("Classroom Things", "easy", "bookcase", "bookcase", ["board", "door", "chair"], "rak buku"),
  tebakGambar("Classroom Things", "normal", "chair", "chair", ["table", "door", "board"], "kursi"),
  {
    tag: "Classroom Things", level: "normal", type: "match",
    text: "Jodohkan gambar dengan namanya.",
    pairs: [
      { a: P("door"), b: "door" },
      { a: P("window"), b: "window" },
      { a: P("board"), b: "board" },
      { a: P("bookcase"), b: "bookcase" }
    ],
    explain: "Door pintu, window jendela, board papan tulis, bookcase rak buku."
  },
  {
    tag: "Classroom Things", level: "normal", type: "mcq",
    text: "\"Open your books to page 12.\" Kata \"page\" artinya ...",
    options: ["Halaman", "Pintu", "Papan", "Lantai"], answer: 0,
    explain: "Page = halaman. Open your books to page 12 = buka bukumu halaman 12."
  },
  {
    tag: "Classroom Things", level: "normal", type: "mcq",
    text: "\"Classroom\" artinya ...",
    options: ["Ruang kelas", "Kamar mandi", "Taman bermain", "Ruang tamu"], answer: 0,
    explain: "Classroom = ruang kelas, playground = taman bermain."
  },
  tulisGambar("Classroom Things", "door", "door", "pintu"),
  tulisGambar("Classroom Things", "window", "window", "jendela"),
  tulisGambar("Classroom Things", "board", "board", "papan tulis", ["blackboard", "whiteboard"]),

  /* ---------- Sentence from picture ---------- */
  {
    tag: "Sentence from Picture", level: "normal", type: "mcq",
    text: "Kalimat yang tepat untuk gambar ini adalah ...",
    visual: gbr("door"),
    options: ["Close the door, please!", "Sit the door, please!", "Write the door, please!", "Read the door, please!"], answer: 0,
    explain: "Close the door, please! = Tolong tutup pintunya!"
  },
  {
    tag: "Sentence from Picture", level: "normal", type: "mcq",
    text: "Kelas terasa panas. Guru ingin jendela dibuka. Guru berkata ...",
    visual: gbr("window"),
    options: ["Open the window, please!", "Close the window, please!", "Sit down, please!", "Read the window, please!"], answer: 0,
    explain: "Open the window, please! = Tolong buka jendelanya!"
  },
  {
    tag: "Sentence from Picture", level: "normal", type: "mcq",
    text: "Bu guru ingin kalian semua berdiri. Bu guru berkata ...",
    options: ["Stand up, please!", "Sit down, please!", "Close the door, please!", "Open your books!"], answer: 0,
    explain: "Stand up, please! = Silakan berdiri!"
  },
  {
    tag: "Sentence from Picture", level: "normal", type: "mcq",
    text: "Bu guru ingin kalian melihat ke papan tulis. Bu guru berkata ...",
    visual: gbr("board"),
    options: ["Look at the board, please!", "Put the board, please!", "Close the board, please!", "Sit the board, please!"], answer: 0,
    explain: "Look at the board, please! = Tolong lihat ke papan tulis!"
  },
  {
    tag: "Sentence from Picture", level: "normal", type: "mcq",
    text: "Guru ingin buku dikembalikan ke rak buku. Guru berkata ...",
    visual: gbr("books", "bookcase"),
    options: ["Put the book in the bookcase, please!", "Open the bookcase, please!", "Write the book, please!", "Stand up the book, please!"], answer: 0,
    explain: "Put the book in the bookcase, please! = Tolong letakkan buku di rak buku!"
  },
  {
    tag: "Sentence from Picture", level: "normal", type: "mcq",
    text: "\"Read the book, please!\" artinya ...",
    options: ["Tolong baca bukunya!", "Tolong tutup bukunya!", "Tolong tulis bukunya!", "Tolong letakkan bukunya!"], answer: 0,
    explain: "Read = membaca. Read the book, please! = Tolong baca bukunya!"
  },
  {
    tag: "Sentence from Picture", level: "normal", type: "match",
    text: "Jodohkan gambar dengan kalimat perintahnya.",
    pairs: [
      { a: P("door"), b: "Close the door, please!" },
      { a: P("window"), b: "Open the window, please!" },
      { a: P("board"), b: "Look at the board, please!" }
    ],
    explain: "Pintu ditutup, jendela dibuka, papan tulis dilihat."
  },
  {
    tag: "Sentence from Picture", level: "hard", type: "order",
    text: "Susun menjadi kalimat perintah yang benar.",
    note: "Ketuk kata berurutan dari awal kalimat",
    visual: gbr("door"),
    items: ["Close", "the", "door,", "please!"],
    answer: ["Close", "the", "door,", "please!"],
    explain: "Close the door, please! = Tolong tutup pintunya!"
  },
  {
    tag: "Sentence from Picture", level: "hard", type: "order",
    text: "Susun menjadi kalimat perintah yang benar.",
    note: "Ketuk kata berurutan dari awal kalimat",
    visual: gbr("window"),
    items: ["Open", "the", "window,", "please!"],
    answer: ["Open", "the", "window,", "please!"],
    explain: "Open the window, please! = Tolong buka jendelanya!"
  },
  {
    tag: "Sentence from Picture", level: "hard", type: "order",
    text: "Susun menjadi kalimat perintah yang benar.",
    note: "Ketuk kata berurutan dari awal kalimat",
    items: ["Open", "your", "books", "to", "page", "12."],
    answer: ["Open", "your", "books", "to", "page", "12."],
    explain: "Open your books to page 12. = Buka bukumu halaman 12."
  },
  {
    tag: "Sentence from Picture", level: "hard", type: "order",
    text: "Susun menjadi kalimat perintah yang benar.",
    note: "Ketuk kata berurutan dari awal kalimat",
    items: ["Put", "your", "bag", "on", "the", "chair."],
    answer: ["Put", "your", "bag", "on", "the", "chair."],
    explain: "Put your bag on the chair. = Letakkan tasmu di atas kursi."
  },
  {
    tag: "Sentence from Picture", level: "hard", type: "text",
    text: "Lengkapi kalimat untuk gambar: \"Close the ..., please!\"",
    visual: gbr("door"),
    answers: ["door"],
    explain: "Close the door, please! = Tolong tutup pintunya!"
  },
  {
    tag: "Sentence from Picture", level: "hard", type: "essay",
    text: "Tulis kalimat perintah bahasa Inggris untuk gambar ini.",
    visual: gbr("window"),
    kunci: [["open", "close"], ["window"]],
    model: "Open the window, please!",
    explain: "Open the window, please! atau Close the window, please!"
  },

  /* ---------- Reading ---------- */
  {
    tag: "Things in the Classroom", level: "normal", type: "mcq",
    text: "Bacalah. Who says \"Good morning students!\"?",
    visual: BACAAN_KELAS,
    options: ["The teacher", "Tim", "Amy", "David"], answer: 0,
    explain: "Teacher (Miss Williams) berkata: Good morning students!"
  },
  {
    tag: "Things in the Classroom", level: "normal", type: "mcq",
    text: "Bacalah. Who says \"Yes, Miss Williams.\"?",
    visual: BACAAN_KELAS,
    options: ["Tim", "The teacher", "Amy", "David"], answer: 0,
    explain: "Tim menjawab: Yes, Miss Williams."
  },
  {
    tag: "Things in the Classroom", level: "hard", type: "mcq",
    text: "Bacalah. Apa yang harus dilakukan Amy?",
    visual: BACAAN_KELAS,
    options: ["Open the window", "Close the door", "Sit on the floor", "Write on the board"], answer: 0,
    explain: "Amy, open the window. = Amy, buka jendelanya."
  },
  {
    tag: "Things in the Classroom", level: "hard", type: "mcq",
    text: "Bacalah. Di mana murid meletakkan tas sekolahnya?",
    visual: BACAAN_KELAS,
    options: ["On the chair", "In the bookcase", "On the board", "Under the door"], answer: 0,
    explain: "Put your school bag on your chair."
  },
  {
    tag: "Things in the Classroom", level: "hard", type: "mcq",
    text: "Bacalah. Who says \"Please help me, David!\"?",
    visual: BACAAN_KELAS,
    options: ["Amy", "Tim", "The teacher", "David"], answer: 0,
    explain: "Amy meminta tolong David: Please help me, David!"
  }
];

/* ============================================================
   BAB 3 — FAMILY MEMBERS & POSSESSIVE PRONOUN
   ============================================================ */
const MATERI_INGGRIS3 = [
  { ico: "👨‍👩‍👧", nm: "Family Members", ds: "grandfather, grandmother, grandparents, father, mother, parents, uncle, aunt, cousin, son, daughter" },
  { ico: "🔑", nm: "Possessive Pronoun", ds: "I–mine, you–yours, they–theirs, we–ours, he–his, she–hers, it–its" },
  { ico: "❓", nm: "Whose Is This?", ds: "Whose ball is that? That ball is mine. The books are theirs." },
  { ico: "📖", nm: "All Our Things", ds: "Bacaan: barang milik anggota keluarga" }
];

const BACAAN_BARANG = {
  kind: "story",
  title: "All Our Things!",
  lines: [
    "My cousin takes her pencil case to school.",
    "My uncle's son puts his toy fire truck in his toybox.",
    "My parents take their drink bottles to the park.",
    "My aunt rides her scooter to her apartment.",
    "My grandparents take our pet hamster to their house."
  ]
};

const KELUARGA_RAKA = {
  kind: "story",
  title: "Raka's Family",
  lines: [
    "Grandpa Hasan and Grandma Siti have two sons: <b>Pak Budi</b> and <b>Pak Doni</b>.",
    "Pak Budi is Raka's father. Bu Rina is Raka's mother.",
    "Pak Doni has a daughter. Her name is <b>Mia</b>."
  ]
};

const SOAL_INGGRIS3 = [
  /* ---------- Family members ---------- */
  tebakGambar("Family Members", "easy", "grandfather", "grandfather", ["father", "uncle", "son"], "kakek"),
  tebakGambar("Family Members", "easy", "grandmother", "grandmother", ["mother", "aunt", "daughter"], "nenek"),
  tebakGambar("Family Members", "easy", "father", "father", ["grandfather", "son", "cousin"], "ayah"),
  tebakGambar("Family Members", "easy", "mother", "mother", ["grandmother", "daughter", "uncle"], "ibu"),
  {
    tag: "Family Members", level: "easy", type: "mcq", grid: true,
    text: "Who are they?",
    visual: gbr("grandfather+grandmother"),
    options: ["grandparents", "parents", "cousins", "uncles"], answer: 0,
    explain: "Grandparents = kakek dan nenek."
  },
  {
    tag: "Family Members", level: "easy", type: "mcq", grid: true,
    text: "Who are they?",
    visual: gbr("father+mother"),
    options: ["parents", "grandparents", "cousins", "aunts"], answer: 0,
    explain: "Parents = orang tua (ayah dan ibu)."
  },
  {
    tag: "Family Members", level: "easy", type: "mcq", grid: true,
    text: "\"Uncle\" artinya ...",
    options: ["Paman", "Bibi", "Sepupu", "Kakek"], answer: 0,
    explain: "Uncle = paman, aunt = bibi/tante."
  },
  {
    tag: "Family Members", level: "easy", type: "mcq", grid: true,
    text: "\"Cousin\" artinya ...",
    options: ["Sepupu", "Paman", "Anak perempuan", "Nenek"], answer: 0,
    explain: "Cousin = sepupu, anak dari paman atau bibi."
  },
  {
    tag: "Family Members", level: "easy", type: "match",
    text: "Jodohkan gambar dengan namanya.",
    pairs: [
      { a: P("grandfather"), b: "grandfather" },
      { a: P("grandmother"), b: "grandmother" },
      { a: P("father"), b: "father" },
      { a: P("mother"), b: "mother" }
    ],
    explain: "Grandfather kakek, grandmother nenek, father ayah, mother ibu."
  },
  {
    tag: "Family Members", level: "easy", type: "match",
    text: "Jodohkan kata dengan artinya.",
    pairs: [
      { a: "uncle", b: "Paman" },
      { a: "aunt", b: "Bibi" },
      { a: "son", b: "Anak laki-laki" },
      { a: "daughter", b: "Anak perempuan" }
    ],
    explain: "Uncle paman, aunt bibi, son anak laki-laki, daughter anak perempuan."
  },
  {
    tag: "Family Members", level: "normal", type: "mcq",
    text: "Ayah dari ayahku adalah my ...",
    options: ["grandfather", "uncle", "father", "cousin"], answer: 0,
    explain: "Ayah dari ayah = kakek = grandfather."
  },
  {
    tag: "Family Members", level: "normal", type: "mcq",
    text: "Adik laki-laki ayahku adalah my ...",
    options: ["uncle", "aunt", "cousin", "son"], answer: 0,
    explain: "Saudara laki-laki ayah atau ibu = paman = uncle."
  },
  {
    tag: "Family Members", level: "normal", type: "mcq",
    text: "Kakak perempuan ibuku adalah my ...",
    options: ["aunt", "uncle", "daughter", "grandmother"], answer: 0,
    explain: "Saudara perempuan ayah atau ibu = bibi = aunt."
  },
  {
    tag: "Family Members", level: "normal", type: "mcq",
    text: "Anak dari pamanku adalah my ...",
    options: ["cousin", "uncle", "son", "parents"], answer: 0,
    explain: "Anak paman atau bibi = sepupu = cousin."
  },
  {
    tag: "Family Members", level: "normal", type: "mcq", grid: true,
    text: "Pak Budi punya anak laki-laki. Bagi Pak Budi, anak itu adalah his ...",
    visual: gbr("boy"),
    options: ["son", "daughter", "uncle", "father"], answer: 0,
    explain: "Son = anak laki-laki."
  },
  {
    tag: "Family Members", level: "normal", type: "mcq", grid: true,
    text: "Bu Rina punya anak perempuan. Bagi Bu Rina, anak itu adalah her ...",
    visual: gbr("girl"),
    options: ["daughter", "son", "aunt", "mother"], answer: 0,
    explain: "Daughter = anak perempuan."
  },
  {
    tag: "Family Members", level: "normal", type: "mcqm",
    text: "Pilih SEMUA anggota keluarga perempuan. (boleh lebih dari satu)",
    options: ["mother", "grandmother", "aunt", "uncle"],
    answers: [0, 1, 2],
    explain: "Mother, grandmother, dan aunt perempuan. Uncle laki-laki."
  },
  {
    tag: "Family Members", level: "normal", type: "mcqm",
    text: "Pilih SEMUA anggota keluarga laki-laki. (boleh lebih dari satu)",
    options: ["father", "son", "grandfather", "daughter"],
    answers: [0, 1, 2],
    explain: "Father, son, dan grandfather laki-laki. Daughter perempuan."
  },
  {
    tag: "Family Members", level: "hard", type: "mcq",
    text: "Bacalah. Pak Doni is Raka's ...",
    visual: KELUARGA_RAKA,
    options: ["uncle", "father", "cousin", "grandfather"], answer: 0,
    explain: "Pak Doni adik/kakak ayah Raka, jadi Pak Doni paman (uncle) Raka."
  },
  {
    tag: "Family Members", level: "hard", type: "mcq",
    text: "Bacalah. Mia is Raka's ...",
    visual: KELUARGA_RAKA,
    options: ["cousin", "daughter", "aunt", "mother"], answer: 0,
    explain: "Mia anak paman Raka, jadi Mia sepupu (cousin) Raka."
  },
  {
    tag: "Family Members", level: "hard", type: "mcq",
    text: "Bacalah. Grandpa Hasan and Grandma Siti are Raka's ...",
    visual: KELUARGA_RAKA,
    options: ["grandparents", "parents", "cousins", "uncles"], answer: 0,
    explain: "Kakek dan nenek = grandparents."
  },
  tulisGambar("Family Members", "grandfather", "grandfather", "kakek", ["grandpa"]),
  tulisGambar("Family Members", "mother", "mother", "ibu", ["mom", "mum"]),
  {
    tag: "Family Members", level: "hard", type: "text",
    text: "Ayah dan ibu dalam bahasa Inggris disebut ...",
    visual: gbr("father+mother"),
    answers: ["parents"],
    explain: "Parents = orang tua."
  },
  {
    tag: "Family Members", level: "hard", type: "order",
    text: "Susun menjadi kalimat yang benar.",
    note: "Ketuk kata berurutan dari awal kalimat",
    visual: gbr("grandmother"),
    items: ["This", "is", "my", "grandmother."],
    answer: ["This", "is", "my", "grandmother."],
    explain: "This is my grandmother. = Ini nenekku."
  },

  /* ---------- Possessive pronoun ---------- */
  {
    tag: "Possessive Pronoun", level: "easy", type: "mcq", grid: true,
    text: "I → ...",
    options: ["mine", "yours", "hers", "ours"], answer: 0,
    explain: "I (saya) → mine (milikku)."
  },
  {
    tag: "Possessive Pronoun", level: "easy", type: "mcq", grid: true,
    text: "She → ...",
    options: ["hers", "his", "its", "theirs"], answer: 0,
    explain: "She (dia perempuan) → hers (miliknya)."
  },
  {
    tag: "Possessive Pronoun", level: "easy", type: "mcq", grid: true,
    text: "We → ...",
    options: ["ours", "theirs", "mine", "yours"], answer: 0,
    explain: "We (kami/kita) → ours (milik kami)."
  },
  {
    tag: "Possessive Pronoun", level: "normal", type: "match",
    text: "Jodohkan dengan pasangan possessive pronoun-nya.",
    pairs: [
      { a: "I", b: "mine" },
      { a: "you", b: "yours" },
      { a: "we", b: "ours" },
      { a: "he", b: "his" }
    ],
    explain: "I–mine, you–yours, we–ours, he–his."
  },
  {
    tag: "Possessive Pronoun", level: "normal", type: "match",
    text: "Jodohkan dengan pasangan possessive pronoun-nya.",
    pairs: [
      { a: "she", b: "hers" },
      { a: "they", b: "theirs" },
      { a: "it", b: "its" },
      { a: "I", b: "mine" }
    ],
    explain: "She–hers, they–theirs, it–its, I–mine."
  },
  {
    tag: "Possessive Pronoun", level: "normal", type: "mcq",
    text: "\"This book is mine.\" artinya ...",
    options: ["Buku ini milikku.", "Buku ini milikmu.", "Buku ini miliknya.", "Buku ini milik mereka."], answer: 0,
    explain: "Mine = milikku."
  },
  {
    tag: "Possessive Pronoun", level: "normal", type: "mcq", grid: true,
    text: "Raka has a ball. The ball is ...",
    visual: gbr("boy", "ball"),
    options: ["his", "hers", "mine", "theirs"], answer: 0,
    explain: "Raka laki-laki (he), jadi miliknya = his."
  },
  {
    tag: "Possessive Pronoun", level: "normal", type: "mcq", grid: true,
    text: "Dina has a hat. The hat is ...",
    visual: gbr("girl", "hat"),
    options: ["hers", "his", "ours", "its"], answer: 0,
    explain: "Dina perempuan (she), jadi miliknya = hers."
  },
  {
    tag: "Possessive Pronoun", level: "normal", type: "mcq", grid: true,
    text: "They have books. The books are ...",
    visual: gbr("boy+boy", "books"),
    options: ["theirs", "ours", "his", "mine"], answer: 0,
    explain: "They (mereka) → theirs. The books are theirs."
  },
  {
    tag: "Possessive Pronoun", level: "normal", type: "mcq", grid: true,
    text: "We have a cat. The cat is ...",
    visual: gbr("cat"),
    options: ["ours", "theirs", "yours", "hers"], answer: 0,
    explain: "We (kami) → ours. The cat is ours."
  },
  {
    tag: "Possessive Pronoun", level: "normal", type: "mcq", grid: true,
    text: "I have a bike. The bike is ...",
    visual: gbr("bike"),
    options: ["mine", "yours", "his", "theirs"], answer: 0,
    explain: "I (saya) → mine. The bike is mine."
  },
  {
    tag: "Possessive Pronoun", level: "normal", type: "mcqm",
    text: "Pilih SEMUA yang termasuk possessive pronoun. (boleh lebih dari satu)",
    options: ["mine", "hers", "ours", "mother"],
    answers: [0, 1, 2],
    explain: "Mine, hers, ours adalah possessive pronoun. Mother artinya ibu."
  },
  {
    tag: "Possessive Pronoun", level: "hard", type: "order",
    text: "Susun menjadi kalimat yang benar.",
    note: "Ketuk kata berurutan dari awal kalimat",
    visual: gbr("books"),
    items: ["The", "books", "are", "theirs."],
    answer: ["The", "books", "are", "theirs."],
    explain: "The books are theirs. = Buku-buku itu milik mereka."
  },
  {
    tag: "Possessive Pronoun", level: "hard", type: "order",
    text: "Susun menjadi kalimat yang benar.",
    note: "Ketuk kata berurutan dari awal kalimat",
    visual: gbr("bag"),
    items: ["This", "bag", "is", "mine."],
    answer: ["This", "bag", "is", "mine."],
    explain: "This bag is mine. = Tas ini milikku."
  },
  {
    tag: "Possessive Pronoun", level: "hard", type: "text",
    text: "Lengkapi: \"He has a ball. The ball is ...\"",
    visual: gbr("boy", "ball"),
    answers: ["his"],
    explain: "He → his. The ball is his."
  },
  {
    tag: "Possessive Pronoun", level: "hard", type: "text",
    text: "Lengkapi: \"She has a doll. The doll is ...\"",
    visual: gbr("girl"),
    answers: ["hers"],
    explain: "She → hers. The doll is hers."
  },
  {
    tag: "Possessive Pronoun", level: "hard", type: "text",
    text: "Lengkapi: \"We have a house. The house is ...\"",
    visual: gbr("house"),
    answers: ["ours"],
    explain: "We → ours. The house is ours."
  },

  /* ---------- Whose is this? ---------- */
  {
    tag: "Whose Is This?", level: "normal", type: "mcq",
    text: "\"Whose ball is that?\" artinya ...",
    visual: gbr("ball"),
    options: ["Bola itu milik siapa?", "Di mana bolanya?", "Berapa bolanya?", "Apa itu bola?"], answer: 0,
    explain: "Whose = milik siapa."
  },
  {
    tag: "Whose Is This?", level: "normal", type: "mcq", grid: true,
    text: "Dua anak laki-laki bermain dengan kucing mereka. \"Those cats are ...\"",
    visual: gbr("boy+boy", "cat"),
    options: ["ours", "his"], answer: 0,
    explain: "Kami berdua (we) → ours. Those cats are ours."
  },
  {
    tag: "Whose Is This?", level: "normal", type: "mcq", grid: true,
    text: "Seorang bapak berdiri di samping mobilnya. \"That car is ...\"",
    visual: gbr("man", "car"),
    options: ["his", "theirs"], answer: 0,
    explain: "Satu orang laki-laki (he) → his. That car is his."
  },
  {
    tag: "Whose Is This?", level: "normal", type: "mcq", grid: true,
    text: "Dua anak perempuan memegang pisang. \"Those bananas are ...\"",
    visual: gbr("girl+girl", "bananas"),
    options: ["theirs", "its"], answer: 0,
    explain: "Mereka (they) → theirs. Those bananas are theirs."
  },
  {
    tag: "Whose Is This?", level: "normal", type: "mcq",
    text: "\"Whose robot is this?\" Jawaban yang tepat untuk robot milikku adalah ...",
    visual: gbr("robot"),
    options: ["This robot is mine.", "This robot is yours.", "This robot is hers.", "This robot is theirs."], answer: 0,
    explain: "Milikku = mine. This robot is mine."
  },
  {
    tag: "Whose Is This?", level: "hard", type: "mcq",
    text: "\"Whose pencil case is that?\" — \"That pencil case is ...\" (milikku)",
    visual: gbr("pencilcase"),
    options: ["mine", "yours", "ours", "its"], answer: 0,
    explain: "Milikku = mine. That pencil case is mine."
  },
  {
    tag: "Whose Is This?", level: "hard", type: "text",
    text: "Lengkapi: \"Whose books are those?\" — \"Those books are ...\" (milik dia, perempuan)",
    visual: gbr("girl", "books"),
    answers: ["hers"],
    explain: "Milik dia perempuan = hers. Those books are hers."
  },

  /* ---------- Reading ---------- */
  {
    tag: "All Our Things", level: "normal", type: "mcq",
    text: "Bacalah. Apa yang dibawa sepupu (cousin) ke sekolah?",
    visual: BACAAN_BARANG,
    options: ["Pencil case", "Scooter", "Hamster", "Drink bottle"], answer: 0,
    explain: "My cousin takes her pencil case to school."
  },
  {
    tag: "All Our Things", level: "hard", type: "match",
    text: "Bacalah, lalu jodohkan orang dengan barangnya.",
    visual: BACAAN_BARANG,
    pairs: [
      { a: "cousin", b: P("pencilcase") },
      { a: "uncle's son", b: P("firetruck") },
      { a: "aunt", b: P("scooter") },
      { a: "grandparents", b: P("hamster") }
    ],
    explain: "Cousin: pencil case, uncle's son: fire truck, aunt: scooter, grandparents: hamster."
  },
  {
    tag: "All Our Things", level: "hard", type: "mcq",
    text: "Bacalah. What do my parents take to the park?",
    visual: BACAAN_BARANG,
    options: ["Their drink bottles", "Their scooter", "Our hamster", "His fire truck"], answer: 0,
    explain: "My parents take their drink bottles to the park."
  },
  {
    tag: "All Our Things", level: "hard", type: "mcq",
    text: "Bacalah. Where does my aunt ride her scooter?",
    visual: BACAAN_BARANG,
    options: ["To her apartment", "To school", "To the park", "To their house"], answer: 0,
    explain: "My aunt rides her scooter to her apartment."
  }
];

/* ============================================================
   BAB 4 — CLOTHES
   ============================================================ */
const MATERI_INGGRIS4 = [
  { ico: "👕", nm: "Clothes", ds: "cap, flip-flops, boots, belt, sweater, blouse, sneakers, handbag, hat" },
  { ico: "🧍", nm: "He/She Is Wearing", ds: "He is wearing sneakers. She is wearing a hat." },
  { ico: "❓", nm: "Are You Wearing...?", ds: "Are you wearing a cap? Yes, I am. / No, I'm not. Is he wearing ...? Yes, he is." },
  { ico: "📖", nm: "Who Wears What?", ds: "Bacaan: pakaian Dad, Mom, Ann dan Maria" }
];

const BACAAN_PAKAIAN = {
  kind: "story",
  title: "Who Wears What?",
  lines: [
    "Dad is wearing sneakers and a hat to the park.",
    "Ann and Maria are going to school. They are wearing red and white uniforms with black shoes.",
    "Mom is wearing a blouse and carrying her handbag to work.",
    "I am wearing my flip-flops and cap to go swimming!"
  ]
};

const SOAL_INGGRIS4 = [
  /* ---------- Clothes ---------- */
  tebakGambar("Clothes", "easy", "cap", "cap", ["hat", "belt", "boots"], "topi pet"),
  tebakGambar("Clothes", "easy", "hat", "hat", ["cap", "blouse", "sweater"], "topi"),
  tebakGambar("Clothes", "easy", "sneakers", "sneakers", ["boots", "flip-flops", "hat"], "sepatu kets", true),
  tebakGambar("Clothes", "easy", "boots", "boots", ["sneakers", "flip-flops", "belt"], "sepatu bot", true),
  tebakGambar("Clothes", "easy", "flipflops", "flip-flops", ["sneakers", "boots", "cap"], "sandal jepit", true),
  tebakGambar("Clothes", "easy", "belt", "belt", ["handbag", "hat", "sweater"], "ikat pinggang"),
  tebakGambar("Clothes", "easy", "sweater", "sweater", ["blouse", "belt", "cap"], "sweter (baju hangat)"),
  tebakGambar("Clothes", "easy", "blouse", "blouse", ["sweater", "handbag", "hat"], "blus"),
  tebakGambar("Clothes", "easy", "handbag", "handbag", ["belt", "blouse", "boots"], "tas tangan"),
  {
    tag: "Clothes", level: "easy", type: "match",
    text: "Jodohkan gambar dengan namanya.",
    pairs: [
      { a: P("cap"), b: "cap" },
      { a: P("hat"), b: "hat" },
      { a: P("boots"), b: "boots" },
      { a: P("sneakers"), b: "sneakers" }
    ],
    explain: "Cap topi pet, hat topi, boots sepatu bot, sneakers sepatu kets."
  },
  {
    tag: "Clothes", level: "easy", type: "match",
    text: "Jodohkan gambar dengan namanya.",
    pairs: [
      { a: P("belt"), b: "belt" },
      { a: P("sweater"), b: "sweater" },
      { a: P("blouse"), b: "blouse" },
      { a: P("flipflops"), b: "flip-flops" }
    ],
    explain: "Belt ikat pinggang, sweater sweter, blouse blus, flip-flops sandal jepit."
  },
  {
    tag: "Clothes", level: "normal", type: "mcq",
    text: "Pilih gambar \"handbag\".",
    grid: true,
    options: [P("handbag"), P("bag"), P("belt"), P("boots")], answer: 0,
    explain: "Handbag = tas tangan."
  },
  {
    tag: "Clothes", level: "normal", type: "mcq",
    text: "Pilih gambar \"sweater\".",
    grid: true,
    options: [P("sweater"), P("blouse"), P("coat"), P("tshirt")], answer: 0,
    explain: "Sweater = sweter, baju hangat rajutan."
  },
  {
    tag: "Clothes", level: "normal", type: "mcq",
    text: "Pilih gambar \"flip-flops\".",
    grid: true,
    options: [P("flipflops"), P("sneakers"), P("boots"), P("socks")], answer: 0,
    explain: "Flip-flops = sandal jepit."
  },
  {
    tag: "Clothes", level: "normal", type: "mcqm",
    text: "Pilih SEMUA yang dipakai di kaki. (boleh lebih dari satu)",
    grid: true,
    options: ["sneakers", "boots", "flip-flops", "cap"],
    answers: [0, 1, 2],
    explain: "Sneakers, boots, dan flip-flops dipakai di kaki. Cap dipakai di kepala."
  },
  {
    tag: "Clothes", level: "normal", type: "mcqm",
    text: "Pilih SEMUA yang dipakai di kepala. (boleh lebih dari satu)",
    grid: true,
    options: ["cap", "hat", "belt", "blouse"],
    answers: [0, 1],
    explain: "Cap dan hat dipakai di kepala."
  },
  {
    tag: "Clothes", level: "normal", type: "mcq",
    text: "Hari hujan dan jalan becek. Sebaiknya kita memakai ...",
    grid: true,
    options: ["boots", "flip-flops", "a hat", "a blouse"], answer: 0,
    explain: "Boots (sepatu bot) cocok untuk jalan becek."
  },
  {
    tag: "Clothes", level: "normal", type: "mcq",
    text: "Udara sangat dingin. Kita memakai ...",
    grid: true,
    options: ["a sweater", "flip-flops", "a cap", "a belt"], answer: 0,
    explain: "Sweater (baju hangat) dipakai saat dingin."
  },
  tulisGambar("Clothes", "cap", "cap", "topi pet"),
  tulisGambar("Clothes", "hat", "hat", "topi"),
  tulisGambar("Clothes", "belt", "belt", "ikat pinggang"),
  tulisGambar("Clothes", "boots", "boots", "sepatu bot", ["boot"]),
  tulisGambar("Clothes", "sneakers", "sneakers", "sepatu kets", ["sneaker"]),
  tulisGambar("Clothes", "sweater", "sweater", "sweter"),

  /* ---------- He/She is wearing ---------- */
  {
    tag: "He/She Is Wearing", level: "normal", type: "mcq",
    text: "Kalimat yang tepat untuk gambar ini adalah ...",
    visual: gbr("boy", "sneakers"),
    options: ["He is wearing sneakers.", "She is wearing sneakers.", "He is wearing a hat.", "He is wearing boots."], answer: 0,
    explain: "Anak laki-laki = he. He is wearing sneakers. = Dia memakai sepatu kets."
  },
  {
    tag: "He/She Is Wearing", level: "normal", type: "mcq",
    text: "Kalimat yang tepat untuk gambar ini adalah ...",
    visual: gbr("girl", "hat"),
    options: ["She is wearing a hat.", "He is wearing a hat.", "She is wearing a cap.", "She is wearing boots."], answer: 0,
    explain: "Anak perempuan = she. She is wearing a hat."
  },
  {
    tag: "He/She Is Wearing", level: "normal", type: "mcq",
    text: "Kalimat yang tepat untuk gambar ini adalah ...",
    visual: gbr("boy", "cap"),
    options: ["He is wearing a cap.", "She is wearing a cap.", "He is wearing a belt.", "He is wearing a blouse."], answer: 0,
    explain: "He is wearing a cap. = Dia memakai topi pet."
  },
  {
    tag: "He/She Is Wearing", level: "normal", type: "mcq",
    text: "Kalimat yang tepat untuk gambar ini adalah ...",
    visual: gbr("girl", "blouse"),
    options: ["She is wearing a blouse.", "He is wearing a blouse.", "She is wearing a sweater.", "She is wearing a belt."], answer: 0,
    explain: "She is wearing a blouse. = Dia memakai blus."
  },
  {
    tag: "He/She Is Wearing", level: "normal", type: "mcq",
    text: "Kalimat yang tepat untuk gambar ini adalah ...",
    visual: gbr("boy", "sweater"),
    options: ["He is wearing a sweater.", "She is wearing a sweater.", "He is wearing a blouse.", "He is wearing flip-flops."], answer: 0,
    explain: "He is wearing a sweater. = Dia memakai sweter."
  },
  {
    tag: "He/She Is Wearing", level: "normal", type: "mcq",
    text: "Kalimat yang tepat untuk gambar ini adalah ...",
    visual: gbr("girl", "boots"),
    options: ["She is wearing boots.", "He is wearing boots.", "She is wearing sneakers.", "She is wearing a hat."], answer: 0,
    explain: "She is wearing boots. = Dia memakai sepatu bot."
  },
  {
    tag: "He/She Is Wearing", level: "normal", type: "mcq", grid: true,
    text: "\"... is wearing flip-flops.\"",
    visual: gbr("girl", "flipflops"),
    options: ["She", "He", "It", "I"], answer: 0,
    explain: "Anak perempuan = she. She is wearing flip-flops."
  },
  {
    tag: "He/She Is Wearing", level: "normal", type: "mcq", grid: true,
    text: "\"... is wearing a belt.\"",
    visual: gbr("boy", "belt"),
    options: ["He", "She", "They", "We"], answer: 0,
    explain: "Anak laki-laki = he. He is wearing a belt."
  },
  {
    tag: "He/She Is Wearing", level: "normal", type: "match",
    text: "Jodohkan gambar dengan kalimatnya.",
    pairs: [
      { a: `${P("boy")}${P("cap")}`, b: "He is wearing a cap." },
      { a: `${P("girl")}${P("hat")}`, b: "She is wearing a hat." },
      { a: `${P("boy")}${P("boots")}`, b: "He is wearing boots." }
    ],
    explain: "Perhatikan he/she dan nama pakaiannya."
  },
  {
    tag: "He/She Is Wearing", level: "hard", type: "order",
    text: "Susun kalimat yang sesuai dengan gambar.",
    note: "Ketuk kata berurutan dari awal kalimat",
    visual: gbr("boy", "sneakers"),
    items: ["He", "is", "wearing", "sneakers."],
    answer: ["He", "is", "wearing", "sneakers."],
    explain: "He is wearing sneakers."
  },
  {
    tag: "He/She Is Wearing", level: "hard", type: "order",
    text: "Susun kalimat yang sesuai dengan gambar.",
    note: "Ketuk kata berurutan dari awal kalimat",
    visual: gbr("girl", "hat"),
    items: ["She", "is", "wearing", "a", "hat."],
    answer: ["She", "is", "wearing", "a", "hat."],
    explain: "She is wearing a hat."
  },
  {
    tag: "He/She Is Wearing", level: "hard", type: "text",
    text: "Lengkapi sesuai gambar: \"He is wearing a ...\"",
    visual: gbr("boy", "cap"),
    answers: ["cap"],
    explain: "He is wearing a cap."
  },
  {
    tag: "He/She Is Wearing", level: "hard", type: "text",
    text: "Lengkapi sesuai gambar: \"She is ... a blouse.\"",
    visual: gbr("girl", "blouse"),
    answers: ["wearing"],
    explain: "She is wearing a blouse. Wear/wearing = memakai."
  },
  {
    tag: "He/She Is Wearing", level: "hard", type: "essay",
    text: "Tulis kalimat bahasa Inggris untuk gambar ini.",
    visual: gbr("girl", "boots"),
    kunci: [["she"], ["wearing"], ["boots", "boot"]],
    model: "She is wearing boots.",
    explain: "She is wearing boots. = Dia (perempuan) memakai sepatu bot."
  },
  {
    tag: "He/She Is Wearing", level: "hard", type: "essay",
    text: "Tulis kalimat bahasa Inggris untuk gambar ini.",
    visual: gbr("boy", "sneakers"),
    kunci: [["he"], ["wearing"], ["sneakers", "sneaker"]],
    model: "He is wearing sneakers.",
    explain: "He is wearing sneakers. = Dia (laki-laki) memakai sepatu kets."
  },

  /* ---------- Are you wearing...? ---------- */
  {
    tag: "Are You Wearing...?", level: "normal", type: "mcq",
    text: "\"Are you wearing blue sneakers?\" (Ya.) Jawaban yang tepat ...",
    visual: gbr("sneakers"),
    options: ["Yes, I am.", "Yes, he is.", "No, I'm not.", "Yes, they are."], answer: 0,
    explain: "Are you ...? dijawab Yes, I am. atau No, I'm not."
  },
  {
    tag: "Are You Wearing...?", level: "normal", type: "mcq",
    text: "\"Are you wearing a brown cap?\" (Tidak.) Jawaban yang tepat ...",
    visual: gbr("cap"),
    options: ["No, I'm not.", "No, he isn't.", "Yes, I am.", "No, they aren't."], answer: 0,
    explain: "Jawaban tidak untuk Are you ...? adalah No, I'm not."
  },
  {
    tag: "Are You Wearing...?", level: "hard", type: "match",
    text: "Jodohkan pertanyaan dengan jawabannya.",
    pairs: [
      { a: "Is he wearing a black cap?", b: "No, he isn't." },
      { a: "Are they wearing blue sweaters?", b: "Yes, they are." },
      { a: "Am I wearing my pink flip-flops?", b: "Yes, you are." }
    ],
    explain: "Is he ...? → he is/isn't. Are they ...? → they are/aren't. Am I ...? → you are."
  },
  {
    tag: "Are You Wearing...?", level: "hard", type: "mcq",
    text: "\"Is she wearing a green sweater?\" (Ya.) Jawaban yang tepat ...",
    visual: gbr("girl", "sweater"),
    options: ["Yes, she is.", "Yes, he is.", "Yes, I am.", "No, she isn't."], answer: 0,
    explain: "Is she ...? dijawab Yes, she is. atau No, she isn't."
  },
  {
    tag: "Are You Wearing...?", level: "hard", type: "mcq",
    text: "\"Are you taking off your hat?\" Kata \"take off\" artinya ...",
    visual: gbr("hat"),
    options: ["Melepas", "Memakai", "Membawa", "Membeli"], answer: 0,
    explain: "Take off = melepas, put on = memakai, carry = membawa."
  },

  /* ---------- Reading ---------- */
  {
    tag: "Who Wears What?", level: "normal", type: "mcq",
    text: "Bacalah. What is Dad wearing to the park?",
    visual: BACAAN_PAKAIAN,
    options: ["Sneakers and a hat", "A blouse", "Flip-flops and a cap", "Uniforms"], answer: 0,
    explain: "Dad is wearing sneakers and a hat to the park."
  },
  {
    tag: "Who Wears What?", level: "hard", type: "match",
    text: "Bacalah, lalu jodohkan orang dengan pakaiannya.",
    visual: BACAAN_PAKAIAN,
    pairs: [
      { a: "Dad", b: `${P("sneakers")}${P("hat")}` },
      { a: "Mom", b: `${P("blouse")}${P("handbag")}` },
      { a: "Me", b: `${P("flipflops")}${P("cap")}` }
    ],
    explain: "Dad: sneakers dan hat. Mom: blouse dan handbag. Me: flip-flops dan cap."
  },
  {
    tag: "Who Wears What?", level: "hard", type: "mcq",
    text: "Bacalah. What is Mom carrying to work?",
    visual: BACAAN_PAKAIAN,
    options: ["Her handbag", "Her hat", "Her flip-flops", "Her cap"], answer: 0,
    explain: "Mom is wearing a blouse and carrying her handbag to work."
  },
  {
    tag: "Who Wears What?", level: "hard", type: "mcq",
    text: "Bacalah. Where are Ann and Maria going?",
    visual: BACAAN_PAKAIAN,
    options: ["To school", "To the park", "To work", "Swimming"], answer: 0,
    explain: "Ann and Maria are going to school."
  }
];

/* ============================================================
   BAB 5 — THINGS IN THE BATHROOM AND LIVING ROOM; IN, ON, UNDER
   ============================================================ */
const MATERI_INGGRIS5 = [
  { ico: "🛁", nm: "Bathroom", ds: "bathroom, bath, shower, towel, mirror, sink, mat, soap" },
  { ico: "🛋️", nm: "Living Room", ds: "living room, clock, fan, table, sofa, armchair, cupboard, rug" },
  { ico: "📦", nm: "In, On, Under", ds: "in = di dalam, on = di atas, under = di bawah. Where is the soap? It's on the sink." },
  { ico: "📖", nm: "In My House", ds: "Bacaan: ruang tamu dan kucing Max" }
];

const BACAAN_RUMAH = {
  kind: "story",
  title: "In My House",
  lines: [
    "Hi! This is my house!",
    "There are two armchairs in the living room. They are on the blue rug.",
    "We sit in the armchairs to read books.",
    "My cat is under the table. His name is Max.",
    "There is some fruit on the table. We like grapes and pears.",
    "Our jackets, shoes, and toys are in the cupboard."
  ]
};

const SOAL_INGGRIS5 = [
  /* ---------- Bathroom ---------- */
  tebakGambar("Bathroom", "easy", "bath", "bath", ["shower", "sink", "mirror"], "bak mandi (bathtub)"),
  tebakGambar("Bathroom", "easy", "shower", "shower", ["bath", "soap", "towel"], "pancuran (shower)"),
  tebakGambar("Bathroom", "easy", "towel", "towel", ["mat", "mirror", "soap"], "handuk"),
  tebakGambar("Bathroom", "easy", "mirror", "mirror", ["sink", "towel", "clock"], "cermin"),
  tebakGambar("Bathroom", "easy", "sink", "sink", ["bath", "mirror", "shower"], "wastafel"),
  tebakGambar("Bathroom", "easy", "mat", "mat", ["towel", "rug", "soap"], "keset"),
  tebakGambar("Bathroom", "easy", "soap", "soap", ["towel", "sink", "mat"], "sabun"),
  {
    tag: "Bathroom", level: "easy", type: "mcq", grid: true,
    text: "Where are these things? (bath, shower, toilet)",
    visual: gbr("bath+shower+toilet"),
    options: ["bathroom", "living room", "classroom", "playground"], answer: 0,
    explain: "Bath, shower, dan toilet ada di bathroom (kamar mandi)."
  },
  {
    tag: "Bathroom", level: "easy", type: "match",
    text: "Jodohkan gambar dengan namanya.",
    pairs: [
      { a: P("bath"), b: "bath" },
      { a: P("shower"), b: "shower" },
      { a: P("soap"), b: "soap" },
      { a: P("towel"), b: "towel" }
    ],
    explain: "Bath bak mandi, shower pancuran, soap sabun, towel handuk."
  },
  {
    tag: "Bathroom", level: "normal", type: "match",
    text: "Jodohkan gambar dengan namanya.",
    pairs: [
      { a: P("mirror"), b: "mirror" },
      { a: P("sink"), b: "sink" },
      { a: P("mat"), b: "mat" },
      { a: P("bath"), b: "bath" }
    ],
    explain: "Mirror cermin, sink wastafel, mat keset, bath bak mandi."
  },
  {
    tag: "Bathroom", level: "normal", type: "mcq", grid: true,
    text: "Kita bercermin di depan ...",
    options: ["mirror", "towel", "soap", "mat"], answer: 0,
    explain: "Mirror = cermin."
  },
  {
    tag: "Bathroom", level: "normal", type: "mcq", grid: true,
    text: "Setelah mandi, kita mengeringkan badan dengan ...",
    options: ["towel", "soap", "sink", "shower"], answer: 0,
    explain: "Towel = handuk."
  },
  {
    tag: "Bathroom", level: "normal", type: "mcq", grid: true,
    text: "Kita mencuci tangan di ...",
    options: ["sink", "bath", "mat", "mirror"], answer: 0,
    explain: "Sink = wastafel, tempat mencuci tangan."
  },
  {
    tag: "Bathroom", level: "normal", type: "mcq",
    text: "\"Where do you take a bath?\" Jawaban yang tepat ...",
    options: ["I take a bath in the bathroom.", "I take a bath in the living room.", "I take a bath on the table.", "I take a bath under the bed."], answer: 0,
    explain: "Kita mandi di kamar mandi (bathroom)."
  },
  {
    tag: "Bathroom", level: "normal", type: "mcqm",
    text: "Pilih SEMUA benda di kamar mandi. (boleh lebih dari satu)",
    grid: true,
    options: ["soap", "towel", "shower", "clock"],
    answers: [0, 1, 2],
    explain: "Soap, towel, shower ada di kamar mandi. Clock (jam) biasanya di ruang tamu."
  },
  tulisGambar("Bathroom", "soap", "soap", "sabun"),
  tulisGambar("Bathroom", "towel", "towel", "handuk"),
  tulisGambar("Bathroom", "mirror", "mirror", "cermin"),
  tulisGambar("Bathroom", "sink", "sink", "wastafel"),
  tulisGambar("Bathroom", "shower", "shower", "pancuran"),

  /* ---------- Living room ---------- */
  tebakGambar("Living Room", "easy", "clock", "clock", ["fan", "table", "mirror"], "jam"),
  tebakGambar("Living Room", "easy", "fan", "fan", ["clock", "table", "sofa"], "kipas angin"),
  tebakGambar("Living Room", "easy", "table", "table", ["chair", "sofa", "fan"], "meja"),
  tebakGambar("Living Room", "easy", "sofa", "sofa", ["armchair", "table", "bath"], "sofa"),
  tebakGambar("Living Room", "normal", "armchair", "armchair", ["sofa", "table", "cupboard"], "kursi berlengan"),
  tebakGambar("Living Room", "normal", "cupboard", "cupboard", ["bookcase", "table", "door"], "lemari"),
  tebakGambar("Living Room", "normal", "rug", "rug", ["mat", "towel", "table"], "karpet"),
  {
    tag: "Living Room", level: "easy", type: "mcq", grid: true,
    text: "Where are these things? (sofa, clock, TV)",
    visual: gbr("sofa+clock+tv"),
    options: ["living room", "bathroom", "classroom", "playground"], answer: 0,
    explain: "Sofa, clock, dan TV ada di living room (ruang tamu/ruang keluarga)."
  },
  {
    tag: "Living Room", level: "normal", type: "match",
    text: "Jodohkan gambar dengan namanya.",
    pairs: [
      { a: P("clock"), b: "clock" },
      { a: P("fan"), b: "fan" },
      { a: P("table"), b: "table" },
      { a: P("sofa"), b: "sofa" }
    ],
    explain: "Clock jam, fan kipas angin, table meja, sofa sofa."
  },
  {
    tag: "Living Room", level: "normal", type: "mcq", grid: true,
    text: "Udara panas. Kita menyalakan ...",
    options: ["fan", "clock", "soap", "mat"], answer: 0,
    explain: "Fan = kipas angin."
  },
  {
    tag: "Living Room", level: "normal", type: "mcq", grid: true,
    text: "Kita melihat jam berapa sekarang pada ...",
    options: ["clock", "fan", "table", "towel"], answer: 0,
    explain: "Clock = jam dinding/jam meja."
  },
  {
    tag: "Living Room", level: "normal", type: "mcqm",
    text: "Pilih SEMUA benda di ruang tamu (living room). (boleh lebih dari satu)",
    grid: true,
    options: ["clock", "fan", "table", "shower"],
    answers: [0, 1, 2],
    explain: "Clock, fan, table ada di ruang tamu. Shower ada di kamar mandi."
  },
  {
    tag: "Living Room", level: "normal", type: "mcq",
    text: "\"Where is the sofa?\" Jawaban yang tepat ...",
    visual: gbr("sofa"),
    options: ["The sofa is in the living room.", "The sofa is in the bathroom.", "The sofa is in the sink.", "The sofa is on the mirror."], answer: 0,
    explain: "Sofa ada di ruang tamu: The sofa is in the living room."
  },
  tulisGambar("Living Room", "clock", "clock", "jam"),
  tulisGambar("Living Room", "fan", "fan", "kipas angin"),
  tulisGambar("Living Room", "table", "table", "meja"),

  /* ---------- In, on, under ---------- */
  {
    tag: "In, On, Under", level: "easy", type: "mcq", grid: true,
    text: "\"On\" artinya ...",
    options: ["Di atas", "Di dalam", "Di bawah", "Di samping"], answer: 0,
    explain: "On = di atas, in = di dalam, under = di bawah."
  },
  {
    tag: "In, On, Under", level: "easy", type: "mcq", grid: true,
    text: "\"Under\" artinya ...",
    options: ["Di bawah", "Di atas", "Di dalam", "Di depan"], answer: 0,
    explain: "Under = di bawah."
  },
  {
    tag: "In, On, Under", level: "easy", type: "mcq", grid: true,
    text: "\"In\" artinya ...",
    options: ["Di dalam", "Di atas", "Di bawah", "Di belakang"], answer: 0,
    explain: "In = di dalam."
  },
  {
    tag: "In, On, Under", level: "normal", type: "mcq", grid: true,
    text: "The cat is ... the table.",
    visual: letak("cat", "on", "table"),
    options: ["on", "in", "under"], answer: 0,
    explain: "Kucing ada di atas meja: The cat is on the table."
  },
  {
    tag: "In, On, Under", level: "normal", type: "mcq", grid: true,
    text: "The dog is ... the table.",
    visual: letak("dog", "under", "table"),
    options: ["under", "on", "in"], answer: 0,
    explain: "Anjing ada di bawah meja: The dog is under the table."
  },
  {
    tag: "In, On, Under", level: "normal", type: "mcq", grid: true,
    text: "The soap is ... the basket.",
    visual: letak("soap", "in", "basket"),
    options: ["in", "on", "under"], answer: 0,
    explain: "Sabun ada di dalam keranjang: The soap is in the basket."
  },
  {
    tag: "In, On, Under", level: "normal", type: "mcq", grid: true,
    text: "The ball is ... the box.",
    visual: letak("ball", "on", "box"),
    options: ["on", "in", "under"], answer: 0,
    explain: "Bola ada di atas kotak: The ball is on the box."
  },
  {
    tag: "In, On, Under", level: "normal", type: "mcq", grid: true,
    text: "The clock is ... the table.",
    visual: letak("clock", "on", "table"),
    options: ["on", "under", "in"], answer: 0,
    explain: "Jam ada di atas meja: The clock is on the table."
  },
  {
    tag: "In, On, Under", level: "normal", type: "mcq", grid: true,
    text: "The towel is ... the basket.",
    visual: letak("towel", "in", "basket"),
    options: ["in", "on", "under"], answer: 0,
    explain: "Handuk ada di dalam keranjang: The towel is in the basket."
  },
  {
    tag: "In, On, Under", level: "normal", type: "mcq",
    text: "Pilih gambar \"The cat is under the table.\"",
    options: [
      `<div class="prep prep-under at-table mini"><img class="prep-t" src="img/en/table.svg" alt=""><img class="prep-b" src="img/en/cat.svg" alt=""></div>`,
      `<div class="prep prep-on at-table mini"><img class="prep-t" src="img/en/table.svg" alt=""><img class="prep-b" src="img/en/cat.svg" alt=""></div>`
    ],
    answer: 0, grid: true,
    explain: "Under = di bawah. Kucingnya di bawah meja."
  },
  {
    tag: "In, On, Under", level: "normal", type: "mcq",
    text: "\"Where is the mirror?\" Cermin tergantung di dinding. Jawabannya ...",
    visual: gbr("mirror"),
    options: ["It's on the wall.", "It's under the wall.", "It's in the bath."], answer: 0,
    explain: "Cermin menempel di dinding: It's on the wall."
  },
  {
    tag: "In, On, Under", level: "normal", type: "mcq",
    text: "\"Where is the mat?\" Keset ada di lantai. Jawabannya ...",
    visual: gbr("mat"),
    options: ["It's on the floor.", "It's under the floor.", "It's in the mirror."], answer: 0,
    explain: "Keset ada di atas lantai: It's on the floor."
  },
  {
    tag: "In, On, Under", level: "hard", type: "mcq",
    text: "\"Where is the sink?\" Wastafel ada di bawah cermin. Jawabannya ...",
    visual: gbr("mirror", "sink"),
    options: ["It's under the mirror.", "It's on the mirror.", "It's in the mirror."], answer: 0,
    explain: "Under = di bawah: It's under the mirror."
  },
  {
    tag: "In, On, Under", level: "hard", type: "order",
    text: "Susun kalimat yang sesuai dengan gambar.",
    note: "Ketuk kata berurutan dari awal kalimat",
    visual: letak("cat", "under", "table"),
    items: ["The", "cat", "is", "under", "the", "table."],
    answer: ["The", "cat", "is", "under", "the", "table."],
    explain: "The cat is under the table. = Kucing itu di bawah meja."
  },
  {
    tag: "In, On, Under", level: "hard", type: "order",
    text: "Susun kalimat yang sesuai dengan gambar.",
    note: "Ketuk kata berurutan dari awal kalimat",
    visual: letak("soap", "in", "basket"),
    items: ["The", "soap", "is", "in", "the", "basket."],
    answer: ["The", "soap", "is", "in", "the", "basket."],
    explain: "The soap is in the basket. = Sabun itu di dalam keranjang."
  },
  {
    tag: "In, On, Under", level: "hard", type: "order",
    text: "Susun kalimat yang sesuai dengan gambar.",
    note: "Ketuk kata berurutan dari awal kalimat",
    visual: letak("clock", "on", "table"),
    items: ["The", "clock", "is", "on", "the", "table."],
    answer: ["The", "clock", "is", "on", "the", "table."],
    explain: "The clock is on the table. = Jam itu di atas meja."
  },
  {
    tag: "In, On, Under", level: "hard", type: "text",
    text: "Lengkapi sesuai gambar: \"The ball is ... the box.\"",
    visual: letak("ball", "on", "box"),
    answers: ["on"],
    explain: "Bola di atas kotak: on."
  },
  {
    tag: "In, On, Under", level: "hard", type: "text",
    text: "Lengkapi sesuai gambar: \"The dog is ... the table.\"",
    visual: letak("dog", "under", "table"),
    answers: ["under"],
    explain: "Anjing di bawah meja: under."
  },
  {
    tag: "In, On, Under", level: "hard", type: "text",
    text: "Lengkapi sesuai gambar: \"The towel is ... the basket.\"",
    visual: letak("towel", "in", "basket"),
    answers: ["in"],
    explain: "Handuk di dalam keranjang: in."
  },
  {
    tag: "In, On, Under", level: "hard", type: "essay",
    text: "Where is the cat? Jawab dengan kalimat bahasa Inggris.",
    visual: letak("cat", "on", "table"),
    kunci: [["on"], ["table"]],
    model: "The cat is on the table.",
    explain: "The cat is on the table. / It's on the table."
  },

  /* ---------- Reading ---------- */
  {
    tag: "In My House", level: "normal", type: "mcq",
    text: "Bacalah. Where is the cat?",
    visual: BACAAN_RUMAH,
    options: ["Under the table", "On the table", "In the cupboard", "On the rug"], answer: 0,
    explain: "My cat is under the table."
  },
  {
    tag: "In My House", level: "normal", type: "mcq",
    text: "Bacalah. What is the cat's name?",
    visual: BACAAN_RUMAH,
    options: ["Max", "Pete", "Tim", "Lucy"], answer: 0,
    explain: "His name is Max."
  },
  {
    tag: "In My House", level: "hard", type: "mcq",
    text: "Bacalah. Where are the jackets, shoes, and toys?",
    visual: BACAAN_RUMAH,
    options: ["In the cupboard", "On the table", "Under the armchairs", "In the bathroom"], answer: 0,
    explain: "Our jackets, shoes, and toys are in the cupboard."
  },
  {
    tag: "In My House", level: "hard", type: "mcq",
    text: "Bacalah. How many armchairs are in the living room?",
    visual: BACAAN_RUMAH,
    options: ["Two", "One", "Three", "Four"], answer: 0,
    explain: "There are two armchairs in the living room."
  },
  {
    tag: "In My House", level: "hard", type: "text",
    text: "Bacalah, lalu lengkapi: \"There is some fruit ... the table.\"",
    visual: BACAAN_RUMAH,
    answers: ["on"],
    explain: "There is some fruit on the table."
  }
];

/* ============================================================
   UJIAN ASAS — mengikuti contoh lembar ASAS Bahasa Inggris:
   - pilih his/theirs, mine/ours, ... berdasarkan gambar
   - menulis nama pakaian/benda dari gambar
   - menjawab data diri, membuat kalimat perintah dari kata
     (close, take, ...), dan menjelaskan letak benda (in/on/under)
   Satu ujian 20 soal acak; tag = bab, supaya setiap bagian
   kebagian soal dari bab yang berbeda.
   ============================================================ */
const MATERI_INGGRIS_ASAS = [
  { ico: "👋", nm: "Greeting & Introduction", ds: "What is your name? What is your age? Where do you live?" },
  { ico: "🚪", nm: "Classroom Commands", ds: "Close the door, please! Read your book, please!" },
  { ico: "👨‍👩‍👧", nm: "Family & Possessive", ds: "grandfather ... daughter; mine, yours, his, hers, its, ours, theirs" },
  { ico: "👟", nm: "Clothes", ds: "cap, flip-flops, boots, belt, sweater, blouse, sneakers, handbag, hat" },
  { ico: "🛁", nm: "Bathroom & Living Room", ds: "bath, shower, towel, mirror, sink, mat, soap, clock, fan, table; in, on, under" }
];

const A1 = "Greeting & Introduction", A2 = "Classroom Commands", A3 = "Family & Possessive",
  A4 = "Clothes", A5 = "Bathroom & Living Room";

const banyakBenda = ["flipflops", "boots", "sneakers"];
/* menulis nama benda dari gambar (bagian isian ujian) */
const namaBenda = (tag, n, kata, arti, lain = []) => ({
  tag, type: "text",
  text: banyakBenda.includes(n) ? "Look at the picture. These are ______." : "Look at the picture. This is a ______.",
  visual: gbr(n),
  answers: [kata, ...lain],
  explain: `${kata[0].toUpperCase() + kata.slice(1)} artinya ${arti}.`
});

/* membuat kalimat perintah dari satu kata */
const kalimatPerintah = (kata, benda, model) => ({
  tag: A2, type: "essay",
  text: `Write a sentence using the word <b>${kata}</b>.<br><small>Example: read = Read your book, please!</small>`,
  kunci: [[kata], benda],
  model,
  explain: `Kalimat perintah memakai kata ${kata} di depan, misalnya: ${model}`
});

/* menjelaskan letak benda dari gambar */
const jelaskanLetak = (benda, nama, pos, tempat) => ({
  tag: A5, type: "essay",
  text: `Describe the preposition based on the picture. (<b>${nama}</b>)<br><small>Example: the toys are on the table.</small>`,
  visual: letak(benda, pos, tempat),
  kunci: [[nama], ["=" + pos], [tempat]],
  model: `The ${nama} is ${pos} the ${tempat}.`,
  explain: `${pos === "on" ? "On = di atas" : pos === "in" ? "In = di dalam" : "Under = di bawah"}. The ${nama} is ${pos} the ${tempat}.`
});

const SOAL_INGGRIS_ASAS = [
  /* ---------- A. Pilihan: pilih kata yang tepat ---------- */
  {
    tag: A3, type: "mcq",
    text: "The red bag is ... ",
    visual: gbr("boy+bag"),
    options: ["his", "theirs"], answer: 0,
    explain: "Satu anak laki-laki (he) → his. The red bag is his."
  },
  {
    tag: A3, type: "mcq",
    text: "Two friends ride their bike together. The bike is ...",
    visual: gbr("boy+girl", "bike"),
    options: ["ours", "mine"], answer: 0,
    explain: "Kami berdua (we) → ours. The bike is ours."
  },
  {
    tag: A3, type: "mcq",
    text: "Father and mother have a new house. The new house is ...",
    visual: gbr("man+woman", "house"),
    options: ["theirs", "its"], answer: 0,
    explain: "Mereka (they) → theirs. The new house is theirs."
  },
  {
    tag: A3, type: "mcq",
    text: "The cat has a fish. The fish is ...",
    visual: gbr("cat+fish"),
    options: ["its", "theirs"], answer: 0,
    explain: "Kucing (it) → its. The fish is its."
  },
  {
    tag: A3, type: "mcq",
    text: "The teddy bear is ...",
    visual: gbr("girl+teddy"),
    options: ["hers", "his"], answer: 0,
    explain: "Anak perempuan (she) → hers. The teddy bear is hers."
  },
  {
    tag: A3, type: "mcq",
    text: "I have a robot. The robot is ...",
    visual: gbr("robot"),
    options: ["mine", "yours"], answer: 0,
    explain: "Saya (I) → mine. The robot is mine."
  },
  {
    tag: A3, type: "mcq",
    text: "My father's brother is my ...",
    options: ["uncle", "cousin", "grandfather"], answer: 0,
    explain: "Saudara laki-laki ayah = paman = uncle."
  },
  {
    tag: A3, type: "mcq",
    text: "Who are they?",
    visual: gbr("grandfather+grandmother"),
    options: ["grandparents", "parents", "cousins"], answer: 0,
    explain: "Kakek dan nenek = grandparents."
  },
  {
    tag: A1, type: "mcq",
    text: "\"What is your age?\" The answer is ...",
    options: ["I am seven years old.", "My name is Eva.", "I live on Grace Street."], answer: 0,
    explain: "Age = umur. Dijawab I am ... years old."
  },
  {
    tag: A1, type: "mcq",
    text: "\"Where do you live?\" The answer is ...",
    options: ["I live in Jakarta.", "I am eight years old.", "My name is Bilal."], answer: 0,
    explain: "Where do you live? dijawab I live in/at/on ..."
  },
  {
    tag: A1, type: "mcq",
    text: "It is night. We say ...",
    visual: gbr("moon"),
    options: ["Good night!", "Good morning!", "Good afternoon!"], answer: 0,
    explain: "Good night = selamat malam."
  },
  {
    tag: A2, type: "mcq",
    text: "... the door, please!",
    visual: gbr("door"),
    options: ["Close", "Sit", "Write"], answer: 0,
    explain: "Close the door, please! = Tolong tutup pintunya!"
  },
  {
    tag: A2, type: "mcq",
    text: "The teacher wants us to stand. She says ...",
    visual: gbr("stand"),
    options: ["Stand up, please!", "Sit down, please!", "Open the window, please!"], answer: 0,
    explain: "Stand up = berdiri."
  },
  {
    tag: A2, type: "mcq",
    text: "\"Read your book, please!\" artinya ...",
    visual: gbr("book-open"),
    options: ["Tolong baca bukumu!", "Tolong tutup bukumu!", "Tolong tulis bukumu!"], answer: 0,
    explain: "Read = membaca."
  },
  {
    tag: A4, type: "mcq",
    text: "She is wearing a ...",
    visual: gbr("girl+hat"),
    options: ["hat", "belt", "boots"], answer: 0,
    explain: "She is wearing a hat."
  },
  {
    tag: A4, type: "mcq",
    text: "He is wearing ...",
    visual: gbr("boy+boots"),
    options: ["boots", "flip-flops", "a blouse"], answer: 0,
    explain: "He is wearing boots."
  },
  {
    tag: A4, type: "mcq",
    text: "... is wearing sneakers.",
    visual: gbr("boy+sneakers"),
    options: ["He", "She", "They"], answer: 0,
    explain: "Anak laki-laki = he. He is wearing sneakers."
  },
  {
    tag: A5, type: "mcq",
    text: "The cat is ... the table.",
    visual: letak("cat", "under", "table"),
    options: ["under", "on", "in"], answer: 0,
    explain: "Under = di bawah. The cat is under the table."
  },
  {
    tag: A5, type: "mcq",
    text: "The soap is ... the basket.",
    visual: letak("soap", "in", "basket"),
    options: ["in", "on", "under"], answer: 0,
    explain: "In = di dalam. The soap is in the basket."
  },
  {
    tag: A5, type: "mcq",
    text: "We wash our hands in the ...",
    visual: gbr("sink"),
    options: ["sink", "bath", "mirror"], answer: 0,
    explain: "Sink = wastafel."
  },

  /* ---------- B. Isian: tulis nama dari gambar ---------- */
  namaBenda(A4, "flipflops", "flip-flops", "sandal jepit", ["flip flops", "flip flop", "flip-flop"]),
  namaBenda(A4, "belt", "belt", "ikat pinggang"),
  namaBenda(A4, "boots", "boots", "sepatu bot", ["boot"]),
  namaBenda(A4, "hat", "hat", "topi"),
  namaBenda(A4, "cap", "cap", "topi pet"),
  namaBenda(A4, "sneakers", "sneakers", "sepatu kets", ["sneaker"]),
  namaBenda(A4, "sweater", "sweater", "sweter"),
  namaBenda(A4, "handbag", "handbag", "tas tangan", ["hand bag"]),
  namaBenda(A4, "blouse", "blouse", "blus"),
  namaBenda(A5, "soap", "soap", "sabun"),
  namaBenda(A5, "towel", "towel", "handuk"),
  namaBenda(A5, "mirror", "mirror", "cermin"),
  namaBenda(A5, "sink", "sink", "wastafel"),
  namaBenda(A5, "bath", "bath", "bak mandi", ["bathtub", "bath tub"]),
  namaBenda(A5, "shower", "shower", "pancuran"),
  namaBenda(A5, "clock", "clock", "jam"),
  namaBenda(A5, "fan", "fan", "kipas angin"),
  namaBenda(A5, "table", "table", "meja"),
  namaBenda(A3, "grandfather", "grandfather", "kakek", ["grandpa"]),
  namaBenda(A3, "grandmother", "grandmother", "nenek", ["grandma"]),
  namaBenda(A3, "father", "father", "ayah", ["dad", "daddy"]),
  namaBenda(A3, "mother", "mother", "ibu", ["mom", "mum", "mommy"]),
  namaBenda(A2, "door", "door", "pintu"),
  namaBenda(A2, "window", "window", "jendela"),
  namaBenda(A2, "board", "board", "papan tulis", ["blackboard", "whiteboard"]),
  {
    tag: A1, type: "text",
    text: "Complete: \"Good ..., Mom!\" (in the morning)",
    visual: gbr("sunrise"),
    answers: ["morning"],
    explain: "Good morning = selamat pagi."
  },
  {
    tag: A1, type: "text",
    text: "Complete: \"I am seven years ...\"",
    answers: ["old"],
    explain: "I am seven years old. = Umur saya tujuh tahun."
  },
  {
    tag: A3, type: "text",
    text: "Complete: \"They have books. The books are ...\"",
    visual: gbr("boy+girl", "books"),
    answers: ["theirs"],
    explain: "They → theirs. The books are theirs."
  },

  /* ---------- Isian: lengkapi kalimat rumpang ---------- */
  ...[
    [A1, "Complete the sentence: \"Where do you ______?\" — \"I live on Green Street.\"", null, ["live"], "Where do you live? = Di mana kamu tinggal?"],
    [A1, "Complete the sentence: \"My ______ is Bilal.\"", null, ["name"], "My name is Bilal. = Nama saya Bilal."],
    [A1, "Complete the sentence: \"Good ______!\" (at night)", gbr("moon"), ["night"], "Good night = selamat malam."],
    [A1, "Complete the sentence: \"How ______ are you?\" — \"I am eight years old.\"", null, ["old"], "How old are you? = Berapa umurmu?"],
    [A2, "Complete the sentence: \"______ the door, please!\" (tutup)", gbr("door"), ["close", "shut"], "Close the door, please! = Tolong tutup pintunya!"],
    [A2, "Complete the sentence: \"Sit ______, please!\"", gbr("sit"), ["down"], "Sit down, please! = Silakan duduk!"],
    [A2, "Complete the sentence: \"Look ______ the board, please!\"", gbr("board"), ["at"], "Look at the board = lihatlah papan tulis."],
    [A3, "Complete the sentence: \"This is my ______.\"", gbr("grandmother"), ["grandmother", "grandma"], "Grandmother = nenek."],
    [A3, "Complete the sentence: \"She has a doll. The doll is ______.\"", gbr("girl"), ["hers"], "She → hers."],
    [A3, "Complete the sentence: \"My father and mother are my ______.\"", gbr("father+mother"), ["parents"], "Parents = orang tua."],
    [A4, "Complete the sentence: \"She is ______ a hat.\"", gbr("girl+hat"), ["wearing"], "She is wearing a hat. Wear/wearing = memakai."],
    [A4, "Complete the sentence: \"He is wearing a ______.\"", gbr("boy+cap"), ["cap"], "He is wearing a cap."],
    [A5, "Complete the sentence: \"The cat is ______ the table.\"", letak("cat", "under", "table"), ["under"], "Under = di bawah."],
    [A5, "Complete the sentence: \"The ball is ______ the box.\"", letak("ball", "on", "box"), ["on"], "On = di atas."],
    [A5, "Complete the sentence: \"I take a bath in the ______.\"", gbr("bath+shower+toilet"), ["bathroom"], "Bathroom = kamar mandi."]
  ].map(([tag, text, visual, answers, explain]) => ({ tag, type: "text", text, visual: visual || undefined, answers, explain })),

  /* ---------- Pilih kalimat sesuai gambar (kata berbunyi mirip) ---------- */
  ...[
    [A4, "hat", "This is a hat.", ["This is a cat.", "This is a bat."], "Hat (topi), cat (kucing), dan bat (kelelawar) bunyinya mirip. Gambarnya topi: hat."],
    [A5, "cat", "This is a cat.", ["This is a hat.", "This is a mat."], "Cat, hat, mat bunyinya mirip. Gambarnya kucing: cat."],
    [A5, "mat", "This is a mat.", ["This is a cat.", "This is a map."], "Mat (keset), cat, map bunyinya mirip. Gambarnya keset: mat."],
    [A5, "fan", "Turn on the fan.", ["Turn on the van.", "Turn on the pan."], "Fan (kipas angin), van (mobil van), pan (panci) bunyinya mirip."],
    [A5, "clock", "Look at the clock.", ["Look at the rock.", "Look at the sock."], "Clock (jam), rock (batu), sock (kaus kaki) bunyinya mirip."],
    [A4, "cap", "He has a cap.", ["He has a map.", "He has a cup."], "Cap (topi pet), map (peta), cup (cangkir) bunyinya mirip."],
    [A4, "socks", "He is wearing socks.", ["He is wearing rocks.", "He is wearing clocks."], "Socks, rocks, clocks bunyinya mirip. Yang dipakai di kaki: socks."],
    [A4, "girl+hat", "She is wearing a hat.", ["She is wearing a cat.", "She is wearing a bat."], "Hat, cat, bat bunyinya mirip. Yang dipakai: hat (topi)."],
    [A5, "soap", "This is soap.", ["This is a rope.", "This is a robe."], "Soap (sabun), rope (tali), robe (jubah) bunyinya mirip."],
    [A5, "bath", "I take a bath.", ["I take a bat.", "I take a path."], "Bath (mandi), bat, path (jalan setapak) bunyinya mirip."],
    [A3, "house", "This is my house.", ["This is my mouse.", "This is my blouse."], "House (rumah), mouse (tikus), blouse (blus) bunyinya mirip."],
    [A3, "ball", "He kicks the ball.", ["He kicks the wall.", "He kicks the doll."], "Ball (bola), wall (dinding), doll (boneka) bunyinya mirip."],
    [A2, "door", "Close the door, please!", ["Close the floor, please!", "Close the four, please!"], "Door (pintu), floor (lantai), four (empat) bunyinya mirip."],
    [A2, "pen", "I write with a pen.", ["I write with a hen.", "I write with ten."], "Pen (pulpen), hen (ayam betina), ten (sepuluh) bunyinya mirip."],
    [A2, "bag", "Put your bag on the chair.", ["Put your flag on the chair.", "Put your rag on the chair."], "Bag (tas), flag (bendera), rag (kain lap) bunyinya mirip."],
    [A1, "afternoon", "I see the sun.", ["I see the son.", "I see the bun."], "Sun (matahari) dan son (anak laki-laki) bunyinya sama, bun (roti) mirip. Gambarnya matahari: sun."],
    [A1, "tree", "I see a tree.", ["I see a bee.", "I see three."], "Tree (pohon), bee (lebah), three (tiga) bunyinya mirip."],
    [A1, "frog", "This is a frog.", ["This is a dog.", "This is a log."], "Frog (katak), dog (anjing), log (kayu) bunyinya mirip."],
    [A3, "cook", "My mother is a cook.", ["My mother is a book.", "My mother is a hook."], "Cook (juru masak), book (buku), hook (kait) bunyinya mirip."]
  ].map(([tag, n, benar, salah, explain]) => ({
    tag, type: "mcq", bentuk: "bunyi",
    text: "Choose the sentence that matches the picture.",
    visual: gbr(n), options: [benar, ...salah], answer: 0, explain
  })),

  /* ---------- Mencocokkan kalimat ---------- */
  {
    tag: A1, type: "match",
    text: "Match the question with the answer.",
    pairs: [
      { a: "What is your name?", b: "My name is Lucy." },
      { a: "How old are you?", b: "I am seven years old." },
      { a: "Where do you live?", b: "I live on Green Street." }
    ],
    explain: "Nama: My name is ... Umur: I am ... years old. Tempat tinggal: I live on/at/in ..."
  },
  {
    tag: A1, type: "match",
    text: "Match the greeting with the picture.",
    pairs: [
      { a: "Good morning!", b: P("sunrise") },
      { a: "Good afternoon!", b: P("afternoon") },
      { a: "Good night!", b: P("moon") }
    ],
    explain: "Pagi: good morning, siang: good afternoon, malam: good night."
  },
  {
    tag: A2, type: "match",
    text: "Match the sentence with its meaning.",
    pairs: [
      { a: "Close the door, please!", b: "Tolong tutup pintunya!" },
      { a: "Open the window, please!", b: "Tolong buka jendelanya!" },
      { a: "Sit down, please!", b: "Silakan duduk!" }
    ],
    explain: "Close = tutup, open = buka, sit down = duduk."
  },
  {
    tag: A2, type: "match",
    text: "Match the sentence with the picture.",
    pairs: [
      { a: "Stand up, please!", b: P("stand") },
      { a: "Write your name, please!", b: P("write") },
      { a: "Look at the board, please!", b: P("board") }
    ],
    explain: "Stand up = berdiri, write = menulis, look at the board = lihat papan tulis."
  },
  {
    tag: A3, type: "match",
    text: "Match the sentence with the picture.",
    pairs: [
      { a: "This is my grandfather.", b: P("grandfather") },
      { a: "This is my mother.", b: P("mother") },
      { a: "These are my grandparents.", b: P("grandfather") + P("grandmother") }
    ],
    explain: "Grandfather kakek, mother ibu, grandparents kakek dan nenek."
  },
  {
    tag: A3, type: "match",
    text: "Match the question with the answer.",
    pairs: [
      { a: "Whose ball is that? (my ball)", b: "That ball is mine." },
      { a: "Whose books are those? (her books)", b: "Those books are hers." },
      { a: "Whose house is that? (their house)", b: "That house is theirs." }
    ],
    explain: "Milikku = mine, milik dia (perempuan) = hers, milik mereka = theirs."
  },
  {
    tag: A4, type: "match",
    text: "Match the picture with the sentence.",
    pairs: [
      { a: P("boy") + P("cap"), b: "He is wearing a cap." },
      { a: P("girl") + P("hat"), b: "She is wearing a hat." },
      { a: P("boy") + P("boots"), b: "He is wearing boots." }
    ],
    explain: "Perhatikan he/she dan nama pakaiannya."
  },
  {
    tag: A4, type: "match",
    text: "Match the question with the answer.",
    pairs: [
      { a: "Is he wearing a black cap? (tidak)", b: "No, he isn't." },
      { a: "Are they wearing sweaters? (ya)", b: "Yes, they are." },
      { a: "Are you wearing boots? (ya)", b: "Yes, I am." }
    ],
    explain: "Is he ...? → he is/isn't. Are they ...? → they are/aren't. Are you ...? → I am / I'm not."
  },
  {
    tag: A5, type: "match",
    text: "Match the question with the answer.",
    pairs: [
      { a: "Where is the mirror?", b: "It's on the wall." },
      { a: "Where is the mat?", b: "It's on the floor." },
      { a: "Where is the sofa?", b: "It's in the living room." }
    ],
    explain: "Cermin di dinding, keset di lantai, sofa di ruang tamu."
  },

  /* ---------- Menyusun kalimat ---------- */
  ...[
    [A1, ["What", "is", "your", "name?"], "Siapa namamu?"],
    [A1, ["I", "live", "on", "Green", "Street."], "Saya tinggal di Jalan Green."],
    [A1, ["I", "am", "eight", "years", "old."], "Umur saya delapan tahun."],
    [A2, ["Close", "the", "door,", "please!"], "Tolong tutup pintunya!"],
    [A2, ["Open", "your", "books", "to", "page", "12."], "Buka bukumu halaman 12."],
    [A2, ["Put", "the", "book", "in", "the", "bookcase."], "Letakkan buku di rak buku."],
    [A3, ["The", "books", "are", "theirs."], "Buku-buku itu milik mereka."],
    [A3, ["This", "is", "my", "grandfather."], "Ini kakekku."],
    [A4, ["She", "is", "wearing", "a", "hat."], "Dia (perempuan) memakai topi."],
    [A4, ["He", "is", "wearing", "sneakers."], "Dia (laki-laki) memakai sepatu kets."],
    [A5, ["The", "cat", "is", "under", "the", "table."], "Kucing itu di bawah meja."],
    [A5, ["The", "soap", "is", "on", "the", "sink."], "Sabun itu di atas wastafel."]
  ].map(([tag, kata, arti]) => ({
    tag, type: "order",
    text: "Arrange the words into a good sentence.",
    note: "Ketuk kata berurutan dari awal kalimat",
    items: kata, answer: kata,
    explain: `${kata.join(" ")} = ${arti}`
  })),
  ...[
    [A1, ["Hello! What is your name?", "My name is Lucy.", "How old are you?", "I am seven years old."]],
    [A2, ["Good morning, students!", "Good morning, Miss Williams!", "Please sit down.", "Thank you, Miss Williams."]],
    [A5, ["Where is the soap?", "It's on the sink.", "Thank you!"]]
  ].map(([tag, kalimat]) => ({
    tag, type: "order",
    text: "Arrange the sentences into a good dialogue.",
    note: "Ketuk kalimat berurutan dari awal percakapan",
    items: kalimat, answer: kalimat,
    explain: "Urutannya: " + kalimat.join(" → ")
  })),

  /* ---------- C. Kalimat ---------- */
  {
    tag: A1, type: "essay",
    text: "Complete your personal information.<br><b>What is your name?</b>",
    kunci: [["my name is", "my name's", "name is", "i am", "i'm"]],
    model: "My name is Bilal.",
    explain: "Jawab dengan My name is ... (nama saya ...)."
  },
  {
    tag: A1, type: "essay",
    text: "Complete your personal information.<br><b>What is your age?</b>",
    kunci: [["years old", "year old", "years", "year"]],
    model: "I am eight years old.",
    explain: "Jawab dengan I am ... years old (umur saya ... tahun)."
  },
  {
    tag: A1, type: "essay",
    text: "Complete your personal information.<br><b>How old are you?</b>",
    kunci: [["years old", "year old", "years", "year"]],
    model: "I am seven years old.",
    explain: "Jawab dengan I am ... years old."
  },
  {
    tag: A1, type: "essay",
    text: "Complete your personal information.<br><b>Where do you live?</b>",
    kunci: [["i live", "live in", "live at", "live on"]],
    model: "I live in Jakarta.",
    explain: "Jawab dengan I live in/at/on ... (saya tinggal di ...)."
  },
  kalimatPerintah("close", ["door", "window", "book", "bag", "box", "eyes", "cupboard"], "Close the door, please!"),
  kalimatPerintah("open", ["door", "window", "book", "bag", "box", "page", "cupboard"], "Open the window, please!"),
  kalimatPerintah("take", ["book", "bag", "pencil", "towel", "ball", "chair", "box"], "Take the book, please!"),
  kalimatPerintah("put", ["book", "bag", "pencil", "=on", "=in", "=under"], "Put your bag on the chair, please!"),
  kalimatPerintah("write", ["name", "book", "board", "word", "sentence"], "Write your name, please!"),
  kalimatPerintah("look at", ["board", "picture", "book", "me", "teacher"], "Look at the board, please!"),
  {
    tag: A4, type: "essay",
    text: "Describe the picture. Use <b>is wearing</b>.",
    visual: gbr("boy+sneakers"),
    kunci: [["he"], ["wearing"], ["sneakers", "sneaker"]],
    model: "He is wearing sneakers.",
    explain: "He is wearing sneakers. = Dia (laki-laki) memakai sepatu kets."
  },
  {
    tag: A4, type: "essay",
    text: "Describe the picture. Use <b>is wearing</b>.",
    visual: gbr("girl+hat"),
    kunci: [["she"], ["wearing"], ["hat"]],
    model: "She is wearing a hat.",
    explain: "She is wearing a hat. = Dia (perempuan) memakai topi."
  },
  {
    tag: A3, type: "essay",
    text: "Write a sentence about the picture. Use <b>This is my ...</b>",
    visual: gbr("grandmother"),
    kunci: [["my"], ["grandmother", "grandma"]],
    model: "This is my grandmother.",
    explain: "Grandmother = nenek. This is my grandmother."
  },
  jelaskanLetak("cat", "cat", "under", "table"),
  jelaskanLetak("books", "book", "on", "table"),
  jelaskanLetak("soap", "soap", "in", "basket"),
  jelaskanLetak("ball", "ball", "on", "box"),
  jelaskanLetak("dog", "dog", "under", "table"),
  jelaskanLetak("towel", "towel", "in", "basket")
];
