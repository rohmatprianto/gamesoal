/* ============================================================
   BANK SOAL — UJIAN ASAS I (Asesmen Sumatif Akhir Semester)
   Pendidikan Agama Islam, Kelas 2 SD. 141 soal.

   Disusun mengikuti KISI-KISI SOAL ASAS PAI Kelas 2
   Tahun Pelajaran 2026-2027:
   Bab 1 Surah An-Nās   : mengenal surah, melafalkan dan meneladani
                          kandungannya, perilaku pengamalannya
   Bab 2 Asmaulhusna    : arti asmaulhusna; arti dan meneladani
                          Al-Ḥafiẓ, Al-Walī, Al-'Alīm, Al-Kabīr
   Bab 3 Akhlak Terpuji : akhlakulkarimah, menyayangi sesama,
                          empati, dan jujur beserta caranya
   Bab 4 Azan           : arti azan dan ikamah, lafalnya, cara
                          menjawab azan, dan salat sunah kabliah
   Bab 5 Salat Fardu    : rukun Islam, arti salat, syarat wajib
                          dan syarat sah, salat fardu dan hukumnya,
                          gerakan, bacaan, dan pembatal salat
   Bab 6 Nabi Nuh       : kisah, mukjizat, dan sikap teladannya

   Isi soal diambil dari buku PAI dan Budi Pekerti SD Kelas II
   (termasuk soal Penilaian Akhir Semester I, hlm. 115–119)
   yang sudah dipakai pada bank tiap bab.

   BENTUK SOAL (tiap bab minimal 10 PG, 3 PG kompleks, 3 isian,
   3 essay; Azan dan Salat Fardu lebih banyak karena ada tambahan
   salat kabliah serta gerakan, bacaan, dan pembatal salat)
   - mcq   : Pilihan Ganda, empat pilihan A–D (answer = indeks)
   - mcqm  : Pilihan Ganda Kompleks, jawaban lebih dari satu
             (answers = daftar indeks yang benar)
   - text  : Isian kata singkat (answers = jawaban yang diterima)
   - fill  : Isian angka
   - essay : Essay, dijawab dengan kalimat sendiri. Dinilai dari
             kata kunci: kunci = kelompok kata, tiap kelompok cukup
             salah satu katanya muncul; min = banyak kelompok yang
             harus terpenuhi (bawaan: semua). model = contoh jawaban.

   Setiap ujian berisi 40 soal dengan susunan tetap (lihat
   "komposisi" pada js/questions.js). Lafal Arab memakai konstanta
   dari bank bab sebelumnya, jadi berkas ini dimuat paling akhir.
   ============================================================ */

const arAsas = (t) => `<span class="ar">${t}</span>`;

const MATERI_PAI_ASAS = [
  { ico: "📗", nm: "Bab 1 · Surah An-Nās", ds: "Mengenal surah, melafalkan dan meneladani kandungannya, pengamalan sehari-hari" },
  { ico: "🕌", nm: "Bab 2 · Asmaulhusna", ds: "Arti asmaulhusna; Al-Ḥafiẓ, Al-Walī, Al-'Alīm, Al-Kabīr dan teladannya" },
  { ico: "💞", nm: "Bab 3 · Akhlak Terpuji", ds: "Akhlakulkarimah, menyayangi sesama, empati, dan jujur beserta caranya" },
  { ico: "📢", nm: "Bab 4 · Azan dan Ikamah", ds: "Arti azan dan ikamah, lafalnya, cara menjawab azan, dan salat sunah kabliah" },
  { ico: "🤲", nm: "Bab 5 · Salat Fardu", ds: "Rukun Islam, syarat salat, salat fardu dan hukumnya, gerakan, bacaan, dan pembatal salat" },
  { ico: "🚢", nm: "Bab 6 · Nabi Nuh", ds: "Kisah Nabi Nuh, mukjizatnya, dan sikap teladannya" }
];

const CERITA_ASAS_DIAH = {
  kind: "story",
  title: "Diah dan Tugas Sekolah",
  lines: ["Diah tidak mau mengerjakan tugas sekolah.", "Diah lebih senang bermain."]
};

