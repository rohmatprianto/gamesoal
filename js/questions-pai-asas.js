/* ============================================================
   BANK SOAL — UJIAN ASAS I (Asesmen Sumatif Akhir Semester)
   Pendidikan Agama Islam, Kelas 2 SD. 120 soal.

   - 40 soal pertama diambil dari "Penilaian Akhir Semester I"
     buku PAI dan Budi Pekerti SD Kelas II (hlm. 115–119).
   - 80 soal berikutnya disusun dari bab yang sudah dipelajari:
     Surah An-Nās, Asmaulhusna, Akhlak Terpuji, Azan,
     Salat Fardu, dan Kisah Nabi Nuh.

   Ujian tidak memakai tingkat dan tidak memakai waktu.
   Setiap sesi mengambil 40 soal acak dari bank ini; nilai
   maksimal 100 (40 soal benar semua).

   TIPE SOAL
   - mcq  : pilihan ganda, satu jawaban (answer = indeks)
   - mcqm : pilihan ganda kompleks, jawaban lebih dari satu
            (answers = daftar indeks yang benar)
   - fill : isian angka
   - text : isian singkat berupa kata (answers = jawaban yang
            diterima; huruf besar-kecil, tanda baca, dan tanda
            panjang seperti ā tidak dibedakan)

   Lafal Arab memakai konstanta dari bank bab sebelumnya,
   jadi berkas ini harus dimuat paling akhir.
   ============================================================ */

const arAsas = (t) => `<span class="ar">${t}</span>`;

const MATERI_PAI_ASAS = [
  { ico: "📗", nm: "Surah An-Nās", ds: "Lafal, arti, kandungan, huruf hijaiah, makhraj huruf" },
  { ico: "🕌", nm: "Asmaulhusna", ds: "Al-Ḥafiẓ, Al-Walī, Al-'Alīm, Al-Kabīr dan teladannya" },
  { ico: "💞", nm: "Akhlak Terpuji", ds: "Menyayangi sesama, empati, berkata lembut, jujur" },
  { ico: "📢", nm: "Azan", ds: "Lafal azan, menjawab azan, muazin, dan ikamah" },
  { ico: "🤲", nm: "Salat Fardu", ds: "Syarat, waktu, rakaat, gerakan, dan bacaan salat" },
  { ico: "🚢", nm: "Nabi Nuh", ds: "Kisah, mukjizat kapal, banjir besar, dan teladannya" }
];

const CERITA_ASAS_DIAH = {
  kind: "story",
  title: "Diah dan Tugas Sekolah",
  lines: [
    "Diah tidak mau mengerjakan tugas sekolah.",
    "Diah lebih senang bermain."
  ]
};

