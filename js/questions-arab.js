/* ============================================================
   BANK SOAL — BAHASA ARAB, Kelas 2 SD
   Mengikuti RESUME PELAJARAN BAHASA ARAB KELAS 2 SDIT AL MARJAN
   dan buku "Al-'Arabiyyah baina Yadai Auladina" Kitab 2:

   Bab 1  التَّعَارُفُ : مَنْ هٰذَا & مَا هٰذَا   (isim mudzakkar)
   Bab 2  مَنِ الْأَوَّلُ؟  urutan angka mudzakkar
   Bab 3  مَنِ الْأُوْلَى؟  urutan angka muannats
   Bab 4  التَّعَارُفُ : مَنْ هٰذِهِ & مَا هٰذِهِ (isim muannats)

   Label "tag" = rincian materi pada resume. Kosakata dan dialog
   diambil dari halaman buku bab yang sama dan catatan harian siswa.

   Anak kelas 2 belum lancar mengetik huruf Arab, jadi isian
   dijawab dengan tulisan latin, arti bahasa Indonesia, atau angka.
   Beberapa ejaan latin diterima (walidun / walid / waalidun).

   Catatan guru: الْأُوْلَى dan أُخْتٌ termasuk muannats walaupun
   tidak berakhiran ة, jadi keduanya tidak dipakai pada soal
   "tebak mudzakkar/muannats dari ciri ta marbuthah".

   Setiap soal menuliskan tingkatnya lewat "level":
   - easy   : arti kata dan kata tanya dasar
   - normal : memilih هٰذَا/هٰذِهِ, melengkapi dialog, menjodohkan
   - hard   : membaca dialog, menerjemahkan, isian latin, essay

   Bank SOAL_ARAB_ASAS mengikuti lembar latihan soal ASAS (PG 3
   pilihan, PG kompleks, menjodohkan, isian, uraian) dari Bab 1–4.
   ============================================================ */

const arb = (s) => `<span class="ar">${s}</span>`;

/* ---------- dialog dari buku ---------- */
const DIALOG_ARAB_QASIM = {
  kind: "story",
  title: "Perkenalan (Bab 1)",
  lines: [
    `<b>Qasim:</b> ${arb("هٰذَا عَقِيْلٌ.")}`,
    `<b>'Aqil:</b> ${arb("اَلسَّلَامُ عَلَيْكُمْ.")}`,
    `<b>Qasim:</b> ${arb("وَعَلَيْكُمُ السَّلَامُ. هٰذَا وَالِدِي مُطِيْعٌ.")}`,
    `<b>'Aqil:</b> ${arb("أَهْلًا وَسَهْلًا.")}`,
    `<b>Qasim:</b> ${arb("وَهٰذَا زَمِيْلِي حَمْزَةُ.")}`,
    `<b>'Aqil:</b> ${arb("مَنْ هٰذَا؟")}`,
    `<b>Qasim:</b> ${arb("هٰذَا ابْنِي مُحَمَّدٌ.")}`,
    `<b>'Aqil:</b> ${arb("كَمْ عُمْرُكَ يَا مُحَمَّدُ؟")}`,
    `<b>Muhammad:</b> ${arb("عُمْرِي تِسْعُ سَنَوَاتٍ.")}`,
    `<b>'Aqil:</b> ${arb("أَنَا مُعَلِّمٌ.")}`
  ]
};

const DIALOG_ARAB_LARI = {
  kind: "story",
  title: "Lomba Lari (Bab 2)",
  lines: [
    `<b>Fadhl:</b> ${arb("مَنِ الْأَوَّلُ؟")}`,
    `<b>Muhammad:</b> ${arb("الْأَوَّلُ مُشْتَاقٌ.")}`,
    `<b>Fadhl:</b> ${arb("وَمَنِ الثَّانِي؟")}`,
    `<b>Muhammad:</b> ${arb("الثَّانِي أَحْمَدُ، وَالثَّالِثُ أَنَسٌ، وَالرَّابِعُ صَالِحٌ.")}`,
    `<b>Fadhl:</b> ${arb("مَنِ الْخَامِسُ؟")}`,
    `<b>Muhammad:</b> ${arb("الْخَامِسُ جِهَادٌ، وَالسَّادِسُ صَبْرِي، وَالسَّابِعُ عَاصِمٌ، وَالثَّامِنُ خَيْرِي، وَالتَّاسِعُ أَنَا.")}`,
    `<b>Fadhl:</b> ${arb("وَمَنِ الْعَاشِرُ؟")}`,
    `<b>Muhammad:</b> ${arb("أَنْتَ الْعَاشِرُ، أَنْتَ الْأَخِيْرُ.")}`,
    `<b>Fadhl:</b> ${arb("أَنَا مَرِيْضٌ.")}`
  ]
};

const DIALOG_ARAB_KHAULAH = {
  kind: "story",
  title: "Menghitung Teman (Bab 3)",
  lines: [
    `<b>Khaulah:</b> ${arb("الْأُوْلَى، الثَّانِيَةُ، الثَّالِثَةُ.")}`,
    `<b>Khadijah:</b> ${arb("أُسْكُتِي!")}`,
    `<b>Khaulah:</b> ${arb("لَنْ أَسْكُتَ. الرَّابِعَةُ، الْخَامِسَةُ، السَّادِسَةُ.")}`,
    `<b>Khadijah:</b> ${arb("أُسْكُتِي!")}`,
    `<b>Khaulah:</b> ${arb("لَنْ أَسْكُتَ. السَّابِعَةُ، الثَّامِنَةُ، التَّاسِعَةُ.")}`,
    `<b>Khaulah:</b> ${arb("الْعَاشِرَةُ أُخْتِي نَذِيْرَةُ.")}`,
    `<b>Khadijah:</b> ${arb("مُبَارَكٌ.")}`
  ]
};

const DIALOG_ARAB_HIBAH = {
  kind: "story",
  title: "Perkenalan (Bab 4)",
  lines: [
    `<b>Batul:</b> ${arb("هٰذِهِ هِبَةُ.")}`,
    `<b>Hibah:</b> ${arb("اَلسَّلَامُ عَلَيْكُمْ.")}`,
    `<b>Batul:</b> ${arb("وَعَلَيْكُمُ السَّلَامُ.")}`,
    `<b>Hibah:</b> ${arb("هٰذِهِ وَالِدَتِي.")}`,
    `<b>Batul:</b> ${arb("أَهْلًا وَسَهْلًا. وَهٰذِهِ زَمِيْلَتِي لَطِيْفَةُ.")}`,
    `<b>Hibah:</b> ${arb("كَمْ عُمْرُكِ يَا لَطِيْفَةُ؟")}`,
    `<b>Lathifah:</b> ${arb("عُمْرِي أَرْبَعُوْنَ عَامًا.")}`,
    `<b>Hibah:</b> ${arb("وَهٰذِهِ ابْنَتِي.")}`,
    `<b>Batul:</b> ${arb("أَهْلًا وَسَهْلًا.")}`
  ]
};

/* ============================================================
   BAB 1 — مَنْ هٰذَا & مَا هٰذَا
   ============================================================ */
const MATERI_ARAB1 = [
  { ico: "🤝", nm: "Perkenalan Laki-laki", ds: "هٰذَا، اَلسَّلَامُ عَلَيْكُمْ، أَهْلًا وَسَهْلًا، كَمْ عُمْرُكَ" },
  { ico: "🙋‍♂️", nm: "Man Hādzā", ds: "مَنْ هٰذَا؟ = Siapa ini? (untuk manusia)" },
  { ico: "👕", nm: "Mā Hādzā", ds: "مَا هٰذَا؟ = Apa ini? (untuk benda)" },
  { ico: "📘", nm: "Mufradat Mudzakkar", ds: "وَالِدٌ، اِبْنٌ، زَمِيْلٌ، مُعَلِّمٌ، لِبَاسٌ، سِرْوَالٌ، حِذَاءٌ، نَعْلٌ" },
  { ico: "🧩", nm: "Hādzā + Mufradat", ds: "هٰذَا وَالِدٌ، هٰذَا وَالِدِي (ي = milikku)" }
];

