/* ============================================================
   BANK SOAL — UJIAN ASAS I BAHASA INDONESIA
   Kelas 2 SD. Disusun mengikuti kisi-kisi ASAS Bahasa Indonesia:
    1. Mengenal perasaan
    2. Mengelola perasaan
    3. Huruf kapital
    4. Kalimat berpola S-P-O
    5. Cara menjaga kesehatan tubuh
    6. Cara menjaga keselamatan di jalan
    7. Kata depan di dan awalan di-
    8. Rambu-rambu di tempat umum
    9. Hubungan keluarga (pohon keluarga)
   10. Kalimat fakta dan opini
   11. Kalimat aktif dan pasif

   Isi soal diambil dari buku Bahasa Indonesia Kelas 2 (Bab 1–4:
   rangkuman, Kaji Bahasa, Asesmen Sumatif) dan lembar latihan
   siswa (mengenal perasaan, huruf kapital, kalimat SPO, makanan
   sehat, rambu lalu lintas, lampu lalu lintas).

   BENTUK SOAL sama dengan Ujian ASAS PAI:
   - mcq   : Pilihan Ganda A–D (answer = indeks jawaban benar)
   - mcqm  : PG Kompleks (answers = daftar indeks yang benar)
   - text  : Isian kata singkat (answers = jawaban yang diterima)
   - fill  : Isian angka
   - essay : dinilai dari kata kunci (kunci, min, model)
   Penilaian isian dan essay tidak membedakan huruf besar-kecil,
   jadi soal huruf kapital memakai PG, PG kompleks, dan isian angka.
   ============================================================ */

const MATERI_BINDO_ASAS = [
  { ico: "😊", nm: "Mengenal Perasaan", ds: "Senang, sedih, takut, marah, dan malu" },
  { ico: "🤗", nm: "Mengelola Perasaan", ds: "Sikap yang baik saat marah, takut, dan melihat teman sedih" },
  { ico: "🔠", nm: "Huruf Kapital", ds: "Awal kalimat, nama orang, hari, bulan, kota, agama" },
  { ico: "🧩", nm: "Kalimat S-P-O", ds: "Subjek, predikat, dan objek" },
  { ico: "🥦", nm: "Menjaga Kesehatan", ds: "Makanan sehat, mencuci tangan, olahraga, kebersihan" },
  { ico: "🚸", nm: "Keselamatan di Jalan", ds: "Menyeberang, tempat bermain aman, lampu lalu lintas" },
  { ico: "📍", nm: "Kata Depan di dan Awalan di-", ds: "Ditulis terpisah atau serangkai" },
  { ico: "🚧", nm: "Rambu-Rambu", ds: "Rambu larangan, peringatan, dan petunjuk" },
  { ico: "🌳", nm: "Hubungan Keluarga", ds: "Keluarga inti dan pohon keluarga" },
  { ico: "🔍", nm: "Fakta dan Opini", ds: "Sesuatu yang benar terjadi dan pendapat seseorang" },
  { ico: "🔄", nm: "Kalimat Aktif dan Pasif", ds: "Awalan me- dan awalan di-" }
];

const CERITA_BINDO_RANI = {
  kind: "story",
  title: "Rani Akan Tampil",
  lines: ["Besok Rani akan tampil di depan kelas.", "Rani merasa takut dan gugup."]
};