const SOAL_PAI_ASAS = [

  /* =========================================================
     A. 40 SOAL DARI PENILAIAN AKHIR SEMESTER I (BUKU)
     ========================================================= */

  {
    tag: "Surah An-Nās", type: "mcq",
    text: AR_NAS_1 + "Lafal di atas artinya ...",
    options: [
      "Katakanlah, \"Aku berlindung kepada Tuhan manusia\"",
      "Katakanlah, \"Aku berlindung dari godaan setan\"",
      "Katakanlah, \"Aku berlindung dari bisikan jin\""
    ],
    answer: 0,
    explain: "Qul a'ūżu birabbin-nās artinya katakanlah, \"Aku berlindung kepada Tuhan manusia\"."
  },
  {
    tag: "Surah An-Nās", type: "mcq", grid: true, visual: CERITA_ASAS_DIAH,
    text: "Maka Diah tergoda dengan bisikan ...",
    options: ["Setan", "Teman", "Tetangga"],
    answer: 0,
    explain: "Malas datang dari bisikan setan."
  },
  {
    tag: "Surah An-Nās", type: "mcq",
    text: "Perhatikan lafal berikut!" + AR_NAS_6 + "Lafal di atas adalah perintah untuk ...",
    options: [
      "Menghindar dari bisikan jin dan manusia",
      "Menghindar dari bisikan teman",
      "Menghindar dari manusia"
    ],
    answer: 0,
    explain: "Minal-jinnati wan-nās artinya dari (golongan) jin dan manusia."
  },
  {
    tag: "Surah An-Nās", type: "mcq", grid: true,
    text: "Huruf " + arAsas("مَ لِ كِ") + " jika ditulis bersambung menjadi ...",
    options: [arAsas("مَلِكِ"), arAsas("مَ لِكِ"), arAsas("مَلِ كِ")],
    answer: 0,
    explain: "Mim, lam, dan kaf bersambung menjadi مَلِكِ (maliki)."
  },
  {
    tag: "Surah An-Nās", type: "mcq", grid: true,
    text: "Perhatikan lafal berikut!" + arAsas("أَعُوْذُ") + "Lafal di atas adalah contoh makhraj huruf ...",
    options: ["Al-jauf", "Al-ḥalq", "Al-lisān"],
    answer: 0,
    explain: "A'ūżu adalah contoh makhraj al-jauf (rongga mulut)."
  },
  {
    tag: "Surah An-Nās", type: "mcq", grid: true,
    text: "Manusia sepantasnya hanya menyembah kepada ...",
    options: ["Allah", "Malaikat", "Nabi"],
    answer: 0,
    explain: "Tiada Tuhan yang patut disembah selain Allah Swt."
  },
  {
    tag: "Surah An-Nās", type: "mcq",
    text: "Ada banyak cara mengajak teman berbuat baik. Salah satunya dengan cara ...",
    options: ["Menasihati teman untuk salat", "Membiarkan teman tidak salat", "Memaksa teman untuk salat"],
    answer: 0,
    explain: "Mengajak kebaikan dilakukan dengan cara yang baik, misalnya menasihati."
  },
  {
    tag: "Surah An-Nās", type: "mcq", grid: true,
    text: "Di Al-Qur'an terdapat banyak surah. Surah An-Nās adalah urutan ke ...",
    options: ["114", "112", "113"],
    answer: 0,
    explain: "Surah An-Nās adalah surah ke-114 dalam Al-Qur'an."
  },
  {
    tag: "Surah An-Nās", type: "mcq",
    text: "Dalam kandungan Surah An-Nās, Allah adalah ...",
    options: [
      "Tempat berlindung dari kejahatan dan bisikan setan",
      "Tempat berlindung dari kesenangan dan kerugian",
      "Tempat berlindung dari kebinasaan dan ketakutan"
    ],
    answer: 0,
    explain: "Allah itu tempat berlindung dari kejahatan dan bisikan setan."
  },
  {
    tag: "Surah An-Nās", type: "mcq", grid: true,
    text: "Huruf " + arAsas("يُ وْ لَ دْ") + " jika ditulis bersambung menjadi ...",
    options: [arAsas("يُوْلَدْ"), arAsas("يُوْلَ دْ"), arAsas("يُ وْلَدْ")],
    answer: 0,
    explain: "Ya, wau, lam, dan dal bersambung menjadi يُوْلَدْ. Wau tidak bisa disambung dengan huruf setelahnya, tetapi tetap ditulis rapat dalam satu kata."
  },
  {
    tag: "Asmaulhusna", type: "mcq", grid: true,
    text: "Allah pencipta langit dan bumi. Allah juga yang memelihara seisinya. Memelihara arti dari asmaulhusna ...",
    options: ["Al-Ḥafiẓ", "Al-Walī", "Al-'Alīm"],
    answer: 0,
    explain: "Al-Ḥafiẓ artinya Maha Memelihara."
  },
  {
    tag: "Asmaulhusna", type: "mcq",
    text: "Bukti Allah pemilik asmaulhusna Al-Walī adalah ...",
    options: [
      "Nabi Yusuf a.s. diselamatkan dari dalamnya sumur",
      "Membagikan rezeki manusia",
      "Memelihara matahari dan bulan"
    ],
    answer: 0,
    explain: "Selamatnya Nabi Yusuf dari dalam sumur adalah bukti Allah Maha Melindungi (Al-Walī)."
  },
  {
    tag: "Asmaulhusna", type: "mcq",
    text: "Manusia itu memiliki ilmu yang terbatas. Agar ilmu manusia terus bertambah maka manusia ...",
    options: [
      "Belajar dan berlatih dengan giat",
      "Belajar dan berlatih jika ada tugas saja",
      "Belajar dan berlatih jika mau ujian saja"
    ],
    answer: 0,
    explain: "Meneladani Al-'Alīm berarti rajin mencari ilmu."
  },
  {
    tag: "Asmaulhusna", type: "mcq", grid: true,
    text: "Allah akan mencatat semua perbuatan manusia. Hal ini sesuai dengan asmaulhusna ...",
    options: ["Al-Kabīr", "Al-Walī", "Al-'Alīm"],
    answer: 0,
    explain: "Al-Kabīr artinya Mahateliti. Tiada perbuatan manusia yang terlepas dari ketelitian Allah."
  },
  {
    tag: "Asmaulhusna", type: "mcq", grid: true,
    text: "Memberi makan duafa adalah contoh sikap asmaulhusna ...",
    options: ["Al-Walī", "Al-'Alīm", "Al-Kabīr"],
    answer: 0,
    explain: "Melindungi dan membantu orang yang lemah adalah wujud meneladani Al-Walī."
  },
  {
    tag: "Asmaulhusna", type: "mcq",
    text: "Allah itu bersifat Al-Ḥafiẓ. Contoh sikap meneladani Al-Ḥafiẓ adalah ...",
    options: ["Memelihara lingkungan", "Mengamati bulan", "Belajar dengan tenang"],
    answer: 0,
    explain: "Meneladani Al-Ḥafiẓ berarti ikut menjaga dan merawat, misalnya memelihara lingkungan."
  },
  {
    tag: "Asmaulhusna", type: "mcq", grid: true,
    text: "Al-Walī artinya ...",
    options: ["Allah Maha Melindungi", "Allah Mahakaya", "Allah Maha Melihat"],
    answer: 0,
    explain: "Al-Walī artinya Allah Maha Melindungi."
  },
  {
    tag: "Asmaulhusna", type: "mcq",
    text: "Allah melindungi hamba-Nya dengan cara ...",
    options: ["Memberi petunjuk dan hidayah", "Memberi rezeki", "Memberi hujan"],
    answer: 0,
    explain: "Allah melindungi makhluk-Nya dengan memberi petunjuk dan hidayah."
  },
  {
    tag: "Akhlak Terpuji", type: "mcq", grid: true,
    text: "Menyayangi sesama merupakan bentuk ...",
    options: ["Rahmat", "Nasihat", "Sedekah"],
    answer: 0,
    explain: "Islam membawa rahmat bagi alam semesta. Salah satu bentuk rahmat yaitu menyayangi sesama."
  },
  {
    tag: "Akhlak Terpuji", type: "mcq", grid: true,
    text: "Ikut merasakan perasaan orang lain adalah sikap ...",
    options: ["Empati", "Sabar", "Pemurah"],
    answer: 0,
    explain: "Empati artinya ikut merasakan perasaan orang lain."
  },
  {
    tag: "Akhlak Terpuji", type: "mcq", grid: true,
    text: "Reno jatuh dari sepeda. Kak Amar menolong Reno. Kak Amar memiliki sikap ...",
    options: ["Empati", "Sabar", "Pemaaf"],
    answer: 0,
    explain: "Berempati berarti menolong dan merasakan kesulitan orang lain."
  },
  {
    tag: "Akhlak Terpuji", type: "mcq",
    text: "Contoh sikap menyayangi sesama adalah ...",
    options: [
      "Reno menjenguk teman yang sedang sakit",
      "Nisa melaporkan uang yang ia temukan kepada guru",
      "Kak Amar tidak menyontek saat ujian"
    ],
    answer: 0,
    explain: "Menjenguk teman yang sakit adalah cara menyayangi teman. Dua pilihan lainnya adalah contoh sikap jujur."
  },
  {
    tag: "Akhlak Terpuji", type: "mcq",
    text: "Nisa memberikan roti kepada kakek. Sikap kakek sebaiknya ...",
    options: ["Mengucapkan terima kasih", "Menolak pemberian roti", "Langsung pergi"],
    answer: 0,
    explain: "Kakek mengucapkan terima kasih kepada Nisa."
  },
  {
    tag: "Akhlak Terpuji", type: "mcq",
    text: "Reno memiliki orang tua yang menyayanginya. Cara Reno membalas kasih sayang orang tua dengan ...",
    options: ["Mematuhi perintah orang tuanya", "Tidur selama libur sekolah", "Tidak mau belajar"],
    answer: 0,
    explain: "Mematuhi perintah orang tua adalah cara menyayangi orang tua."
  },
  {
    tag: "Akhlak Terpuji", type: "mcq", grid: true,
    text: "Muslim yang menjaga lisan akan selamat. Menjaga lisan berarti ...",
    options: ["Berkata lembut", "Berkata bohong", "Berkata pelan-pelan"],
    answer: 0,
    explain: "Berkata lembut berarti menjaga lisan."
  },
  {
    tag: "Akhlak Terpuji", type: "mcq", grid: true,
    text: "Jujur artinya benar. Orang yang jujur akan mendapat ...",
    options: ["Kepercayaan", "Hadiah", "Balasan"],
    answer: 0,
    explain: "Orang yang jujur akan mendapat kepercayaan."
  },
  {
    tag: "Azan", type: "mcq", grid: true,
    text: "Salat sunah kabliah dilakukan sebanyak ...",
    options: ["Dua rakaat", "Tiga rakaat", "Enam rakaat"],
    answer: 0,
    explain: "Di antara azan dan ikamah ada salat sunah kabliah dua rakaat."
  },
  {
    tag: "Azan", type: "mcq", grid: true,
    text: "Muazin adalah orang yang mengumandangkan azan. Muazin memiliki suara ...",
    options: ["Indah dan merdu", "Biasa saja", "Cempreng"],
    answer: 0,
    explain: "Azan dikumandangkan dengan suara keras dan merdu."
  },
  {
    tag: "Azan", type: "mcq", grid: true,
    text: "Ikamah dilakukan ...",
    options: ["Setelah azan", "Sebelum azan", "Setelah salat"],
    answer: 0,
    explain: "Ikamah dikumandangkan setelah azan sebagai tanda salat segera dimulai."
  },
  {
    tag: "Azan", type: "mcq", grid: true,
    text: "Keutamaan menjadi muazin adalah ...",
    options: ["Didoakan Rasulullah", "Mendapat hadiah", "Mendapat pujian"],
    answer: 0,
    explain: "Salah satu keutamaan muazin adalah didoakan Rasulullah saw."
  },
  {
    tag: "Salat Fardu", type: "mcq", grid: true,
    text: "Ketika salat, muslim menghadap ke arah ...",
    options: ["Kiblat", "Timur", "Utara"],
    answer: 0,
    explain: "Menghadap kiblat adalah syarat sah salat."
  },
  {
    tag: "Salat Fardu", type: "mcq", grid: true,
    text: "Gerakan salat membungkukkan badan dengan kedua tangan memegang lutut adalah ...",
    options: ["Rukuk", "Sujud", "Iftitah"],
    answer: 0,
    explain: "Gerakan membungkuk dengan tangan memegang lutut disebut rukuk."
  },
  {
    tag: "Salat Fardu", type: "mcq", grid: true,
    text: "Perhatikan lafal berikut!" + AR_SUJUD + "Lafal di atas adalah bacaan salat ketika ...",
    options: ["Sujud", "Iftitah", "Rukuk"],
    answer: 0,
    explain: "Subḥāna rabbiyal-a'lā wa biḥamdih dibaca ketika sujud."
  },
  {
    tag: "Salat Fardu", type: "mcq", grid: true,
    text: "Nisa berbicara ketika salat. Maka salat Nisa ...",
    options: ["Tidak sah", "Sah", "Diterima"],
    answer: 0,
    explain: "Berbicara saat salat termasuk hal yang membatalkan salat."
  },
  {
    tag: "Salat Fardu", type: "mcq", grid: true,
    text: "Salat fardu dalam sehari dilakukan sebanyak ... waktu",
    options: ["Lima", "Empat", "Tiga"],
    answer: 0,
    explain: "Salat fardu ada lima waktu: Subuh, Zuhur, Asar, Magrib, dan Isya."
  },
  {
    tag: "Nabi Nuh", type: "mcq", grid: true,
    text: "Banjir besar terjadi pada zaman Nabi ...",
    options: ["Nuh a.s.", "Ibrahim a.s.", "Yusuf a.s."],
    answer: 0,
    explain: "Banjir besar terjadi pada zaman Nabi Nuh a.s."
  },
  {
    tag: "Nabi Nuh", type: "mcq",
    text: "Bani Rasib menolak dakwah Nabi Nuh a.s. karena ...",
    options: [
      "Nabi Nuh a.s. dari kalangan miskin",
      "Nabi Nuh a.s. bukan utusan Allah",
      "Nabi Nuh a.s. belum memiliki kapal"
    ],
    answer: 0,
    explain: "Bani Rasib menghina Nabi Nuh sebagai orang miskin."
  },
  {
    tag: "Nabi Nuh", type: "mcq",
    text: "Contoh sikap meneladani Nabi Nuh a.s. adalah ...",
    options: [
      "Mendengarkan saran orang tua",
      "Tidak mau mendengarkan saran dari teman",
      "Berebutan saat mengambil wudu"
    ],
    answer: 0,
    explain: "Mau mendengarkan saran adalah sikap rendah hati seperti Nabi Nuh."
  },
  {
    tag: "Nabi Nuh", type: "mcq",
    text: "Nabi Nuh a.s. menjalankan tugas dengan amanah. Contoh meneladani sikap amanah Nabi Nuh a.s. adalah ...",
    options: ["Melaksanakan perintah orang tua", "Tidak memilih-milih teman", "Sabar menunggu giliran"],
    answer: 0,
    explain: "Mendengarkan dan melaksanakan perintah orang tua adalah contoh sikap amanah."
  },
  {
    tag: "Nabi Nuh", type: "mcq",
    text: "Nabi Nuh a.s. membuat kapal dengan kerja keras. Contoh meneladani sikap kerja keras Nabi Nuh a.s. adalah ...",
    options: ["Menabung untuk masa depan", "Menyontek waktu ujian", "Tidak mau menunggu giliran"],
    answer: 0,
    explain: "Menabung untuk masa depan adalah contoh sikap kerja keras."
  },

  /* =========================================================
     B. 80 SOAL TAMBAHAN DARI BAB SEBELUMNYA
     ========================================================= */

  /* ---------- Surah An-Nās — 14 soal ---------- */
  {
    tag: "Surah An-Nās", type: "text",
    text: "An-Nās artinya ...",
    answers: ["manusia"],
    explain: "An-Nās artinya manusia."
  },
  {
    tag: "Surah An-Nās", type: "fill",
    text: "Surah An-Nās terdiri atas ... ayat",
    layout: [{ t: "slot", ans: 6, max: 1 }],
    explain: "Surah An-Nās terdiri atas 6 ayat."
  },
  {
    tag: "Surah An-Nās", type: "mcqm",
    text: "Pilih semua pernyataan yang benar tentang Surah An-Nās.",
    options: [
      "Turun di kota Makkah",
      "Terdapat pada juz 30",
      "Terdiri atas 6 ayat",
      "Termasuk surah Madaniyah",
      "Surah ke-113"
    ],
    answers: [0, 1, 2],
    explain: "Surah An-Nās: surah Makkiyah (turun di Makkah), juz 30, 6 ayat, surah ke-114."
  },
  {
    tag: "Surah An-Nās", type: "mcq", grid: true,
    text: "Perhatikan lafal berikut!" + AR_NAS_2 + "Artinya ...",
    options: ["Raja manusia", "Sembahan manusia", "Tuhan setan", "Dada manusia"],
    answer: 0,
    explain: "Malikin-nās artinya raja manusia."
  },
  {
    tag: "Surah An-Nās", type: "mcq",
    text: "Lanjutan ayat berikut adalah ..." + AR_NAS_3,
    options: [AR_NAS_4, AR_NAS_2, AR_NAS_1],
    answer: 0,
    explain: "Setelah Ilāhin-nās, ayat berikutnya adalah Min syarril-waswāsil-khannās."
  },
  {
    tag: "Surah An-Nās", type: "mcq",
    text: "Berikut kandungan Surah An-Nās, kecuali ...",
    options: [
      "Manusia boleh menyembah patung",
      "Allah Swt. itu tempat berlindung",
      "Tiada Tuhan yang patut disembah selain Allah",
      "Setan bertugas membisikkan manusia"
    ],
    answer: 0,
    explain: "Manusia hanya menyembah Allah Swt., bukan patung."
  },
  {
    tag: "Surah An-Nās", type: "mcqm",
    text: "Pilih semua kegiatan yang sebaiknya diawali dengan membaca taawuz.",
    options: ["Membaca Al-Qur'an", "Belajar", "Tidur", "Mengejek teman", "Bertengkar"],
    answers: [0, 1, 2],
    explain: "Taawuz dibaca sebelum membaca Al-Qur'an, memulai salat, belajar, dan tidur."
  },
  {
    tag: "Surah An-Nās", type: "mcq", grid: true,
    text: "Reno mengantuk ketika belajar. Reno izin ke kamar mandi untuk ...",
    options: ["Wudu", "Tidur", "Bermain", "Bersembunyi"],
    answer: 0,
    explain: "Mengambil wudu sebelum belajar membantu kita berlindung dari bisikan setan."
  },
  {
    tag: "Surah An-Nās", type: "text",
    text: "Makhluk Allah yang paling jahat adalah ...",
    answers: ["setan", "syaitan", "syetan", "setan"],
    explain: "Setan itu makhluk Allah yang jahat."
  },
  {
    tag: "Surah An-Nās", type: "fill",
    text: "Huruf hijaiah berjumlah ...",
    layout: [{ t: "slot", ans: 29, max: 2 }],
    explain: "Huruf hijaiah berjumlah 29."
  },
  {
    tag: "Surah An-Nās", type: "mcq", grid: true,
    text: "Al-khaisyūm artinya ...",
    options: ["Pangkal hidung", "Tenggorokan", "Lidah", "Dua bibir"],
    answer: 0,
    explain: "Al-khaisyūm artinya pangkal hidung."
  },
  {
    tag: "Surah An-Nās", type: "mcqm", grid: true,
    text: "Pilih semua huruf yang keluar dari rongga mulut (al-jauf).",
    options: [arAsas("ا"), arAsas("و"), arAsas("ي"), arAsas("ع"), arAsas("ب")],
    answers: [0, 1, 2],
    explain: "Tiga huruf yang keluar dari rongga mulut adalah alif, wau, dan ya."
  },
  {
    tag: "Surah An-Nās", type: "mcq", grid: true,
    text: "Huruf berikut tidak bisa disambung dengan huruf setelahnya, kecuali ...",
    options: [arAsas("ب"), arAsas("ا"), arAsas("د"), arAsas("ر")],
    answer: 0,
    explain: "Ba bisa disambung. Alif, dal, dan ra tidak bisa disambung dengan huruf setelahnya."
  },
  {
    tag: "Surah An-Nās", type: "mcq",
    text: "Manfaat membaca taawuz adalah ...",
    options: ["Dapat mengusir bisikan setan", "Dapat mendatangkan setan", "Dapat mendatangkan rezeki"],
    answer: 0,
    explain: "Taawuz dapat mengusir bisikan setan."
  },

  /* ---------- Asmaulhusna — 12 soal ---------- */
  {
    tag: "Asmaulhusna", type: "text",
    text: "Al-Ḥafiẓ artinya Allah Maha ...",
    answers: ["memelihara"],
    explain: "Al-Ḥafiẓ artinya Maha Memelihara."
  },
  {
    tag: "Asmaulhusna", type: "fill",
    text: "Asmaulhusna berjumlah ... nama",
    layout: [{ t: "slot", ans: 99, max: 2 }],
    explain: "Asmaulhusna berjumlah 99 nama."
  },
  {
    tag: "Asmaulhusna", type: "mcq", grid: true,
    text: "Al-'Alīm artinya ...",
    options: ["Maha Mengetahui", "Maha Memelihara", "Maha Melindungi", "Mahateliti"],
    answer: 0,
    explain: "Al-'Alīm artinya Maha Mengetahui."
  },
  {
    tag: "Asmaulhusna", type: "text",
    text: "Al-Kabīr artinya Allah Maha ...",
    answers: ["teliti"],
    explain: "Al-Kabīr artinya Mahateliti."
  },
  {
    tag: "Asmaulhusna", type: "mcqm",
    text: "Pilih semua kisah yang menjadi bukti Allah bersifat Al-Walī (Maha Melindungi).",
    options: [
      "Nabi Musa diselamatkan di Sungai Nil",
      "Nabi Yusuf diselamatkan dari dalam sumur",
      "Nabi Ibrahim diselamatkan dari api yang panas",
      "Bani Rasib menyembah berhala",
      "Kan'an menolak naik kapal"
    ],
    answers: [0, 1, 2],
    explain: "Selamatnya para nabi dari bahaya adalah bukti Allah Maha Melindungi."
  },
  {
    tag: "Asmaulhusna", type: "mcq", grid: true,
    text: "Kak Amar memberi makan anak yatim. Kak Amar meneladani asmaulhusna ...",
    options: ["Al-Walī", "Al-Kabīr", "Al-Ḥafiẓ", "Al-'Alīm"],
    answer: 0,
    explain: "Melindungi anak yatim adalah wujud meneladani Al-Walī."
  },
  {
    tag: "Asmaulhusna", type: "mcq",
    text: "Berikut ini sikap meneladani Al-Kabīr, kecuali ...",
    options: [
      "Suka menyalahkan orang lain",
      "Teliti dalam belajar",
      "Memeriksa kembali tugas yang dikerjakan",
      "Berbaik sangka kepada Allah"
    ],
    answer: 0,
    explain: "Meneladani Al-Kabīr berarti teliti dan berbaik sangka, bukan suka menyalahkan orang lain."
  },
  {
    tag: "Asmaulhusna", type: "mcq", grid: true,
    text: "Diturunkannya Al-Qur'an adalah bukti Allah bersifat ...",
    options: ["Al-'Alīm", "Al-Kabīr", "Al-Walī", "Al-Ḥafiẓ"],
    answer: 0,
    explain: "Al-Qur'an berisi ilmu dari Allah, bukti Allah Maha Mengetahui."
  },
  {
    tag: "Asmaulhusna", type: "mcq",
    text: "Rani mengerjakan ulangan sendiri walaupun gurunya sedang keluar kelas. Rani yakin bahwa Allah ...",
    options: [
      "Maha Mengetahui dan Mahateliti",
      "Tidak melihat perbuatannya",
      "Hanya melihat ketika ada guru",
      "Hanya mengetahui perbuatan orang dewasa"
    ],
    answer: 0,
    explain: "Tidak ada satu pun perbuatan yang terlewat dari Allah, walau tidak ada manusia yang melihat."
  },
  {
    tag: "Asmaulhusna", type: "text",
    text: "Zikir artinya mengingat ...",
    answers: ["allah", "allah swt"],
    explain: "Zikir artinya mengingat Allah."
  },
  {
    tag: "Asmaulhusna", type: "mcqm",
    text: "Pilih semua sikap meneladani Al-Ḥafiẓ (Maha Memelihara).",
    options: ["Merawat tanaman", "Menjaga salat", "Menjaga kesehatan tubuh", "Membuang sampah sembarangan"],
    answers: [0, 1, 2],
    explain: "Meneladani Al-Ḥafiẓ berarti ikut menjaga dan merawat."
  },
  {
    tag: "Asmaulhusna", type: "mcq",
    text: "Kamu melihat teman terjatuh dari sepeda. Sikap yang meneladani Al-Walī adalah ...",
    options: ["Menolong teman itu", "Menertawakannya", "Pura-pura tidak melihat", "Meninggalkannya"],
    answer: 0,
    explain: "Meneladani Al-Walī berarti melindungi dan menolong sesama."
  },

  /* ---------- Akhlak Terpuji — 14 soal ---------- */
  {
    tag: "Akhlak Terpuji", type: "text",
    text: "Lawan kata jujur adalah ...",
    answers: ["bohong", "berbohong", "dusta"],
    explain: "Lawan kata jujur adalah bohong."
  },
  {
    tag: "Akhlak Terpuji", type: "mcq", grid: true,
    text: "Akhlakulkarimah adalah ...",
    options: ["Akhlak yang baik", "Akhlak yang buruk", "Perkataan yang kasar", "Akhlak tercela"],
    answer: 0,
    explain: "Akhlakulkarimah adalah akhlak yang baik."
  },
  {
    tag: "Akhlak Terpuji", type: "mcqm",
    text: "Pilih semua cara menyayangi orang tua.",
    options: [
      "Mendengarkan nasihat orang tua",
      "Membantu pekerjaan orang tua di rumah",
      "Bersikap lemah lembut kepada orang tua",
      "Membantah perintah orang tua",
      "Berkata kasar kepada orang tua"
    ],
    answers: [0, 1, 2],
    explain: "Menyayangi orang tua: mendengarkan nasihat, berkata baik, mematuhi perintah, membantu, dan lemah lembut."
  },
  {
    tag: "Akhlak Terpuji", type: "mcqm",
    text: "Pilih semua cara menyayangi binatang.",
    options: [
      "Memberikan makan dan minum",
      "Membersihkan tempat tinggalnya",
      "Menjaga kesehatannya",
      "Menyiksa binatang"
    ],
    answers: [0, 1, 2],
    explain: "Menyayangi binatang berarti merawatnya dan tidak menyiksanya."
  },
  {
    tag: "Akhlak Terpuji", type: "mcq",
    text: "Berikut cara menyayangi fakir miskin, kecuali ...",
    options: ["Menghina fakir miskin", "Memberi sedekah", "Memberikan makanan", "Memberikan tempat tinggal"],
    answer: 0,
    explain: "Kita tidak boleh menghina fakir miskin."
  },
  {
    tag: "Akhlak Terpuji", type: "mcq",
    text: "Cara yang benar dalam menyayangi tanaman adalah ...",
    options: ["Menyiram pagi dan sore hari", "Menebang pohon sembarangan", "Membakar sampah di dekat pohon"],
    answer: 0,
    explain: "Tumbuhan disiram pada pagi dan sore hari."
  },
  {
    tag: "Akhlak Terpuji", type: "mcq", grid: true,
    text: "Guru adalah orang tua kita selama di ...",
    options: ["Sekolah", "Rumah", "Pasar", "Kebun"],
    answer: 0,
    explain: "Guru adalah orang tua selama di sekolah."
  },
  {
    tag: "Akhlak Terpuji", type: "mcq",
    text: "Kak Amar mendapatkan juara satu lomba menghafal Al-Qur'an. Teman-teman mengucapkan selamat. Teman-teman bersikap ...",
    options: ["Empati", "Sombong", "Iri", "Lemah"],
    answer: 0,
    explain: "Mengucapkan selamat kepada teman yang bahagia adalah sikap empati."
  },
  {
    tag: "Akhlak Terpuji", type: "mcq",
    text: "Jika temanmu sedang bersedih, maka sebaiknya kamu ...",
    options: ["Menghiburnya", "Membiarkannya", "Mengejeknya"],
    answer: 0,
    explain: "Kita menghibur teman yang sedang sedih."
  },
  {
    tag: "Akhlak Terpuji", type: "mcq",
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
  {
    tag: "Akhlak Terpuji", type: "mcq",
    text: "Reno mendapat nilai ulangan yang jelek. Sikap Reno sebaiknya ...",
    options: [
      "Mengatakan jujur kepada orang tua",
      "Menyembunyikan nilainya",
      "Mengganti dengan nilai yang bagus"
    ],
    answer: 0,
    explain: "Reno harus jujur. Kejujuran membawa pada kebaikan."
  },
  {
    tag: "Akhlak Terpuji", type: "mcq",
    text: "Perhatikan lafal berikut!" + AR_AKH_BASMALAH + "Lafal tersebut menunjukkan Allah bersifat ...",
    options: ["Maha Pengasih dan Maha Penyayang", "Maha Melihat dan Maha Mendengar", "Maha Memelihara"],
    answer: 0,
    explain: "Basmalah artinya dengan nama Allah Yang Maha Pengasih, Maha Penyayang."
  },
  {
    tag: "Akhlak Terpuji", type: "mcq",
    text: "Lanjutan ayat berikut adalah ..." + AR_TKS_1,
    options: [AR_TKS_2, AR_TKS_6, AR_TKS_5],
    answer: 0,
    explain: "Setelah Al-hākumut-takāṡur, ayat berikutnya adalah Ḥattā zurtumul-maqābir (Surah At-Takāṡur)."
  },
  {
    tag: "Akhlak Terpuji", type: "fill",
    text: "Surah At-Takāṡur adalah surah ke- ... dalam Al-Qur'an",
    layout: [{ t: "slot", ans: 102, max: 3 }],
    explain: "Surah At-Takāṡur adalah surah ke-102."
  },

  /* ---------- Azan — 14 soal ---------- */
  {
    tag: "Azan", type: "text",
    text: "Orang yang mengumandangkan azan disebut ...",
    answers: ["muazin", "muadzin", "muazzin", "bilal"],
    explain: "Orang yang azan disebut muazin."
  },
  {
    tag: "Azan", type: "mcq", grid: true,
    text: "Azan adalah seruan waktu ...",
    options: ["Salat", "Makan", "Bermain", "Tidur"],
    answer: 0,
    explain: "Azan adalah seruan waktu salat."
  },
  {
    tag: "Azan", type: "mcq", grid: true,
    text: "Orang pertama yang mengumandangkan azan adalah ...",
    options: ["Bilal bin Rabah", "Nabi Nuh", "Kak Amar", "Reno"],
    answer: 0,
    explain: "Bilal bin Rabah adalah orang pertama yang mengumandangkan azan."
  },
  {
    tag: "Azan", type: "mcq",
    text: "Perhatikan lafal azan berikut!" + AR_KHAIRUM + "Lafal di atas hanya ada pada azan salat ...",
    options: ["Subuh", "Zuhur", "Asar", "Magrib"],
    answer: 0,
    explain: "Aṣ-ṣalātu khairum-minan-naum hanya ada pada azan Subuh."
  },
  {
    tag: "Azan", type: "mcq",
    text: "Ketika muazin mengucapkan " + AR_HAYYA_SALAH + " kita menjawab ...",
    options: [AR_HAUQALAH, AR_SADAQTA, AR_TAKBIR],
    answer: 0,
    explain: "Lafal ḥayya dijawab dengan lā ḥaula wa lā quwwata illā billāh."
  },
  {
    tag: "Azan", type: "mcq",
    text: "Perhatikan lafal berikut!" + AR_QAD_QAMAT + "Lafal di atas hanya terdapat pada ...",
    options: ["Ikamah", "Azan Subuh", "Doa setelah azan", "Bacaan sujud"],
    answer: 0,
    explain: "Qad qāmatiṣ-ṣalāh adalah lafal khusus ikamah."
  },
  {
    tag: "Azan", type: "mcqm",
    text: "Pilih semua waktu dikumandangkannya azan.",
    options: [
      "Ketika masuk waktu salat",
      "Ketika bayi baru lahir",
      "Ketika ada angin kencang",
      "Ketika mau tidur siang",
      "Ketika selesai makan"
    ],
    answers: [0, 1, 2],
    explain: "Azan dikumandangkan saat waktu salat, bayi lahir, jenazah dimasukkan ke kubur, angin kencang, dan mengantar orang berhaji."
  },
  {
    tag: "Azan", type: "mcqm",
    text: "Pilih semua ketentuan bagi orang yang azan.",
    options: ["Menghadap kiblat", "Suci dari hadas", "Berdiri", "Sambil duduk bersandar", "Membelakangi kiblat"],
    answers: [0, 1, 2],
    explain: "Orang yang azan menghadap kiblat, suci dari hadas, dan berdiri."
  },
  {
    tag: "Azan", type: "mcq",
    text: "Pernyataan yang salah tentang ikamah adalah ...",
    options: [
      "Ikamah dikumandangkan sebelum azan",
      "Ikamah tanda salat segera dimulai",
      "Ikamah untuk salat berjemaah",
      "Hukum ikamah adalah sunah"
    ],
    answer: 0,
    explain: "Ikamah dikumandangkan setelah azan, bukan sebelumnya."
  },
  {
    tag: "Azan", type: "mcq",
    text: "Setelah azan selesai, kita membaca ...",
    options: ["Doa setelah azan", "Doa sebelum makan", "Doa sebelum tidur", "Surah An-Nās"],
    answer: 0,
    explain: "Setelah azan, kita membaca basmalah lalu doa setelah azan."
  },
  {
    tag: "Azan", type: "mcq",
    text: "Lafal berikut adalah awal dari ..." + AR_DOA_AZAN,
    options: ["Doa setelah azan", "Bacaan rukuk", "Lafal ikamah", "Niat salat Subuh"],
    answer: 0,
    explain: "Allāhumma rabba hāżihid-da'watit-tāmmah adalah awal doa setelah azan."
  },
  {
    tag: "Azan", type: "fill",
    text: "Ikamah dikumandangkan sekitar ... menit setelah azan",
    layout: [{ t: "slot", ans: 10, max: 2 }],
    explain: "Ikamah dikumandangkan sekitar 10 menit setelah azan."
  },
  {
    tag: "Azan", type: "mcq",
    text: "Reno mendengar azan saat sedang bermain. Sikap Reno yang benar adalah ...",
    options: [
      "Berhenti bermain lalu menjawab azan",
      "Terus bermain dengan suara keras",
      "Pulang tanpa salat",
      "Menutup telinga"
    ],
    answer: 0,
    explain: "Saat mendengar azan, kita mendengarkan dan menjawabnya."
  },
  {
    tag: "Azan", type: "mcq",
    text: "Hukum mengumandangkan azan adalah ...",
    options: ["Sunah muakad", "Wajib", "Haram", "Makruh"],
    answer: 0,
    explain: "Hukum azan adalah sunah muakad."
  },

  /* ---------- Salat Fardu — 14 soal ---------- */
  {
    tag: "Salat Fardu", type: "fill",
    text: "Jumlah rakaat salat fardu dalam sehari semalam adalah ... rakaat",
    layout: [{ t: "slot", ans: 17, max: 2 }],
    explain: "Subuh 2 + Zuhur 4 + Asar 4 + Magrib 3 + Isya 4 = 17 rakaat."
  },
  {
    tag: "Salat Fardu", type: "fill",
    text: "Salat Magrib dilakukan sebanyak ... rakaat",
    layout: [{ t: "slot", ans: 3, max: 1 }],
    explain: "Salat Magrib tiga rakaat."
  },
  {
    tag: "Salat Fardu", type: "mcqm",
    text: "Pilih semua salat yang berjumlah empat rakaat.",
    options: ["Zuhur", "Asar", "Isya", "Subuh", "Magrib"],
    answers: [0, 1, 2],
    explain: "Zuhur, Asar, dan Isya empat rakaat. Subuh dua rakaat dan Magrib tiga rakaat."
  },
  {
    tag: "Salat Fardu", type: "mcqm",
    text: "Pilih semua hal yang membatalkan salat.",
    options: ["Makan dan minum", "Berbicara", "Banyak bergerak", "Membaca doa iftitah", "Rukuk dengan tenang"],
    answers: [0, 1, 2],
    explain: "Makan, minum, berbicara, dan banyak bergerak membatalkan salat."
  },
  {
    tag: "Salat Fardu", type: "mcqm",
    text: "Pilih semua syarat wajib salat.",
    options: ["Islam", "Berakal sehat", "Balig", "Memakai baju baru", "Kaya"],
    answers: [0, 1, 2],
    explain: "Syarat wajib salat: Islam, berakal sehat, dan balig."
  },
  {
    tag: "Salat Fardu", type: "mcq",
    text: "Perhatikan lafal berikut!" + AR_RUKUK + "Lafal di atas dibaca ketika ...",
    options: ["Rukuk", "Sujud", "Iktidal", "Salam"],
    answer: 0,
    explain: "Subḥāna rabbiyal-'aẓīmi wa biḥamdih dibaca ketika rukuk."
  },
  {
    tag: "Salat Fardu", type: "mcq",
    text: "Perhatikan lafal berikut!" + AR_SALAM + "Lafal di atas dibaca pada gerakan ...",
    options: ["Salam", "Rukuk", "Sujud", "Takbiratulihram"],
    answer: 0,
    explain: "Lafal salam dibaca sambil menoleh ke kanan dan ke kiri di akhir salat."
  },
  {
    tag: "Salat Fardu", type: "mcq",
    text: "Bacaan ketika iktidal adalah ...",
    options: [AR_IKTIDAL, AR_SUJUD, AR_SALAM],
    answer: 0,
    explain: "Ketika iktidal dibaca sami'allāhu liman ḥamidah."
  },
  {
    tag: "Salat Fardu", type: "text",
    text: "Salat adalah rukun Islam yang ke- ... (tulis dengan huruf)",
    answers: ["dua", "kedua", "2"],
    explain: "Salat adalah rukun Islam yang kedua."
  },
  {
    tag: "Salat Fardu", type: "mcq",
    text: "Waktu salat Magrib dimulai ketika ...",
    options: ["Matahari terbenam", "Fajar muncul", "Matahari bergeser ke barat", "Tengah malam"],
    answer: 0,
    explain: "Salat Magrib dimulai saat matahari terbenam."
  },
  {
    tag: "Salat Fardu", type: "mcq",
    text: "Aurat laki-laki adalah ...",
    options: ["Antara pusar sampai lutut", "Seluruh badan", "Hanya kepala", "Hanya kaki"],
    answer: 0,
    explain: "Aurat laki-laki dari pusar sampai lutut."
  },
  {
    tag: "Salat Fardu", type: "mcq",
    text: "Pernyataan yang benar tentang salat adalah ...",
    options: [
      "Salat adalah tiang agama",
      "Salat Subuh dilakukan empat rakaat",
      "Salat boleh membelakangi kiblat",
      "Salat boleh sambil makan"
    ],
    answer: 0,
    explain: "Salat adalah tiang agama dan ibadah yang dihitung pertama kali di akhirat."
  },
  {
    tag: "Salat Fardu", type: "mcq",
    text: "Kiblat umat Islam adalah Kakbah yang berada di kota ...",
    options: ["Makkah", "Madinah", "Indramayu", "Ponorogo"],
    answer: 0,
    explain: "Kiblat adalah Kakbah di Makkah."
  },
  {
    tag: "Salat Fardu", type: "mcq",
    text: "Niat salat dibaca ...",
    options: ["Dalam hati", "Dengan berteriak", "Setelah salam", "Sambil berlari"],
    answer: 0,
    explain: "Niat salat dibaca dalam hati."
  },

  /* ---------- Nabi Nuh — 12 soal ---------- */
  {
    tag: "Nabi Nuh", type: "text",
    text: "Kaum Nabi Nuh a.s. bernama Bani ...",
    answers: ["rasib"],
    explain: "Kaum Nabi Nuh bernama Bani Rasib."
  },
  {
    tag: "Nabi Nuh", type: "text",
    text: "Putra Nabi Nuh yang menolak dakwahnya bernama ...",
    answers: ["kanan", "kan an"],
    explain: "Putra Nabi Nuh yang menolak dakwahnya adalah Kan'an."
  },
  {
    tag: "Nabi Nuh", type: "fill",
    text: "Pengikut Nabi Nuh a.s. berjumlah ... orang",
    layout: [{ t: "slot", ans: 80, max: 2 }],
    explain: "Pengikut Nabi Nuh hanya berjumlah 80 orang."
  },
  {
    tag: "Nabi Nuh", type: "fill",
    text: "Nabi Nuh a.s. menjadi nabi pada usia ... tahun",
    layout: [{ t: "slot", ans: 480, max: 3 }],
    explain: "Nabi Nuh menjadi nabi pada usia 480 tahun."
  },
  {
    tag: "Nabi Nuh", type: "mcqm",
    text: "Pilih semua nama anak Nabi Nuh a.s.",
    options: ["Kan'an", "Yafits", "Sam", "Lamik", "Idris"],
    answers: [0, 1, 2],
    explain: "Anak Nabi Nuh: Kan'an, Yafits, Sam, dan Ham. Lamik adalah ayahnya, Idris adalah kakeknya."
  },
  {
    tag: "Nabi Nuh", type: "mcqm",
    text: "Pilih semua mukjizat Nabi Nuh a.s.",
    options: [
      "Selamat dari banjir besar",
      "Dapat membuat kapal besar",
      "Bani Rasib tenggelam ketika banjir besar",
      "Mendapatkan hinaan dari Bani Rasib"
    ],
    answers: [0, 1],
    explain: "Mukjizat Nabi Nuh adalah kapal besar dan selamat dari banjir besar."
  },
  {
    tag: "Nabi Nuh", type: "mcq", grid: true,
    text: "Manusia pertama yang membuat kapal adalah ...",
    options: ["Nabi Nuh a.s.", "Nabi Yusuf a.s.", "Nabi Musa a.s."],
    answer: 0,
    explain: "Nabi Nuh adalah manusia pertama yang membuat kapal."
  },
  {
    tag: "Nabi Nuh", type: "mcq",
    text: "Berikut sifat Bani Rasib, kecuali ...",
    options: ["Rendah hati", "Zalim", "Sombong", "Suka menyembah berhala"],
    answer: 0,
    explain: "Bani Rasib zalim, sombong, dan menyembah berhala."
  },
  {
    tag: "Nabi Nuh", type: "mcq",
    text: "Ketika terjadi banjir besar, kapal Nabi Nuh a.s. dinaiki oleh ...",
    options: ["Manusia dan hewan", "Manusia saja", "Hewan saja"],
    answer: 0,
    explain: "Kapal Nabi Nuh berisi pengikutnya dan hewan-hewan."
  },
  {
    tag: "Nabi Nuh", type: "mcq",
    text: "Kak Amar suka bermain bersama teman-teman dan tidak memilih-milih teman. Kak Amar bersikap ...",
    options: ["Rendah hati", "Penyabar", "Amanah"],
    answer: 0,
    explain: "Tidak memilih-milih teman adalah sikap rendah hati."
  },
  {
    tag: "Nabi Nuh", type: "mcq",
    text: "Arti lafal berikut adalah ..." + AR_ZLZ_1,
    options: [
      "Apabila bumi diguncangkan dengan guncangan yang dahsyat",
      "Bumi mengeluarkan isi perutnya",
      "Dan manusia bertanya, \"Apa yang terjadi dengannya?\""
    ],
    answer: 0,
    explain: "Ayat 1 Surah Az-Zalzalah artinya apabila bumi diguncangkan dengan guncangan yang dahsyat."
  },
  {
    tag: "Nabi Nuh", type: "mcq",
    text: "Pernyataan yang benar sesuai kisah Nabi Nuh adalah ...",
    options: [
      "Kan'an ikut tenggelam bersama Bani Rasib",
      "Kan'an ikut menaiki kapal Nabi Nuh",
      "Bani Rasib selamat di puncak gunung",
      "Nabi Nuh tidak mengajak Kan'an"
    ],
    answer: 0,
    explain: "Kan'an menolak ajakan Nabi Nuh dan ikut tenggelam bersama Bani Rasib."
  }
];