const SOAL_ARAB1 = [
  /* ---------- 1. Perkenalan laki-laki ---------- */
  {
    tag: "Perkenalan Laki-laki", level: "easy", type: "mcq", grid: true,
    text: `${arb("أَهْلًا وَسَهْلًا")}<br>Artinya ...`,
    options: ["Selamat datang", "Siapa ini?", "Apa ini?", "Terima kasih"], answer: 0,
    explain: "أَهْلًا وَسَهْلًا (ahlan wa sahlan) artinya selamat datang."
  },
  {
    tag: "Perkenalan Laki-laki", level: "easy", type: "mcq",
    text: `Jawaban dari ${arb("اَلسَّلَامُ عَلَيْكُمْ")} adalah ...`,
    options: [arb("وَعَلَيْكُمُ السَّلَامُ"), arb("أَهْلًا وَسَهْلًا"), arb("مَنْ هٰذَا؟"), arb("أَنَا مُعَلِّمٌ")], answer: 0,
    explain: "Salam اَلسَّلَامُ عَلَيْكُمْ dijawab وَعَلَيْكُمُ السَّلَامُ."
  },
  {
    tag: "Perkenalan Laki-laki", level: "easy", type: "mcq", grid: true,
    text: `${arb("أَنَا مُعَلِّمٌ")}<br>Artinya ...`,
    options: ["Saya guru", "Ini guru", "Siapa guru?", "Kamu guru"], answer: 0,
    explain: "أَنَا = saya, مُعَلِّمٌ = guru. Jadi أَنَا مُعَلِّمٌ artinya saya guru."
  },
  {
    tag: "Perkenalan Laki-laki", level: "normal", type: "mcq",
    text: `${arb("كَمْ عُمْرُكَ؟")}<br>Artinya ...`,
    options: ["Berapa umurmu?", "Siapa namamu?", "Apa ini?", "Siapa ini?"], answer: 0,
    explain: "كَمْ عُمْرُكَ؟ artinya berapa umurmu? Dijawab dengan عُمْرِي ... (umurku ...)."
  },
  {
    tag: "Perkenalan Laki-laki", level: "normal", type: "mcq",
    text: "Untuk memperkenalkan teman <b>laki-laki</b>, kita memakai kata ...",
    options: [arb("هٰذَا"), arb("هٰذِهِ"), arb("مَا"), arb("كَمْ")], answer: 0,
    explain: "هٰذَا (hādzā) dipakai untuk laki-laki atau isim mudzakkar. هٰذِهِ untuk perempuan."
  },
  {
    tag: "Perkenalan Laki-laki", level: "hard", type: "mcq", grid: true,
    visual: DIALOG_ARAB_QASIM,
    text: "Berapa umur Muhammad?",
    options: ["9 tahun", "7 tahun", "10 tahun", "40 tahun"], answer: 0,
    explain: "Muhammad menjawab عُمْرِي تِسْعُ سَنَوَاتٍ, artinya umurku sembilan tahun."
  },
  {
    tag: "Perkenalan Laki-laki", level: "hard", type: "mcq", grid: true,
    visual: DIALOG_ARAB_QASIM,
    text: "Siapa nama teman (زَمِيْلٌ) Qasim?",
    options: ["Hamzah", "Muhammad", "Muthi'", "'Aqil"], answer: 0,
    explain: "Qasim berkata وَهٰذَا زَمِيْلِي حَمْزَةُ, artinya dan ini temanku Hamzah."
  },
  {
    tag: "Perkenalan Laki-laki", level: "hard", type: "mcq", grid: true,
    visual: DIALOG_ARAB_QASIM,
    text: "Siapa nama ayah (وَالِدٌ) Qasim?",
    options: ["Muthi'", "Hamzah", "Muhammad", "'Aqil"], answer: 0,
    explain: "Qasim berkata هٰذَا وَالِدِي مُطِيْعٌ, artinya ini ayahku Muthi'."
  },
  {
    tag: "Perkenalan Laki-laki", level: "hard", type: "mcq", grid: true,
    visual: DIALOG_ARAB_QASIM,
    text: "Apa pekerjaan 'Aqil?",
    options: ["Guru", "Ayah", "Teman", "Anak"], answer: 0,
    explain: "'Aqil berkata أَنَا مُعَلِّمٌ, artinya saya guru."
  },
  {
    tag: "Perkenalan Laki-laki", level: "hard", type: "essay",
    text: `Terjemahkan ke bahasa Indonesia:<br>${arb("هٰذَا زَمِيْلِي حَمْزَةُ")}`,
    kunci: [["ini"], ["temanku", "teman saya", "kawanku", "sahabatku"], ["hamzah", "hamza"]],
    model: "Ini temanku Hamzah.",
    explain: "هٰذَا = ini, زَمِيْلِي = temanku (ي artinya milikku), حَمْزَةُ = Hamzah."
  },

  /* ---------- 2. Man hādzā ---------- */
  {
    tag: "Man Hādzā", level: "easy", type: "mcq", grid: true,
    text: `${arb("مَنْ هٰذَا؟")}<br>Artinya ...`,
    options: ["Siapa ini?", "Apa ini?", "Berapa umurmu?", "Siapa kamu?"], answer: 0,
    explain: "مَنْ = siapa, هٰذَا = ini. مَنْ هٰذَا؟ artinya siapa ini?"
  },
  {
    tag: "Man Hādzā", level: "easy", type: "mcq", grid: true,
    text: `Kata ${arb("مَنْ")} artinya ...`,
    options: ["Siapa", "Apa", "Ini", "Berapa"], answer: 0,
    explain: "مَنْ (man) artinya siapa. Dipakai untuk bertanya tentang manusia."
  },
  {
    tag: "Man Hādzā", level: "easy", type: "mcq", grid: true,
    text: `${arb("مَنْ هٰذَا؟")} dipakai untuk bertanya tentang ...`,
    options: ["Manusia", "Benda", "Hewan", "Tempat"], answer: 0,
    explain: "Catatan: pertanyaan untuk manusia memakai مَنْ هٰذَا؟"
  },
  {
    tag: "Man Hādzā", level: "normal", type: "mcq",
    text: "Untuk bertanya tentang <b>guru</b>, kita memakai ...",
    options: [arb("مَنْ هٰذَا؟"), arb("مَا هٰذَا؟"), arb("كَمْ عُمْرُكَ؟"), arb("أَهْلًا وَسَهْلًا")], answer: 0,
    explain: "Guru adalah manusia, jadi ditanya dengan مَنْ هٰذَا؟ (siapa ini?)."
  },
  {
    tag: "Man Hādzā", level: "normal", type: "mcq",
    text: `${arb("مَنْ هٰذَا؟")} — ${arb("هٰذَا ...")} 👨‍🏫<br>Jawaban yang tepat adalah ...`,
    options: [arb("مُعَلِّمٌ"), arb("لِبَاسٌ"), arb("حِذَاءٌ"), arb("نَعْلٌ")], answer: 0,
    explain: "Gambar guru, jadi jawabannya هٰذَا مُعَلِّمٌ (ini guru)."
  },
  {
    tag: "Man Hādzā", level: "normal", type: "mcqm",
    text: `Pilih semua yang ditanyakan dengan ${arb("مَنْ هٰذَا؟")}`,
    options: ["Ayah", "Guru", "Teman", "Sepatu", "Baju"],
    answers: [0, 1, 2],
    explain: "Ayah, guru, dan teman adalah manusia, jadi memakai مَنْ هٰذَا؟. Sepatu dan baju adalah benda."
  },
  {
    tag: "Man Hādzā", level: "hard", type: "text",
    text: "Kata tanya bahasa Arab untuk <b>manusia</b> adalah ... (tulis dengan huruf latin)",
    answers: ["man"],
    explain: "Kata tanya untuk manusia adalah مَنْ (man), artinya siapa."
  },
  {
    tag: "Man Hādzā", level: "hard", type: "mcq",
    text: "Bahasa Arab dari kalimat \"Siapa ini? Ini ayah.\" adalah ...",
    options: [
      arb("مَنْ هٰذَا؟ هٰذَا وَالِدٌ"),
      arb("مَا هٰذَا؟ هٰذَا وَالِدٌ"),
      arb("مَنْ هٰذَا؟ هٰذَا لِبَاسٌ"),
      arb("مَا هٰذَا؟ هٰذَا لِبَاسٌ")
    ], answer: 0,
    explain: "Siapa ini = مَنْ هٰذَا؟, ini ayah = هٰذَا وَالِدٌ."
  },

  /* ---------- 3. Mā hādzā ---------- */
  {
    tag: "Mā Hādzā", level: "easy", type: "mcq", grid: true,
    text: `${arb("مَا هٰذَا؟")}<br>Artinya ...`,
    options: ["Apa ini?", "Siapa ini?", "Siapa kamu?", "Berapa umurmu?"], answer: 0,
    explain: "مَا = apa, هٰذَا = ini. مَا هٰذَا؟ artinya apa ini?"
  },
  {
    tag: "Mā Hādzā", level: "easy", type: "mcq", grid: true,
    text: `${arb("مَا هٰذَا؟")} dipakai untuk bertanya tentang ...`,
    options: ["Benda", "Manusia", "Guru", "Ayah"], answer: 0,
    explain: "Catatan: pertanyaan untuk benda memakai مَا هٰذَا؟"
  },
  {
    tag: "Mā Hādzā", level: "normal", type: "mcq",
    text: "Untuk bertanya tentang <b>sepatu</b>, kita memakai ...",
    options: [arb("مَا هٰذَا؟"), arb("مَنْ هٰذَا؟"), arb("مَنْ أَنْتَ؟"), arb("كَمْ عُمْرُكَ؟")], answer: 0,
    explain: "Sepatu adalah benda, jadi ditanya dengan مَا هٰذَا؟ (apa ini?)."
  },
  {
    tag: "Mā Hādzā", level: "normal", type: "mcq",
    text: `${arb("مَا هٰذَا؟")} — ${arb("هٰذَا ...")} 👕<br>Jawaban yang tepat adalah ...`,
    options: [arb("لِبَاسٌ"), arb("وَالِدٌ"), arb("زَمِيْلٌ"), arb("مُعَلِّمٌ")], answer: 0,
    explain: "Gambar baju, jadi jawabannya هٰذَا لِبَاسٌ (ini baju)."
  },
  {
    tag: "Mā Hādzā", level: "normal", type: "mcqm",
    text: `Pilih semua yang ditanyakan dengan ${arb("مَا هٰذَا؟")}`,
    options: ["Baju", "Celana", "Sandal", "Guru", "Anak laki-laki"],
    answers: [0, 1, 2],
    explain: "Baju, celana, dan sandal adalah benda, jadi memakai مَا هٰذَا؟. Guru dan anak adalah manusia."
  },
  {
    tag: "Mā Hādzā", level: "hard", type: "text",
    text: "Kata tanya bahasa Arab untuk <b>benda</b> adalah ... (tulis dengan huruf latin)",
    answers: ["ma", "maa"],
    explain: "Kata tanya untuk benda adalah مَا (mā), artinya apa."
  },
  {
    tag: "Mā Hādzā", level: "hard", type: "essay",
    text: `Kapan kita memakai ${arb("مَنْ هٰذَا؟")} dan kapan memakai ${arb("مَا هٰذَا؟")}?`,
    kunci: [["manusia", "orang"], ["benda", "barang"]],
    model: "Man hādzā untuk bertanya tentang manusia, mā hādzā untuk bertanya tentang benda.",
    explain: "مَنْ هٰذَا؟ (siapa ini?) untuk manusia, مَا هٰذَا؟ (apa ini?) untuk benda."
  },

  /* ---------- 4. Mufradat mudzakkar ---------- */
  {
    tag: "Mufradat Mudzakkar", level: "easy", type: "mcq", grid: true,
    text: `${arb("وَالِدٌ")}<br>Artinya ...`,
    options: ["Ayah", "Anak", "Teman", "Guru"], answer: 0,
    explain: "وَالِدٌ (wālidun) artinya ayah."
  },
  {
    tag: "Mufradat Mudzakkar", level: "easy", type: "mcq", grid: true,
    text: `${arb("اِبْنٌ")}<br>Artinya ...`,
    options: ["Anak laki-laki", "Ayah", "Guru", "Teman"], answer: 0,
    explain: "اِبْنٌ (ibnun) artinya anak laki-laki."
  },
  {
    tag: "Mufradat Mudzakkar", level: "easy", type: "mcq", grid: true,
    text: `${arb("زَمِيْلٌ")}<br>Artinya ...`,
    options: ["Teman laki-laki", "Guru", "Ayah", "Anak"], answer: 0,
    explain: "زَمِيْلٌ (zamīlun) artinya teman laki-laki."
  },
  {
    tag: "Mufradat Mudzakkar", level: "easy", type: "mcq", grid: true,
    text: `${arb("مُعَلِّمٌ")}<br>Artinya ...`,
    options: ["Guru laki-laki", "Teman", "Anak", "Ayah"], answer: 0,
    explain: "مُعَلِّمٌ (mu'allimun) artinya guru laki-laki."
  },
  {
    tag: "Mufradat Mudzakkar", level: "easy", type: "mcq", grid: true,
    text: "Bahasa Arab dari <b>baju</b> adalah ...",
    options: [arb("لِبَاسٌ"), arb("سِرْوَالٌ"), arb("حِذَاءٌ"), arb("نَعْلٌ")], answer: 0,
    explain: "Baju = لِبَاسٌ (libāsun), celana = سِرْوَالٌ, sepatu = حِذَاءٌ, sandal = نَعْلٌ."
  },
  {
    tag: "Mufradat Mudzakkar", level: "easy", type: "mcq", grid: true,
    text: "Bahasa Arab dari <b>sepatu</b> adalah ...",
    options: [arb("حِذَاءٌ"), arb("نَعْلٌ"), arb("لِبَاسٌ"), arb("سِرْوَالٌ")], answer: 0,
    explain: "Sepatu = حِذَاءٌ (ḥidzā'un)."
  },
  {
    tag: "Mufradat Mudzakkar", level: "normal", type: "mcq", grid: true,
    text: `${arb("سِرْوَالٌ")}<br>Artinya ...`,
    options: ["Celana", "Baju", "Sandal", "Sepatu"], answer: 0,
    explain: "سِرْوَالٌ (sirwālun) artinya celana."
  },
  {
    tag: "Mufradat Mudzakkar", level: "normal", type: "mcq", grid: true,
    text: `${arb("نَعْلٌ")}<br>Artinya ...`,
    options: ["Sandal", "Sepatu", "Celana", "Baju"], answer: 0,
    explain: "نَعْلٌ (na'lun) artinya sandal."
  },
  {
    tag: "Mufradat Mudzakkar", level: "normal", type: "match",
    text: "Jodohkan kata bahasa Arab dengan artinya.",
    pairs: [
      { a: arb("وَالِدٌ"), b: "Ayah" },
      { a: arb("اِبْنٌ"), b: "Anak laki-laki" },
      { a: arb("زَمِيْلٌ"), b: "Teman laki-laki" },
      { a: arb("مُعَلِّمٌ"), b: "Guru laki-laki" }
    ],
    explain: "وَالِدٌ ayah, اِبْنٌ anak laki-laki, زَمِيْلٌ teman laki-laki, مُعَلِّمٌ guru laki-laki."
  },
  {
    tag: "Mufradat Mudzakkar", level: "normal", type: "match",
    text: "Jodohkan nama pakaian dengan artinya.",
    pairs: [
      { a: arb("لِبَاسٌ"), b: "Baju" },
      { a: arb("سِرْوَالٌ"), b: "Celana" },
      { a: arb("حِذَاءٌ"), b: "Sepatu" },
      { a: arb("نَعْلٌ"), b: "Sandal" }
    ],
    explain: "لِبَاسٌ baju, سِرْوَالٌ celana, حِذَاءٌ sepatu, نَعْلٌ sandal."
  },
  {
    tag: "Mufradat Mudzakkar", level: "normal", type: "mcqm",
    text: "Pilih semua kata yang artinya <b>manusia</b>.",
    options: [arb("وَالِدٌ"), arb("زَمِيْلٌ"), arb("مُعَلِّمٌ"), arb("لِبَاسٌ"), arb("نَعْلٌ")],
    answers: [0, 1, 2],
    explain: "وَالِدٌ (ayah), زَمِيْلٌ (teman), dan مُعَلِّمٌ (guru) adalah manusia. لِبَاسٌ dan نَعْلٌ adalah benda."
  },
  {
    tag: "Mufradat Mudzakkar", level: "hard", type: "text",
    text: "Bahasa Arab dari <b>ayah</b> adalah ... (tulis dengan huruf latin)",
    answers: ["walidun", "walid", "waalidun", "waalid", "walidu"],
    explain: "Ayah = وَالِدٌ (wālidun)."
  },
  {
    tag: "Mufradat Mudzakkar", level: "hard", type: "text",
    text: "Bahasa Arab dari <b>guru laki-laki</b> adalah ... (tulis dengan huruf latin)",
    answers: ["muallimun", "muallim", "mualimun", "mualim", "muallimu"],
    explain: "Guru laki-laki = مُعَلِّمٌ (mu'allimun)."
  },
  {
    tag: "Mufradat Mudzakkar", level: "hard", type: "text",
    text: `${arb("زَمِيْلٌ")} artinya ... (tulis dalam bahasa Indonesia)`,
    answers: ["teman", "teman laki-laki", "teman laki laki", "kawan", "sahabat"],
    explain: "زَمِيْلٌ (zamīlun) artinya teman laki-laki."
  },

  /* ---------- 5. Hādzā + mufradat ---------- */
  {
    tag: "Hādzā + Mufradat", level: "easy", type: "mcq", grid: true,
    text: `${arb("هٰذَا")}<br>Artinya ...`,
    options: ["Ini", "Itu", "Siapa", "Apa"], answer: 0,
    explain: "هٰذَا (hādzā) artinya ini, untuk laki-laki atau isim mudzakkar."
  },
  {
    tag: "Hādzā + Mufradat", level: "easy", type: "mcq", grid: true,
    text: `${arb("هٰذَا وَالِدٌ")}<br>Artinya ...`,
    options: ["Ini ayah", "Ini anak", "Siapa ayah?", "Ini guru"], answer: 0,
    explain: "هٰذَا = ini, وَالِدٌ = ayah."
  },
  {
    tag: "Hādzā + Mufradat", level: "normal", type: "mcq", grid: true,
    text: "Bahasa Arab dari <b>\"Ini guru\"</b> adalah ...",
    options: [arb("هٰذَا مُعَلِّمٌ"), arb("هٰذَا زَمِيْلٌ"), arb("مَنْ مُعَلِّمٌ"), arb("هٰذَا اِبْنٌ")], answer: 0,
    explain: "Ini = هٰذَا, guru = مُعَلِّمٌ. Jadi هٰذَا مُعَلِّمٌ."
  },
  {
    tag: "Hādzā + Mufradat", level: "normal", type: "mcq", grid: true,
    text: `${arb("هٰذَا وَالِدِي")}<br>Artinya ...`,
    options: ["Ini ayahku", "Ini ayah", "Ini anakku", "Ini temanku"], answer: 0,
    explain: "Huruf ي di ujung kata artinya \"milikku\". وَالِدٌ = ayah, وَالِدِي = ayahku."
  },
  {
    tag: "Hādzā + Mufradat", level: "normal", type: "mcq",
    text: "Kata yang artinya <b>anakku</b> adalah ...",
    options: [arb("ابْنِي"), arb("اِبْنٌ"), arb("وَالِدِي"), arb("زَمِيْلِي")], answer: 0,
    explain: "اِبْنٌ = anak laki-laki. Ditambah ي menjadi ابْنِي = anakku."
  },
  {
    tag: "Hādzā + Mufradat", level: "hard", type: "mcq",
    text: "Huruf yang ditambahkan di ujung kata untuk arti \"milikku\" adalah ...",
    options: [arb("ي") + " (ya)", arb("ة") + " (ta marbuthah)", arb("ن") + " (nun)", arb("هـ") + " (ha)"], answer: 0,
    explain: "Catatan: kata kepemilikan \"aku\" = mufradat ditambah huruf ya (ي). Contoh وَالِدِي (ayahku)."
  },
  {
    tag: "Hādzā + Mufradat", level: "hard", type: "essay",
    text: `Terjemahkan ke bahasa Indonesia:<br>${arb("هٰذَا ابْنِي مُحَمَّدٌ")}`,
    kunci: [["ini"], ["anakku", "anak saya", "putraku"], ["muhammad", "muhamad"]],
    model: "Ini anakku Muhammad.",
    explain: "هٰذَا = ini, ابْنِي = anakku, مُحَمَّدٌ = Muhammad."
  }
];