const SOAL_PAI_ASAS = [

  /* =========================================================
     BAB 1 — SURAH AN-NĀS (19 soal)
     ========================================================= */

  /* --- Pilihan Ganda --- */
  {
    tag: "Surah An-Nās", type: "mcq",
    text: AR_NAS_1 + "Lafal di atas artinya ...",
    options: [
      "Katakanlah, \"Aku berlindung kepada Tuhan manusia\"",
      "Katakanlah, \"Aku berlindung dari godaan setan\"",
      "Katakanlah, \"Aku berlindung dari bisikan jin\"",
      "Dengan nama Allah Yang Maha Pengasih, Maha Penyayang"
    ],
    answer: 0,
    explain: "Qul a'ūżu birabbin-nās artinya katakanlah, \"Aku berlindung kepada Tuhan manusia\"."
  },
  {
    tag: "Surah An-Nās", type: "mcq", grid: true, visual: CERITA_ASAS_DIAH,
    text: "Maka Diah tergoda dengan bisikan ...",
    options: ["Setan", "Teman", "Tetangga", "Guru"],
    answer: 0,
    explain: "Malas datang dari bisikan setan. Setan bertugas membisikkan manusia untuk berbuat dosa."
  },
  {
    tag: "Surah An-Nās", type: "mcq",
    text: "Perhatikan lafal berikut!" + AR_NAS_6 + "Lafal di atas adalah perintah untuk ...",
    options: [
      "Menghindar dari bisikan jin dan manusia",
      "Menghindar dari bisikan teman",
      "Menghindar dari manusia",
      "Menghindar dari hewan"
    ],
    answer: 0,
    explain: "Minal-jinnati wan-nās artinya dari (golongan) jin dan manusia."
  },
  {
    tag: "Surah An-Nās", type: "mcq", grid: true,
    text: "Manusia sepantasnya hanya menyembah kepada ...",
    options: ["Allah", "Malaikat", "Nabi", "Patung"],
    answer: 0,
    explain: "Tiada Tuhan yang patut disembah selain Allah Swt."
  },
  {
    tag: "Surah An-Nās", type: "mcq",
    text: "Ada banyak cara mengajak teman berbuat baik. Salah satunya dengan cara ...",
    options: [
      "Menasihati teman untuk salat",
      "Membiarkan teman tidak salat",
      "Memaksa teman untuk salat",
      "Mengejek teman yang tidak salat"
    ],
    answer: 0,
    explain: "Mengajak kebaikan dilakukan dengan cara yang baik, misalnya menasihati."
  },
  {
    tag: "Surah An-Nās", type: "mcq", grid: true,
    text: "Di Al-Qur'an terdapat banyak surah. Surah An-Nās adalah urutan ke ...",
    options: ["114", "112", "113", "104"],
    answer: 0,
    explain: "Surah An-Nās adalah surah ke-114 dalam Al-Qur'an."
  },
  {
    tag: "Surah An-Nās", type: "mcq",
    text: "Dalam kandungan Surah An-Nās, Allah adalah ...",
    options: [
      "Tempat berlindung dari kejahatan dan bisikan setan",
      "Tempat berlindung dari kesenangan dan kerugian",
      "Tempat berlindung dari kebinasaan dan ketakutan",
      "Tempat bermain dan bersenang-senang"
    ],
    answer: 0,
    explain: "Allah itu tempat berlindung dari kejahatan dan bisikan setan."
  },
  {
    tag: "Surah An-Nās", type: "mcq", grid: true,
    text: "An-Nās artinya ...",
    options: ["Manusia", "Setan", "Malaikat", "Jin"],
    answer: 0,
    explain: "An-Nās artinya manusia."
  },
  {
    tag: "Surah An-Nās", type: "mcq",
    text: "Lanjutan ayat berikut adalah ..." + AR_NAS_3,
    options: [AR_NAS_4, AR_NAS_2, AR_NAS_1, AR_NAS_6],
    answer: 0,
    explain: "Setelah Ilāhin-nās (ayat 3), ayat berikutnya adalah Min syarril-waswāsil-khannās (ayat 4)."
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

  /* --- Pilihan Ganda Kompleks --- */
  {
    tag: "Surah An-Nās", type: "mcqm",
    text: "Pilih semua pernyataan yang benar tentang Surah An-Nās.",
    options: ["Turun di kota Makkah", "Terdapat pada juz 30", "Terdiri atas 6 ayat", "Termasuk surah Madaniyah", "Surah ke-113"],
    answers: [0, 1, 2],
    explain: "Surah An-Nās: surah Makkiyah (turun di Makkah), juz 30, 6 ayat, surah ke-114."
  },
  {
    tag: "Surah An-Nās", type: "mcqm",
    text: "Pilih semua kegiatan yang sebaiknya diawali dengan membaca taawuz.",
    options: ["Membaca Al-Qur'an", "Belajar", "Tidur", "Mengejek teman", "Bertengkar"],
    answers: [0, 1, 2],
    explain: "Taawuz dibaca sebelum membaca Al-Qur'an, memulai salat, belajar, dan tidur."
  },
  {
    tag: "Surah An-Nās", type: "mcqm",
    text: "Pilih semua perilaku yang mencerminkan pengamalan Surah An-Nās (melakukan amal baik).",
    options: [
      "Membantu orang yang sedang kesulitan",
      "Mengajak teman salat berjemaah di masjid",
      "Menjaga kebersihan lingkungan sekitar",
      "Meminta perlindungan kepada patung",
      "Mengganggu teman yang sedang belajar"
    ],
    answers: [0, 1, 2],
    explain: "Meneladani Surah An-Nās: berlindung kepada Allah, membaca taawuz, dan melakukan amal baik kepada orang lain."
  },

  /* --- Isian --- */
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
    tag: "Surah An-Nās", type: "text",
    text: "Makhluk Allah yang paling jahat dan suka membisikkan keburukan adalah ...",
    answers: ["setan", "syaitan", "syetan", "syaithan"],
    explain: "Setan itu makhluk Allah yang jahat dan bertugas membisikkan manusia."
  },

  /* --- Essay --- */
  {
    tag: "Surah An-Nās", type: "essay",
    text: "Sebutkan sikap meneladani kandungan Surah An-Nās!",
    kunci: [["berlindung", "taawuz", "taawudz", "audzu", "amal baik", "berbuat baik", "menyembah allah"]],
    model: "Selalu berlindung kepada Allah Swt., membaca taawuz, dan melakukan amal baik.",
    explain: "Sikap meneladani Surah An-Nās: selalu berlindung kepada Allah Swt., membaca taawuz, dan melakukan amal baik."
  },
  {
    tag: "Surah An-Nās", type: "essay",
    text: "Apa saja kandungan Surah An-Nās? Sebutkan minimal satu!",
    kunci: [["berlindung", "maha esa", "allah itu satu", "disembah", "menyembah", "setan", "bisik"]],
    model: "Allah Swt. itu tempat berlindung, tiada Tuhan yang patut disembah selain Allah, dan setan bertugas membisikkan manusia.",
    explain: "Kandungan Surah An-Nās: Allah tempat berlindung, Allah Maha Esa, dan setan bertugas membisikkan manusia."
  },
  {
    tag: "Surah An-Nās", type: "essay",
    text: "Reno mengantuk dan malas ketika belajar. Apa yang sebaiknya Reno lakukan agar terhindar dari bisikan setan?",
    kunci: [["wudu", "wudhu", "taawuz", "taawudz", "audzu", "berdoa", "an nas", "annas"]],
    model: "Reno mengambil wudu dan membaca taawuz sebelum belajar.",
    explain: "Cara berlindung dari bisikan setan: mengambil wudu sebelum belajar, membaca taawuz, dan membaca Surah An-Nās."
  },

  /* =========================================================
     BAB 2 — ASMAULHUSNA (19 soal)
     ========================================================= */

  /* --- Pilihan Ganda --- */
  {
    tag: "Asmaulhusna", type: "mcq", grid: true,
    text: "Allah pencipta langit dan bumi. Allah juga yang memelihara seisinya. Memelihara arti dari asmaulhusna ...",
    options: ["Al-Ḥafiẓ", "Al-Walī", "Al-'Alīm", "Al-Kabīr"],
    answer: 0,
    explain: "Al-Ḥafiẓ artinya Maha Memelihara."
  },
  {
    tag: "Asmaulhusna", type: "mcq",
    text: "Bukti Allah pemilik asmaulhusna Al-Walī adalah ...",
    options: [
      "Nabi Yusuf a.s. diselamatkan dari dalamnya sumur",
      "Membagikan rezeki manusia",
      "Memelihara matahari dan bulan",
      "Mengetahui semua isi bumi"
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
      "Belajar dan berlatih jika mau ujian saja",
      "Bermain sepanjang hari"
    ],
    answer: 0,
    explain: "Meneladani Al-'Alīm berarti rajin mencari ilmu."
  },
  {
    tag: "Asmaulhusna", type: "mcq", grid: true,
    text: "Allah akan mencatat semua perbuatan manusia. Hal ini sesuai dengan asmaulhusna ...",
    options: ["Al-Kabīr", "Al-Walī", "Al-'Alīm", "Al-Ḥafiẓ"],
    answer: 0,
    explain: "Al-Kabīr artinya Mahateliti. Tiada perbuatan manusia yang terlepas dari ketelitian Allah."
  },
  {
    tag: "Asmaulhusna", type: "mcq", grid: true,
    text: "Memberi makan duafa adalah contoh sikap asmaulhusna ...",
    options: ["Al-Walī", "Al-'Alīm", "Al-Kabīr", "Al-Ḥafiẓ"],
    answer: 0,
    explain: "Melindungi dan membantu orang yang lemah adalah wujud meneladani Al-Walī."
  },
  {
    tag: "Asmaulhusna", type: "mcq",
    text: "Allah itu bersifat Al-Ḥafiẓ. Contoh sikap meneladani Al-Ḥafiẓ adalah ...",
    options: ["Memelihara lingkungan", "Mengamati bulan", "Belajar dengan tenang", "Membuang sampah sembarangan"],
    answer: 0,
    explain: "Meneladani Al-Ḥafiẓ berarti ikut menjaga dan merawat, misalnya memelihara lingkungan."
  },
  {
    tag: "Asmaulhusna", type: "mcq", grid: true,
    text: "Al-Walī artinya ...",
    options: ["Allah Maha Melindungi", "Allah Mahakaya", "Allah Maha Melihat", "Allah Maha Memelihara"],
    answer: 0,
    explain: "Al-Walī artinya Allah Maha Melindungi."
  },
  {
    tag: "Asmaulhusna", type: "mcq",
    text: "Allah melindungi hamba-Nya dengan cara ...",
    options: ["Memberi petunjuk dan hidayah", "Memberi rezeki", "Memberi hujan", "Memberi hadiah"],
    answer: 0,
    explain: "Allah melindungi makhluk-Nya dengan memberi petunjuk dan hidayah."
  },
  {
    tag: "Asmaulhusna", type: "mcq",
    text: "Asmaulhusna artinya ...",
    options: ["Nama-nama Allah yang indah", "Nama-nama nabi", "Nama-nama malaikat", "Nama-nama surah"],
    answer: 0,
    explain: "Asmaulhusna artinya nama-nama Allah yang indah."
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

  /* --- Pilihan Ganda Kompleks --- */
  {
    tag: "Asmaulhusna", type: "mcqm",
    text: "Pilih semua pasangan asmaulhusna dan artinya yang benar.",
    options: [
      "Al-Ḥafiẓ = Maha Memelihara",
      "Al-Walī = Maha Melindungi",
      "Al-'Alīm = Maha Mengetahui",
      "Al-Kabīr = Maha Melindungi",
      "Al-'Alīm = Mahateliti"
    ],
    answers: [0, 1, 2],
    explain: "Al-Ḥafiẓ Maha Memelihara, Al-Walī Maha Melindungi, Al-'Alīm Maha Mengetahui, Al-Kabīr Mahateliti."
  },
  {
    tag: "Asmaulhusna", type: "mcqm",
    text: "Pilih semua sikap meneladani Al-Ḥafiẓ (Maha Memelihara).",
    options: ["Merawat tanaman", "Menjaga salat", "Menjaga kesehatan tubuh", "Membuang sampah sembarangan", "Merusak barang milik teman"],
    answers: [0, 1, 2],
    explain: "Meneladani Al-Ḥafiẓ berarti ikut menjaga dan merawat diri, ibadah, dan lingkungan."
  },
  {
    tag: "Asmaulhusna", type: "mcqm",
    text: "Pilih semua sikap meneladani Al-'Alīm (Maha Mengetahui).",
    options: ["Rajin mencari ilmu", "Berbagi ilmu kepada teman", "Tetap rendah hati", "Malas belajar", "Sombong karena pintar"],
    answers: [0, 1, 2],
    explain: "Meneladani Al-'Alīm berarti rajin mencari ilmu, berbagi ilmu, dan tetap rendah hati."
  },

  /* --- Isian --- */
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
    tag: "Asmaulhusna", type: "text",
    text: "Al-Kabīr artinya Allah Maha ...",
    answers: ["teliti"],
    explain: "Al-Kabīr artinya Mahateliti."
  },

  /* --- Essay --- */
  {
    tag: "Asmaulhusna", type: "essay",
    text: "Apa arti asmaulhusna?",
    kunci: [["nama"], ["indah", "baik"]],
    model: "Asmaulhusna artinya nama-nama Allah yang indah.",
    explain: "Asmaulhusna artinya nama-nama Allah yang indah. Jumlahnya 99 nama."
  },
  {
    tag: "Asmaulhusna", type: "essay",
    text: "Sebutkan satu contoh sikap meneladani Al-Walī (Maha Melindungi)!",
    kunci: [["menolong", "melindungi", "membantu", "memberi makan", "sedekah", "yatim", "fakir", "duafa"]],
    model: "Menolong teman yang kesusahan dan memberi makan anak yatim.",
    explain: "Meneladani Al-Walī berarti melindungi dan menolong sesama, misalnya menolong teman dan memberi makan anak yatim."
  },
  {
    tag: "Asmaulhusna", type: "essay",
    text: "Reno mengerjakan tugas, lalu memeriksanya kembali. Reno meneladani asmaulhusna apa?",
    kunci: [["kabir"]],
    model: "Al-Kabīr, karena Reno bersikap teliti seperti Allah Yang Mahateliti.",
    explain: "Teliti dalam belajar dan bekerja adalah wujud meneladani Al-Kabīr, Yang Mahateliti."
  },

  /* =========================================================
     BAB 3 — AKHLAK TERPUJI (19 soal)
     ========================================================= */

  /* --- Pilihan Ganda --- */
  {
    tag: "Akhlak Terpuji", type: "mcq", grid: true,
    text: "Menyayangi sesama merupakan bentuk ...",
    options: ["Rahmat", "Nasihat", "Sedekah", "Hukuman"],
    answer: 0,
    explain: "Islam membawa rahmat bagi alam semesta. Salah satu bentuk rahmat yaitu menyayangi sesama."
  },
  {
    tag: "Akhlak Terpuji", type: "mcq", grid: true,
    text: "Ikut merasakan perasaan orang lain adalah sikap ...",
    options: ["Empati", "Sabar", "Pemurah", "Jujur"],
    answer: 0,
    explain: "Empati artinya ikut merasakan perasaan orang lain."
  },
  {
    tag: "Akhlak Terpuji", type: "mcq", grid: true,
    text: "Reno jatuh dari sepeda. Kak Amar menolong Reno. Kak Amar memiliki sikap ...",
    options: ["Empati", "Sabar", "Pemaaf", "Sombong"],
    answer: 0,
    explain: "Berempati berarti menolong dan merasakan kesulitan orang lain."
  },
  {
    tag: "Akhlak Terpuji", type: "mcq",
    text: "Contoh sikap menyayangi sesama adalah ...",
    options: [
      "Reno menjenguk teman yang sedang sakit",
      "Nisa melaporkan uang yang ia temukan kepada guru",
      "Kak Amar tidak menyontek saat ujian",
      "Dani mengejek teman yang kalah lomba"
    ],
    answer: 0,
    explain: "Menjenguk teman yang sakit adalah cara menyayangi teman. Melapor uang temuan dan tidak menyontek adalah contoh jujur."
  },
  {
    tag: "Akhlak Terpuji", type: "mcq",
    text: "Nisa memberikan roti kepada kakek. Sikap kakek sebaiknya ...",
    options: ["Mengucapkan terima kasih", "Menolak pemberian roti", "Langsung pergi", "Marah kepada Nisa"],
    answer: 0,
    explain: "Kakek mengucapkan terima kasih kepada Nisa."
  },
  {
    tag: "Akhlak Terpuji", type: "mcq",
    text: "Reno memiliki orang tua yang menyayanginya. Cara Reno membalas kasih sayang orang tua dengan ...",
    options: ["Mematuhi perintah orang tuanya", "Tidur selama libur sekolah", "Tidak mau belajar", "Membantah nasihat orang tua"],
    answer: 0,
    explain: "Mematuhi perintah orang tua adalah cara menyayangi orang tua."
  },
  {
    tag: "Akhlak Terpuji", type: "mcq", grid: true,
    text: "Jujur artinya benar. Orang yang jujur akan mendapat ...",
    options: ["Kepercayaan", "Hadiah", "Balasan", "Hukuman"],
    answer: 0,
    explain: "Orang yang jujur akan mendapat kepercayaan."
  },
  {
    tag: "Akhlak Terpuji", type: "mcq",
    text: "Akhlakulkarimah adalah ...",
    options: ["Akhlak yang baik", "Akhlak yang buruk", "Perkataan yang kasar", "Akhlak tercela"],
    answer: 0,
    explain: "Akhlakulkarimah adalah akhlak yang baik atau akhlak terpuji."
  },
  {
    tag: "Akhlak Terpuji", type: "mcq",
    text: "Reno mendapat nilai ulangan yang jelek. Sikap Reno sebaiknya ...",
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
    tag: "Akhlak Terpuji", type: "mcq",
    text: "Berikut cara menyayangi fakir miskin, kecuali ...",
    options: ["Menghina fakir miskin", "Memberi sedekah", "Memberikan makanan", "Memberikan tempat tinggal"],
    answer: 0,
    explain: "Kita tidak boleh menghina fakir miskin."
  },

  /* --- Pilihan Ganda Kompleks --- */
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
    text: "Pilih semua sikap empati yang benar.",
    options: [
      "Mengucapkan selamat kepada teman yang juara",
      "Menjenguk teman yang sakit",
      "Mendengarkan cerita teman yang sedih",
      "Berkata kasar kepada teman yang sakit",
      "Mencaci maki fakir miskin"
    ],
    answers: [0, 1, 2],
    explain: "Empati berarti ikut merasakan perasaan orang lain: ikut bahagia, ikut sedih, lalu peduli."
  },
  {
    tag: "Akhlak Terpuji", type: "mcqm",
    text: "Pilih semua pernyataan yang benar tentang jujur.",
    options: [
      "Jujur artinya berkata benar",
      "Allah menyukai orang yang jujur",
      "Orang yang jujur mendapat kepercayaan",
      "Bohong adalah akhlak terpuji",
      "Orang yang jujur tempatnya di neraka"
    ],
    answers: [0, 1, 2],
    explain: "Jujur artinya berkata benar, disukai Allah, dan mendapat kepercayaan. Bohong adalah akhlak tercela."
  },

  /* --- Isian --- */
  {
    tag: "Akhlak Terpuji", type: "text",
    text: "Lawan kata jujur adalah ...",
    answers: ["bohong", "berbohong", "dusta"],
    explain: "Lawan kata jujur adalah bohong."
  },
  {
    tag: "Akhlak Terpuji", type: "text",
    text: "Ikut merasakan perasaan orang lain disebut ...",
    answers: ["empati", "berempati"],
    explain: "Empati artinya ikut merasakan perasaan orang lain."
  },
  {
    tag: "Akhlak Terpuji", type: "text",
    text: "Akhlak yang baik disebut juga akhlak ...",
    answers: ["terpuji", "karimah", "mulia"],
    explain: "Akhlak yang baik disebut akhlak terpuji atau akhlakulkarimah."
  },

  /* --- Essay --- */
  {
    tag: "Akhlak Terpuji", type: "essay",
    text: "Apa arti empati?",
    kunci: [["ikut", "turut"], ["rasa"]],
    model: "Empati artinya ikut merasakan perasaan orang lain.",
    explain: "Empati artinya ikut merasakan perasaan orang lain, sehingga kita peduli pada sesama."
  },
  {
    tag: "Akhlak Terpuji", type: "essay",
    text: "Sebutkan satu cara menyayangi teman!",
    kunci: [["jenguk", "doakan", "doa", "berbagi", "dengar", "hibur", "menolong", "membantu", "bermain bersama"]],
    model: "Menjenguk teman yang sakit, mendoakannya, berbagi makanan, dan menghibur teman yang sedih.",
    explain: "Cara menyayangi teman: menjenguk dan mendoakan teman yang sakit, berbagi makanan, mendengarkan cerita, dan menghibur teman yang sedih."
  },
  {
    tag: "Akhlak Terpuji", type: "essay",
    text: "Kak Amar mendapat juara satu lomba menghafal Al-Qur'an. Bagaimana sikap empati kita kepada Kak Amar?",
    kunci: [["selamat"]],
    model: "Mengucapkan selamat kepada Kak Amar dengan perasaan ikut bahagia.",
    explain: "Ketika teman bahagia, kita berempati dengan mengucapkan selamat."
  },

  /* =========================================================
     BAB 4 — AZAN DAN IKAMAH (23 soal)
     ========================================================= */

  /* --- Pilihan Ganda --- */
  {
    tag: "Azan", type: "mcq", grid: true,
    text: "Muazin adalah orang yang mengumandangkan azan. Muazin memiliki suara ...",
    options: ["Indah dan merdu", "Biasa saja", "Cempreng", "Pelan sekali"],
    answer: 0,
    explain: "Azan dikumandangkan dengan suara keras dan merdu."
  },
  {
    tag: "Azan", type: "mcq", grid: true,
    text: "Ikamah dilakukan ...",
    options: ["Setelah azan", "Sebelum azan", "Setelah salat", "Saat bangun tidur"],
    answer: 0,
    explain: "Ikamah dikumandangkan setelah azan sebagai tanda salat segera dimulai."
  },
  {
    tag: "Azan", type: "mcq", grid: true,
    text: "Azan adalah seruan waktu ...",
    options: ["Salat", "Makan", "Bermain", "Tidur"],
    answer: 0,
    explain: "Azan adalah seruan atau ajakan untuk melaksanakan salat."
  },
  {
    tag: "Azan", type: "mcq", grid: true,
    text: "Perhatikan lafal azan berikut!" + AR_KHAIRUM + "Lafal di atas hanya ada pada azan salat ...",
    options: ["Subuh", "Zuhur", "Asar", "Magrib"],
    answer: 0,
    explain: "Aṣ-ṣalātu khairum-minan-naum hanya ada pada azan Subuh."
  },
  {
    tag: "Azan", type: "mcq",
    text: "Ketika muazin mengucapkan " + AR_HAYYA_SALAH + " kita menjawab ...",
    options: [AR_HAUQALAH, AR_SADAQTA, AR_TAKBIR, AR_TAUHID],
    answer: 0,
    explain: "Lafal ḥayya dijawab dengan lā ḥaula wa lā quwwata illā billāh."
  },
  {
    tag: "Azan", type: "mcq",
    text: "Perhatikan lafal berikut!" + AR_QAD_QAMAT + "Lafal di atas hanya terdapat pada ...",
    options: ["Ikamah", "Azan Subuh", "Doa setelah azan", "Azan Magrib"],
    answer: 0,
    explain: "Qad qāmatiṣ-ṣalāh adalah lafal khusus ikamah."
  },
  {
    tag: "Azan", type: "mcq",
    text: "Ikamah adalah tanda bahwa ...",
    options: ["Salat segera dimulai", "Salat sudah selesai", "Waktunya tidur", "Waktunya makan"],
    answer: 0,
    explain: "Ikamah adalah tanda salat segera dimulai."
  },
  {
    tag: "Azan", type: "mcq",
    text: "Ketika muazin azan Subuh mengucapkan " + AR_KHAIRUM + " kita menjawab ...",
    options: [AR_SADAQTA, AR_HAUQALAH, AR_TAKBIR, AR_QAD_QAMAT],
    answer: 0,
    explain: "Lafal aṣ-ṣalātu khairum-minan-naum dijawab dengan ṣadaqta wa bararta."
  },
  {
    tag: "Azan", type: "mcq",
    text: "Lafal yang diucapkan pertama kali dalam azan adalah ...",
    options: ["Allāhu Akbar", "Lā ilāha illallāh", "Ḥayya 'alaṣ-ṣalāh", "Qad qāmatiṣ-ṣalāh"],
    answer: 0,
    explain: "Azan dimulai dengan Allāhu Akbar dan diakhiri dengan Lā ilāha illallāh."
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

  /* --- Pilihan Ganda Kompleks --- */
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
    text: "Pilih semua lafal yang terdapat dalam azan.",
    options: [AR_TAKBIR, AR_HAYYA_SALAH, AR_HAYYA_FALAH, AR_QAD_QAMAT, AR_SADAQTA],
    answers: [0, 1, 2],
    explain: "Allāhu Akbar, ḥayya 'alaṣ-ṣalāh, dan ḥayya 'alal-falāḥ ada dalam azan. Qad qāmatiṣ-ṣalāh hanya ada pada ikamah, dan ṣadaqta wa bararta adalah jawaban azan Subuh."
  },
  {
    tag: "Azan", type: "mcqm",
    text: "Pilih semua cara menjawab azan yang benar.",
    options: [
      "Lafal Allāhu Akbar dijawab Allāhu Akbar",
      "Lafal ḥayya 'alaṣ-ṣalāh dijawab lā ḥaula wa lā quwwata illā billāh",
      "Lafal aṣ-ṣalātu khairum-minan-naum dijawab ṣadaqta wa bararta",
      "Lafal ḥayya 'alal-falāḥ dijawab ṣadaqta wa bararta",
      "Azan tidak perlu didengarkan dan dijawab"
    ],
    answers: [0, 1, 2],
    explain: "Jawaban azan sama dengan ucapan muazin, kecuali lafal ḥayya (dijawab lā ḥaula wa lā quwwata illā billāh) dan lafal khusus azan Subuh (dijawab ṣadaqta wa bararta)."
  },

  /* --- Isian --- */
  {
    tag: "Azan", type: "text",
    text: "Orang yang mengumandangkan azan disebut ...",
    answers: ["muazin", "muadzin", "muazzin"],
    explain: "Orang yang azan disebut muazin."
  },
  {
    tag: "Azan", type: "text",
    text: "Seruan yang menjadi tanda salat segera dimulai disebut ...",
    answers: ["ikamah", "iqamah", "iqomah", "ikomah", "qamat", "komat"],
    explain: "Ikamah adalah tanda salat segera dimulai."
  },
  {
    tag: "Azan", type: "text",
    text: "Lafal ḥayya 'alaṣ-ṣalāh dijawab dengan lā ḥaula wa lā quwwata illā ...",
    answers: ["billah", "billahi"],
    explain: "Lafal ḥayya dijawab dengan lā ḥaula wa lā quwwata illā billāh."
  },

  /* --- Essay --- */
  {
    tag: "Azan", type: "essay",
    text: "Apa arti azan?",
    kunci: [["seru", "panggil", "ajak", "tanda"], ["salat", "sholat", "shalat"]],
    model: "Azan adalah seruan atau ajakan untuk melaksanakan salat.",
    explain: "Azan adalah seruan waktu salat, yaitu ajakan untuk melaksanakan salat."
  },
  {
    tag: "Azan", type: "essay",
    text: "Kapan ikamah dikumandangkan?",
    kunci: [["setelah azan", "sesudah azan", "setelah adzan", "sesudah adzan", "sebelum salat", "salat dimulai", "akan salat", "salat akan dimulai"]],
    model: "Ikamah dikumandangkan setelah azan, sebagai tanda salat segera dimulai.",
    explain: "Ikamah dikumandangkan setelah azan sebagai tanda salat segera dimulai."
  },
  {
    tag: "Azan", type: "essay",
    text: "Reno mendengar azan saat sedang bermain. Apa yang sebaiknya Reno lakukan?",
    kunci: [["berhenti", "jawab", "dengar", "diam", "salat", "masjid"]],
    model: "Reno berhenti bermain, mendengarkan azan, lalu menjawabnya.",
    explain: "Saat mendengar azan, kita berhenti dari kegiatan, mendengarkan, dan menjawab azan."
  },

  /* --- Salat sunah kabliah --- */
  {
    tag: "Azan", type: "mcq", grid: true,
    text: "Salat sunah kabliah dilakukan sebanyak ...",
    options: ["Dua rakaat", "Tiga rakaat", "Empat rakaat", "Enam rakaat"],
    answer: 0,
    explain: "Di antara azan dan ikamah ada salat sunah kabliah dua rakaat."
  },
  {
    tag: "Azan", type: "mcq",
    text: "Salat sunah kabliah dikerjakan ...",
    options: ["Di antara azan dan ikamah", "Sebelum azan", "Setelah salam", "Sambil mendengar azan"],
    answer: 0,
    explain: "Setelah azan, jemaah salat sunah kabliah, lalu ikamah dikumandangkan dan salat berjemaah dimulai."
  },
  {
    tag: "Azan", type: "fill",
    text: "Salat sunah kabliah dilakukan sebanyak ... rakaat",
    layout: [{ t: "slot", ans: 2, max: 1 }],
    explain: "Setelah azan, jemaah salat sunah kabliah sebanyak dua rakaat."
  },
  {
    tag: "Azan", type: "essay",
    text: "Apa yang dilakukan jemaah di masjid di antara azan dan ikamah?",
    kunci: [["kabliah", "qabliyah", "qobliyah", "qobliah", "kobliah", "sunah", "sunnah"]],
    model: "Jemaah salat sunah kabliah dua rakaat.",
    explain: "Di antara azan dan ikamah, jemaah salat sunah kabliah dua rakaat. Setelah itu ikamah dan salat berjemaah dimulai."
  },

  /* =========================================================
     BAB 5 — SALAT FARDU (42 soal)
     ========================================================= */

  /* --- Pilihan Ganda --- */
  {
    tag: "Salat Fardu", type: "mcq", grid: true,
    text: "Ketika salat, muslim menghadap ke arah ...",
    options: ["Kiblat", "Timur", "Utara", "Selatan"],
    answer: 0,
    explain: "Menghadap kiblat adalah syarat sah salat."
  },
  {
    tag: "Salat Fardu", type: "mcq", grid: true,
    text: "Salat fardu dalam sehari dilakukan sebanyak ... waktu",
    options: ["Lima", "Empat", "Tiga", "Enam"],
    answer: 0,
    explain: "Salat fardu ada lima waktu: Subuh, Zuhur, Asar, Magrib, dan Isya."
  },
  {
    tag: "Salat Fardu", type: "mcq", grid: true,
    text: "Rukun Islam berjumlah ...",
    options: ["Lima", "Empat", "Enam", "Tiga"],
    answer: 0,
    explain: "Rukun Islam berjumlah lima."
  },
  {
    tag: "Salat Fardu", type: "mcq", grid: true,
    text: "Mendirikan salat adalah rukun Islam yang ...",
    options: ["Kedua", "Pertama", "Ketiga", "Kelima"],
    answer: 0,
    explain: "Salat adalah rukun Islam yang kedua."
  },
  {
    tag: "Salat Fardu", type: "mcq", grid: true,
    text: "Rukun Islam yang pertama adalah ...",
    options: ["Syahadat", "Salat", "Puasa", "Zakat"],
    answer: 0,
    explain: "Rukun Islam pertama adalah syahadat, dan salat adalah rukun Islam kedua."
  },
  {
    tag: "Salat Fardu", type: "mcq", grid: true,
    text: "Melaksanakan salat fardu hukumnya ...",
    options: ["Wajib", "Sunah", "Makruh", "Boleh ditinggalkan"],
    answer: 0,
    explain: "Salat fardu hukumnya wajib. Setiap muslim wajib melakukan salat fardu."
  },
  {
    tag: "Salat Fardu", type: "mcq", grid: true,
    text: "Salat fardu yang dilakukan sebanyak dua rakaat adalah ...",
    options: ["Subuh", "Zuhur", "Magrib", "Isya"],
    answer: 0,
    explain: "Subuh 2 rakaat, Zuhur 4, Asar 4, Magrib 3, dan Isya 4 rakaat."
  },
  {
    tag: "Salat Fardu", type: "mcq",
    text: "Berikut syarat sah salat, kecuali ...",
    options: ["Balig", "Suci dari hadas", "Menutup aurat", "Menghadap kiblat"],
    answer: 0,
    explain: "Balig adalah syarat wajib salat. Syarat sah salat: suci dari hadas, masuk waktu salat, menutup aurat, dan menghadap kiblat."
  },
  {
    tag: "Salat Fardu", type: "mcq", grid: true,
    text: "Salat disebut tiang ...",
    options: ["Agama", "Rumah", "Masjid", "Sekolah"],
    answer: 0,
    explain: "Salat adalah tiang agama."
  },
  {
    tag: "Salat Fardu", type: "mcq",
    text: "Salah satu syarat sah salat adalah menutup aurat. Aurat laki-laki adalah ...",
    options: ["Antara pusar sampai lutut", "Seluruh badan", "Hanya kepala", "Hanya kaki"],
    answer: 0,
    explain: "Aurat laki-laki dari pusar sampai lutut. Aurat perempuan seluruh badan kecuali muka dan telapak tangan."
  },

  /* --- Pilihan Ganda Kompleks --- */
  {
    tag: "Salat Fardu", type: "mcqm",
    text: "Pilih semua yang termasuk rukun Islam.",
    options: ["Salat", "Puasa", "Zakat", "Azan", "Berwudu"],
    answers: [0, 1, 2],
    explain: "Salat, puasa, dan zakat termasuk rukun Islam. Azan dan wudu bukan rukun Islam."
  },
  {
    tag: "Salat Fardu", type: "mcqm",
    text: "Pilih semua syarat wajib salat.",
    options: ["Islam", "Berakal sehat", "Balig", "Memakai baju baru", "Kaya"],
    answers: [0, 1, 2],
    explain: "Syarat wajib salat: Islam, berakal sehat, dan balig."
  },
  {
    tag: "Salat Fardu", type: "mcqm",
    text: "Pilih semua syarat sah salat.",
    options: ["Suci dari hadas", "Menutup aurat", "Menghadap kiblat", "Berakal sehat", "Memakai baju baru"],
    answers: [0, 1, 2],
    explain: "Syarat sah salat: suci dari hadas, masuk waktu salat, menutup aurat, dan menghadap kiblat. Berakal sehat adalah syarat wajib."
  },

  /* --- Isian --- */
  {
    tag: "Salat Fardu", type: "fill",
    text: "Jumlah rakaat salat fardu dalam sehari semalam adalah ... rakaat",
    layout: [{ t: "slot", ans: 17, max: 2 }],
    explain: "Subuh 2 + Zuhur 4 + Asar 4 + Magrib 3 + Isya 4 = 17 rakaat."
  },
  {
    tag: "Salat Fardu", type: "text",
    text: "Rukun Islam yang kedua adalah ...",
    answers: ["salat", "sholat", "shalat", "mendirikan salat", "mendirikan sholat", "mendirikan shalat"],
    explain: "Rukun Islam yang kedua adalah mendirikan salat."
  },
  {
    tag: "Salat Fardu", type: "text",
    text: "Hukum melaksanakan salat fardu adalah ...",
    answers: ["wajib"],
    explain: "Salat fardu hukumnya wajib bagi setiap muslim."
  },

  /* --- Essay --- */
  {
    tag: "Salat Fardu", type: "essay",
    text: "Sebutkan syarat wajib salat!",
    kunci: [["islam"], ["akal"], ["balig", "baligh", "dewasa"]],
    min: 2,
    model: "Syarat wajib salat ada tiga: Islam, berakal sehat, dan balig.",
    explain: "Syarat wajib salat: Islam, berakal sehat, dan balig."
  },
  {
    tag: "Salat Fardu", type: "essay",
    text: "Sebutkan syarat sah salat! (minimal dua)",
    kunci: [["suci", "wudu", "wudhu", "hadas"], ["aurat"], ["kiblat"], ["waktu"]],
    min: 2,
    model: "Suci dari hadas, masuk waktu salat, menutup aurat, dan menghadap kiblat.",
    explain: "Syarat sah salat: suci dari hadas, masuk waktu salat, menutup aurat, dan menghadap kiblat."
  },
  {
    tag: "Salat Fardu", type: "essay",
    text: "Sebutkan lima salat fardu!",
    kunci: [["subuh", "shubuh"], ["zuhur", "dzuhur", "duhur", "dhuhur", "lohor"], ["asar", "ashar"], ["magrib", "maghrib"], ["isya", "isyak"]],
    min: 4,
    model: "Subuh, Zuhur, Asar, Magrib, dan Isya.",
    explain: "Lima salat fardu: Subuh (2 rakaat), Zuhur (4), Asar (4), Magrib (3), dan Isya (4)."
  },

  /* --- Gerakan, bacaan, dan pembatal salat --- */
  {
    tag: "Salat Fardu", type: "mcq", grid: true,
    text: "Membungkukkan badan 90 derajat dan kedua tangan memegang lutut merupakan gerakan ...",
    options: ["Rukuk", "Sujud", "Iktidal", "Salam"],
    answer: 0,
    explain: "Rukuk dilakukan dengan membungkukkan badan hingga membentuk sudut 90 derajat dan memegang lutut."
  },
  {
    tag: "Salat Fardu", type: "mcq", grid: true,
    text: "Sujud yaitu menempelkan ... ke sajadah",
    options: ["Wajah", "Punggung", "Siku saja", "Lutut saja"],
    answer: 0,
    explain: "Sujud yaitu menempelkan wajah ke sajadah. Telapak tangan di samping wajah."
  },
  {
    tag: "Salat Fardu", type: "mcq", grid: true,
    text: "Salam dilakukan dengan menengokkan wajah ke ...",
    options: ["Kanan dan kiri", "Atas dan bawah", "Depan saja", "Belakang"],
    answer: 0,
    explain: "Salam dilakukan dengan menengokkan wajah ke kanan dan kiri."
  },
  {
    tag: "Salat Fardu", type: "mcq", grid: true,
    text: "Tasyahud awal dilakukan pada rakaat ...",
    options: ["Kedua", "Pertama", "Ketiga", "Keempat"],
    answer: 0,
    explain: "Tasyahud awal dilakukan pada rakaat kedua."
  },
  {
    tag: "Salat Fardu", type: "mcq", grid: true,
    text: "Kunut hanya dilakukan saat salat ...",
    options: ["Subuh", "Zuhur", "Magrib", "Isya"],
    answer: 0,
    explain: "Kunut hukumnya sunah dan dilakukan hanya saat salat Subuh, setelah iktidal pada rakaat kedua."
  },
  {
    tag: "Salat Fardu", type: "mcq",
    text: "Pernyataan yang salah tentang gerakan salat adalah ...",
    options: [
      "Sujud dilakukan satu kali dalam setiap rakaat",
      "Rukuk dilakukan dengan membungkukkan badan",
      "Salam dilakukan dengan menengok ke kanan dan kiri",
      "Tasyahud awal dilakukan pada rakaat kedua"
    ],
    answer: 0,
    explain: "Sujud dilakukan dua kali dalam setiap rakaat, bukan satu kali."
  },
  {
    tag: "Salat Fardu", type: "mcq", grid: true,
    text: "Perhatikan lafal berikut!" + AR_SUJUD + "Lafal di atas adalah bacaan salat ketika ...",
    options: ["Sujud", "Rukuk", "Iktidal", "Salam"],
    answer: 0,
    explain: "Subḥāna rabbiyal-a'lā wa biḥamdih dibaca ketika sujud."
  },
  {
    tag: "Salat Fardu", type: "mcq", grid: true,
    text: "Perhatikan lafal berikut!" + AR_RUKUK + "Lafal di atas dibaca ketika ...",
    options: ["Rukuk", "Sujud", "Iktidal", "Salam"],
    answer: 0,
    explain: "Subḥāna rabbiyal-'aẓīmi wa biḥamdih dibaca ketika rukuk."
  },
  {
    tag: "Salat Fardu", type: "mcq", grid: true,
    text: "Perhatikan lafal berikut!" + AR_SALAM + "Lafal di atas dibaca pada gerakan ...",
    options: ["Salam", "Rukuk", "Sujud", "Takbiratulihram"],
    answer: 0,
    explain: "Lafal salam dibaca sambil menoleh ke kanan dan ke kiri di akhir salat."
  },
  {
    tag: "Salat Fardu", type: "mcq",
    text: "Bacaan ketika iktidal adalah ...",
    options: [AR_IKTIDAL, AR_SUJUD, AR_SALAM, AR_RUKUK],
    answer: 0,
    explain: "Ketika iktidal dibaca sami'allāhu liman ḥamidah."
  },
  {
    tag: "Salat Fardu", type: "mcq",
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
    tag: "Salat Fardu", type: "mcq",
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
    tag: "Salat Fardu", type: "mcq", grid: true,
    text: "Keluarga Reno salat Magrib berjemaah di rumah. Reno dan Amar bercanda ketika salat.<br>Hukum salat Reno dan Amar adalah ...",
    options: ["Tidak sah", "Sah", "Sunah", "Wajib"],
    answer: 0,
    explain: "Bercanda berarti berbicara dan banyak bergerak selain gerakan salat. Salat mereka tidak sah dan harus diulang."
  },
  {
    tag: "Salat Fardu", type: "mcq",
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
  {
    tag: "Salat Fardu", type: "mcqm",
    text: "Pilih semua hal yang membatalkan salat.",
    options: ["Makan dan minum", "Banyak bergerak", "Mendahului imam", "Membaca doa iftitah", "Rukuk dengan tumakninah"],
    answers: [0, 1, 2],
    explain: "Makan dan minum, banyak bergerak, dan mendahului imam membatalkan salat. Doa iftitah dan rukuk dengan tumakninah adalah bagian dari salat."
  },
  {
    tag: "Salat Fardu", type: "mcqm",
    text: "Pilih semua gerakan salat.",
    options: ["Takbiratulihram", "Rukuk", "Sujud", "Bercanda", "Makan dan minum"],
    answers: [0, 1, 2],
    explain: "Takbiratulihram, rukuk, dan sujud adalah gerakan salat. Bercanda serta makan dan minum justru membatalkan salat."
  },
  {
    tag: "Salat Fardu", type: "fill",
    text: "Sujud dilakukan ... kali dalam setiap rakaat salat",
    layout: [{ t: "slot", ans: 2, max: 1 }],
    explain: "Sujud dilakukan dua kali dalam setiap rakaat salat."
  },
  {
    tag: "Salat Fardu", type: "fill",
    text: "Bacaan Subḥāna rabbiyal 'aẓīmi wa biḥamdih ketika rukuk dibaca sebanyak ... kali",
    layout: [{ t: "slot", ans: 3, max: 1 }],
    explain: "Bacaan rukuk dibaca tiga kali (3×)."
  },
  {
    tag: "Salat Fardu", type: "text",
    text: "Gerakan membungkukkan badan dengan kedua tangan memegang lutut disebut ...",
    answers: ["rukuk", "ruku"],
    explain: "Gerakan membungkuk dengan tangan memegang lutut disebut rukuk."
  },
  {
    tag: "Salat Fardu", type: "text",
    text: "Salat diawali dengan gerakan ...",
    answers: ["takbiratulihram", "takbiratul ihram", "takbiratulihrom", "takbiratul ihrom", "takbir"],
    explain: "Salat diawali takbiratulihram, lalu doa iftitah, membaca Al-Fātiḥah, rukuk, iktidal, dan sujud."
  },
  {
    tag: "Salat Fardu", type: "essay",
    text: "Sebutkan hal yang membatalkan salat! (minimal dua)",
    kunci: [["makan", "minum"], ["bicara", "ngobrol", "bercanda"], ["gerak"], ["kiblat"], ["imam"], ["angin", "kentut", "hadas"]],
    min: 2,
    model: "Makan dan minum, berbicara, banyak bergerak, membelakangi kiblat, mendahului imam, dan buang angin.",
    explain: "Hal yang membatalkan salat antara lain makan dan minum, berbicara, banyak bergerak, membelakangi kiblat, mendahului imam, dan buang angin."
  },
  {
    tag: "Salat Fardu", type: "essay",
    text: "Bagaimana cara melakukan rukuk?",
    kunci: [["bungkuk"], ["lutut"]],
    model: "Membungkukkan badan dan kedua tangan memegang lutut.",
    explain: "Rukuk dilakukan dengan membungkukkan badan hingga membentuk sudut 90 derajat dan kedua tangan memegang lutut."
  },
  {
    tag: "Salat Fardu", type: "essay",
    text: "Nisa buang angin ketika salat. Apa yang harus Nisa lakukan?",
    kunci: [["wudu", "wudhu", "wudlu", "wuduk"], ["ulang"]],
    model: "Nisa harus berwudu lagi lalu mengulang salatnya.",
    explain: "Buang angin membatalkan salat. Nisa harus berwudu lagi dan mengulang salatnya."
  },

  /* =========================================================
     BAB 6 — NABI NUH (19 soal)
     ========================================================= */

  /* --- Pilihan Ganda --- */
  {
    tag: "Nabi Nuh", type: "mcq", grid: true,
    text: "Banjir besar terjadi pada zaman Nabi ...",
    options: ["Nuh a.s.", "Ibrahim a.s.", "Yusuf a.s.", "Musa a.s."],
    answer: 0,
    explain: "Banjir besar terjadi pada zaman Nabi Nuh a.s."
  },
  {
    tag: "Nabi Nuh", type: "mcq",
    text: "Bani Rasib menolak dakwah Nabi Nuh a.s. karena ...",
    options: [
      "Nabi Nuh a.s. dari kalangan miskin",
      "Nabi Nuh a.s. bukan utusan Allah",
      "Nabi Nuh a.s. belum memiliki kapal",
      "Nabi Nuh a.s. orang yang sombong"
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
      "Berebutan saat mengambil wudu",
      "Mengejek teman yang miskin"
    ],
    answer: 0,
    explain: "Mau mendengarkan saran adalah sikap rendah hati seperti Nabi Nuh."
  },
  {
    tag: "Nabi Nuh", type: "mcq",
    text: "Nabi Nuh a.s. menjalankan tugas dengan amanah. Contoh meneladani sikap amanah Nabi Nuh a.s. adalah ...",
    options: ["Melaksanakan perintah orang tua", "Tidak memilih-milih teman", "Sabar menunggu giliran", "Mengambil barang milik teman"],
    answer: 0,
    explain: "Mendengarkan dan melaksanakan perintah orang tua adalah contoh sikap amanah."
  },
  {
    tag: "Nabi Nuh", type: "mcq",
    text: "Nabi Nuh a.s. membuat kapal dengan kerja keras. Contoh meneladani sikap kerja keras Nabi Nuh a.s. adalah ...",
    options: ["Menabung untuk masa depan", "Menyontek waktu ujian", "Tidak mau menunggu giliran", "Malu bertanya pada guru"],
    answer: 0,
    explain: "Menabung untuk masa depan adalah contoh sikap kerja keras."
  },
  {
    tag: "Nabi Nuh", type: "mcq", grid: true,
    text: "Kaum Nabi Nuh a.s. bernama ...",
    options: ["Bani Rasib", "Bani Israil", "Bani Hasim", "Bani Lamik"],
    answer: 0,
    explain: "Kaum Nabi Nuh a.s. bernama Bani Rasib."
  },
  {
    tag: "Nabi Nuh", type: "mcq", grid: true,
    text: "Mukjizat Nabi Nuh a.s. berupa ...",
    options: ["Kapal yang besar", "Tongkat", "Unta", "Api"],
    answer: 0,
    explain: "Mukjizat Nabi Nuh a.s. berupa kapal yang besar."
  },
  {
    tag: "Nabi Nuh", type: "mcq", grid: true,
    text: "Putra Nabi Nuh a.s. yang menolak dakwahnya bernama ...",
    options: ["Kan'an", "Yafits", "Sam", "Ham"],
    answer: 0,
    explain: "Kan'an adalah putra Nabi Nuh yang menolak dakwahnya."
  },
  {
    tag: "Nabi Nuh", type: "mcq", grid: true,
    text: "Azab yang diberikan Allah kepada Bani Rasib adalah ...",
    options: ["Banjir besar", "Kapal besar", "Berhala", "Angin kencang"],
    answer: 0,
    explain: "Allah memberikan azab kepada Bani Rasib berupa banjir besar."
  },
  {
    tag: "Nabi Nuh", type: "mcq",
    text: "Saat Nabi Nuh membuat kapal, Bani Rasib menghina Nabi Nuh dan pengikutnya. Sikap Nabi Nuh adalah ...",
    options: ["Tetap sabar dan tidak membalas", "Membalas menghina", "Berhenti membuat kapal", "Marah kepada pengikutnya"],
    answer: 0,
    explain: "Nabi Nuh dan pengikutnya tetap sabar membuat kapal dan tidak membalas perbuatan Bani Rasib."
  },

  /* --- Pilihan Ganda Kompleks --- */
  {
    tag: "Nabi Nuh", type: "mcqm",
    text: "Pilih semua nama anak Nabi Nuh a.s.",
    options: ["Kan'an", "Yafits", "Sam", "Lamik", "Idris"],
    answers: [0, 1, 2],
    explain: "Anak Nabi Nuh: Kan'an, Yafits, Sam, dan Ham. Lamik adalah ayahnya, dan Nabi Idris adalah kakeknya."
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
    tag: "Nabi Nuh", type: "mcqm",
    text: "Pilih semua sikap teladan Nabi Nuh a.s.",
    options: ["Rendah hati", "Penyabar", "Kerja keras", "Sombong", "Pemarah"],
    answers: [0, 1, 2],
    explain: "Sikap teladan Nabi Nuh: rendah hati, penyabar, amanah, dan kerja keras."
  },

  /* --- Isian --- */
  {
    tag: "Nabi Nuh", type: "text",
    text: "Kaum Nabi Nuh a.s. bernama Bani ...",
    answers: ["rasib"],
    explain: "Kaum Nabi Nuh bernama Bani Rasib."
  },
  {
    tag: "Nabi Nuh", type: "fill",
    text: "Pengikut Nabi Nuh a.s. berjumlah ... orang",
    layout: [{ t: "slot", ans: 80, max: 2 }],
    explain: "Pengikut Nabi Nuh hanya berjumlah 80 orang dari kalangan orang miskin."
  },
  {
    tag: "Nabi Nuh", type: "text",
    text: "Putra Nabi Nuh yang menolak dakwahnya bernama ...",
    answers: ["kanan", "kan an"],
    explain: "Putra Nabi Nuh yang menolak dakwahnya adalah Kan'an."
  },

  /* --- Essay --- */
  {
    tag: "Nabi Nuh", type: "essay",
    text: "Sebutkan mukjizat Nabi Nuh a.s.!",
    kunci: [["kapal", "banjir"]],
    model: "Nabi Nuh dapat membuat kapal yang besar dan selamat dari banjir besar.",
    explain: "Mukjizat Nabi Nuh adalah kapal yang besar dan selamat dari banjir besar."
  },
  {
    tag: "Nabi Nuh", type: "essay",
    text: "Mengapa Allah menenggelamkan Bani Rasib?",
    kunci: [["menolak", "tidak mau", "berhala", "patung", "sombong", "zalim", "menghina", "menantang"]],
    model: "Karena Bani Rasib menolak menyembah Allah, menyembah berhala, dan menantang Nabi Nuh mendatangkan azab.",
    explain: "Bani Rasib zalim, sombong, menyembah berhala, menolak dakwah Nabi Nuh, dan menantang datangnya azab."
  },
  {
    tag: "Nabi Nuh", type: "essay",
    text: "Sebutkan satu contoh sikap meneladani Nabi Nuh a.s. dalam kehidupan sehari-hari!",
    kunci: [["rendah hati", "sabar", "amanah", "kerja keras", "menabung", "antri", "antre", "tidak memilih", "menghormati", "saran", "tidak menyontek", "rajin"]],
    model: "Bersikap rendah hati, sabar mengantre wudu, amanah, dan bekerja keras seperti menabung.",
    explain: "Meneladani Nabi Nuh: rendah hati, penyabar, amanah, dan kerja keras."
  }
];