const SOAL_BINDO_ASAS = [

  /* =========================================================
     1. MENGENAL PERASAAN
     ========================================================= */
  {
    tag: "Mengenal Perasaan", type: "mcq", grid: true,
    text: "Ketika kamu mendapatkan hadiah, perasaanmu akan menjadi ...",
    options: ["Senang", "Sedih", "Takut", "Marah"], answer: 0,
    explain: "Mendapat hadiah membuat kita senang. Senang adalah emosi positif tanda kita puas, bahagia, dan nyaman."
  },
  {
    tag: "Mengenal Perasaan", type: "mcq", grid: true,
    text: "Perasaan yang muncul saat kamu kehilangan mainan kesayangan adalah ...",
    options: ["Sedih", "Marah", "Bahagia", "Malu"], answer: 0,
    explain: "Sedih adalah emosi karena kehilangan, kecewa, atau gagal."
  },
  {
    tag: "Mengenal Perasaan", type: "mcq",
    text: "Contoh kalimat yang menunjukkan perasaan senang adalah ...",
    options: [
      "Aku tersenyum lebar saat ibu membelikan es krim.",
      "Aku menangis karena kehilangan buku.",
      "Aku gemetar karena takut gelap.",
      "Aku kesal karena mainanku dirusak."
    ], answer: 0,
    explain: "Tersenyum lebar menunjukkan perasaan senang. Menangis tanda sedih, gemetar tanda takut, dan kesal tanda marah."
  },
  {
    tag: "Mengenal Perasaan", type: "mcq", grid: true,
    text: "Tanda seseorang sedang merasa takut adalah ...",
    options: ["Badan gemetar", "Tersenyum lebar", "Tertawa riang", "Melompat gembira"], answer: 0,
    explain: "Orang yang takut biasanya badannya gemetar."
  },
  {
    tag: "Mengenal Perasaan", type: "mcq", grid: true,
    text: "Lampu kamar Rani tiba-tiba mati. Rani merasa ...",
    options: ["Takut", "Senang", "Malu", "Marah"], answer: 0,
    explain: "Takut adalah emosi karena merasa terancam atau dalam bahaya, misalnya saat lampu tiba-tiba mati."
  },
  {
    tag: "Mengenal Perasaan", type: "mcq", grid: true,
    text: "Bima lupa lirik lagu saat menyanyi di depan kelas. Bima merasa ...",
    options: ["Malu", "Senang", "Marah", "Takut"], answer: 0,
    explain: "Malu adalah emosi karena merasa salah, kurang, atau disorot orang."
  },
  {
    tag: "Mengenal Perasaan", type: "mcq", grid: true,
    text: "Fahri dicurangi lawannya saat bermain bola. Fahri merasa ...",
    options: ["Marah", "Senang", "Malu", "Takut"], answer: 0,
    explain: "Marah adalah emosi karena merasa diperlakukan tidak adil, terhalang, atau kesal."
  },
  {
    tag: "Mengenal Perasaan", type: "mcq",
    text: "Berikut situasi yang membuat perasaan senang, kecuali ...",
    options: [
      "Kucing kesayangan Roni hilang.",
      "Dina mendapat sepeda baru.",
      "Budi mendapatkan juara 1 di olimpiade.",
      "Maya akan pergi piknik."
    ], answer: 0,
    explain: "Kucing kesayangan hilang membuat Roni sedih. Situasi lainnya membuat senang."
  },
  {
    tag: "Mengenal Perasaan", type: "mcqm",
    text: "Pilih semua situasi yang membuat perasaan takut.",
    options: ["Lampu kamar Rani tiba-tiba mati.", "Doni dikejar oleh angsa tetangga.", "Gina mendengar suara petir.", "Maya akan pergi piknik.", "Bima tersenyum melihat Ibu membawa kue."],
    answers: [0, 1, 2],
    explain: "Lampu mati, dikejar angsa, dan suara petir membuat takut. Pergi piknik dan melihat Ibu membawa kue membuat senang."
  },
  {
    tag: "Mengenal Perasaan", type: "mcqm",
    text: "Pilih semua situasi yang membuat perasaan sedih.",
    options: ["Kucing kesayangan Roni hilang.", "Rendi kehilangan sepatu yang baru dibelinya.", "Dina mendapat sepeda baru.", "Budi mendapatkan juara 1.", "Farhan mendapat nilai 100."],
    answers: [0, 1],
    explain: "Kehilangan kucing dan sepatu baru membuat sedih. Mendapat sepeda baru, juara 1, dan nilai 100 membuat senang."
  },
  {
    tag: "Mengenal Perasaan", type: "text",
    text: "Perasaan yang muncul saat kita mendapatkan hadiah adalah ...",
    answers: ["senang", "bahagia", "gembira"],
    explain: "Saat mendapat hadiah, kita merasa senang."
  },
  {
    tag: "Mengenal Perasaan", type: "text",
    text: "Rara memakai kerudung terbalik di depan teman-temannya. Rara merasa ...",
    answers: ["malu"],
    explain: "Malu muncul karena merasa salah atau disorot orang."
  },
  {
    tag: "Mengenal Perasaan", type: "essay",
    text: "Sebutkan empat macam perasaan yang sudah kamu pelajari!",
    kunci: [["senang", "bahagia", "gembira"], ["sedih"], ["takut"], ["marah"], ["malu"]], min: 4,
    model: "Senang, sedih, takut, marah, dan malu.",
    explain: "Macam-macam perasaan: senang, sedih, takut, marah, dan malu."
  },
  {
    tag: "Mengenal Perasaan", type: "essay",
    text: "Apa yang dimaksud dengan perasaan takut?",
    kunci: [["bahaya", "terancam", "ancam", "seram"]],
    model: "Takut adalah emosi yang muncul karena merasa terancam atau dalam bahaya.",
    explain: "Takut adalah emosi karena merasa terancam atau dalam bahaya."
  },

  /* =========================================================
     2. MENGELOLA PERASAAN
     ========================================================= */
  {
    tag: "Mengelola Perasaan", type: "mcq",
    text: "Jika temanmu terjatuh dan menangis, sikapmu sebaiknya ...",
    options: ["Menolong dan menghiburnya", "Mengejeknya", "Diam saja", "Menertawakannya"], answer: 0,
    explain: "Teman yang terjatuh dan menangis perlu ditolong dan dihibur."
  },
  {
    tag: "Mengelola Perasaan", type: "mcq",
    text: "Ketika merasa marah, kita sebaiknya ...",
    options: ["Berwudu dan beristigfar", "Berteriak pada teman", "Memukul benda di sekitar", "Merusak mainan"], answer: 0,
    explain: "Saat marah, kita berwudu dan beristigfar agar hati menjadi tenang."
  },
  {
    tag: "Mengelola Perasaan", type: "mcq",
    text: "Perhatikan cerita di atas! Apa yang sebaiknya Rani lakukan?",
    visual: CERITA_BINDO_RANI,
    options: ["Berlatih dan meminta dukungan teman", "Bersembunyi", "Tidak mau tampil", "Menangis terus"], answer: 0,
    explain: "Rasa takut bisa diatasi dengan berlatih dan meminta dukungan teman."
  },
  {
    tag: "Mengelola Perasaan", type: "mcq",
    text: "Jika temanmu berhasil memenangkan lomba, kamu sebaiknya ...",
    options: ["Mengucapkan selamat dan ikut bahagia", "Iri dan menjauhinya", "Tidak peduli", "Mengejeknya"], answer: 0,
    explain: "Kita ikut senang atas keberhasilan teman dan mengucapkan selamat."
  },
  {
    tag: "Mengelola Perasaan", type: "mcq",
    text: "Mainan Adam dirusak oleh temannya. Adam merasa marah. Sikap Adam yang baik adalah ...",
    options: ["Berwudu dan beristigfar", "Merusak mainan temannya", "Memukul temannya", "Berteriak sekeras-kerasnya"], answer: 0,
    explain: "Walaupun marah, Adam tidak boleh membalas. Berwudu dan beristigfar membuat hati tenang."
  },
  {
    tag: "Mengelola Perasaan", type: "mcq",
    text: "Pernyataan yang benar tentang mengelola perasaan adalah ...",
    options: [
      "Kita harus selalu menghargai perasaan teman-teman",
      "Kita boleh mengejek teman yang sedang sedih",
      "Saat marah kita boleh memukul benda di sekitar",
      "Saat takut lebih baik bersembunyi"
    ], answer: 0,
    explain: "Kita harus selalu menghargai perasaan teman-teman."
  },
  {
    tag: "Mengelola Perasaan", type: "mcq", grid: true,
    text: "Kita bersyukur kepada Allah yang telah menciptakan berbagai macam ...",
    options: ["Perasaan", "Mainan", "Pakaian", "Kendaraan"], answer: 0,
    explain: "Allah menciptakan berbagai macam perasaan. Kita bersyukur dan belajar mengelolanya."
  },
  {
    tag: "Mengelola Perasaan", type: "mcqm",
    text: "Pilih semua sikap yang baik ketika melihat teman menangis.",
    options: ["Menolong", "Menghibur", "Mengejek", "Menertawakan", "Pergi meninggalkannya"],
    answers: [0, 1],
    explain: "Kita menolong dan menghibur teman yang menangis, bukan mengejek atau menertawakannya."
  },
  {
    tag: "Mengelola Perasaan", type: "mcqm",
    text: "Pilih semua cara yang baik ketika merasa marah.",
    options: ["Berwudu", "Beristigfar", "Berteriak pada teman", "Memukul benda di sekitar", "Merusak mainan"],
    answers: [0, 1],
    explain: "Saat marah kita berwudu dan beristigfar."
  },
  {
    tag: "Mengelola Perasaan", type: "text",
    text: "Jika teman kita sedih, kita harus ... dia.",
    answers: ["menghibur", "menghiburnya", "hibur", "menolong", "menolongnya"],
    explain: "Jika teman sedih, kita harus menghiburnya."
  },
  {
    tag: "Mengelola Perasaan", type: "text",
    text: "Ketika marah, sebaiknya kita mengambil air ... dan beristigfar.",
    answers: ["wudu", "wudhu", "wudlu", "wuduk"],
    explain: "Berwudu dan beristigfar membantu meredakan marah."
  },
  {
    tag: "Mengelola Perasaan", type: "essay",
    text: "Apa yang akan kamu lakukan jika melihat temanmu menangis?",
    kunci: [["hibur", "tolong", "bantu", "tanya", "peluk", "temani"]],
    model: "Aku akan menolong dan menghibur temanku.",
    explain: "Jika teman menangis, kita menolong dan menghiburnya."
  },
  {
    tag: "Mengelola Perasaan", type: "essay",
    text: "Bagaimana cara mengatasi perasaan marah dengan baik?",
    kunci: [["wudu", "wudhu", "istigfar", "istighfar", "astagfirullah", "astaghfirullah"]],
    model: "Dengan berwudu dan beristigfar.",
    explain: "Perasaan marah diatasi dengan berwudu dan beristigfar."
  },

  /* =========================================================
     3. HURUF KAPITAL
     ========================================================= */
  {
    tag: "Huruf Kapital", type: "mcq", grid: true,
    text: "Huruf kapital digunakan pada ... kalimat.",
    options: ["Awal", "Tengah", "Akhir", "Setiap huruf"], answer: 0,
    explain: "Huruf kapital dipakai pada awal kalimat, nama orang, nama agama dan kitab suci, nama hari dan bulan, nama bangsa, bahasa, suku, kota, dan negara."
  },
  {
    tag: "Huruf Kapital", type: "mcq",
    text: "Kalimat yang menggunakan huruf kapital dengan benar adalah ...",
    options: [
      "Aku merasa sedih karena Dina sakit.",
      "aku merasa sedih karena Dina sakit.",
      "Aku merasa Sedih karena dina sakit.",
      "Aku merasa sedih karena dina sakit."
    ], answer: 0,
    explain: "Awal kalimat (Aku) dan nama orang (Dina) ditulis dengan huruf kapital."
  },
  {
    tag: "Huruf Kapital", type: "mcq",
    text: "Penulisan huruf kapital yang salah terdapat pada kalimat ...",
    options: [
      "Gunung bromo terletak di Jawa Timur.",
      "Hari ini adalah hari Jumat.",
      "Saya tinggal di Kota Yogyakarta.",
      "Nama lengkapku adalah Rani Putri."
    ], answer: 0,
    explain: "Bromo adalah nama gunung, jadi harus ditulis Gunung Bromo."
  },
  {
    tag: "Huruf Kapital", type: "mcq",
    text: "Perbaikan yang benar untuk kalimat \"nina membeli buku pada hari rabu.\" adalah ...",
    options: [
      "Nina membeli buku pada hari Rabu.",
      "nina membeli buku pada hari Rabu.",
      "Nina membeli buku pada hari rabu.",
      "Nina Membeli Buku pada hari rabu."
    ], answer: 0,
    explain: "Awal kalimat dan nama orang (Nina) serta nama hari (Rabu) ditulis dengan huruf kapital."
  },
  {
    tag: "Huruf Kapital", type: "mcq",
    text: "Penulisan yang benar adalah ...",
    options: [
      "Besok kakak akan berlibur ke Bali.",
      "Besok kakak akan berlibur ke bali.",
      "besok kakak akan berlibur ke Bali.",
      "besok kakak akan berlibur ke bali."
    ], answer: 0,
    explain: "Awal kalimat (Besok) dan nama tempat (Bali) ditulis dengan huruf kapital."
  },
  {
    tag: "Huruf Kapital", type: "mcq",
    text: "Perbaikan yang benar untuk kalimat \"kami berkunjung ke candi borobudur di magelang.\" adalah ...",
    options: [
      "Kami berkunjung ke Candi Borobudur di Magelang.",
      "Kami berkunjung ke candi borobudur di Magelang.",
      "kami berkunjung ke Candi Borobudur di Magelang.",
      "Kami Berkunjung Ke Candi Borobudur Di Magelang."
    ], answer: 0,
    explain: "Awal kalimat, nama tempat (Candi Borobudur), dan nama kota (Magelang) ditulis dengan huruf kapital."
  },
  {
    tag: "Huruf Kapital", type: "mcq",
    text: "Kalimat yang benar penulisan nama agama dan kitab sucinya adalah ...",
    options: [
      "Kitab suci agama Islam adalah Al-Qur'an.",
      "Kitab suci agama islam adalah Al-Qur'an.",
      "Kitab suci agama Islam adalah al-qur'an.",
      "kitab suci agama islam adalah al-qur'an."
    ], answer: 0,
    explain: "Nama agama (Islam) dan nama kitab suci (Al-Qur'an) ditulis dengan huruf kapital."
  },
  {
    tag: "Huruf Kapital", type: "mcqm",
    text: "Pilih semua kalimat yang penulisan huruf kapitalnya sudah benar.",
    options: ["Hari ini adalah hari Jumat.", "Ibu pergi ke Pasar Tanah Lor.", "Siti dan Budi bermain bola.", "aku dan Sinta bermain di taman.", "Gunung bromo terletak di Jawa Timur."],
    answers: [0, 1, 2],
    explain: "\"aku\" di awal kalimat harus kapital, dan \"bromo\" adalah nama gunung sehingga harus kapital."
  },
  {
    tag: "Huruf Kapital", type: "mcqm",
    text: "Pilih semua yang harus ditulis dengan huruf kapital.",
    options: ["Huruf pertama awal kalimat", "Nama orang", "Nama hari dan bulan", "Nama kota dan negara", "Nama benda di kelas"],
    answers: [0, 1, 2, 3],
    explain: "Awal kalimat, nama orang, nama hari dan bulan, serta nama kota dan negara ditulis dengan huruf kapital. Nama benda biasa tidak."
  },
  {
    tag: "Huruf Kapital", type: "text",
    text: "Huruf pertama pada awal kalimat ditulis dengan huruf ...",
    answers: ["kapital", "besar", "hurufkapital", "hurufbesar"],
    explain: "Awal kalimat selalu ditulis dengan huruf kapital (huruf besar)."
  },
  {
    tag: "Huruf Kapital", type: "fill",
    text: "\"besok ani akan pergi ke jakarta.\"<br>Ada berapa kata yang harus diawali huruf kapital?",
    layout: [{ t: "slot", ans: 3, max: 1 }, { t: "word", v: "kata" }],
    explain: "Besok (awal kalimat), Ani (nama orang), dan Jakarta (nama kota): 3 kata."
  },
  {
    tag: "Huruf Kapital", type: "essay",
    text: "Kapan kita harus menggunakan huruf kapital? Sebutkan minimal dua!",
    kunci: [["awal kalimat", "awalkalimat"], ["nama orang"], ["agama", "kitab"], ["hari", "bulan"], ["bangsa", "bahasa", "suku"], ["kota", "negara"]], min: 2,
    model: "Pada awal kalimat, nama orang, nama agama dan kitab suci, nama hari dan bulan, nama bangsa, bahasa, suku, nama kota, dan nama negara.",
    explain: "Huruf kapital dipakai pada awal kalimat, nama orang, nama agama dan kitab suci, nama hari dan bulan, nama bangsa, bahasa, suku, kota, dan negara."
  },
  {
    tag: "Huruf Kapital", type: "essay",
    text: "Tuliskan satu contoh nama hari atau nama bulan!",
    kunci: [["senin", "selasa", "rabu", "kamis", "jumat", "sabtu", "minggu", "januari", "februari", "maret", "april", "mei", "juni", "juli", "agustus", "september", "oktober", "november", "desember"]],
    model: "Senin, Rabu, Januari, atau Agustus.",
    explain: "Nama hari dan bulan selalu diawali huruf kapital, misalnya Senin dan Januari."
  },

  /* =========================================================
     4. KALIMAT S-P-O
     ========================================================= */
  {
    tag: "Kalimat S-P-O", type: "mcq",
    text: "Kalimat yang memiliki susunan subjek, predikat, dan objek yang benar adalah ...",
    options: ["Beni makan apel.", "Saya tidur malam.", "Pergi sekolah Andi.", "Makan apel Beni."], answer: 0,
    explain: "Beni (S) makan (P) apel (O)."
  },
  {
    tag: "Kalimat S-P-O", type: "mcq",
    text: "Kalimat berikut yang memiliki subjek, predikat, dan objek adalah ...",
    options: ["Ibu memasak sayur.", "Berlari pagi hari.", "Tertidur di sofa.", "Memasak di dapur."], answer: 0,
    explain: "Ibu (S) memasak (P) sayur (O). Kalimat lain tidak memiliki subjek atau objek."
  },
  {
    tag: "Kalimat S-P-O", type: "mcq", grid: true,
    text: "Lengkapi kalimat berikut dengan objek yang sesuai!<br>\"Ayah membaca ...\"",
    options: ["Buku", "Sepeda", "Bola", "Sepatu"], answer: 0,
    explain: "Yang dibaca adalah buku: Ayah (S) membaca (P) buku (O)."
  },
  {
    tag: "Kalimat S-P-O", type: "mcq", grid: true,
    text: "\"Fahri makan sayur.\"<br>Subjek pada kalimat tersebut adalah ...",
    options: ["Fahri", "Makan", "Sayur", "Fahri makan"], answer: 0,
    explain: "Fahri (S) makan (P) sayur (O)."
  },
  {
    tag: "Kalimat S-P-O", type: "mcq", grid: true,
    text: "\"Guru mengajar murid.\"<br>Predikat pada kalimat tersebut adalah ...",
    options: ["Mengajar", "Guru", "Murid", "Guru mengajar"], answer: 0,
    explain: "Guru (S) mengajar (P) murid (O)."
  },
  {
    tag: "Kalimat S-P-O", type: "mcq", grid: true,
    text: "\"Nelayan menangkap ikan.\"<br>Objek pada kalimat tersebut adalah ...",
    options: ["Ikan", "Nelayan", "Menangkap", "Nelayan menangkap"], answer: 0,
    explain: "Nelayan (S) menangkap (P) ikan (O)."
  },
  {
    tag: "Kalimat S-P-O", type: "mcq",
    text: "Kata \"Padi\", \"Menanam\", \"Ayah\" jika disusun menjadi kalimat S-P-O adalah ...",
    options: ["Ayah menanam padi.", "Padi menanam ayah.", "Menanam ayah padi.", "Ayah padi menanam."], answer: 0,
    explain: "Ayah (S) menanam (P) padi (O)."
  },
  {
    tag: "Kalimat S-P-O", type: "mcqm",
    text: "Pilih semua kalimat yang berpola S-P-O.",
    options: ["Kakak mengerjakan tugas.", "Aku membaca buku.", "Ibu memasak sayur.", "Berlari pagi hari.", "Tertidur di sofa."],
    answers: [0, 1, 2],
    explain: "Kakak mengerjakan tugas, Aku membaca buku, dan Ibu memasak sayur memiliki S, P, dan O."
  },
  {
    tag: "Kalimat S-P-O", type: "mcqm",
    text: "Pilih semua kata yang dapat menjadi predikat (kata kerja).",
    options: ["Memasak", "Menanam", "Membaca", "Buku", "Ayah"],
    answers: [0, 1, 2],
    explain: "Memasak, menanam, dan membaca adalah kata kerja (predikat). Buku dan Ayah adalah kata benda."
  },
  {
    tag: "Kalimat S-P-O", type: "text",
    text: "\"Fahri makan sayur.\"<br>Kata \"makan\" pada kalimat tersebut adalah ...",
    answers: ["predikat", "p"],
    explain: "Fahri (S) makan (P) sayur (O). Makan adalah predikat."
  },
  {
    tag: "Kalimat S-P-O", type: "text",
    text: "Kalimat sederhana memiliki subjek, predikat, dan ...",
    answers: ["objek", "obyek", "o"],
    explain: "Kalimat sederhana memiliki subjek (S), predikat (P), dan objek (O)."
  },
  {
    tag: "Kalimat S-P-O", type: "essay",
    text: "Susunlah kata berikut menjadi kalimat S-P-O!<br>tangan – fahri – mencuci",
    kunci: [["fahri mencuci tangan"]],
    model: "Fahri mencuci tangan.",
    explain: "Fahri (S) mencuci (P) tangan (O)."
  },
  {
    tag: "Kalimat S-P-O", type: "essay",
    text: "Susunlah kata berikut menjadi kalimat S-P-O!<br>makan – fihri – sayur",
    kunci: [["fihri makan sayur"]],
    model: "Fihri makan sayur.",
    explain: "Fihri (S) makan (P) sayur (O)."
  },

  /* =========================================================
     5. MENJAGA KESEHATAN TUBUH
     ========================================================= */
  {
    tag: "Menjaga Kesehatan", type: "mcq", grid: true,
    text: "Apa yang harus dilakukan sebelum makan?",
    options: ["Mencuci tangan", "Bermain", "Tidur", "Berlari"], answer: 0,
    explain: "Kita mencuci tangan sebelum dan sesudah makan."
  },
  {
    tag: "Menjaga Kesehatan", type: "mcq", grid: true,
    text: "Berikut adalah contoh makanan sehat, kecuali ...",
    options: ["Permen", "Sayur bayam", "Buah apel", "Wortel"], answer: 0,
    explain: "Permen bukan makanan sehat. Sayur dan buah adalah makanan sehat."
  },
  {
    tag: "Menjaga Kesehatan", type: "mcq", grid: true,
    text: "Olahraga yang baik dilakukan setiap hari adalah ...",
    options: ["Berlari kecil", "Duduk", "Bermain game di ponsel", "Tidur siang"], answer: 0,
    explain: "Berlari kecil adalah olahraga. Rajin berolahraga membuat tubuh tetap kuat."
  },
  {
    tag: "Menjaga Kesehatan", type: "mcq",
    text: "Jika batuk, kita sebaiknya ...",
    options: ["Menutup mulut dengan tangan", "Membiarkan mulut terbuka", "Batuk ke arah teman", "Berteriak keras"], answer: 0,
    explain: "Saat batuk, tutup mulut dengan tangan agar kuman tidak menyebar."
  },
  {
    tag: "Menjaga Kesehatan", type: "mcq",
    text: "Alat yang digunakan untuk menggosok gigi adalah ...",
    options: ["Sikat gigi dan pasta gigi", "Sapu dan pasta gigi", "Sikat rambut dan sabun", "Sabun dan handuk"], answer: 0,
    explain: "Menggosok gigi memakai sikat gigi dan pasta gigi."
  },
  {
    tag: "Menjaga Kesehatan", type: "mcq", grid: true,
    text: "Berikut yang termasuk makanan sehat adalah ...",
    options: ["Brokoli", "Donat", "Permen", "Burger"], answer: 0,
    explain: "Brokoli adalah sayur, makanan sehat. Donat, permen, dan burger termasuk makanan tidak sehat."
  },
  {
    tag: "Menjaga Kesehatan", type: "mcq",
    text: "Pernyataan yang salah tentang cara menjaga kesehatan adalah ...",
    options: [
      "Minum minuman bersoda setiap hari",
      "Makan makanan sehat, terutama sayur dan buah",
      "Mencuci tangan sebelum dan sesudah makan",
      "Menjaga kebersihan lingkungan sekitar"
    ], answer: 0,
    explain: "Minuman bersoda termasuk tidak sehat. Pernyataan lain adalah cara menjaga kesehatan."
  },
  {
    tag: "Menjaga Kesehatan", type: "mcqm",
    text: "Pilih semua makanan sehat.",
    options: ["Brokoli", "Semangka", "Wortel", "Donat", "Permen"],
    answers: [0, 1, 2],
    explain: "Brokoli, semangka, dan wortel adalah makanan sehat. Donat dan permen tidak sehat."
  },
  {
    tag: "Menjaga Kesehatan", type: "mcqm",
    text: "Pilih semua cara menjaga kesehatan tubuh.",
    options: ["Makan sayur dan buah", "Mencuci tangan sebelum dan sesudah makan", "Rajin berolahraga", "Makan permen setiap hari", "Bermain game sepanjang hari"],
    answers: [0, 1, 2],
    explain: "Kesehatan dijaga dengan makan sayur dan buah, mencuci tangan, rajin berolahraga, dan menjaga kebersihan lingkungan."
  },
  {
    tag: "Menjaga Kesehatan", type: "text",
    text: "Buah dan sayur adalah makanan ...",
    answers: ["sehat", "bergizi"],
    explain: "Buah dan sayur adalah makanan sehat."
  },
  {
    tag: "Menjaga Kesehatan", type: "text",
    text: "Setelah bermain, kita harus ... agar tubuh tetap bersih.",
    answers: ["mandi"],
    explain: "Setelah bermain kita mandi agar tubuh tetap bersih."
  },
  {
    tag: "Menjaga Kesehatan", type: "text",
    text: "Waktu terbaik menggosok gigi adalah pagi dan ...",
    answers: ["malam", "malamhari", "sebelumtidur"],
    explain: "Gosok gigi pada pagi hari dan malam hari sebelum tidur."
  },
  {
    tag: "Menjaga Kesehatan", type: "essay",
    text: "Mengapa kita harus menjaga kebersihan tubuh?",
    kunci: [["sehat", "sakit", "penyakit", "kuman", "bersih"]],
    model: "Agar tubuh sehat dan tidak mudah sakit.",
    explain: "Tubuh yang bersih membuat kita sehat dan tidak mudah sakit."
  },
  {
    tag: "Menjaga Kesehatan", type: "essay",
    text: "Sebutkan cara menjaga kesehatan tubuh! (minimal dua)",
    kunci: [["sayur", "buah", "makanan sehat", "bergizi"], ["cuci tangan", "mencuci tangan"], ["olahraga", "olah raga"], ["bersih", "mandi", "gosok gigi", "sikat gigi"]], min: 2,
    model: "Makan sayur dan buah, mencuci tangan sebelum dan sesudah makan, rajin berolahraga, dan menjaga kebersihan lingkungan.",
    explain: "Cara menjaga kesehatan: makan makanan sehat, mencuci tangan, rajin berolahraga, dan menjaga kebersihan lingkungan."
  },

  /* =========================================================
     6. KESELAMATAN DI JALAN
     ========================================================= */
  {
    tag: "Keselamatan di Jalan", type: "mcq",
    text: "Saat menyeberang jalan, kita harus ...",
    options: ["Melihat ke kiri dan kanan terlebih dahulu", "Berlari tanpa melihat sekitar", "Bermain di tengah jalan", "Menyeberang sambil bercanda"], answer: 0,
    explain: "Sebelum menyeberang, lihat ke kiri dan ke kanan terlebih dahulu."
  },
  {
    tag: "Keselamatan di Jalan", type: "mcq", grid: true,
    text: "Contoh tempat yang berbahaya untuk bermain adalah ...",
    options: ["Pinggir sungai", "Taman bermain", "Halaman sekolah", "Lapangan"], answer: 0,
    explain: "Pinggir sungai berbahaya untuk bermain. Taman, halaman sekolah, dan lapangan lebih aman."
  },
  {
    tag: "Keselamatan di Jalan", type: "mcq",
    text: "Di tepi kolam renang, kita harus ...",
    options: ["Berjalan pelan agar tidak terpeleset", "Berlari-lari sambil bercanda", "Melompat-lompat di pinggir kolam", "Saling mendorong teman"], answer: 0,
    explain: "Tepi kolam licin, jadi kita berjalan pelan agar tidak terpeleset."
  },
  {
    tag: "Keselamatan di Jalan", type: "mcq",
    text: "Jika kita melihat teman dalam bahaya, sikap kita adalah ...",
    options: ["Segera membantu atau memanggil orang dewasa", "Membiarkannya karena bukan urusan kita", "Menertawakannya karena lucu", "Pergi meninggalkannya"], answer: 0,
    explain: "Kita segera membantu atau memanggil orang dewasa."
  },
  {
    tag: "Keselamatan di Jalan", type: "mcq",
    text: "Lampu merah pada lampu lalu lintas memberi sinyal kepada pengendara untuk ...",
    options: ["Berhenti", "Melanjutkan perjalanan", "Bersiap-siap berhenti", "Mempercepat kendaraan"], answer: 0,
    explain: "Lampu merah: berhenti. Lampu kuning: bersiap-siap berhenti. Lampu hijau: melanjutkan perjalanan."
  },
  {
    tag: "Keselamatan di Jalan", type: "mcq",
    text: "Lampu kuning pada lampu lalu lintas memberi isyarat kepada pengendara untuk ...",
    options: ["Bersiap-siap berhenti", "Berhenti", "Melanjutkan perjalanan", "Berputar balik"], answer: 0,
    explain: "Lampu kuning memberi isyarat untuk bersiap-siap berhenti."
  },
  {
    tag: "Keselamatan di Jalan", type: "mcq",
    text: "\"Ayo, menyeberang di zebra cross!\"<br>Kalimat tersebut mengajak kita menyeberang di ...",
    options: ["Zebra cross", "Tengah jalan", "Tikungan", "Jalan yang ramai"], answer: 0,
    explain: "Zebra cross adalah tempat menyeberang yang aman bagi pejalan kaki."
  },
  {
    tag: "Keselamatan di Jalan", type: "mcqm",
    text: "Pilih semua sikap yang aman di jalan.",
    options: ["Melihat kiri dan kanan sebelum menyeberang", "Menyeberang di zebra cross", "Tidak berlari di jalan yang licin", "Bermain di tengah jalan", "Berlari tanpa melihat sekitar"],
    answers: [0, 1, 2],
    explain: "Melihat kiri-kanan, menyeberang di zebra cross, dan tidak berlari di jalan licin adalah sikap aman."
  },
  {
    tag: "Keselamatan di Jalan", type: "mcqm",
    text: "Pilih semua tempat yang aman untuk bermain.",
    options: ["Taman bermain", "Lapangan", "Halaman sekolah", "Pinggir sungai", "Tengah jalan"],
    answers: [0, 1, 2],
    explain: "Taman, lapangan, dan halaman sekolah aman untuk bermain. Pinggir sungai dan tengah jalan berbahaya."
  },
  {
    tag: "Keselamatan di Jalan", type: "text",
    text: "Lampu lalu lintas berwarna ... artinya pengendara harus berhenti.",
    answers: ["merah"],
    explain: "Lampu merah memberi sinyal untuk berhenti."
  },
  {
    tag: "Keselamatan di Jalan", type: "text",
    text: "Lampu lalu lintas berwarna ... artinya pengendara dapat melanjutkan perjalanan.",
    answers: ["hijau"],
    explain: "Lampu hijau memberi sinyal bahwa pengendara dapat melanjutkan perjalanan."
  },
  {
    tag: "Keselamatan di Jalan", type: "essay",
    text: "Mengapa kita tidak boleh berlari di jalan yang licin?",
    kunci: [["jatuh", "terpeleset", "tergelincir", "celaka", "luka", "bahaya", "sakit"]],
    model: "Karena kita bisa terpeleset dan jatuh.",
    explain: "Jalan licin membuat kita mudah terpeleset dan jatuh."
  },
  {
    tag: "Keselamatan di Jalan", type: "essay",
    text: "Apa yang harus kita lakukan sebelum menyeberang jalan?",
    kunci: [["kiri", "kanan", "zebra"]],
    model: "Melihat ke kiri dan ke kanan terlebih dahulu, lalu menyeberang di zebra cross.",
    explain: "Lihat kiri dan kanan terlebih dahulu dan menyeberanglah di zebra cross."
  },

  /* =========================================================
     7. KATA DEPAN DI DAN AWALAN DI-
     ========================================================= */
  {
    tag: "Kata Depan dan Awalan di-", type: "mcq", grid: true,
    text: "Kata \"di\" pada kalimat \"Beni bermain di lapangan\" termasuk ...",
    options: ["Kata depan", "Awalan", "Kata kerja", "Kata benda"], answer: 0,
    explain: "\"di lapangan\" menunjukkan tempat, jadi \"di\" adalah kata depan dan ditulis terpisah."
  },
  {
    tag: "Kata Depan dan Awalan di-", type: "mcq", grid: true,
    text: "Kata \"di\" pada kalimat \"Buku itu disusun oleh Dika\" termasuk ...",
    options: ["Awalan", "Kata depan", "Kata benda", "Kata tanya"], answer: 0,
    explain: "\"disusun\" adalah di + susun. Awalan di- ditulis serangkai dengan kata kerja."
  },
  {
    tag: "Kata Depan dan Awalan di-", type: "mcq", grid: true,
    text: "Kata \"di\" pada kalimat \"Ayah menunggu di rumah sakit\" termasuk ...",
    options: ["Kata depan", "Awalan", "Kata kerja", "Kata sifat"], answer: 0,
    explain: "\"di rumah sakit\" menunjukkan tempat, jadi \"di\" adalah kata depan."
  },
  {
    tag: "Kata Depan dan Awalan di-", type: "mcq",
    text: "Kalimat yang menggunakan kata \"di\" dengan benar adalah ...",
    options: ["Sampah dibuang di tempat sampah.", "Kelas di bersihkan oleh Aisyah.", "Anak itu bermain dipinggir sungai.", "Ibu dipasar membeli sayur."], answer: 0,
    explain: "\"dibuang\" (awalan) ditulis serangkai dan \"di tempat sampah\" (kata depan) ditulis terpisah."
  },
  {
    tag: "Kata Depan dan Awalan di-", type: "mcq", grid: true,
    text: "Kata depan \"di\" digunakan untuk menunjukkan ...",
    options: ["Tempat", "Waktu", "Jumlah", "Perasaan"], answer: 0,
    explain: "Kata depan \"di\" menunjukkan tempat, misalnya di sekolah."
  },
  {
    tag: "Kata Depan dan Awalan di-", type: "mcq",
    text: "Awalan \"di-\" ditulis ...",
    options: ["Serangkai (menempel) dengan kata kerja", "Terpisah dari kata kerja", "Di akhir kata", "Dengan huruf kapital"], answer: 0,
    explain: "Awalan di- ditulis serangkai (menempel) dengan kata kerja, misalnya dikejar."
  },
  {
    tag: "Kata Depan dan Awalan di-", type: "mcq",
    text: "Penulisan kata \"di\" yang salah adalah ...",
    options: ["Tuti belajar disekolah.", "Tuti belajar di sekolah.", "Romi dikejar kucing.", "Ayah menunggu di rumah sakit."], answer: 0,
    explain: "\"di sekolah\" menunjukkan tempat, jadi harus ditulis terpisah."
  },
  {
    tag: "Kata Depan dan Awalan di-", type: "mcqm",
    text: "Pilih semua kalimat yang memakai \"di\" sebagai kata depan.",
    options: ["Tuti belajar di sekolah.", "Ayah menunggu di rumah sakit.", "Beni bermain di lapangan.", "Romi dikejar kucing.", "Buku itu disusun oleh Dika."],
    answers: [0, 1, 2],
    explain: "di sekolah, di rumah sakit, dan di lapangan menunjukkan tempat. dikejar dan disusun memakai awalan di-."
  },
  {
    tag: "Kata Depan dan Awalan di-", type: "mcqm",
    text: "Pilih semua kata yang memakai awalan di-.",
    options: ["dikejar", "disusun", "diajak", "di sekolah", "di rumah"],
    answers: [0, 1, 2],
    explain: "dikejar, disusun, dan diajak memakai awalan di-. di sekolah dan di rumah memakai kata depan di."
  },
  {
    tag: "Kata Depan dan Awalan di-", type: "text",
    text: "Kata \"di\" pada kalimat \"Fihri diajak Ayah ke supermarket\" berfungsi sebagai ...",
    answers: ["awalan", "awalandi"],
    explain: "\"diajak\" adalah di + ajak, jadi \"di\" berfungsi sebagai awalan."
  },
  {
    tag: "Kata Depan dan Awalan di-", type: "text",
    text: "Kata \"di\" pada kalimat \"Adi membaca buku di perpustakaan\" berfungsi sebagai kata ...",
    answers: ["depan", "katadepan"],
    explain: "\"di perpustakaan\" menunjukkan tempat, jadi \"di\" adalah kata depan."
  },
  {
    tag: "Kata Depan dan Awalan di-", type: "essay",
    text: "Mengapa \"di\" pada kalimat \"Tuti belajar di sekolah\" ditulis terpisah?",
    kunci: [["tempat"]],
    model: "Karena \"di\" menunjukkan tempat, jadi \"di\" adalah kata depan.",
    explain: "Kata depan \"di\" menunjukkan tempat sehingga ditulis terpisah dari kata yang mengikutinya."
  },
  {
    tag: "Kata Depan dan Awalan di-", type: "essay",
    text: "Apa perbedaan kata depan \"di\" dan awalan \"di-\"?",
    kunci: [["tempat", "pisah"], ["kerja", "serangkai", "sambung", "menempel", "gabung"]],
    model: "Kata depan di menunjukkan tempat dan ditulis terpisah. Awalan di- ditulis serangkai dengan kata kerja.",
    explain: "Kata depan di menunjukkan tempat dan ditulis terpisah, contohnya di sekolah. Awalan di- menempel pada kata kerja, contohnya dikejar."
  },

  /* =========================================================
     8. RAMBU-RAMBU
     ========================================================= */
  {
    tag: "Rambu-Rambu", type: "mcq", grid: true,
    text: "Rambu bergambar huruf P yang dicoret garis merah artinya ...",
    options: ["Dilarang parkir", "Tempat parkir", "Dilarang berhenti", "Pom bensin"], answer: 0,
    explain: "Huruf P dicoret artinya dilarang parkir. Huruf P pada rambu biru artinya tempat parkir."
  },
  {
    tag: "Rambu-Rambu", type: "mcq", grid: true,
    text: "Rambu bergambar huruf S yang dicoret garis merah artinya ...",
    options: ["Dilarang berhenti", "Dilarang parkir", "Jalan berkelok", "Satu arah"], answer: 0,
    explain: "Huruf S dicoret artinya dilarang berhenti."
  },
  {
    tag: "Rambu-Rambu", type: "mcq", grid: true,
    text: "Rambu bergambar rokok yang dicoret artinya ...",
    options: ["Dilarang merokok", "Tempat merokok", "Dilarang masuk", "Dilarang berisik"], answer: 0,
    explain: "Rambu tersebut adalah rambu larangan: dilarang merokok."
  },
  {
    tag: "Rambu-Rambu", type: "mcq", grid: true,
    text: "Rambu berwarna kuning bergambar mobil tergelincir artinya ...",
    options: ["Jalan licin", "Tanjakan", "Turunan tajam", "Ada galian"], answer: 0,
    explain: "Rambu peringatan jalan licin bergambar mobil yang tergelincir."
  },
  {
    tag: "Rambu-Rambu", type: "mcq", grid: true,
    text: "Rambu berwarna kuning bergambar tanda seru (!) artinya ...",
    options: ["Hati-hati", "Berhenti", "Belok kanan", "Dilarang masuk"], answer: 0,
    explain: "Tanda seru pada rambu kuning adalah rambu peringatan: tanda hati-hati."
  },
  {
    tag: "Rambu-Rambu", type: "mcq", grid: true,
    text: "Rambu larangan biasanya berwarna ...",
    options: ["Merah", "Kuning", "Hijau", "Ungu"], answer: 0,
    explain: "Rambu larangan bergaris merah, rambu peringatan berwarna kuning, dan rambu petunjuk berwarna biru."
  },
  {
    tag: "Rambu-Rambu", type: "mcq", grid: true,
    text: "Rambu berwarna kuning seperti tanjakan dan jalan licin termasuk rambu ...",
    options: ["Peringatan", "Larangan", "Petunjuk", "Perintah berhenti"], answer: 0,
    explain: "Rambu kuning adalah rambu peringatan, contohnya tanjakan, jalan licin, dan daerah rawan longsor."
  },
  {
    tag: "Rambu-Rambu", type: "mcq",
    text: "Berikut termasuk rambu larangan, kecuali ...",
    options: ["Tempat parkir", "Dilarang masuk", "Dilarang merokok", "Dilarang putar balik"], answer: 0,
    explain: "Tempat parkir adalah rambu biru (petunjuk), bukan larangan."
  },
  {
    tag: "Rambu-Rambu", type: "mcqm",
    text: "Pilih semua rambu larangan.",
    options: ["Dilarang masuk", "Dilarang parkir", "Truk dilarang lewat", "Jalan licin", "Tanjakan"],
    answers: [0, 1, 2],
    explain: "Dilarang masuk, dilarang parkir, dan truk dilarang lewat adalah rambu larangan. Jalan licin dan tanjakan adalah rambu peringatan."
  },
  {
    tag: "Rambu-Rambu", type: "mcqm",
    text: "Pilih semua rambu peringatan (berwarna kuning).",
    options: ["Jalan licin", "Tanjakan", "Daerah rawan longsor", "Dilarang merokok", "Tempat parkir"],
    answers: [0, 1, 2],
    explain: "Jalan licin, tanjakan, dan daerah rawan longsor adalah rambu peringatan."
  },
  {
    tag: "Rambu-Rambu", type: "text",
    text: "Rambu bertuliskan STOP artinya kendaraan harus ...",
    answers: ["berhenti", "stop"],
    explain: "Rambu STOP artinya berhenti."
  },
  {
    tag: "Rambu-Rambu", type: "text",
    text: "Rambu yang bergaris merah dan dicoret, seperti dilarang parkir, disebut rambu ...",
    answers: ["larangan"],
    explain: "Rambu bergaris merah dan dicoret adalah rambu larangan."
  },
  {
    tag: "Rambu-Rambu", type: "essay",
    text: "Daniel melihat rambu \"Dilarang Berisik\". Apa yang harus Daniel lakukan?",
    kunci: [["tenang", "diam", "pelan", "tidak berisik", "jangan berisik", "tidak ribut", "jangan ribut", "tidak teriak", "tidak berteriak"]],
    model: "Daniel harus tenang dan tidak berisik.",
    explain: "Rambu dilarang berisik artinya kita harus tenang dan tidak membuat suara keras."
  },
  {
    tag: "Rambu-Rambu", type: "essay",
    text: "Sebutkan dua contoh rambu larangan!",
    kunci: [["masuk"], ["dilarang parkir"], ["merokok"], ["putar balik"], ["berhenti", "stop"], ["belok"], ["truk"], ["mendahului"], ["berisik"]], min: 2,
    model: "Dilarang masuk dan dilarang parkir.",
    explain: "Contoh rambu larangan: dilarang masuk, dilarang parkir, dilarang merokok, dilarang putar balik, dan dilarang berhenti."
  },

  /* =========================================================
     9. HUBUNGAN KELUARGA (POHON KELUARGA)
     ========================================================= */
  {
    tag: "Hubungan Keluarga", type: "mcq",
    text: "Siapa saja yang termasuk anggota keluarga inti?",
    options: ["Ayah, ibu, dan anak", "Ayah, ibu, dan teman", "Ayah, ibu, dan tetangga", "Kakek dan tetangga"], answer: 0,
    explain: "Keluarga inti terdiri dari ayah, ibu, dan anak."
  },
  {
    tag: "Hubungan Keluarga", type: "mcq", grid: true,
    text: "Ayah dari ayah kita disebut ...",
    options: ["Kakek", "Paman", "Adik", "Sepupu"], answer: 0,
    explain: "Ayah dari ayah atau ibu kita disebut kakek."
  },
  {
    tag: "Hubungan Keluarga", type: "mcq", grid: true,
    text: "Ibu dari ibu kita disebut ...",
    options: ["Nenek", "Bibi", "Kakak", "Sepupu"], answer: 0,
    explain: "Ibu dari ayah atau ibu kita disebut nenek."
  },
  {
    tag: "Hubungan Keluarga", type: "mcq", grid: true,
    text: "Saudara laki-laki ayah atau ibu kita disebut ...",
    options: ["Paman", "Kakek", "Sepupu", "Adik"], answer: 0,
    explain: "Saudara laki-laki ayah atau ibu disebut paman. Saudara perempuannya disebut bibi."
  },
  {
    tag: "Hubungan Keluarga", type: "mcq", grid: true,
    text: "Anak dari paman atau bibi kita disebut ...",
    options: ["Sepupu", "Kakek", "Nenek", "Paman"], answer: 0,
    explain: "Anak dari paman atau bibi adalah sepupu kita."
  },
  {
    tag: "Hubungan Keluarga", type: "mcq",
    text: "Pohon keluarga menggambarkan ...",
    options: ["Hubungan antara anggota keluarga", "Jenis pohon di halaman rumah", "Rambu-rambu di jalan", "Makanan kesukaan keluarga"], answer: 0,
    explain: "Pohon keluarga menunjukkan hubungan antara anggota keluarga, seperti kakek, nenek, ayah, ibu, dan anak."
  },
  {
    tag: "Hubungan Keluarga", type: "mcq",
    text: "Setiap keluarga memiliki kebiasaan yang berbeda. Sikap kita sebaiknya ...",
    options: ["Menghargai keluarga lain yang berbeda kebiasaan", "Mengejek keluarga lain", "Tidak mau berteman", "Merasa keluarga kita paling hebat"], answer: 0,
    explain: "Setiap keluarga unik dan berbeda. Kita menghargai keluarga lain yang memiliki kebiasaan berbeda."
  },
  {
    tag: "Hubungan Keluarga", type: "mcqm",
    text: "Pilih semua anggota keluarga inti.",
    options: ["Ayah", "Ibu", "Anak", "Tetangga", "Teman"],
    answers: [0, 1, 2],
    explain: "Keluarga inti terdiri dari ayah, ibu, dan anak."
  },
  {
    tag: "Hubungan Keluarga", type: "mcqm",
    text: "Pilih semua sikap yang baik terhadap keluarga.",
    options: ["Bersyukur kepada Allah karena memiliki keluarga", "Menghargai keluarga lain yang berbeda kebiasaan", "Saling menyayangi", "Mengejek kebiasaan keluarga lain", "Tidak peduli pada keluarga"],
    answers: [0, 1, 2],
    explain: "Kita bersyukur memiliki keluarga, saling menyayangi, dan menghargai keluarga lain."
  },
  {
    tag: "Hubungan Keluarga", type: "text",
    text: "Keluarga inti terdiri dari ayah, ibu, dan ...",
    answers: ["anak", "anakanak", "anaknya"],
    explain: "Keluarga inti terdiri dari ayah, ibu, dan anak."
  },
  {
    tag: "Hubungan Keluarga", type: "text",
    text: "Ayah dari ibu kita disebut ...",
    answers: ["kakek", "eyangkakung", "mbah", "datuk", "opa"],
    explain: "Ayah dari ibu kita disebut kakek."
  },
  {
    tag: "Hubungan Keluarga", type: "essay",
    text: "Mengapa kita harus saling menghargai perbedaan dalam keluarga?",
    kunci: [["unik", "beda", "rukun", "damai", "bahagia", "sayang", "akur"]],
    model: "Karena setiap keluarga unik dan berbeda, dan agar kita hidup rukun.",
    explain: "Setiap keluarga unik dan berbeda. Saling menghargai membuat kita hidup rukun."
  },
  {
    tag: "Hubungan Keluarga", type: "essay",
    text: "Sebutkan anggota keluarga inti!",
    kunci: [["ayah", "bapak"], ["ibu", "mama", "bunda"], ["anak", "kakak", "adik", "aku", "saya"]],
    model: "Ayah, ibu, dan anak.",
    explain: "Keluarga inti terdiri dari ayah, ibu, dan anak."
  },

  /* =========================================================
     10. FAKTA DAN OPINI
     ========================================================= */
  {
    tag: "Fakta dan Opini", type: "mcq",
    text: "Apa yang dimaksud dengan opini?",
    options: ["Pendapat seseorang yang belum tentu benar", "Sesuatu yang pasti benar", "Kejadian yang sudah terbukti", "Kalimat untuk memerintah"], answer: 0,
    explain: "Opini adalah pendapat seseorang yang belum tentu benar."
  },
  {
    tag: "Fakta dan Opini", type: "mcq",
    text: "Fakta adalah ...",
    options: ["Sesuatu yang benar-benar ada atau terjadi", "Pendapat seseorang", "Perasaan seseorang", "Sesuatu yang belum tentu benar"], answer: 0,
    explain: "Fakta adalah sesuatu yang benar-benar ada atau terjadi."
  },
  {
    tag: "Fakta dan Opini", type: "mcq", grid: true,
    text: "Aisyah berkata, \"Keluargaku adalah keluarga paling rukun.\"<br>Kalimat tersebut termasuk ...",
    options: ["Opini", "Fakta", "Kabar", "Perintah"], answer: 0,
    explain: "\"Paling rukun\" adalah pendapat Aisyah, jadi termasuk opini."
  },
  {
    tag: "Fakta dan Opini", type: "mcq",
    text: "Kalimat berikut yang termasuk fakta adalah ...",
    options: ["Aisyah memiliki satu kakak dan satu adik.", "Keluarga Aisyah paling bahagia.", "Menurut Arif, keluarga Fahri sangat kaya.", "Kue buatan ibuku pasti paling enak."], answer: 0,
    explain: "Jumlah kakak dan adik Aisyah benar-benar ada, jadi termasuk fakta."
  },
  {
    tag: "Fakta dan Opini", type: "mcq", grid: true,
    text: "Aisyah berkata, \"Kue buatan ibuku pasti paling enak.\"<br>Kalimat tersebut termasuk ...",
    options: ["Opini", "Fakta", "Perintah", "Pertanyaan"], answer: 0,
    explain: "Enak atau tidak adalah pendapat, jadi kalimat itu opini."
  },
  {
    tag: "Fakta dan Opini", type: "mcq", grid: true,
    text: "\"Keluargaku terdiri dari empat orang.\"<br>Kalimat tersebut termasuk ...",
    options: ["Fakta", "Opini", "Perintah", "Ajakan"], answer: 0,
    explain: "Jumlah anggota keluarga dapat dihitung dan benar, jadi termasuk fakta."
  },
  {
    tag: "Fakta dan Opini", type: "mcq",
    text: "Berikut yang termasuk kalimat opini, kecuali ...",
    options: ["Kakak menulis cerita.", "Keluargaku adalah keluarga paling rukun.", "Kue buatan ibuku pasti paling enak.", "Menurut Arif, keluarga Fahri sangat kaya."], answer: 0,
    explain: "\"Kakak menulis cerita\" adalah kejadian yang benar terjadi, jadi fakta. Yang lain adalah pendapat (opini)."
  },
  {
    tag: "Fakta dan Opini", type: "mcqm",
    text: "Pilih semua kalimat fakta.",
    options: ["Kakak menulis cerita.", "Keluargaku terdiri dari empat orang.", "Aisyah memiliki satu kakak dan satu adik.", "Kue buatan ibuku pasti paling enak.", "Keluarga Aisyah paling bahagia."],
    answers: [0, 1, 2],
    explain: "Fakta adalah sesuatu yang benar-benar ada atau terjadi. \"Paling enak\" dan \"paling bahagia\" adalah opini."
  },
  {
    tag: "Fakta dan Opini", type: "mcqm",
    text: "Pilih semua kalimat opini.",
    options: ["Menurut Arif, keluarga Fahri sangat kaya.", "Keluargaku adalah keluarga paling rukun.", "Kue buatan ibuku pasti paling enak.", "Kakak menulis cerita.", "Keluargaku terdiri dari empat orang."],
    answers: [0, 1, 2],
    explain: "Opini adalah pendapat yang belum tentu benar. Kakak menulis cerita dan jumlah anggota keluarga adalah fakta."
  },
  {
    tag: "Fakta dan Opini", type: "text",
    text: "Pendapat seseorang yang belum tentu benar disebut ...",
    answers: ["opini"],
    explain: "Opini adalah pendapat seseorang yang belum tentu benar."
  },
  {
    tag: "Fakta dan Opini", type: "text",
    text: "\"Kakak menulis cerita.\"<br>Kalimat di atas adalah kalimat ...",
    answers: ["fakta"],
    explain: "Kakak benar-benar menulis cerita, jadi kalimat itu fakta."
  },
  {
    tag: "Fakta dan Opini", type: "essay",
    text: "Apa perbedaan fakta dan opini?",
    kunci: [["terjadi", "benar benar", "benarbenar", "nyata", "pasti benar", "terbukti", "kenyataan"], ["pendapat", "belum tentu"]],
    model: "Fakta adalah sesuatu yang benar-benar ada atau terjadi, sedangkan opini adalah pendapat seseorang yang belum tentu benar.",
    explain: "Fakta: sesuatu yang benar-benar ada atau terjadi. Opini: pendapat seseorang yang belum tentu benar."
  },
  {
    tag: "Fakta dan Opini", type: "essay",
    text: "\"Kue buatan ibuku pasti paling enak.\" Apakah kalimat ini fakta atau opini? Jelaskan!",
    kunci: [["opini"]],
    model: "Opini, karena enak atau tidak adalah pendapat seseorang yang belum tentu benar.",
    explain: "Kalimat itu opini, karena rasa enak adalah pendapat seseorang dan belum tentu benar."
  },

  /* =========================================================
     11. KALIMAT AKTIF DAN PASIF
     ========================================================= */
  {
    tag: "Kalimat Aktif dan Pasif", type: "mcq",
    text: "Contoh kalimat aktif adalah ...",
    options: ["Kakak membaca buku di ruang tamu.", "Padi ditanam oleh petani.", "Kebun disiram setiap pagi.", "Buku dibaca Fahri."], answer: 0,
    explain: "Kalimat aktif: subjeknya melakukan pekerjaan dan kata kerjanya berawalan me-, seperti membaca."
  },
  {
    tag: "Kalimat Aktif dan Pasif", type: "mcq",
    text: "Contoh kalimat pasif adalah ...",
    options: ["Buku dibaca Fahri.", "Ibu menjual kue.", "Aisyah menyapu lantai.", "Kakak membaca buku."], answer: 0,
    explain: "Kalimat pasif: subjeknya dikenai pekerjaan dan kata kerjanya berawalan di-, seperti dibaca."
  },
  {
    tag: "Kalimat Aktif dan Pasif", type: "mcq",
    text: "Kalimat pasif adalah kalimat yang subjeknya ...",
    options: ["Dikenai suatu pekerjaan", "Melakukan suatu pekerjaan", "Selalu berupa nama hewan", "Tidak ada"], answer: 0,
    explain: "Kalimat pasif adalah kalimat yang subjeknya dikenai suatu pekerjaan."
  },
  {
    tag: "Kalimat Aktif dan Pasif", type: "mcq",
    text: "Kalimat aktif adalah kalimat yang subjeknya ...",
    options: ["Melakukan suatu pekerjaan", "Dikenai suatu pekerjaan", "Selalu berupa benda", "Berada di akhir kalimat"], answer: 0,
    explain: "Kalimat aktif adalah kalimat yang subjeknya melakukan suatu pekerjaan."
  },
  {
    tag: "Kalimat Aktif dan Pasif", type: "mcq", grid: true,
    text: "Kata kerja pasif biasanya menggunakan awalan ...",
    options: ["di-", "me-", "ber-", "ke-"], answer: 0,
    explain: "Kata kerja pasif memakai awalan di-, kata kerja aktif memakai awalan me-."
  },
  {
    tag: "Kalimat Aktif dan Pasif", type: "mcq",
    text: "Kalimat pasif dari \"Ibu menjual kue.\" adalah ...",
    options: ["Kue dijual ibu.", "Ibu dijual kue.", "Kue menjual ibu.", "Ibu menjual kue."], answer: 0,
    explain: "Kalimat pasif: kue (yang dikenai pekerjaan) menjadi subjek, dan menjual berubah menjadi dijual."
  },
  {
    tag: "Kalimat Aktif dan Pasif", type: "mcq",
    text: "Kalimat aktif dari \"Padi ditanam oleh petani.\" adalah ...",
    options: ["Petani menanam padi.", "Padi menanam petani.", "Petani ditanam padi.", "Padi ditanam petani."], answer: 0,
    explain: "Kalimat aktif: petani (pelaku) menjadi subjek, dan ditanam berubah menjadi menanam."
  },
  {
    tag: "Kalimat Aktif dan Pasif", type: "mcqm",
    text: "Pilih semua kalimat pasif.",
    options: ["Padi ditanam oleh petani.", "Kebun disiram setiap pagi.", "Buku dibaca Fahri.", "Ibu menjual kue.", "Aisyah menyapu lantai."],
    answers: [0, 1, 2],
    explain: "Kalimat pasif memakai kata kerja berawalan di-: ditanam, disiram, dibaca."
  },
  {
    tag: "Kalimat Aktif dan Pasif", type: "mcqm",
    text: "Pilih semua kalimat aktif.",
    options: ["Ibu menjual kue.", "Aisyah menyapu lantai.", "Kakak membaca buku di ruang tamu.", "Padi ditanam oleh petani.", "Kebun disiram setiap pagi."],
    answers: [0, 1, 2],
    explain: "Kalimat aktif memakai kata kerja berawalan me-: menjual, menyapu, membaca."
  },
  {
    tag: "Kalimat Aktif dan Pasif", type: "text",
    text: "Kata kerja aktif biasanya menggunakan awalan ...",
    answers: ["me", "mem", "men", "meng", "meny"],
    explain: "Kata kerja aktif memakai awalan me-, misalnya membaca dan menyapu."
  },
  {
    tag: "Kalimat Aktif dan Pasif", type: "text",
    text: "\"Aisyah menyapu lantai.\" adalah contoh kalimat ...",
    answers: ["aktif"],
    explain: "Aisyah (subjek) melakukan pekerjaan menyapu, jadi kalimat aktif."
  },
  {
    tag: "Kalimat Aktif dan Pasif", type: "essay",
    text: "Ubahlah kalimat \"Petani menanam padi.\" menjadi kalimat pasif!",
    kunci: [["padi ditanam"]],
    model: "Padi ditanam oleh petani.",
    explain: "Kalimat pasifnya: Padi ditanam oleh petani."
  },
  {
    tag: "Kalimat Aktif dan Pasif", type: "essay",
    text: "Ubahlah kalimat \"Buku dibaca Fahri.\" menjadi kalimat aktif!",
    kunci: [["fahri membaca buku"]],
    model: "Fahri membaca buku.",
    explain: "Kalimat aktifnya: Fahri membaca buku."
  }
];