/* ============================================================
   BAB 2 — مَنِ الْأَوَّلُ؟ urutan angka mudzakkar
   ============================================================ */
const MATERI_ARAB2 = [
  { ico: "🥇", nm: "Urutan Mudzakkar", ds: "الْأَوَّلُ، الثَّانِي، الثَّالِثُ ... الْعَاشِرُ" },
  { ico: "✏️", nm: "Menulis Urutan Mudzakkar", ds: "Mengenali tulisan urutan yang benar" },
  { ico: "🏃‍♂️", nm: "Man + Urutan Mudzakkar", ds: "مَنِ الْأَوَّلُ؟ الْأَوَّلُ مُشْتَاقٌ" },
  { ico: "👦", nm: "Isim Mudzakkar", ds: "Ujungnya tidak ada ta marbuthah (ة)" }
];

const SOAL_ARAB2 = [
  /* ---------- 1. Urutan mudzakkar ---------- */
  {
    tag: "Urutan Mudzakkar", level: "easy", type: "mcq", grid: true,
    text: `${arb("الْأَوَّلُ")}<br>Artinya ...`,
    options: ["Yang pertama", "Yang kedua", "Yang terakhir", "Yang kesepuluh"], answer: 0,
    explain: "الْأَوَّلُ (al-awwalu) artinya yang pertama (kesatu)."
  },
  {
    tag: "Urutan Mudzakkar", level: "easy", type: "mcq", grid: true,
    text: `${arb("الثَّانِي")}<br>Artinya ...`,
    options: ["Yang kedua", "Yang ketiga", "Yang pertama", "Yang kedelapan"], answer: 0,
    explain: "الثَّانِي (ats-tsānī) artinya yang kedua."
  },
  {
    tag: "Urutan Mudzakkar", level: "easy", type: "mcq", grid: true,
    text: `${arb("الثَّالِثُ")}<br>Artinya ...`,
    options: ["Yang ketiga", "Yang kedua", "Yang keempat", "Yang kedelapan"], answer: 0,
    explain: "الثَّالِثُ (ats-tsālitsu) artinya yang ketiga."
  },
  {
    tag: "Urutan Mudzakkar", level: "easy", type: "mcq", grid: true,
    text: "Bahasa Arab dari <b>yang kelima</b> adalah ...",
    options: [arb("الْخَامِسُ"), arb("الْخَامِسَةُ"), arb("الرَّابِعُ"), arb("السَّادِسُ")], answer: 0,
    explain: "Yang kelima (mudzakkar) = الْخَامِسُ (al-khāmisu)."
  },
  {
    tag: "Urutan Mudzakkar", level: "easy", type: "mcq", grid: true,
    text: `${arb("الْعَاشِرُ")}<br>Artinya ...`,
    options: ["Yang kesepuluh", "Yang kesembilan", "Yang pertama", "Yang keenam"], answer: 0,
    explain: "الْعَاشِرُ (al-'āsyiru) artinya yang kesepuluh."
  },
  {
    tag: "Urutan Mudzakkar", level: "normal", type: "mcq", grid: true,
    text: "Bahasa Arab dari <b>yang ketujuh</b> adalah ...",
    options: [arb("السَّابِعُ"), arb("السَّادِسُ"), arb("التَّاسِعُ"), arb("الثَّامِنُ")], answer: 0,
    explain: "Yang ketujuh = السَّابِعُ (as-sābi'u). Yang keenam السَّادِسُ, kedelapan الثَّامِنُ, kesembilan التَّاسِعُ."
  },
  {
    tag: "Urutan Mudzakkar", level: "normal", type: "mcq", grid: true,
    text: "Bahasa Arab dari <b>yang kesembilan</b> adalah ...",
    options: [arb("التَّاسِعُ"), arb("السَّابِعُ"), arb("الْعَاشِرُ"), arb("الثَّامِنُ")], answer: 0,
    explain: "Yang kesembilan = التَّاسِعُ (at-tāsi'u)."
  },
  {
    tag: "Urutan Mudzakkar", level: "normal", type: "mcq",
    text: `${arb("الثَّالِثُ، الرَّابِعُ، ...")}<br>Urutan selanjutnya adalah ...`,
    options: [arb("الْخَامِسُ"), arb("السَّادِسُ"), arb("الثَّانِي"), arb("الْأَوَّلُ")], answer: 0,
    explain: "Setelah الرَّابِعُ (keempat) adalah الْخَامِسُ (kelima)."
  },
  {
    tag: "Urutan Mudzakkar", level: "normal", type: "mcq", grid: true,
    text: `${arb("الْأَخِيْرُ")}<br>Artinya ...`,
    options: ["Yang terakhir", "Yang pertama", "Yang kedua", "Yang sakit"], answer: 0,
    explain: "الْأَخِيْرُ (al-akhīru) artinya yang terakhir."
  },
  {
    tag: "Urutan Mudzakkar", level: "easy", type: "fill",
    text: `${arb("الرَّابِعُ")} artinya yang ke berapa?`,
    layout: [{ t: "word", v: "yang ke-" }, { t: "slot", ans: 4, max: 1 }],
    explain: "الرَّابِعُ (ar-rābi'u) = yang keempat."
  },
  {
    tag: "Urutan Mudzakkar", level: "normal", type: "fill",
    text: `${arb("الثَّامِنُ")} artinya yang ke berapa?`,
    layout: [{ t: "word", v: "yang ke-" }, { t: "slot", ans: 8, max: 2 }],
    explain: "الثَّامِنُ (ats-tsāminu) = yang kedelapan."
  },
  {
    tag: "Urutan Mudzakkar", level: "normal", type: "fill",
    text: `${arb("السَّادِسُ")} artinya yang ke berapa?`,
    layout: [{ t: "word", v: "yang ke-" }, { t: "slot", ans: 6, max: 2 }],
    explain: "السَّادِسُ (as-sādisu) = yang keenam."
  },
  {
    tag: "Urutan Mudzakkar", level: "normal", type: "match",
    text: "Jodohkan urutan dengan angkanya.",
    pairs: [
      { a: arb("الثَّانِي"), b: "2" },
      { a: arb("الْخَامِسُ"), b: "5" },
      { a: arb("السَّابِعُ"), b: "7" },
      { a: arb("التَّاسِعُ"), b: "9" }
    ],
    explain: "الثَّانِي ke-2, الْخَامِسُ ke-5, السَّابِعُ ke-7, التَّاسِعُ ke-9."
  },
  {
    tag: "Urutan Mudzakkar", level: "normal", type: "order",
    text: "Urutkan dari yang pertama.",
    note: "Ketuk berurutan: yang pertama ➜ yang terakhir",
    items: [arb("الْأَوَّلُ"), arb("الثَّانِي"), arb("الثَّالِثُ"), arb("الرَّابِعُ"), arb("الْخَامِسُ")],
    answer: [arb("الْأَوَّلُ"), arb("الثَّانِي"), arb("الثَّالِثُ"), arb("الرَّابِعُ"), arb("الْخَامِسُ")],
    explain: "Urutannya: الْأَوَّلُ (1), الثَّانِي (2), الثَّالِثُ (3), الرَّابِعُ (4), الْخَامِسُ (5)."
  },
  {
    tag: "Urutan Mudzakkar", level: "hard", type: "order",
    text: "Urutkan dari yang keenam.",
    note: "Ketuk berurutan: yang keenam ➜ yang kesepuluh",
    items: [arb("السَّادِسُ"), arb("السَّابِعُ"), arb("الثَّامِنُ"), arb("التَّاسِعُ"), arb("الْعَاشِرُ")],
    answer: [arb("السَّادِسُ"), arb("السَّابِعُ"), arb("الثَّامِنُ"), arb("التَّاسِعُ"), arb("الْعَاشِرُ")],
    explain: "Urutannya: السَّادِسُ (6), السَّابِعُ (7), الثَّامِنُ (8), التَّاسِعُ (9), الْعَاشِرُ (10)."
  },
  {
    tag: "Urutan Mudzakkar", level: "hard", type: "mcqm",
    text: "Pilih semua pasangan yang benar.",
    options: [`${arb("الْأَوَّلُ")} = 1`, `${arb("الثَّالِثُ")} = 3`, `${arb("الْعَاشِرُ")} = 10`, `${arb("السَّابِعُ")} = 6`, `${arb("الثَّانِي")} = 8`],
    answers: [0, 1, 2],
    explain: "السَّابِعُ = 7 (bukan 6) dan الثَّانِي = 2 (bukan 8)."
  },
  {
    tag: "Urutan Mudzakkar", level: "hard", type: "text",
    text: "Bahasa Arab dari <b>yang pertama</b> (mudzakkar) adalah ... (tulis dengan huruf latin)",
    answers: ["al awwalu", "al awwal", "alawwalu", "alawwal", "awwalu", "awwal", "al awalu", "al awal"],
    explain: "Yang pertama = الْأَوَّلُ (al-awwalu)."
  },
  {
    tag: "Urutan Mudzakkar", level: "hard", type: "essay",
    text: "Sebutkan tiga urutan angka mudzakkar dalam bahasa Arab! (tulis dengan huruf latin)",
    kunci: [
      ["awwal", "awal"], ["tsani", "sani", "thani", "tsaani"], ["tsalits", "salis", "thalith", "tsaalits", "tsalis"],
      ["robi", "rabi", "roobi"], ["khamis", "khomis", "khoomis", "khaamis", "kamis"], ["sadis", "saadis"],
      ["sabi", "saabi"], ["tsamin", "samin", "tsaamin", "thamin"], ["tasi", "taasi"], ["asyir", "asir", "aasyir", "ashir"]
    ], min: 3,
    model: "Al-awwalu, ats-tsānī, ats-tsālitsu.",
    explain: "Urutan mudzakkar: al-awwalu, ats-tsānī, ats-tsālitsu, ar-rābi'u, al-khāmisu, as-sādisu, as-sābi'u, ats-tsāminu, at-tāsi'u, al-'āsyiru."
  },

  /* ---------- 2. Menulis urutan mudzakkar ---------- */
  {
    tag: "Menulis Urutan Mudzakkar", level: "normal", type: "mcq", grid: true,
    text: "Tulisan yang benar untuk <b>yang kesepuluh</b> (mudzakkar) adalah ...",
    options: [arb("الْعَاشِرُ"), arb("الْعَاشِرَةُ"), arb("التَّاسِعُ"), arb("الْأَخِيْرُ")], answer: 0,
    explain: "Yang kesepuluh mudzakkar ditulis الْعَاشِرُ, tanpa ة di ujungnya."
  },
  {
    tag: "Menulis Urutan Mudzakkar", level: "normal", type: "mcq", grid: true,
    text: "Tulisan yang benar untuk <b>yang ketiga</b> (mudzakkar) adalah ...",
    options: [arb("الثَّالِثُ"), arb("الثَّالِثَةُ"), arb("الثَّانِي"), arb("الثَّامِنُ")], answer: 0,
    explain: "Yang ketiga mudzakkar ditulis الثَّالِثُ."
  },
  {
    tag: "Menulis Urutan Mudzakkar", level: "normal", type: "mcq",
    text: "Manakah yang <b>bukan</b> tulisan urutan mudzakkar?",
    options: [arb("الْخَامِسَةُ"), arb("الْخَامِسُ"), arb("السَّادِسُ"), arb("السَّابِعُ")], answer: 0,
    explain: "الْخَامِسَةُ berakhiran ة, jadi bentuk muannats. Urutan mudzakkar tidak memakai ة."
  },
  {
    tag: "Menulis Urutan Mudzakkar", level: "hard", type: "mcq", grid: true,
    text: "Urutan mudzakkar yang <b>salah</b> tulisannya adalah ...",
    options: ["Yang kedua = " + arb("الثَّامِنُ"), "Yang kedua = " + arb("الثَّانِي"), "Yang kelima = " + arb("الْخَامِسُ"), "Yang ketujuh = " + arb("السَّابِعُ")], answer: 0,
    explain: "Yang kedua ditulis الثَّانِي. الثَّامِنُ artinya yang kedelapan."
  },
  {
    tag: "Menulis Urutan Mudzakkar", level: "hard", type: "mcq", grid: true,
    text: "Tulisan yang benar untuk <b>yang keempat</b> (mudzakkar) adalah ...",
    options: [arb("الرَّابِعُ"), arb("الرَّابِعَةُ"), arb("الْأَرْبَعُ"), arb("الْخَامِسُ")], answer: 0,
    explain: "Yang keempat mudzakkar ditulis الرَّابِعُ (ar-rābi'u)."
  },

  /* ---------- 3. Man + urutan mudzakkar ---------- */
  {
    tag: "Man + Urutan Mudzakkar", level: "easy", type: "mcq", grid: true,
    text: `${arb("مَنِ الْأَوَّلُ؟")}<br>Artinya ...`,
    options: ["Siapa yang pertama?", "Apa yang pertama?", "Siapa yang terakhir?", "Siapa ini?"], answer: 0,
    explain: "مَنْ = siapa, الْأَوَّلُ = yang pertama. مَنِ الْأَوَّلُ؟ = siapa yang pertama?"
  },
  {
    tag: "Man + Urutan Mudzakkar", level: "normal", type: "mcq", grid: true,
    text: `${arb("مَنِ الثَّانِي؟")}<br>Artinya ...`,
    options: ["Siapa yang kedua?", "Siapa yang ketiga?", "Apa yang kedua?", "Siapa yang kesembilan?"], answer: 0,
    explain: "مَنِ الثَّانِي؟ artinya siapa yang kedua?"
  },
  {
    tag: "Man + Urutan Mudzakkar", level: "normal", type: "mcq",
    text: "Bahasa Arab dari <b>\"Siapa yang ketiga? Yang ketiga aku.\"</b> adalah ...",
    options: [
      arb("مَنِ الثَّالِثُ؟ الثَّالِثُ أَنَا"),
      arb("مَنِ الثَّانِي؟ الثَّانِي أَنَا"),
      arb("مَا الثَّالِثُ؟ الثَّالِثُ أَنَا"),
      arb("مَنِ الثَّالِثُ؟ الثَّالِثُ أَنْتَ")
    ], answer: 0,
    explain: "Siapa = مَنْ, yang ketiga = الثَّالِثُ, aku = أَنَا."
  },
  {
    tag: "Man + Urutan Mudzakkar", level: "normal", type: "mcq", grid: true,
    text: `${arb("أَنْتَ الْعَاشِرُ")}<br>Artinya ...`,
    options: ["Kamu yang kesepuluh", "Aku yang kesepuluh", "Kamu yang pertama", "Dia yang kesepuluh"], answer: 0,
    explain: "أَنْتَ = kamu (laki-laki), الْعَاشِرُ = yang kesepuluh."
  },
  {
    tag: "Man + Urutan Mudzakkar", level: "hard", type: "mcq", grid: true,
    visual: DIALOG_ARAB_LARI,
    text: "Siapa yang pertama dalam lomba lari?",
    options: ["Musytaq", "Ahmad", "Anas", "Fadhl"], answer: 0,
    explain: "الْأَوَّلُ مُشْتَاقٌ = yang pertama Musytaq."
  },
  {
    tag: "Man + Urutan Mudzakkar", level: "hard", type: "mcq", grid: true,
    visual: DIALOG_ARAB_LARI,
    text: "Siapa yang ketiga?",
    options: ["Anas", "Ahmad", "Shalih", "Jihad"], answer: 0,
    explain: "وَالثَّالِثُ أَنَسٌ = dan yang ketiga Anas."
  },
  {
    tag: "Man + Urutan Mudzakkar", level: "hard", type: "mcq", grid: true,
    visual: DIALOG_ARAB_LARI,
    text: "Fadhl berada di urutan ke berapa?",
    options: ["Kesepuluh (terakhir)", "Pertama", "Kesembilan", "Kelima"], answer: 0,
    explain: "Muhammad berkata أَنْتَ الْعَاشِرُ، أَنْتَ الْأَخِيْرُ = kamu yang kesepuluh, kamu yang terakhir."
  },
  {
    tag: "Man + Urutan Mudzakkar", level: "hard", type: "fill",
    visual: DIALOG_ARAB_LARI,
    text: `Muhammad berkata ${arb("وَالتَّاسِعُ أَنَا")}. Muhammad berada di urutan ke berapa?`,
    layout: [{ t: "word", v: "yang ke-" }, { t: "slot", ans: 9, max: 2 }],
    explain: "التَّاسِعُ = yang kesembilan, أَنَا = aku. Jadi Muhammad yang kesembilan."
  },
  {
    tag: "Man + Urutan Mudzakkar", level: "hard", type: "mcqm",
    visual: DIALOG_ARAB_LARI,
    text: "Pilih semua pernyataan yang benar sesuai dialog.",
    options: ["Ahmad yang kedua.", "Jihad yang kelima.", "Shalih yang keempat.", "Anas yang pertama.", "Fadhl yang ketujuh."],
    answers: [0, 1, 2],
    explain: "Ahmad kedua, Jihad kelima, Shalih keempat. Yang pertama Musytaq, dan Fadhl yang kesepuluh."
  },
  {
    tag: "Man + Urutan Mudzakkar", level: "hard", type: "essay",
    text: `Terjemahkan ke bahasa Indonesia:<br>${arb("مَنِ الْخَامِسُ؟ الْخَامِسُ زَمِيْلٌ")}`,
    kunci: [["siapa"], ["kelima", "ke lima", "ke5"], ["teman", "kawan"]],
    model: "Siapa yang kelima? Yang kelima teman.",
    explain: "مَنْ = siapa, الْخَامِسُ = yang kelima, زَمِيْلٌ = teman."
  },

  /* ---------- 4. Isim mudzakkar ---------- */
  {
    tag: "Isim Mudzakkar", level: "easy", type: "mcq",
    text: "Isim mudzakkar adalah isim yang di ujungnya ...",
    options: ["Tidak ada ta marbuthah (ة)", "Ada ta marbuthah (ة)", "Ada huruf ya (ي)", "Ada huruf nun (ن)"], answer: 0,
    explain: "Catatan: isim mudzakkar adalah mufradat yang di ujungnya tidak ada ta marbuthah (ة)."
  },
  {
    tag: "Isim Mudzakkar", level: "normal", type: "mcq", grid: true,
    text: "Kata berikut yang termasuk isim mudzakkar adalah ...",
    options: [arb("زَمِيْلٌ"), arb("زَمِيْلَةٌ"), arb("وَالِدَةٌ"), arb("مُعَلِّمَةٌ")], answer: 0,
    explain: "زَمِيْلٌ tidak berakhiran ة, jadi mudzakkar. Yang lain berakhiran ة (muannats)."
  },
  {
    tag: "Isim Mudzakkar", level: "normal", type: "mcq", grid: true,
    text: "Urutan berikut yang termasuk mudzakkar adalah ...",
    options: [arb("الْخَامِسُ"), arb("الْخَامِسَةُ"), arb("الثَّالِثَةُ"), arb("الْعَاشِرَةُ")], answer: 0,
    explain: "الْخَامِسُ tidak berakhiran ة, jadi mudzakkar."
  },
  {
    tag: "Isim Mudzakkar", level: "normal", type: "mcqm",
    text: "Pilih semua isim mudzakkar.",
    options: [arb("وَالِدٌ"), arb("مُعَلِّمٌ"), arb("الثَّالِثُ"), arb("وَالِدَةٌ"), arb("السَّابِعَةُ")],
    answers: [0, 1, 2],
    explain: "وَالِدٌ، مُعَلِّمٌ، الثَّالِثُ tidak berakhiran ة, jadi mudzakkar. وَالِدَةٌ dan السَّابِعَةُ berakhiran ة."
  },
  {
    tag: "Isim Mudzakkar", level: "hard", type: "mcq",
    text: `Kata ${arb("مُعَلِّمٌ")} termasuk isim mudzakkar karena ...`,
    options: ["Ujungnya tidak ada ta marbuthah", "Ujungnya ada ta marbuthah", "Artinya benda", "Hurufnya banyak"], answer: 0,
    explain: "مُعَلِّمٌ tidak berakhiran ة, jadi isim mudzakkar."
  },
  {
    tag: "Isim Mudzakkar", level: "hard", type: "essay",
    text: "Apa yang dimaksud dengan isim mudzakkar?",
    kunci: [["tidak ada", "tanpa", "tidak memakai", "tidak berakhiran", "tidak ber"], ["marbut", "ta bulat"]],
    model: "Isim mudzakkar adalah isim yang di ujungnya tidak ada ta marbuthah.",
    explain: "Isim mudzakkar adalah mufradat yang di ujungnya tidak ada ta marbuthah (ة), contohnya وَالِدٌ dan الْأَوَّلُ."
  }
];

/* ============================================================
   BAB 3 — مَنِ الْأُوْلَى؟ urutan angka muannats
   ============================================================ */
const MATERI_ARAB3 = [
  { ico: "🥇", nm: "Urutan Muannats", ds: "الْأُوْلَى، الثَّانِيَةُ، الثَّالِثَةُ ... الْعَاشِرَةُ" },
  { ico: "✏️", nm: "Menulis Urutan Muannats", ds: "Mengenali tulisan urutan yang benar" },
  { ico: "🙋‍♀️", nm: "Man + Urutan Muannats", ds: "مَنِ الْأُوْلَى؟ الْعَاشِرَةُ أُخْتِي نَذِيْرَةُ" },
  { ico: "👧", nm: "Isim Muannats", ds: "Ujungnya ada ta marbuthah (ة)" }
];

const SOAL_ARAB3 = [
  /* ---------- 1. Urutan muannats ---------- */
  {
    tag: "Urutan Muannats", level: "easy", type: "mcq", grid: true,
    text: `${arb("الْأُوْلَى")}<br>Artinya ...`,
    options: ["Yang pertama (perempuan)", "Yang kedua (perempuan)", "Yang terakhir", "Yang kesepuluh (perempuan)"], answer: 0,
    explain: "الْأُوْلَى (al-ūlā) artinya yang pertama untuk perempuan."
  },
  {
    tag: "Urutan Muannats", level: "easy", type: "mcq", grid: true,
    text: `${arb("الثَّانِيَةُ")}<br>Artinya ...`,
    options: ["Yang kedua", "Yang ketiga", "Yang kedelapan", "Yang pertama"], answer: 0,
    explain: "الثَّانِيَةُ (ats-tsāniyatu) artinya yang kedua (perempuan)."
  },
  {
    tag: "Urutan Muannats", level: "easy", type: "mcq", grid: true,
    text: `${arb("الْخَامِسَةُ")}<br>Artinya ...`,
    options: ["Yang kelima", "Yang keenam", "Yang keempat", "Yang ketujuh"], answer: 0,
    explain: "الْخَامِسَةُ (al-khāmisatu) artinya yang kelima (perempuan)."
  },
  {
    tag: "Urutan Muannats", level: "easy", type: "mcq", grid: true,
    text: "Bahasa Arab dari <b>yang ketiga</b> untuk perempuan adalah ...",
    options: [arb("الثَّالِثَةُ"), arb("الثَّالِثُ"), arb("الثَّانِيَةُ"), arb("الثَّامِنَةُ")], answer: 0,
    explain: "Yang ketiga (muannats) = الثَّالِثَةُ. الثَّالِثُ adalah bentuk mudzakkar."
  },
  {
    tag: "Urutan Muannats", level: "normal", type: "mcq", grid: true,
    text: "Bahasa Arab dari <b>yang kesepuluh</b> untuk perempuan adalah ...",
    options: [arb("الْعَاشِرَةُ"), arb("الْعَاشِرُ"), arb("التَّاسِعَةُ"), arb("السَّابِعَةُ")], answer: 0,
    explain: "Yang kesepuluh (muannats) = الْعَاشِرَةُ (al-'āsyiratu)."
  },
  {
    tag: "Urutan Muannats", level: "normal", type: "mcq", grid: true,
    text: `Bentuk muannats dari ${arb("الثَّالِثُ")} adalah ...`,
    options: [arb("الثَّالِثَةُ"), arb("الثَّانِيَةُ"), arb("الثَّالِثُ"), arb("الثَّامِنَةُ")], answer: 0,
    explain: "Mudzakkar الثَّالِثُ ditambah ة menjadi muannats الثَّالِثَةُ."
  },
  {
    tag: "Urutan Muannats", level: "normal", type: "mcq", grid: true,
    text: `Bentuk muannats dari ${arb("الْأَوَّلُ")} adalah ...`,
    options: [arb("الْأُوْلَى"), arb("الْأَوَّلَةُ"), arb("الثَّانِيَةُ"), arb("الْأَخِيْرُ")], answer: 0,
    explain: "Yang pertama untuk perempuan adalah الْأُوْلَى. Bentuk ini khusus, tidak memakai ة."
  },
  {
    tag: "Urutan Muannats", level: "normal", type: "mcq",
    text: `${arb("السَّادِسَةُ، السَّابِعَةُ، ...")}<br>Urutan selanjutnya adalah ...`,
    options: [arb("الثَّامِنَةُ"), arb("التَّاسِعَةُ"), arb("الْخَامِسَةُ"), arb("الثَّامِنُ")], answer: 0,
    explain: "Setelah السَّابِعَةُ (ketujuh) adalah الثَّامِنَةُ (kedelapan)."
  },
  {
    tag: "Urutan Muannats", level: "easy", type: "fill",
    text: `${arb("الرَّابِعَةُ")} artinya yang ke berapa?`,
    layout: [{ t: "word", v: "yang ke-" }, { t: "slot", ans: 4, max: 1 }],
    explain: "الرَّابِعَةُ (ar-rābi'atu) = yang keempat (perempuan)."
  },
  {
    tag: "Urutan Muannats", level: "normal", type: "fill",
    text: `${arb("التَّاسِعَةُ")} artinya yang ke berapa?`,
    layout: [{ t: "word", v: "yang ke-" }, { t: "slot", ans: 9, max: 2 }],
    explain: "التَّاسِعَةُ (at-tāsi'atu) = yang kesembilan (perempuan)."
  },
  {
    tag: "Urutan Muannats", level: "normal", type: "fill",
    text: `${arb("السَّابِعَةُ")} artinya yang ke berapa?`,
    layout: [{ t: "word", v: "yang ke-" }, { t: "slot", ans: 7, max: 2 }],
    explain: "السَّابِعَةُ (as-sābi'atu) = yang ketujuh (perempuan)."
  },
  {
    tag: "Urutan Muannats", level: "normal", type: "match",
    text: "Jodohkan urutan mudzakkar dengan pasangan muannatsnya.",
    pairs: [
      { a: arb("الثَّانِي"), b: arb("الثَّانِيَةُ") },
      { a: arb("الْخَامِسُ"), b: arb("الْخَامِسَةُ") },
      { a: arb("الثَّامِنُ"), b: arb("الثَّامِنَةُ") },
      { a: arb("الْعَاشِرُ"), b: arb("الْعَاشِرَةُ") }
    ],
    explain: "Bentuk muannats dibuat dengan menambah ة: الثَّانِيَةُ، الْخَامِسَةُ، الثَّامِنَةُ، الْعَاشِرَةُ."
  },
  {
    tag: "Urutan Muannats", level: "normal", type: "order",
    text: "Urutkan dari yang pertama.",
    note: "Ketuk berurutan: yang pertama ➜ yang terakhir",
    items: [arb("الْأُوْلَى"), arb("الثَّانِيَةُ"), arb("الثَّالِثَةُ"), arb("الرَّابِعَةُ"), arb("الْخَامِسَةُ")],
    answer: [arb("الْأُوْلَى"), arb("الثَّانِيَةُ"), arb("الثَّالِثَةُ"), arb("الرَّابِعَةُ"), arb("الْخَامِسَةُ")],
    explain: "Urutannya: الْأُوْلَى (1), الثَّانِيَةُ (2), الثَّالِثَةُ (3), الرَّابِعَةُ (4), الْخَامِسَةُ (5)."
  },
  {
    tag: "Urutan Muannats", level: "hard", type: "order",
    text: "Urutkan dari yang keenam.",
    note: "Ketuk berurutan: yang keenam ➜ yang kesepuluh",
    items: [arb("السَّادِسَةُ"), arb("السَّابِعَةُ"), arb("الثَّامِنَةُ"), arb("التَّاسِعَةُ"), arb("الْعَاشِرَةُ")],
    answer: [arb("السَّادِسَةُ"), arb("السَّابِعَةُ"), arb("الثَّامِنَةُ"), arb("التَّاسِعَةُ"), arb("الْعَاشِرَةُ")],
    explain: "Urutannya: السَّادِسَةُ (6), السَّابِعَةُ (7), الثَّامِنَةُ (8), التَّاسِعَةُ (9), الْعَاشِرَةُ (10)."
  },
  {
    tag: "Urutan Muannats", level: "hard", type: "mcqm",
    text: "Pilih semua pasangan yang benar.",
    options: [`${arb("الثَّانِيَةُ")} = 2`, `${arb("السَّادِسَةُ")} = 6`, `${arb("الْعَاشِرَةُ")} = 10`, `${arb("الثَّامِنَةُ")} = 3`, `${arb("الْخَامِسَةُ")} = 7`],
    answers: [0, 1, 2],
    explain: "الثَّامِنَةُ = 8 (bukan 3) dan الْخَامِسَةُ = 5 (bukan 7)."
  },
  {
    tag: "Urutan Muannats", level: "hard", type: "text",
    text: "Bahasa Arab dari <b>yang pertama</b> untuk perempuan adalah ... (tulis dengan huruf latin)",
    answers: ["al ula", "alula", "ula", "al uula", "aluula", "uula", "al uulaa", "al ulaa", "al uwla"],
    explain: "Yang pertama untuk perempuan = الْأُوْلَى (al-ūlā)."
  },
  {
    tag: "Urutan Muannats", level: "hard", type: "essay",
    text: "Sebutkan tiga urutan angka muannats dalam bahasa Arab! (tulis dengan huruf latin)",
    kunci: [
      ["ula", "uula", "uwla"], ["tsaniyah", "saniyah", "tsaniyat", "thaniyah", "tsaaniyah", "tsaniah"],
      ["tsalitsah", "salisah", "tsalitsat", "thalithah", "tsaalitsah", "tsalisah"], ["robiah", "rabiah", "robiat", "rabiat", "roobiah"],
      ["khamisah", "khomisah", "khamisat", "khoomisah", "kamisah"], ["sadisah", "saadisah", "sadisat"],
      ["sabiah", "saabiah", "sabiat"], ["tsaminah", "saminah", "tsaminat", "thaminah"], ["tasiah", "taasiah", "tasiat"],
      ["asyirah", "asirah", "asyirat", "aasyirah"]
    ], min: 3,
    model: "Al-ūlā, ats-tsāniyah, ats-tsālitsah.",
    explain: "Urutan muannats: al-ūlā, ats-tsāniyah, ats-tsālitsah, ar-rābi'ah, al-khāmisah, as-sādisah, as-sābi'ah, ats-tsāminah, at-tāsi'ah, al-'āsyirah."
  },

  /* ---------- 2. Menulis urutan muannats ---------- */
  {
    tag: "Menulis Urutan Muannats", level: "normal", type: "mcq", grid: true,
    text: "Tulisan yang benar untuk <b>yang keenam</b> (muannats) adalah ...",
    options: [arb("السَّادِسَةُ"), arb("السَّادِسُ"), arb("السَّابِعَةُ"), arb("الثَّامِنَةُ")], answer: 0,
    explain: "Yang keenam muannats ditulis السَّادِسَةُ, dengan ة di ujungnya."
  },
  {
    tag: "Menulis Urutan Muannats", level: "normal", type: "mcq", grid: true,
    text: "Tulisan yang benar untuk <b>yang kedua</b> (muannats) adalah ...",
    options: [arb("الثَّانِيَةُ"), arb("الثَّانِي"), arb("الثَّالِثَةُ"), arb("الثَّامِنَةُ")], answer: 0,
    explain: "Yang kedua muannats ditulis الثَّانِيَةُ."
  },
  {
    tag: "Menulis Urutan Muannats", level: "hard", type: "mcq", grid: true,
    text: "Urutan muannats yang <b>salah</b> tulisannya adalah ...",
    options: ["Yang kelima = " + arb("الْخَامِسُ"), "Yang kelima = " + arb("الْخَامِسَةُ"), "Yang ketiga = " + arb("الثَّالِثَةُ"), "Yang kesepuluh = " + arb("الْعَاشِرَةُ")], answer: 0,
    explain: "Yang kelima muannats ditulis الْخَامِسَةُ (dengan ة). الْخَامِسُ adalah bentuk mudzakkar."
  },
  {
    tag: "Menulis Urutan Muannats", level: "hard", type: "mcq", grid: true,
    text: "Huruf yang ditambahkan pada urutan mudzakkar untuk menjadi muannats adalah ...",
    options: [arb("ة") + " (ta marbuthah)", arb("ي") + " (ya)", arb("ن") + " (nun)", arb("ا") + " (alif)"], answer: 0,
    explain: "Contoh: الثَّانِي → الثَّانِيَةُ, الْخَامِسُ → الْخَامِسَةُ. Yang ditambahkan adalah ة."
  },

  /* ---------- 3. Man + urutan muannats ---------- */
  {
    tag: "Man + Urutan Muannats", level: "easy", type: "mcq", grid: true,
    text: `${arb("مَنِ الْأُوْلَى؟")}<br>Artinya ...`,
    options: ["Siapa yang pertama?", "Apa yang pertama?", "Siapa yang terakhir?", "Siapa ini?"], answer: 0,
    explain: "مَنْ = siapa, الْأُوْلَى = yang pertama (perempuan)."
  },
  {
    tag: "Man + Urutan Muannats", level: "normal", type: "mcq", grid: true,
    text: `${arb("مَنِ الثَّالِثَةُ؟")}<br>Artinya ...`,
    options: ["Siapa yang ketiga?", "Siapa yang kedua?", "Apa yang ketiga?", "Siapa yang kedelapan?"], answer: 0,
    explain: "مَنِ الثَّالِثَةُ؟ artinya siapa yang ketiga? (perempuan)."
  },
  {
    tag: "Man + Urutan Muannats", level: "normal", type: "mcq", grid: true,
    text: `${arb("أُسْكُتِي")}<br>Artinya ...`,
    options: ["Diamlah!", "Selamat!", "Aku tidak akan diam", "Siapa ini?"], answer: 0,
    explain: "أُسْكُتِي artinya diamlah! (kepada perempuan)."
  },
  {
    tag: "Man + Urutan Muannats", level: "normal", type: "mcq", grid: true,
    text: `${arb("لَنْ أَسْكُتَ")}<br>Artinya ...`,
    options: ["Aku tidak akan diam", "Diamlah!", "Selamat!", "Aku yang pertama"], answer: 0,
    explain: "لَنْ أَسْكُتَ artinya aku tidak akan diam."
  },
  {
    tag: "Man + Urutan Muannats", level: "normal", type: "mcq", grid: true,
    text: `${arb("مُبَارَكٌ")} diucapkan untuk ...`,
    options: ["Memberi selamat", "Menyuruh diam", "Bertanya umur", "Menjawab salam"], answer: 0,
    explain: "مُبَارَكٌ (mubārak) diucapkan untuk memberi selamat."
  },
  {
    tag: "Man + Urutan Muannats", level: "hard", type: "mcq", grid: true,
    visual: DIALOG_ARAB_KHAULAH,
    text: "Siapa yang kesepuluh?",
    options: ["Nadzirah, saudara Khaulah", "Khadijah", "Khaulah", "Lathifah"], answer: 0,
    explain: "الْعَاشِرَةُ أُخْتِي نَذِيْرَةُ = yang kesepuluh saudara perempuanku Nadzirah."
  },
  {
    tag: "Man + Urutan Muannats", level: "hard", type: "mcq",
    visual: DIALOG_ARAB_KHAULAH,
    text: "Apa yang dikatakan Khadijah kepada Khaulah?",
    options: [arb("أُسْكُتِي") + " (diamlah)", arb("أَهْلًا وَسَهْلًا") + " (selamat datang)", arb("مَنْ هٰذَا؟") + " (siapa ini?)", arb("أَنَا مُعَلِّمٌ") + " (saya guru)"], answer: 0,
    explain: "Khadijah berkata أُسْكُتِي (diamlah), lalu مُبَارَكٌ (selamat)."
  },
  {
    tag: "Man + Urutan Muannats", level: "hard", type: "mcqm",
    visual: DIALOG_ARAB_KHAULAH,
    text: "Pilih semua pernyataan yang benar sesuai dialog.",
    options: ["Khaulah menghitung dari الْأُوْلَى sampai الْعَاشِرَةُ.", "Khadijah berkata أُسْكُتِي.", "Khadijah memberi selamat: مُبَارَكٌ.", "Yang kesepuluh adalah Khadijah."],
    answers: [0, 1, 2],
    explain: "Yang kesepuluh adalah Nadzirah, saudara perempuan Khaulah."
  },
  {
    tag: "Man + Urutan Muannats", level: "hard", type: "essay",
    text: `Terjemahkan ke bahasa Indonesia:<br>${arb("الْعَاشِرَةُ أُخْتِي نَذِيْرَةُ")}`,
    kunci: [["kesepuluh", "ke sepuluh", "ke10"], ["saudara", "kakak", "adik", "kakakku", "adikku"], ["nadzirah", "nadirah", "nazirah", "nadhirah"]],
    model: "Yang kesepuluh saudara perempuanku Nadzirah.",
    explain: "الْعَاشِرَةُ = yang kesepuluh, أُخْتِي = saudara perempuanku, نَذِيْرَةُ = Nadzirah."
  },

  /* ---------- 4. Isim muannats ---------- */
  {
    tag: "Isim Muannats", level: "easy", type: "mcq",
    text: "Isim muannats adalah isim yang di ujungnya ...",
    options: ["Ada ta marbuthah (ة)", "Tidak ada ta marbuthah", "Ada huruf ya (ي)", "Ada huruf nun (ن)"], answer: 0,
    explain: "Catatan: isim muannats adalah mufradat yang di ujungnya ada ta marbuthah (ة)."
  },
  {
    tag: "Isim Muannats", level: "normal", type: "mcq", grid: true,
    text: "Kata berikut yang termasuk isim muannats adalah ...",
    options: [arb("حَقِيْبَةٌ"), arb("قَلَمٌ"), arb("زَمِيْلٌ"), arb("وَالِدٌ")], answer: 0,
    explain: "حَقِيْبَةٌ (tas) berakhiran ة, jadi muannats."
  },
  {
    tag: "Isim Muannats", level: "normal", type: "mcq", grid: true,
    text: "Urutan berikut yang termasuk muannats adalah ...",
    options: [arb("الثَّامِنَةُ"), arb("الثَّامِنُ"), arb("السَّابِعُ"), arb("الْعَاشِرُ")], answer: 0,
    explain: "الثَّامِنَةُ berakhiran ة, jadi muannats."
  },
  {
    tag: "Isim Muannats", level: "normal", type: "mcqm",
    text: "Pilih semua isim muannats.",
    options: [arb("سَيَّارَةٌ"), arb("حَقِيْبَةٌ"), arb("الرَّابِعَةُ"), arb("قَلَمٌ"), arb("الرَّابِعُ")],
    answers: [0, 1, 2],
    explain: "سَيَّارَةٌ (mobil), حَقِيْبَةٌ (tas), dan الرَّابِعَةُ berakhiran ة. قَلَمٌ dan الرَّابِعُ tidak."
  },
  {
    tag: "Isim Muannats", level: "hard", type: "mcq",
    text: `Kata ${arb("سَيَّارَةٌ")} termasuk isim muannats karena ...`,
    options: ["Ujungnya ada ta marbuthah", "Ujungnya tidak ada ta marbuthah", "Artinya manusia", "Ada huruf ya"], answer: 0,
    explain: "سَيَّارَةٌ (mobil) berakhiran ة, jadi isim muannats."
  },
  {
    tag: "Isim Muannats", level: "hard", type: "essay",
    text: "Apa perbedaan isim mudzakkar dan isim muannats?",
    kunci: [["mudzakkar", "mudzakar", "muzakar", "muzakkar"], ["muannats", "muanats", "muannas", "muanas"], ["marbut", "ta bulat"]],
    model: "Isim mudzakkar ujungnya tidak ada ta marbuthah, isim muannats ujungnya ada ta marbuthah.",
    explain: "Mudzakkar: ujungnya tidak ada ta marbuthah (ة). Muannats: ujungnya ada ta marbuthah (ة)."
  }
];

/* ============================================================
   BAB 4 — مَنْ هٰذِهِ & مَا هٰذِهِ
   ============================================================ */
const MATERI_ARAB4 = [
  { ico: "🤝", nm: "Perkenalan Perempuan", ds: "هٰذِهِ، كَمْ عُمْرُكِ، عُمْرِي أَرْبَعُوْنَ عَامًا" },
  { ico: "🙋‍♀️", nm: "Man Hādzihi", ds: "مَنْ هٰذِهِ؟ = Siapa ini? (perempuan)" },
  { ico: "👜", nm: "Mā Hādzihi", ds: "مَا هٰذِهِ؟ = Apa ini? (benda muannats)" },
  { ico: "📗", nm: "Mufradat Muannats", ds: "وَالِدَةٌ، اِبْنَةٌ، زَمِيْلَةٌ، مُعَلِّمَةٌ" },
  { ico: "🧩", nm: "Hādzihi + Mufradat", ds: "هٰذِهِ وَالِدَةٌ، هٰذِهِ وَالِدَتِي" }
];

const SOAL_ARAB4 = [
  /* ---------- 1. Perkenalan perempuan ---------- */
  {
    tag: "Perkenalan Perempuan", level: "easy", type: "mcq",
    text: "Untuk memperkenalkan <b>perempuan</b>, kita memakai kata ...",
    options: [arb("هٰذِهِ"), arb("هٰذَا"), arb("مَا"), arb("مَنْ")], answer: 0,
    explain: "هٰذِهِ (hādzihi) dipakai untuk perempuan atau isim muannats."
  },
  {
    tag: "Perkenalan Perempuan", level: "easy", type: "mcq", grid: true,
    text: `${arb("هٰذِهِ")}<br>Artinya ...`,
    options: ["Ini (perempuan)", "Siapa", "Apa", "Ini (laki-laki)"], answer: 0,
    explain: "هٰذِهِ artinya ini, untuk perempuan atau isim muannats."
  },
  {
    tag: "Perkenalan Perempuan", level: "normal", type: "mcq", grid: true,
    text: `${arb("أَرْبَعُوْنَ")}<br>Artinya ...`,
    options: ["Empat puluh", "Empat", "Sembilan", "Sepuluh"], answer: 0,
    explain: "أَرْبَعُوْنَ (arba'ūn) artinya empat puluh (40)."
  },
  {
    tag: "Perkenalan Perempuan", level: "normal", type: "mcq", grid: true,
    text: `${arb("عَامٌ")}<br>Artinya ...`,
    options: ["Tahun", "Umur", "Bulan", "Hari"], answer: 0,
    explain: "عَامٌ ('āmun) artinya tahun."
  },
  {
    tag: "Perkenalan Perempuan", level: "normal", type: "mcq", grid: true,
    text: `${arb("كَيْفَ حَالُكَ؟")}<br>Artinya ...`,
    options: ["Apa kabar?", "Berapa umurmu?", "Siapa ini?", "Apa ini?"], answer: 0,
    explain: "كَيْفَ حَالُكَ؟ artinya apa kabar?"
  },
  {
    tag: "Perkenalan Perempuan", level: "hard", type: "fill",
    visual: DIALOG_ARAB_HIBAH,
    text: "Berapa umur Lathifah?",
    layout: [{ t: "slot", ans: 40, max: 2 }, { t: "word", v: "tahun" }],
    explain: "Lathifah menjawab عُمْرِي أَرْبَعُوْنَ عَامًا, artinya umurku empat puluh tahun."
  },
  {
    tag: "Perkenalan Perempuan", level: "hard", type: "mcq", grid: true,
    visual: DIALOG_ARAB_HIBAH,
    text: "Siapa nama teman (زَمِيْلَةٌ) Batul?",
    options: ["Lathifah", "Hibah", "Khaulah", "Nadzirah"], answer: 0,
    explain: "Batul berkata وَهٰذِهِ زَمِيْلَتِي لَطِيْفَةُ, artinya dan ini temanku Lathifah."
  },
  {
    tag: "Perkenalan Perempuan", level: "hard", type: "mcq",
    visual: DIALOG_ARAB_HIBAH,
    text: `Hibah berkata ${arb("هٰذِهِ وَالِدَتِي")}. Artinya ...`,
    options: ["Ini ibuku", "Ini ayahku", "Ini anakku", "Ini temanku"], answer: 0,
    explain: "وَالِدَةٌ = ibu, وَالِدَتِي = ibuku."
  },
  {
    tag: "Perkenalan Perempuan", level: "hard", type: "mcq",
    text: `Bahasa Arab dari <b>"Berapa umurmu, Lathifah?"</b> adalah ...`,
    options: [arb("كَمْ عُمْرُكِ يَا لَطِيْفَةُ؟"), arb("مَنْ هٰذِهِ يَا لَطِيْفَةُ؟"), arb("مَا هٰذِهِ يَا لَطِيْفَةُ؟"), arb("كَيْفَ حَالُكِ يَا لَطِيْفَةُ؟")], answer: 0,
    explain: "Berapa umurmu = كَمْ عُمْرُكِ (untuk perempuan)."
  },

  /* ---------- 2. Man hādzihi ---------- */
  {
    tag: "Man Hādzihi", level: "easy", type: "mcq", grid: true,
    text: `${arb("مَنْ هٰذِهِ؟")}<br>Artinya ...`,
    options: ["Siapa ini? (perempuan)", "Apa ini?", "Berapa umurmu?", "Apa kabar?"], answer: 0,
    explain: "مَنْ هٰذِهِ؟ artinya siapa ini? untuk perempuan."
  },
  {
    tag: "Man Hādzihi", level: "normal", type: "mcq",
    text: "Untuk bertanya tentang <b>ibu</b>, kita memakai ...",
    options: [arb("مَنْ هٰذِهِ؟"), arb("مَا هٰذِهِ؟"), arb("مَنْ هٰذَا؟"), arb("مَا هٰذَا؟")], answer: 0,
    explain: "Ibu adalah manusia perempuan, jadi memakai مَنْ (manusia) dan هٰذِهِ (perempuan)."
  },
  {
    tag: "Man Hādzihi", level: "normal", type: "mcq",
    text: `${arb("مَنْ هٰذِهِ؟")} — ${arb("هٰذِهِ ...")} 👩‍🏫<br>Jawaban yang tepat adalah ...`,
    options: [arb("مُعَلِّمَةٌ"), arb("مُعَلِّمٌ"), arb("حَقِيْبَةٌ"), arb("سَيَّارَةٌ")], answer: 0,
    explain: "Gambar guru perempuan, jadi هٰذِهِ مُعَلِّمَةٌ (ini guru perempuan)."
  },
  {
    tag: "Man Hādzihi", level: "normal", type: "mcqm",
    text: `Pilih semua yang ditanyakan dengan ${arb("مَنْ هٰذِهِ؟")}`,
    options: ["Ibu", "Anak perempuan", "Teman perempuan", "Ayah", "Tas"],
    answers: [0, 1, 2],
    explain: "Ibu, anak perempuan, dan teman perempuan adalah manusia perempuan. Ayah memakai مَنْ هٰذَا؟, tas memakai مَا هٰذِهِ؟."
  },
  {
    tag: "Man Hādzihi", level: "hard", type: "mcq",
    text: `Bahasa Arab dari <b>"Siapa ini? Ini anak perempuan."</b> adalah ...`,
    options: [arb("مَنْ هٰذِهِ؟ هٰذِهِ اِبْنَةٌ"), arb("مَنْ هٰذَا؟ هٰذَا اِبْنٌ"), arb("مَا هٰذِهِ؟ هٰذِهِ اِبْنَةٌ"), arb("مَنْ هٰذِهِ؟ هٰذَا اِبْنَةٌ")], answer: 0,
    explain: "Siapa ini (perempuan) = مَنْ هٰذِهِ؟, ini anak perempuan = هٰذِهِ اِبْنَةٌ."
  },
  {
    tag: "Man Hādzihi", level: "hard", type: "text",
    text: "Kata tunjuk \"ini\" untuk <b>perempuan</b> adalah ... (tulis dengan huruf latin)",
    answers: ["hadzihi", "hadihi", "hazihi", "hadhihi", "haadzihi", "hadzih", "hadzihii"],
    explain: "Kata tunjuk untuk perempuan adalah هٰذِهِ (hādzihi)."
  },

  /* ---------- 3. Mā hādzihi ---------- */
  {
    tag: "Mā Hādzihi", level: "easy", type: "mcq", grid: true,
    text: `${arb("مَا هٰذِهِ؟")}<br>Artinya ...`,
    options: ["Apa ini?", "Siapa ini?", "Apa kabar?", "Berapa umurmu?"], answer: 0,
    explain: "مَا هٰذِهِ؟ artinya apa ini? untuk benda muannats."
  },
  {
    tag: "Mā Hādzihi", level: "normal", type: "mcq",
    text: `${arb("مَا هٰذِهِ؟")} — ${arb("هٰذِهِ ...")} 👜<br>Jawaban yang tepat adalah ...`,
    options: [arb("حَقِيْبَةٌ"), arb("قَلَمٌ"), arb("وَالِدَةٌ"), arb("زَمِيْلَةٌ")], answer: 0,
    explain: "Gambar tas, jadi هٰذِهِ حَقِيْبَةٌ (ini tas)."
  },
  {
    tag: "Mā Hādzihi", level: "normal", type: "mcq",
    text: `${arb("مَا هٰذِهِ؟")} — ${arb("هٰذِهِ ...")} 🚗<br>Jawaban yang tepat adalah ...`,
    options: [arb("سَيَّارَةٌ"), arb("حِذَاءٌ"), arb("اِبْنَةٌ"), arb("مُعَلِّمَةٌ")], answer: 0,
    explain: "Gambar mobil, jadi هٰذِهِ سَيَّارَةٌ (ini mobil)."
  },
  {
    tag: "Mā Hādzihi", level: "normal", type: "mcq",
    text: "Untuk bertanya tentang <b>tas</b> (حَقِيْبَةٌ), kita memakai ...",
    options: [arb("مَا هٰذِهِ؟"), arb("مَنْ هٰذِهِ؟"), arb("مَنْ هٰذَا؟"), arb("كَمْ عُمْرُكِ؟")], answer: 0,
    explain: "Tas adalah benda, dan حَقِيْبَةٌ berakhiran ة (muannats). Jadi memakai مَا هٰذِهِ؟."
  },
  {
    tag: "Mā Hādzihi", level: "hard", type: "essay",
    text: `Kapan kita memakai ${arb("مَنْ هٰذِهِ؟")} dan kapan memakai ${arb("مَا هٰذِهِ؟")}?`,
    kunci: [["manusia", "orang", "perempuan"], ["benda", "barang"]],
    model: "Man hādzihi untuk bertanya tentang manusia perempuan, mā hādzihi untuk bertanya tentang benda muannats.",
    explain: "مَنْ هٰذِهِ؟ untuk manusia perempuan, مَا هٰذِهِ؟ untuk benda muannats."
  },

  /* ---------- 4. Mufradat muannats ---------- */
  {
    tag: "Mufradat Muannats", level: "easy", type: "mcq", grid: true,
    text: `${arb("وَالِدَةٌ")}<br>Artinya ...`,
    options: ["Ibu", "Ayah", "Anak perempuan", "Teman perempuan"], answer: 0,
    explain: "وَالِدَةٌ (wālidatun) artinya ibu."
  },
  {
    tag: "Mufradat Muannats", level: "easy", type: "mcq", grid: true,
    text: `${arb("اِبْنَةٌ")}<br>Artinya ...`,
    options: ["Anak perempuan", "Anak laki-laki", "Ibu", "Guru perempuan"], answer: 0,
    explain: "اِبْنَةٌ (ibnatun) artinya anak perempuan."
  },
  {
    tag: "Mufradat Muannats", level: "easy", type: "mcq", grid: true,
    text: `${arb("زَمِيْلَةٌ")}<br>Artinya ...`,
    options: ["Teman perempuan", "Teman laki-laki", "Ibu", "Anak perempuan"], answer: 0,
    explain: "زَمِيْلَةٌ (zamīlatun) artinya teman perempuan."
  },
  {
    tag: "Mufradat Muannats", level: "easy", type: "mcq", grid: true,
    text: "Bahasa Arab dari <b>guru perempuan</b> adalah ...",
    options: [arb("مُعَلِّمَةٌ"), arb("مُعَلِّمٌ"), arb("زَمِيْلَةٌ"), arb("وَالِدَةٌ")], answer: 0,
    explain: "Guru perempuan = مُعَلِّمَةٌ (mu'allimatun)."
  },
  {
    tag: "Mufradat Muannats", level: "normal", type: "mcq", grid: true,
    text: `Bentuk muannats dari ${arb("زَمِيْلٌ")} adalah ...`,
    options: [arb("زَمِيْلَةٌ"), arb("زَمِيْلِي"), arb("وَالِدَةٌ"), arb("اِبْنَةٌ")], answer: 0,
    explain: "زَمِيْلٌ (teman laki-laki) ditambah ة menjadi زَمِيْلَةٌ (teman perempuan)."
  },
  {
    tag: "Mufradat Muannats", level: "normal", type: "match",
    text: "Jodohkan kata bahasa Arab dengan artinya.",
    pairs: [
      { a: arb("وَالِدَةٌ"), b: "Ibu" },
      { a: arb("اِبْنَةٌ"), b: "Anak perempuan" },
      { a: arb("زَمِيْلَةٌ"), b: "Teman perempuan" },
      { a: arb("مُعَلِّمَةٌ"), b: "Guru perempuan" }
    ],
    explain: "وَالِدَةٌ ibu, اِبْنَةٌ anak perempuan, زَمِيْلَةٌ teman perempuan, مُعَلِّمَةٌ guru perempuan."
  },
  {
    tag: "Mufradat Muannats", level: "normal", type: "match",
    text: "Jodohkan mudzakkar dengan pasangan muannatsnya.",
    pairs: [
      { a: arb("وَالِدٌ"), b: arb("وَالِدَةٌ") },
      { a: arb("اِبْنٌ"), b: arb("اِبْنَةٌ") },
      { a: arb("زَمِيْلٌ"), b: arb("زَمِيْلَةٌ") },
      { a: arb("مُعَلِّمٌ"), b: arb("مُعَلِّمَةٌ") }
    ],
    explain: "Bentuk muannats dibuat dengan menambah ة: وَالِدَةٌ، اِبْنَةٌ، زَمِيْلَةٌ، مُعَلِّمَةٌ."
  },
  {
    tag: "Mufradat Muannats", level: "normal", type: "mcqm",
    text: "Pilih semua mufradat isim muannats.",
    options: [arb("وَالِدَةٌ"), arb("مُعَلِّمَةٌ"), arb("اِبْنَةٌ"), arb("وَالِدٌ"), arb("زَمِيْلٌ")],
    answers: [0, 1, 2],
    explain: "وَالِدَةٌ، مُعَلِّمَةٌ، اِبْنَةٌ berakhiran ة, jadi muannats. وَالِدٌ dan زَمِيْلٌ mudzakkar."
  },
  {
    tag: "Mufradat Muannats", level: "hard", type: "text",
    text: "Bahasa Arab dari <b>ibu</b> adalah ... (tulis dengan huruf latin)",
    answers: ["walidatun", "walidah", "waalidatun", "waalidah", "walidatu", "walidat"],
    explain: "Ibu = وَالِدَةٌ (wālidatun)."
  },
  {
    tag: "Mufradat Muannats", level: "hard", type: "text",
    text: `${arb("مُعَلِّمَةٌ")} artinya ... (tulis dalam bahasa Indonesia)`,
    answers: ["guru perempuan", "guru", "ibu guru", "guru wanita"],
    explain: "مُعَلِّمَةٌ (mu'allimatun) artinya guru perempuan."
  },

  /* ---------- 5. Hādzihi + mufradat ---------- */
  {
    tag: "Hādzihi + Mufradat", level: "easy", type: "mcq", grid: true,
    text: `${arb("هٰذِهِ وَالِدَةٌ")}<br>Artinya ...`,
    options: ["Ini ibu", "Ini ayah", "Siapa ibu?", "Ini anak"], answer: 0,
    explain: "هٰذِهِ = ini, وَالِدَةٌ = ibu."
  },
  {
    tag: "Hādzihi + Mufradat", level: "normal", type: "mcq", grid: true,
    text: `${arb("... وَالِدَةٌ")}<br>Kata yang tepat untuk mengisi titik-titik adalah ...`,
    options: [arb("هٰذِهِ"), arb("هٰذَا"), arb("مَا"), arb("كَمْ")], answer: 0,
    explain: "وَالِدَةٌ berakhiran ة (muannats), jadi memakai هٰذِهِ."
  },
  {
    tag: "Hādzihi + Mufradat", level: "normal", type: "mcq", grid: true,
    text: `${arb("... مُعَلِّمٌ")}<br>Kata yang tepat untuk mengisi titik-titik adalah ...`,
    options: [arb("هٰذَا"), arb("هٰذِهِ"), arb("مَا"), arb("كَمْ")], answer: 0,
    explain: "مُعَلِّمٌ tidak berakhiran ة (mudzakkar), jadi memakai هٰذَا."
  },
  {
    tag: "Hādzihi + Mufradat", level: "normal", type: "mcq", grid: true,
    text: `${arb("... سَيَّارَةٌ")}<br>Kata yang tepat untuk mengisi titik-titik adalah ...`,
    options: [arb("هٰذِهِ"), arb("هٰذَا"), arb("مَنْ"), arb("أَنَا")], answer: 0,
    explain: "سَيَّارَةٌ (mobil) berakhiran ة, jadi memakai هٰذِهِ."
  },
  {
    tag: "Hādzihi + Mufradat", level: "normal", type: "mcq", grid: true,
    text: "Bahasa Arab dari <b>\"Ini temanku (perempuan)\"</b> adalah ...",
    options: [arb("هٰذِهِ زَمِيْلَتِي"), arb("هٰذَا زَمِيْلِي"), arb("هٰذِهِ زَمِيْلَةٌ"), arb("هٰذَا زَمِيْلَتِي")], answer: 0,
    explain: "هٰذِهِ = ini (perempuan), زَمِيْلَتِي = temanku (perempuan)."
  },
  {
    tag: "Hādzihi + Mufradat", level: "hard", type: "mcqm",
    text: "Pilih semua kalimat yang benar.",
    options: [arb("هٰذِهِ اِبْنَةٌ"), arb("هٰذَا اِبْنٌ"), arb("هٰذِهِ مُعَلِّمَةٌ"), arb("هٰذَا وَالِدَةٌ"), arb("هٰذِهِ زَمِيْلٌ")],
    answers: [0, 1, 2],
    explain: "هٰذَا untuk mudzakkar, هٰذِهِ untuk muannats. هٰذَا وَالِدَةٌ dan هٰذِهِ زَمِيْلٌ salah pasangan."
  },
  {
    tag: "Hādzihi + Mufradat", level: "hard", type: "mcq",
    text: "Pernyataan yang benar adalah ...",
    options: [
      `${arb("هٰذَا")} untuk mudzakkar, ${arb("هٰذِهِ")} untuk muannats`,
      `${arb("هٰذَا")} untuk muannats, ${arb("هٰذِهِ")} untuk mudzakkar`,
      `${arb("هٰذَا")} dan ${arb("هٰذِهِ")} untuk benda saja`,
      `${arb("هٰذَا")} dan ${arb("هٰذِهِ")} artinya siapa`
    ], answer: 0,
    explain: "هٰذَا (hādzā) untuk mudzakkar, هٰذِهِ (hādzihi) untuk muannats. Keduanya artinya ini."
  },
  {
    tag: "Hādzihi + Mufradat", level: "hard", type: "essay",
    text: `Terjemahkan ke bahasa Indonesia:<br>${arb("هٰذِهِ ابْنَتِي")}`,
    kunci: [["ini"], ["anakku", "anak saya", "putriku", "anak perempuanku"]],
    model: "Ini anak perempuanku.",
    explain: "هٰذِهِ = ini, ابْنَتِي = anak perempuanku (ي artinya milikku)."
  },
  {
    tag: "Hādzihi + Mufradat", level: "hard", type: "essay",
    text: `Kapan kita memakai ${arb("هٰذَا")} dan kapan memakai ${arb("هٰذِهِ")}?`,
    kunci: [["laki", "mudzakkar", "mudzakar", "muzakar", "muzakkar"], ["perempuan", "wanita", "muannats", "muanats", "muannas", "muanas"]],
    model: "Hādzā untuk laki-laki (mudzakkar), hādzihi untuk perempuan (muannats).",
    explain: "هٰذَا untuk laki-laki atau isim mudzakkar, هٰذِهِ untuk perempuan atau isim muannats."
  }
];

/* ============================================================
   UJIAN ASAS — mengikuti lembar "LATIHAN SOAL BAHASA ARAB KELAS 2":
   A. Pilihan ganda (3 pilihan أ ب ج)
   B. PG kompleks (boleh memilih lebih dari satu)
   C. Menjodohkan
   D. Isian titik-titik
   E. Uraian
   Soal pada lembar itu ikut di sini, ditambah soal sejenis dari
   resume Bab 1–4 supaya tiap ujian mendapat soal acak.
   ============================================================ */
const MATERI_ARAB_ASAS = [
  { ico: "❓", nm: "Kata Tanya", ds: "مَنْ siapa, مَا apa; مَنْ هٰذَا untuk orang, مَا هٰذَا untuk benda" },
  { ico: "💬", nm: "Arti Kalimat", ds: "هٰذَا / هٰذِهِ + mufradat, dan artinya" },
  { ico: "👦👧", nm: "Mudzakkar & Muannats", ds: "Isim muannats ada ta marbuthah (ة) di akhirnya, isim mudzakkar tidak" },
  { ico: "🔢", nm: "Bilangan Urut", ds: "الْأَوَّلُ – الْعَاشِرُ (mudzakkar), الْأُوْلَى – الْعَاشِرَةُ (muannats)" }
];

/* Kosakata dari resume, untuk uraian "tulis 1 kosa kata". Kunci
   berawalan "=" dicocokkan per kata, jadi وَالِد tidak ikut cocok
   pada وَالِدَة. */
const KATA_MUDZAKKAR = ["walidun", "walid", "waalidun", "waalid", "ibnun", "ibn", "zamilun", "zamil",
  "zamiilun", "zamiil", "muallimun", "muallim", "mualimun", "mualim", "hadza", "haadzaa", "hadzaa",
  "والد", "ابن", "زميل", "معلم", "هذا"].map((k) => "=" + k);
const KATA_MUANNATS = ["walidatun", "walidah", "waalidatun", "waalidah", "ibnatun", "ibnah", "zamilatun",
  "zamilah", "zamiilatun", "muallimatun", "muallimah", "mualimatun", "mualimah", "hadzihi", "haadzihi",
  "والدة", "ابنة", "زميلة", "معلمة", "هذه"].map((k) => "=" + k);

const SOAL_ARAB_ASAS = [
  /* ---------- A. Pilihan ganda: 3 pilihan, jawaban benar ditulis pertama ---------- */
  {
    tag: "Kata Tanya", type: "mcq",
    text: "Kata yang memiliki arti \"Apa\" adalah …",
    options: [arb("مَا"), arb("مَنْ"), arb("عَلَى")],
    answer: 0,
    explain: "مَا artinya apa, مَنْ artinya siapa."
  },
  {
    tag: "Kata Tanya", type: "mcq",
    text: "Kata yang memiliki arti \"Siapa\" adalah …",
    options: [arb("مَنْ"), arb("مَا"), arb("هٰذَا")],
    answer: 0,
    explain: "مَنْ artinya siapa, مَا artinya apa, هٰذَا artinya ini."
  },
  {
    tag: "Kata Tanya", type: "mcq",
    text: "Kata tanya yang tepat untuk menanyakan \"Apa ini?\" (benda mudzakkar) adalah …",
    options: [arb("مَا هٰذَا؟"), arb("هٰذَا وَالِدٌ"), arb("وَالِدَةٌ")],
    answer: 0,
    explain: "مَا هٰذَا؟ artinya \"Apa ini?\", dipakai untuk menanyakan benda."
  },
  {
    tag: "Kata Tanya", type: "mcq",
    text: `Untuk menanyakan orang laki-laki, kita bertanya …`,
    options: [arb("مَنْ هٰذَا؟"), arb("مَا هٰذَا؟"), arb("مَا هٰذِهِ؟")],
    answer: 0,
    explain: "مَنْ هٰذَا؟ (siapa ini?) untuk orang laki-laki; مَا untuk benda."
  },
  {
    tag: "Arti Kalimat", type: "mcq",
    text: `${arb("مَنْ هٰذَا؟")} memiliki arti …`,
    options: ["Siapa ini?", "Apa ini?", "Ini buku"],
    answer: 0,
    explain: "مَنْ = siapa, هٰذَا = ini. Jadi مَنْ هٰذَا؟ artinya \"Siapa ini?\""
  },
  {
    tag: "Arti Kalimat", type: "mcq",
    text: `${arb("مَا هٰذِهِ؟")} memiliki arti …`,
    options: ["Apa ini?", "Siapa ini?", "Ini ibu"],
    answer: 0,
    explain: "مَا = apa, هٰذِهِ = ini (untuk muannats). Jadi artinya \"Apa ini?\""
  },
  {
    tag: "Arti Kalimat", type: "mcq",
    text: "Tulisan bahasa Arab yang tepat untuk \"Ini guru (laki-laki)\" adalah …",
    options: [arb("هٰذَا مُعَلِّمٌ"), arb("هٰذِهِ أُمٌّ"), arb("مَنْ أَنْتَ")],
    answer: 0,
    explain: "هٰذَا = ini (laki-laki), مُعَلِّمٌ = guru laki-laki."
  },
  {
    tag: "Arti Kalimat", type: "mcq",
    text: "Tulisan bahasa Arab yang tepat untuk \"Ini teman perempuan\" adalah …",
    options: [arb("هٰذِهِ زَمِيْلَةٌ"), arb("هٰذَا زَمِيْلٌ"), arb("مَنْ هٰذِهِ")],
    answer: 0,
    explain: "هٰذِهِ = ini (perempuan), زَمِيْلَةٌ = teman perempuan."
  },
  {
    tag: "Arti Kalimat", type: "mcq",
    text: `${arb("هٰذَا وَالِدٌ")} artinya …`,
    options: ["Ini ayah", "Ini ibu", "Siapa ayah?"],
    answer: 0,
    explain: "هٰذَا = ini, وَالِدٌ = ayah."
  },
  {
    tag: "Mudzakkar & Muannats", type: "mcq",
    text: `Kata ${arb("وَالِدَةٌ")} disebut isim muannats. Cirinya adalah …`,
    options: ["Ada ta' marbuthah (ة) di akhirnya", "Tidak ada ta' marbuthah di akhirnya", "Kata kepemilikan"],
    answer: 0,
    explain: "Isim muannats ditandai ta' marbuthah (ة) di akhir kata: وَالِدَةٌ."
  },
  {
    tag: "Mudzakkar & Muannats", type: "mcq",
    text: `Kata ${arb("مُعَلِّمٌ")} disebut isim mudzakkar. Cirinya adalah …`,
    options: ["Tidak ada ta' marbuthah di akhirnya", "Ada ta' marbuthah (ة) di akhirnya", "Kata tanya"],
    answer: 0,
    explain: "Isim mudzakkar tidak ada ta' marbuthah di akhirnya: مُعَلِّمٌ. Muannatsnya مُعَلِّمَةٌ."
  },
  {
    tag: "Mudzakkar & Muannats", type: "mcq",
    text: `Bentuk muannats (perempuan) dari ${arb("زَمِيْلٌ")} adalah …`,
    options: [arb("زَمِيْلَةٌ"), arb("زَمِيْلِي"), arb("مُعَلِّمٌ")],
    answer: 0,
    explain: "Tambahkan ta' marbuthah (ة): زَمِيْلٌ → زَمِيْلَةٌ (teman perempuan)."
  },
  {
    tag: "Mudzakkar & Muannats", type: "mcq",
    text: "Untuk menunjuk anak perempuan, kita memakai kata …",
    options: [arb("هٰذِهِ"), arb("هٰذَا"), arb("مَنْ")],
    answer: 0,
    explain: "هٰذِهِ untuk muannats (perempuan), هٰذَا untuk mudzakkar (laki-laki)."
  },
  {
    tag: "Bilangan Urut", type: "mcq",
    text: `${arb("الْأَوَّلُ")} artinya …`,
    options: ["Yang kesatu", "Yang kedua", "Yang kesepuluh"],
    answer: 0,
    explain: "الْأَوَّلُ (al awwalu) = yang kesatu/pertama untuk mudzakkar."
  },
  {
    tag: "Bilangan Urut", type: "mcq",
    text: `${arb("الْعَاشِرُ")} artinya …`,
    options: ["Yang kesepuluh", "Yang kelima", "Yang kesatu"],
    answer: 0,
    explain: "الْعَاشِرُ (al 'aasyiru) = yang kesepuluh."
  },
  {
    tag: "Bilangan Urut", type: "mcq",
    text: "\"Yang ketiga\" untuk perempuan (muannats) dalam bahasa Arab adalah …",
    options: [arb("الثَّالِثَةُ"), arb("الثَّالِثُ"), arb("الثَّانِيَةُ")],
    answer: 0,
    explain: "الثَّالِثُ untuk mudzakkar, الثَّالِثَةُ (ada ة) untuk muannats."
  },
  {
    tag: "Bilangan Urut", type: "mcq",
    text: `${arb("مَنِ الْأَوَّلُ؟")} artinya …`,
    options: ["Siapa yang pertama?", "Apa ini?", "Siapa ini?"],
    answer: 0,
    explain: "مَنْ = siapa, الْأَوَّلُ = yang pertama."
  },

  /* ---------- B. PG kompleks: boleh memilih lebih dari satu ---------- */
  {
    tag: "Bilangan Urut", type: "mcqm",
    text: "Yang termasuk bilangan urut mudzakkar adalah … (boleh memilih lebih dari satu)",
    options: [arb("الثَّالِثُ"), arb("السَّابِعَةُ"), arb("الرَّابِعُ")],
    answers: [0, 2],
    explain: "الثَّالِثُ dan الرَّابِعُ tanpa ة (mudzakkar). السَّابِعَةُ ada ة, jadi muannats."
  },
  {
    tag: "Bilangan Urut", type: "mcqm",
    text: "Yang termasuk bilangan urut muannats adalah … (boleh memilih lebih dari satu)",
    options: [arb("الْخَامِسُ"), arb("الْأُوْلَى"), arb("التَّاسِعَةُ")],
    answers: [1, 2],
    explain: "الْأُوْلَى (yang kesatu) dan التَّاسِعَةُ muannats. الْخَامِسُ mudzakkar."
  },
  {
    tag: "Mudzakkar & Muannats", type: "mcqm",
    text: "Yang termasuk isim muannats adalah … (boleh memilih lebih dari satu)",
    options: [arb("وَالِدَةٌ"), arb("اِبْنٌ"), arb("مُعَلِّمَةٌ")],
    answers: [0, 2],
    explain: "وَالِدَةٌ dan مُعَلِّمَةٌ ada ta' marbuthah (ة). اِبْنٌ mudzakkar."
  },
  {
    tag: "Mudzakkar & Muannats", type: "mcqm",
    text: "Yang termasuk isim mudzakkar adalah … (boleh memilih lebih dari satu)",
    options: [arb("زَمِيْلٌ"), arb("زَمِيْلَةٌ"), arb("وَالِدٌ")],
    answers: [0, 2],
    explain: "زَمِيْلٌ dan وَالِدٌ tanpa ة (mudzakkar). زَمِيْلَةٌ muannats."
  },
  {
    tag: "Kata Tanya", type: "mcqm",
    text: "Yang termasuk kata tanya adalah … (boleh memilih lebih dari satu)",
    options: [arb("مَنْ"), arb("هٰذَا"), arb("مَا")],
    answers: [0, 2],
    explain: "مَنْ (siapa) dan مَا (apa) kata tanya. هٰذَا artinya ini."
  },
  {
    tag: "Arti Kalimat", type: "mcqm",
    text: "Kalimat yang menunjuk perempuan (muannats) adalah … (boleh memilih lebih dari satu)",
    options: [arb("هٰذِهِ مُعَلِّمَةٌ"), arb("هٰذَا اِبْنٌ"), arb("هٰذِهِ وَالِدَةٌ")],
    answers: [0, 2],
    explain: "هٰذِهِ dipakai untuk muannats: هٰذِهِ مُعَلِّمَةٌ, هٰذِهِ وَالِدَةٌ."
  },

  /* ---------- C. Menjodohkan ---------- */
  {
    tag: "Mudzakkar & Muannats", type: "match",
    text: "Hubungkan mufradat dengan jenisnya: mudzakkar atau muannats!",
    pairs: [
      { a: arb("اِبْنٌ"), b: "Mudzakkar" },
      { a: arb("مُعَلِّمَةٌ"), b: "Muannats" },
      { a: arb("زَمِيْلٌ"), b: "Mudzakkar" }
    ],
    explain: "Ada ة di akhir → muannats (مُعَلِّمَةٌ). Tanpa ة → mudzakkar (اِبْنٌ, زَمِيْلٌ)."
  },
  {
    tag: "Mudzakkar & Muannats", type: "match",
    text: "Hubungkan mufradat dengan jenisnya: mudzakkar atau muannats!",
    pairs: [
      { a: arb("وَالِدَةٌ"), b: "Muannats" },
      { a: arb("وَالِدٌ"), b: "Mudzakkar" },
      { a: arb("زَمِيْلَةٌ"), b: "Muannats" }
    ],
    explain: "وَالِدَةٌ dan زَمِيْلَةٌ ada ة (muannats); وَالِدٌ tanpa ة (mudzakkar)."
  },
  {
    tag: "Bilangan Urut", type: "match",
    text: "Hubungkan kosa kata dengan artinya!",
    pairs: [
      { a: `${arb("الْأَوَّلُ")} (al awwalu)`, b: "Yang kesatu" },
      { a: `${arb("الْخَامِسُ")} (al khoomisu)`, b: "Yang kelima" },
      { a: `${arb("الْعَاشِرُ")} (al 'aasyiru)`, b: "Yang kesepuluh" }
    ],
    explain: "الْأَوَّلُ yang kesatu, الْخَامِسُ yang kelima, الْعَاشِرُ yang kesepuluh."
  },
  {
    tag: "Bilangan Urut", type: "match",
    text: "Hubungkan kosa kata dengan artinya!",
    pairs: [
      { a: arb("الثَّانِيَةُ"), b: "Yang kedua" },
      { a: arb("الرَّابِعَةُ"), b: "Yang keempat" },
      { a: arb("التَّاسِعَةُ"), b: "Yang kesembilan" }
    ],
    explain: "الثَّانِيَةُ yang kedua, الرَّابِعَةُ yang keempat, التَّاسِعَةُ yang kesembilan."
  },
  {
    tag: "Arti Kalimat", type: "match",
    text: "Hubungkan kalimat dengan artinya!",
    pairs: [
      { a: arb("مَنْ هٰذَا؟"), b: "Siapa ini?" },
      { a: arb("مَا هٰذَا؟"), b: "Apa ini?" },
      { a: arb("هٰذَا مُعَلِّمٌ"), b: "Ini guru" }
    ],
    explain: "مَنْ = siapa, مَا = apa, هٰذَا = ini, مُعَلِّمٌ = guru."
  },
  {
    tag: "Arti Kalimat", type: "match",
    text: "Hubungkan mufradat dengan artinya!",
    pairs: [
      { a: arb("وَالِدٌ"), b: "Ayah" },
      { a: arb("وَالِدَةٌ"), b: "Ibu" },
      { a: arb("اِبْنٌ"), b: "Anak laki-laki" }
    ],
    explain: "وَالِدٌ ayah, وَالِدَةٌ ibu, اِبْنٌ anak laki-laki."
  },

  /* ---------- D. Isian ---------- */
  {
    tag: "Bilangan Urut", type: "text",
    text: `"Yang kesatu" untuk muannats adalah ${arb("الْأُوْلَى")} (al uulaa). Dalam bentuk mudzakkar ditulis …`,
    answers: ["al awwalu", "al awwal", "awwalu", "awwal", "al awalu", "al awal", "الأول"],
    explain: "Mudzakkar: الْأَوَّلُ (al awwalu). Muannats: الْأُوْلَى (al uulaa)."
  },
  {
    tag: "Mudzakkar & Muannats", type: "text",
    text: "Isim mudzakkar adalah mufradat yang di ujungnya tidak ada ta' marbuthah. Isim muannats adalah mufradat yang di ujungnya … ta' marbuthah.",
    answers: ["ada", "ada ta marbuthah", "ada ta marbuthoh", "ada ta marbutah", "ada ta marbutoh", "terdapat", "ada ة"],
    explain: "Isim muannats ada ta' marbuthah (ة) di ujungnya, misalnya وَالِدَةٌ."
  },
  {
    tag: "Kata Tanya", type: "text",
    text: `Kata tanya ${arb("مَنْ هٰذَا")} (man haadzaa) untuk manusia, sedangkan kata tanya untuk benda adalah …`,
    answers: ["mā hādzā", "ma hadza", "maa haadzaa", "ma haadza", "maa hadza", "ma hadzaa", "ma haza", "ma hadha",
      "ma", "maa", "ma hadzihi", "maa haadzihi", "مَا هٰذَا", "ما"],
    explain: "مَا هٰذَا (mā hādzā) = apa ini? dipakai untuk benda."
  },
  {
    tag: "Kata Tanya", type: "text",
    text: `Kata tanya ${arb("مَنْ")} artinya …`,
    answers: ["siapa"],
    explain: "مَنْ = siapa, مَا = apa."
  },
  {
    tag: "Mudzakkar & Muannats", type: "text",
    text: `Untuk menunjuk orang atau benda perempuan (muannats), kita memakai ${arb("هٰذَا")} (hādzā) atau ${arb("هٰذِهِ")} (hādzihi)? Jawab: …`,
    answers: ["hādzihi", "hadzihi", "haadzihi", "hadihi", "hazihi", "hadhihi", "هذه"],
    explain: "هٰذِهِ (hādzihi) untuk muannats, هٰذَا (hādzā) untuk mudzakkar."
  },
  {
    tag: "Bilangan Urut", type: "text",
    text: `${arb("الثَّالِثُ")} artinya yang ke… (tulis angkanya atau hurufnya)`,
    answers: ["tiga", "3", "ketiga", "ke3", "ke tiga"],
    explain: "الثَّالِثُ = yang ketiga."
  },
  {
    tag: "Bilangan Urut", type: "text",
    text: `${arb("الْعَاشِرَةُ")} artinya yang ke… (tulis angkanya atau hurufnya)`,
    answers: ["sepuluh", "10", "kesepuluh", "ke10", "ke sepuluh"],
    explain: "الْعَاشِرَةُ (al 'aasyirotu) = yang kesepuluh, untuk muannats."
  },
  {
    tag: "Arti Kalimat", type: "text",
    text: `${arb("اِبْنٌ")} artinya anak laki-laki, sedangkan ${arb("اِبْنَةٌ")} artinya anak …`,
    answers: ["perempuan", "wanita", "anak perempuan"],
    explain: "اِبْنَةٌ = anak perempuan (ada ة, muannats)."
  },

  /* ---------- E. Uraian ---------- */
  {
    tag: "Mudzakkar & Muannats", type: "essay",
    text: "Apa perbedaan isim mudzakkar dengan isim muannats? Jelaskan!",
    kunci: [["tidak ada", "tanpa", "laki"], ["perempuan", "wanita", "ada ta", "marbuth", "marbut"]],
    model: "Isim mudzakkar (laki-laki) di ujungnya tidak ada ta' marbuthah, sedangkan isim muannats (perempuan) di ujungnya ada ta' marbuthah (ة).",
    explain: "Contoh: وَالِدٌ (mudzakkar) dan وَالِدَةٌ (muannats)."
  },
  {
    tag: "Bilangan Urut", type: "essay",
    text: `Apa perbedaan ${arb("الْأَوَّلُ")} sampai ${arb("الْعَاشِرُ")} (al awwalu sampai al 'aasyiru) dengan ${arb("الْأُوْلَى")} sampai ${arb("الْعَاشِرَةُ")} (al uulaa sampai al 'aasyirotu)?`,
    kunci: [["tidak ada", "tanpa", "laki", "mudzakar", "mudzakkar"], ["perempuan", "wanita", "ada ta", "marbuth", "marbut", "muannats", "muanats"]],
    model: "Al awwalu sampai al 'aasyiru untuk mudzakkar (laki-laki), tidak ada ta' marbuthah. Al uulaa sampai al 'aasyirotu untuk muannats (perempuan), ada ta' marbuthah.",
    explain: "الْعَاشِرُ (mudzakkar) dan الْعَاشِرَةُ (muannats) dibedakan oleh ة di akhirnya."
  },
  {
    tag: "Mudzakkar & Muannats", type: "essay",
    text: "Tulislah 1 kosa kata mudzakkar dan 1 kosa kata muannats! (boleh huruf Arab atau latin)",
    kunci: [KATA_MUDZAKKAR, KATA_MUANNATS],
    model: "Mudzakkar: وَالِدٌ (walidun). Muannats: وَالِدَةٌ (walidatun).",
    explain: "Mudzakkar misalnya وَالِدٌ, اِبْنٌ, زَمِيْلٌ, مُعَلِّمٌ. Muannats misalnya وَالِدَةٌ, اِبْنَةٌ, زَمِيْلَةٌ, مُعَلِّمَةٌ."
  },
  {
    tag: "Kata Tanya", type: "essay",
    text: `Kapan kita memakai ${arb("مَنْ هٰذَا؟")} dan kapan memakai ${arb("مَا هٰذَا؟")}?`,
    kunci: [["orang", "manusia", "laki"], ["benda", "barang"]],
    model: "مَنْ هٰذَا؟ untuk menanyakan orang (manusia), مَا هٰذَا؟ untuk menanyakan benda.",
    explain: "مَنْ = siapa (orang), مَا = apa (benda)."
  },
  {
    tag: "Arti Kalimat", type: "essay",
    text: `Terjemahkan ke bahasa Indonesia: ${arb("هٰذِهِ مُعَلِّمَةٌ")}`,
    kunci: [["ini"], ["guru", "ustadzah", "bu guru"]],
    model: "Ini guru perempuan.",
    explain: "هٰذِهِ = ini (perempuan), مُعَلِّمَةٌ = guru perempuan."
  },
  {
    tag: "Mudzakkar & Muannats", type: "essay",
    text: `Kapan kita memakai ${arb("هٰذَا")} dan kapan memakai ${arb("هٰذِهِ")}?`,
    kunci: [["laki", "mudzakkar", "mudzakar"], ["perempuan", "wanita", "muannats", "muanats"]],
    model: "هٰذَا untuk laki-laki atau isim mudzakkar, هٰذِهِ untuk perempuan atau isim muannats.",
    explain: "هٰذَا dan هٰذِهِ sama-sama berarti \"ini\"."
  }
];
