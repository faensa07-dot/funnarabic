export type ModuleKey = 'mufradat' | 'nahwu' | 'shorof' | 'kalimat'
export type Level = 'Pemula' | 'Menengah' | 'Lanjutan'

export type QuizQuestion = {
  prompt: string
  arabic?: string
  options: string[]
  answer: string
  explanation: string
}

export type MatchPair = {
  id: string
  arabic: string
  meaning: string
  emoji: string
  hint: string
}

export type SentenceTask = {
  prompt: string
  meaning: string
  words: string[]
  answer: string[]
  explanation: string
}

export type Lesson = {
  id: string
  title: string
  description: string
  level: Level
  duration: string
  mode: 'quiz' | 'matching' | 'builder'
  questions?: QuizQuestion[]
  pairs?: MatchPair[]
  sentences?: SentenceTask[]
}

export const moduleInfo: Record<ModuleKey, { title: string; subtitle: string; icon: string; color: string }> = {
  mufradat: { title: 'Mufradat', subtitle: 'Kosakata dan makna', icon: '🧩', color: 'green' },
  nahwu: { title: 'Nahwu', subtitle: 'Struktur dan fungsi kata', icon: '📚', color: 'peach' },
  shorof: { title: 'Shorof', subtitle: 'Perubahan bentuk kata', icon: '🔤', color: 'blue' },
  kalimat: { title: 'Susun Kalimat', subtitle: 'Rangkai kata menjadi kalimat', icon: '✍️', color: 'lavender' },
}

const pair = (id: string, arabic: string, meaning: string, emoji: string, hint: string): MatchPair => ({ id, arabic, meaning, emoji, hint })
const question = (prompt: string, options: string[], answer: string, explanation: string, arabic?: string): QuizQuestion => ({ prompt, options, answer, explanation, ...(arabic ? { arabic } : {}) })
const sentence = (prompt: string, meaning: string, words: string[], answer: string[], explanation: string): SentenceTask => ({ prompt, meaning, words, answer, explanation })
const quiz = (id: string, title: string, description: string, level: Level, questions: QuizQuestion[]): Lesson => ({ id, title, description, level, duration: `${Math.max(4, Math.round(questions.length * 0.8))} menit`, mode: 'quiz', questions })
const matching = (id: string, title: string, description: string, level: Level, pairs: MatchPair[]): Lesson => ({ id, title, description, level, duration: `${Math.max(4, Math.round(pairs.length * 0.6))} menit`, mode: 'matching', pairs })
const builder = (id: string, title: string, description: string, level: Level, sentences: SentenceTask[]): Lesson => ({ id, title, description, level, duration: `${Math.max(4, Math.round(sentences.length * 0.9))} menit`, mode: 'builder', sentences })

export const lessons: Record<ModuleKey, Lesson[]> = {
  mufradat: [
    matching('muf-01', 'Peralatan Sekolah', 'Kenali benda-benda yang biasa digunakan saat belajar.', 'Pemula', [
      pair('kitab', 'كِتَابٌ', 'Buku', '📚', 'Dibaca untuk memperoleh ilmu.'), pair('qalam', 'قَلَمٌ', 'Pulpen', '🖊️', 'Dipakai untuk menulis.'), pair('mimhaah', 'مِمْحَاةٌ', 'Penghapus', '🧽', 'Menghilangkan tulisan pensil.'), pair('mistarah', 'مِسْطَرَةٌ', 'Penggaris', '📏', 'Membantu membuat garis lurus.'), pair('haqibah', 'حَقِيبَةٌ', 'Tas', '🎒', 'Tempat membawa buku.'), pair('daftar', 'دَفْتَرٌ', 'Buku tulis', '📓', 'Tempat mencatat pelajaran.'), pair('sabburah', 'سَبُّورَةٌ', 'Papan tulis', '🧑‍🏫', 'Guru menulis di benda ini.'), pair('kursiyy', 'كُرْسِيٌّ', 'Kursi', '🪑', 'Tempat untuk duduk.')
    ]),
    matching('muf-02', 'Benda di Rumah', 'Pelajari kosakata yang sering ditemukan di rumah.', 'Pemula', [
      pair('bayt', 'بَيْتٌ', 'Rumah', '🏠', 'Tempat tinggal keluarga.'), pair('bab', 'بَابٌ', 'Pintu', '🚪', 'Jalan masuk dan keluar.'), pair('naafidzah', 'نَافِذَةٌ', 'Jendela', '🪟', 'Tempat cahaya dan udara masuk.'), pair('miftah', 'مِفْتَاحٌ', 'Kunci', '🔑', 'Digunakan untuk membuka pintu.'), pair('sariir', 'سَرِيرٌ', 'Tempat tidur', '🛏️', 'Digunakan untuk beristirahat.'), pair('matbakh', 'مَطْبَخٌ', 'Dapur', '🍳', 'Tempat memasak.'), pair('maidah', 'مَائِدَةٌ', 'Meja makan', '🍽️', 'Tempat meletakkan hidangan.'), pair('misbah', 'مِصْبَاحٌ', 'Lampu', '💡', 'Menerangi ruangan.')
    ]),
    matching('muf-03', 'Keluarga', 'Sebutkan anggota keluarga dalam bahasa Arab.', 'Pemula', [
      pair('ab', 'أَبٌ', 'Ayah', '👨', 'Orang tua laki-laki.'), pair('umm', 'أُمٌّ', 'Ibu', '👩', 'Orang tua perempuan.'), pair('akh', 'أَخٌ', 'Saudara laki-laki', '👦', 'Anak laki-laki dari orang tua yang sama.'), pair('ukht', 'أُخْتٌ', 'Saudara perempuan', '👧', 'Anak perempuan dari orang tua yang sama.'), pair('jadd', 'جَدٌّ', 'Kakek', '👴', 'Ayah dari ayah atau ibu.'), pair('jaddah', 'جَدَّةٌ', 'Nenek', '👵', 'Ibu dari ayah atau ibu.'), pair('ibn', 'اِبْنٌ', 'Anak laki-laki', '🧒', 'Keturunan laki-laki.'), pair('bint', 'بِنْتٌ', 'Anak perempuan', '👧', 'Keturunan perempuan.')
    ]),
    matching('muf-04', 'Makanan dan Minuman', 'Perkaya kosakata tentang makanan sehari-hari.', 'Pemula', [
      pair('khubz', 'خُبْزٌ', 'Roti', '🍞', 'Makanan yang dibuat dari tepung.'), pair('aruzz', 'أَرُزٌّ', 'Nasi', '🍚', 'Makanan pokok dari beras.'), pair('maa', 'مَاءٌ', 'Air', '💧', 'Minuman untuk menghilangkan dahaga.'), pair('halib', 'حَلِيبٌ', 'Susu', '🥛', 'Minuman berwarna putih.'), pair('tuffahah', 'تُفَّاحَةٌ', 'Apel', '🍎', 'Buah bulat berwarna merah atau hijau.'), pair('mawz', 'مَوْزٌ', 'Pisang', '🍌', 'Buah berkulit kuning.'), pair('tamr', 'تَمْرٌ', 'Kurma', '🌴', 'Buah yang banyak tumbuh di daerah Arab.'), pair('samaka', 'سَمَكٌ', 'Ikan', '🐟', 'Hewan air yang dapat dimakan.')
    ]),
    matching('muf-05', 'Hewan', 'Kenali nama hewan yang umum dijumpai.', 'Pemula', [
      pair('qitt', 'قِطٌّ', 'Kucing', '🐈', 'Hewan peliharaan yang mengeong.'), pair('kalb', 'كَلْبٌ', 'Anjing', '🐕', 'Hewan yang dikenal setia.'), pair('hisaan', 'حِصَانٌ', 'Kuda', '🐎', 'Hewan yang dapat ditunggangi.'), pair('baqarah', 'بَقَرَةٌ', 'Sapi', '🐄', 'Hewan ternak penghasil susu.'), pair('jamal', 'جَمَلٌ', 'Unta', '🐪', 'Hewan yang hidup di padang pasir.'), pair('asad', 'أَسَدٌ', 'Singa', '🦁', 'Dijuluki raja hutan.'), pair('samakah', 'سَمَكَةٌ', 'Ikan', '🐠', 'Hidup di air.'), pair('thair', 'طَائِرٌ', 'Burung', '🐦', 'Memiliki sayap dan paruh.')
    ]),
    matching('muf-06', 'Warna', 'Pelajari nama-nama warna dalam bahasa Arab.', 'Pemula', [
      pair('ahmar', 'أَحْمَرُ', 'Merah', '🟥', 'Warna darah dan tomat matang.'), pair('azraq', 'أَزْرَقُ', 'Biru', '🟦', 'Warna langit cerah.'), pair('akhdar', 'أَخْضَرُ', 'Hijau', '🟩', 'Warna daun.'), pair('asfar', 'أَصْفَرُ', 'Kuning', '🟨', 'Warna matahari dalam gambar.'), pair('abyad', 'أَبْيَضُ', 'Putih', '⬜', 'Warna kapas.'), pair('aswad', 'أَسْوَدُ', 'Hitam', '⬛', 'Warna arang.'), pair('bunni', 'بُنِّيٌّ', 'Cokelat', '🟫', 'Warna kayu.'), pair('wardiyy', 'وَرْدِيٌّ', 'Merah muda', '🩷', 'Warna bunga sakura.')
    ]),
    matching('muf-07', 'Anggota Tubuh', 'Sebutkan bagian tubuh manusia dalam bahasa Arab.', 'Pemula', [
      pair('ras', 'رَأْسٌ', 'Kepala', '🙂', 'Bagian tubuh tempat rambut tumbuh.'), pair('ayn', 'عَيْنٌ', 'Mata', '👁️', 'Digunakan untuk melihat.'), pair('udhun', 'أُذُنٌ', 'Telinga', '👂', 'Digunakan untuk mendengar.'), pair('anf', 'أَنْفٌ', 'Hidung', '👃', 'Digunakan untuk mencium bau.'), pair('fam', 'فَمٌ', 'Mulut', '👄', 'Digunakan untuk berbicara dan makan.'), pair('yad', 'يَدٌ', 'Tangan', '✋', 'Digunakan untuk memegang.'), pair('rijl', 'رِجْلٌ', 'Kaki', '🦶', 'Membantu berjalan.'), pair('qalb', 'قَلْبٌ', 'Jantung', '❤️', 'Organ yang memompa darah.')
    ]),
    matching('muf-08', 'Alam dan Lingkungan', 'Kenali kosakata alam dan lingkungan sekitar.', 'Menengah', [
      pair('syams', 'شَمْسٌ', 'Matahari', '☀️', 'Bintang yang menerangi bumi.'), pair('qamar', 'قَمَرٌ', 'Bulan', '🌙', 'Terlihat jelas pada malam hari.'), pair('najm', 'نَجْمٌ', 'Bintang', '⭐', 'Titik cahaya di langit malam.'), pair('samaa', 'سَمَاءٌ', 'Langit', '🌌', 'Ruang luas di atas bumi.'), pair('ard', 'أَرْضٌ', 'Bumi', '🌍', 'Tempat manusia hidup.'), pair('bahr', 'بَحْرٌ', 'Laut', '🌊', 'Perairan asin yang luas.'), pair('jabal', 'جَبَلٌ', 'Gunung', '⛰️', 'Daratan yang menjulang tinggi.'), pair('syajarah', 'شَجَرَةٌ', 'Pohon', '🌳', 'Tumbuhan berkayu dan berbatang.')
    ]),
    matching('muf-09', 'Kegiatan Sehari-hari', 'Cocokkan kata kerja dengan aktivitas yang tepat.', 'Menengah', [
      pair('qaraa', 'يَقْرَأُ', 'Membaca', '📖', 'Melihat dan memahami tulisan.'), pair('kataba', 'يَكْتُبُ', 'Menulis', '✍️', 'Membuat huruf atau kata.'), pair('akala', 'يَأْكُلُ', 'Makan', '🍽️', 'Memasukkan makanan ke mulut.'), pair('syariba', 'يَشْرَبُ', 'Minum', '🥤', 'Memasukkan cairan ke mulut.'), pair('naama', 'يَنَامُ', 'Tidur', '😴', 'Beristirahat dengan memejamkan mata.'), pair('dzahaba', 'يَذْهَبُ', 'Pergi', '🚶', 'Bergerak menuju tempat lain.'), pair('jalasa', 'يَجْلِسُ', 'Duduk', '🪑', 'Meletakkan tubuh di kursi atau lantai.'), pair('laiba', 'يَلْعَبُ', 'Bermain', '⚽', 'Melakukan kegiatan untuk bersenang-senang.')
    ]),
    matching('muf-10', 'Kendaraan', 'Pelajari nama alat transportasi.', 'Menengah', [
      pair('sayyarah', 'سَيَّارَةٌ', 'Mobil', '🚗', 'Kendaraan roda empat.'), pair('hafilah', 'حَافِلَةٌ', 'Bus', '🚌', 'Kendaraan umum berkapasitas banyak.'), pair('qitar', 'قِطَارٌ', 'Kereta', '🚆', 'Berjalan di atas rel.'), pair('thairah', 'طَائِرَةٌ', 'Pesawat', '✈️', 'Terbang di udara.'), pair('darrajah', 'دَرَّاجَةٌ', 'Sepeda', '🚲', 'Kendaraan yang dikayuh.'), pair('safinah', 'سَفِينَةٌ', 'Kapal', '🚢', 'Kendaraan besar di laut.'), pair('syahinah', 'شَاحِنَةٌ', 'Truk', '🚚', 'Mengangkut barang.'), pair('darrajah-nariyyah', 'دَرَّاجَةٌ نَارِيَّةٌ', 'Sepeda motor', '🏍️', 'Kendaraan bermotor roda dua.')
    ]),
    matching('muf-11', 'Profesi', 'Kenali berbagai pekerjaan dalam bahasa Arab.', 'Menengah', [
      pair('muallim', 'مُعَلِّمٌ', 'Guru', '🧑‍🏫', 'Orang yang mengajar.'), pair('tabib', 'طَبِيبٌ', 'Dokter', '🧑‍⚕️', 'Tenaga profesional yang merawat pasien.'), pair('muhandis', 'مُهَنْدِسٌ', 'Insinyur', '👷', 'Merancang atau membangun sesuatu.'), pair('muzari', 'مُزَارِعٌ', 'Petani', '🧑‍🌾', 'Mengolah lahan pertanian.'), pair('tabbakh', 'طَبَّاخٌ', 'Koki', '👨‍🍳', 'Memasak makanan.'), pair('syurti', 'شُرْطِيٌّ', 'Polisi', '👮', 'Menjaga keamanan dan ketertiban.'), pair('tajir', 'تَاجِرٌ', 'Pedagang', '🧑‍💼', 'Menjual barang atau jasa.'), pair('mumarrid', 'مُمَرِّضٌ', 'Perawat', '🩺', 'Membantu perawatan pasien.')
    ]),
    matching('muf-12', 'Waktu dan Hari', 'Kosakata dasar tentang waktu dan hari.', 'Menengah', [
      pair('sabah', 'صَبَاحٌ', 'Pagi', '🌅', 'Waktu setelah malam.'), pair('masa', 'مَسَاءٌ', 'Sore', '🌇', 'Waktu menjelang malam.'), pair('layl', 'لَيْلٌ', 'Malam', '🌃', 'Waktu setelah matahari terbenam.'), pair('yawm', 'يَوْمٌ', 'Hari', '📅', 'Satuan waktu sekitar 24 jam.'), pair('usbuu', 'أُسْبُوعٌ', 'Pekan', '🗓️', 'Terdiri dari tujuh hari.'), pair('syahr', 'شَهْرٌ', 'Bulan', '🌙', 'Satuan waktu dalam kalender.'), pair('sanah', 'سَنَةٌ', 'Tahun', '🎉', 'Terdiri dari dua belas bulan.'), pair('saah', 'سَاعَةٌ', 'Jam', '⏰', 'Alat atau satuan penunjuk waktu.')
    ]),
  ],
  nahwu: [
    quiz('nah-01', 'Mengenal Kalimah', 'Bedakan isim, fi’il, dan huruf sebagai unsur pembentuk kalimat.', 'Pemula', [
      question('Kata كِتَابٌ termasuk jenis kalimah apa?', ['Isim', 'Fi’il', 'Harf'], 'Isim', 'كِتَابٌ menunjukkan benda dan tidak terikat waktu, sehingga termasuk isim.', 'كِتَابٌ'),
      question('Kata يَكْتُبُ termasuk jenis kalimah apa?', ['Isim', 'Fi’il', 'Harf'], 'Fi’il', 'يَكْتُبُ menunjukkan pekerjaan menulis yang sedang atau akan berlangsung.', 'يَكْتُبُ'),
      question('Kata مِنْ termasuk jenis kalimah apa?', ['Isim', 'Fi’il', 'Harf'], 'Harf', 'مِنْ adalah huruf jar yang membutuhkan kata lain untuk melengkapi maknanya.', 'مِنْ'),
      question('Manakah contoh isim?', ['إِلَى', 'مُعَلِّمٌ', 'ذَهَبَ'], 'مُعَلِّمٌ', 'مُعَلِّمٌ berarti guru dan merupakan isim.'),
      question('Manakah contoh fi’il madhi?', ['يَجْلِسُ', 'اِجْلِسْ', 'جَلَسَ'], 'جَلَسَ', 'جَلَسَ menunjukkan pekerjaan duduk yang telah terjadi.'),
      question('Manakah contoh huruf?', ['هَلْ', 'طَالِبٌ', 'قَرَأَ'], 'هَلْ', 'هَلْ adalah huruf istifham untuk membentuk pertanyaan.'),
      question('Kalimah dalam bahasa Arab terbagi menjadi berapa jenis?', ['Dua', 'Tiga', 'Empat'], 'Tiga', 'Pembagian dasar kalimah adalah isim, fi’il, dan huruf.'),
    ]),
    quiz('nah-02', 'Tanda-Tanda Isim', 'Kenali ciri isim melalui tanwin, alif lam, dan posisi i’rab.', 'Pemula', [
      question('Manakah kata yang memiliki tanwin?', ['الْكِتَابُ', 'كِتَابٌ', 'فِي'], 'كِتَابٌ', 'Tanwin tampak pada bunyi akhir ٌ, ٍ, atau ً.'),
      question('Kata yang diawali ال biasanya merupakan tanda isim. Manakah contohnya?', ['يَكْتُبُ', 'الْمَسْجِدُ', 'مِنْ'], 'الْمَسْجِدُ', 'الْمَسْجِدُ diawali ال التعريف dan merupakan isim.'),
      question('Kata الْمُسْلِمِ setelah فِي menunjukkan isim melalui tanda apa?', ['Jar', 'Jazm', 'Amr'], 'Jar', 'Isim dapat dikenali dari penerimaan tanda jar, seperti kasrah pada الْمُسْلِمِ.'),
      question('Manakah yang bukan tanda khusus isim?', ['Tanwin', 'Alif lam', 'Didahului سَـ untuk masa depan'], 'Didahului سَـ untuk masa depan', 'سَـ masuk pada fi’il mudhari’ untuk menunjukkan masa depan.'),
      question('Pada frasa كِتَابُ الطَّالِبِ, kata الطَّالِبِ berstatus majrur karena menjadi...', ['Mudhaf ilaih', 'Fa’il', 'Mubtada'], 'Mudhaf ilaih', 'Dalam susunan idhafah, mudhaf ilaih berstatus majrur.'),
      question('Manakah kata yang dapat menerima ال التعريف?', ['مَدْرَسَةٌ', 'يَذْهَبُ', 'إِلَى'], 'مَدْرَسَةٌ', 'مَدْرَسَةٌ adalah isim; bentuk ma’rifahnya الْمَدْرَسَةُ.'),
      question('Kata أَحْمَدُ dalam جَاءَ أَحْمَدُ termasuk...', ['Isim', 'Fi’il', 'Harf'], 'Isim', 'أَحْمَدُ adalah nama orang, sehingga termasuk isim.'),
    ]),
    quiz('nah-03', 'Mengenal Fi’il', 'Identifikasi fi’il madhi, mudhari’, dan amr.', 'Pemula', [
      question('Fi’il madhi menunjukkan pekerjaan pada waktu...', ['Lampau', 'Sedang/akan', 'Perintah'], 'Lampau', 'Fi’il madhi pada dasarnya menunjukkan pekerjaan yang telah terjadi.'),
      question('Manakah fi’il mudhari’?', ['كَتَبَ', 'يَكْتُبُ', 'اُكْتُبْ'], 'يَكْتُبُ', 'يَكْتُبُ merupakan fi’il mudhari’ dari كَتَبَ.'),
      question('Manakah fi’il amr dari جَلَسَ?', ['يَجْلِسُ', 'جَالِسٌ', 'اِجْلِسْ'], 'اِجْلِسْ', 'اِجْلِسْ berarti duduklah dan merupakan bentuk perintah.'),
      question('Huruf yang sering menjadi awalan fi’il mudhari’ adalah...', ['أ، ن، ي، ت', 'ا، و، ي، م', 'ب، ف، ك، ل'], 'أ، ن، ي، ت', 'Huruf mudhara’ah terkumpul dalam أَنَيْتُ.'),
      question('Kata ذَهَبُوا merupakan fi’il...', ['Madhi', 'Mudhari’', 'Amr'], 'Madhi', 'ذَهَبُوا berarti mereka telah pergi; bentuknya fi’il madhi untuk dhamir jamak mudzakkar.'),
      question('Kata تَذْهَبِينَ menunjukkan pelaku...', ['Kamu perempuan tunggal', 'Mereka laki-laki', 'Saya'], 'Kamu perempuan tunggal', 'Akhiran يْنَ pada bentuk ini menunjukkan dhamir أنتِ.'),
      question('Manakah contoh fi’il yang menunjukkan perintah?', ['اِفْتَحْ', 'يَفْتَحُ', 'فَتَحَ'], 'اِفْتَحْ', 'اِفْتَحْ bermakna bukalah.'),
    ]),
    quiz('nah-04', 'Jumlah Ismiyah', 'Tentukan mubtada dan khabar pada kalimat nominal.', 'Pemula', [
      question('Dalam الْعِلْمُ نَافِعٌ, manakah mubtada?', ['الْعِلْمُ', 'نَافِعٌ', 'Keduanya khabar'], 'الْعِلْمُ', 'الْعِلْمُ adalah pokok pembicaraan sehingga menjadi mubtada.', 'الْعِلْمُ نَافِعٌ'),
      question('Apa fungsi نَافِعٌ pada الْعِلْمُ نَافِعٌ?', ['Mubtada', 'Khabar', 'Fi’il'], 'Khabar', 'نَافِعٌ memberikan informasi tentang mubtada.', 'الْعِلْمُ نَافِعٌ'),
      question('Hukum asal mubtada adalah...', ['Marfu’', 'Manshub', 'Majrur'], 'Marfu’', 'Mubtada pada jumlah ismiyah pada hukum asalnya berstatus marfu’.'),
      question('Manakah jumlah ismiyah?', ['الطَّالِبُ مُجْتَهِدٌ', 'ذَهَبَ الطَّالِبُ', 'اِجْلِسْ هُنَا'], 'الطَّالِبُ مُجْتَهِدٌ', 'Kalimat tersebut dimulai dengan isim dan tersusun dari mubtada serta khabar.'),
      question('Pada الْبَيْتُ كَبِيرٌ, kata كَبِيرٌ berkedudukan sebagai...', ['Khabar', 'Mubtada', 'Maf’ul bih'], 'Khabar', 'كَبِيرٌ menjelaskan keadaan الْبَيْتُ.'),
      question('Tanda rafa’ yang tampak pada مُعَلِّمٌ adalah...', ['Dhammah/tanwin dhammah', 'Fathah', 'Kasrah'], 'Dhammah/tanwin dhammah', 'Isim mufrad umumnya ditandai dhammah ketika marfu’.'),
      question('Pada هٰذَا كِتَابٌ, bagian هٰذَا berfungsi sebagai...', ['Mubtada', 'Fi’il', 'Harf jar'], 'Mubtada', 'هٰذَا adalah isim isyarah yang menjadi mubtada; كِتَابٌ menjadi khabar.'),
    ]),
    quiz('nah-05', 'Jumlah Fi’liyah', 'Analisis fi’il, fa’il, dan maf’ul bih.', 'Pemula', [
      question('Dalam قَرَأَ أَحْمَدُ الْكِتَابَ, manakah fi’il?', ['قَرَأَ', 'أَحْمَدُ', 'الْكِتَابَ'], 'قَرَأَ', 'قَرَأَ adalah fi’il madhi yang berarti telah membaca.', 'قَرَأَ أَحْمَدُ الْكِتَابَ'),
      question('Dalam قَرَأَ أَحْمَدُ الْكِتَابَ, manakah fa’il?', ['قَرَأَ', 'أَحْمَدُ', 'الْكِتَابَ'], 'أَحْمَدُ', 'أَحْمَدُ adalah pelaku pekerjaan membaca dan berstatus marfu’.'),
      question('Dalam قَرَأَ أَحْمَدُ الْكِتَابَ, manakah maf’ul bih?', ['قَرَأَ', 'أَحْمَدُ', 'الْكِتَابَ'], 'الْكِتَابَ', 'الْكِتَابَ adalah objek yang dibaca dan berstatus manshub.'),
      question('Hukum asal fa’il adalah...', ['Marfu’', 'Manshub', 'Majrur'], 'Marfu’', 'Fa’il merupakan salah satu isim marfu’.'),
      question('Kalimat yang diawali fi’il disebut...', ['Jumlah fi’liyah', 'Jumlah ismiyah', 'Syibhul jumlah'], 'Jumlah fi’liyah', 'Jumlah fi’liyah dimulai dengan fi’il.'),
      question('Pada فَتَحَ الْوَلَدُ الْبَابَ, الْوَلَدُ adalah...', ['Fa’il', 'Maf’ul bih', 'Khabar'], 'Fa’il', 'Anak laki-laki melakukan pekerjaan membuka.'),
      question('Pada شَرِبَتْ فَاطِمَةُ الْمَاءَ, الْمَاءَ adalah...', ['Maf’ul bih', 'Fa’il', 'Mubtada'], 'Maf’ul bih', 'Air merupakan objek yang diminum sehingga menjadi maf’ul bih.'),
    ]),
    quiz('nah-06', 'Isim-Isim Marfu’', 'Kenali kedudukan isim yang berstatus rafa’.', 'Menengah', [
      question('Manakah contoh fa’il?', ['جَاءَ مُحَمَّدٌ', 'رَأَيْتُ مُحَمَّدًا', 'مَرَرْتُ بِمُحَمَّدٍ'], 'جَاءَ مُحَمَّدٌ', 'مُحَمَّدٌ adalah pelaku datang dan berstatus marfu’.'),
      question('Mubtada dan khabar pada asalnya berstatus...', ['Marfu’', 'Manshub', 'Majrur'], 'Marfu’', 'Keduanya termasuk isim marfu’ dalam jumlah ismiyah.'),
      question('Na’ibul fa’il pada kalimat كُتِبَ الدَّرْسُ adalah...', ['الدَّرْسُ', 'كُتِبَ', 'Tidak ada'], 'الدَّرْسُ', 'الدَّرْسُ menggantikan fa’il pada kalimat pasif dan berstatus marfu’.'),
      question('Tanda rafa’ isim mutsanna adalah...', ['Alif', 'Wawu', 'Ya’'], 'Alif', 'Isim mutsanna dirafa’kan dengan alif, seperti الطَّالِبَانِ.'),
      question('Tanda rafa’ jamak mudzakkar salim adalah...', ['Wawu', 'Alif', 'Kasrah'], 'Wawu', 'Jamak mudzakkar salim dirafa’kan dengan wawu, seperti الْمُعَلِّمُونَ.'),
      question('Pada الْمُعَلِّمُونَ حَاضِرُونَ, الْمُعَلِّمُونَ adalah...', ['Mubtada marfu’', 'Maf’ul bih', 'Mudhaf ilaih'], 'Mubtada marfu’', 'Kalimat dimulai dengan isim dan kata tersebut menjadi mubtada.'),
      question('Manakah isim marfu’ dengan tanda dhammah?', ['الطَّالِبُ', 'الطَّالِبَ', 'الطَّالِبِ'], 'الطَّالِبُ', 'Dhammah merupakan tanda rafa’ asli pada isim mufrad.'),
    ]),
    quiz('nah-07', 'Isim-Isim Manshub', 'Kenali maf’ul bih dan beberapa kedudukan manshub.', 'Menengah', [
      question('Maf’ul bih pada قَرَأْتُ الْكِتَابَ adalah...', ['الْكِتَابَ', 'قَرَأْتُ', 'تُ'], 'الْكِتَابَ', 'الْكِتَابَ adalah objek yang dibaca dan berstatus manshub.'),
      question('Tanda nashab asli pada isim mufrad adalah...', ['Fathah', 'Dhammah', 'Kasrah'], 'Fathah', 'Fathah merupakan tanda nashab asli pada isim mufrad.'),
      question('Pada إِنَّ الطَّالِبَ مُجْتَهِدٌ, الطَّالِبَ berkedudukan sebagai...', ['Isim inna', 'Khabar inna', 'Fa’il'], 'Isim inna', 'إِنَّ menashabkan isimnya; الطَّالِبَ adalah isim inna.'),
      question('Pada كَانَ الْجَوُّ جَمِيلًا, جَمِيلًا adalah...', ['Khabar kana', 'Isim kana', 'Fa’il'], 'Khabar kana', 'كَانَ merafa’kan isim dan menashabkan khabar.'),
      question('Kata مَاءً dalam شَرِبْتُ مَاءً berkedudukan sebagai...', ['Maf’ul bih', 'Fa’il', 'Mubtada'], 'Maf’ul bih', 'Air merupakan objek dari pekerjaan minum.'),
      question('Isim mutsanna ketika manshub ditandai dengan...', ['Ya’', 'Alif', 'Wawu'], 'Ya’', 'Isim mutsanna dinashabkan dengan ya’, seperti رَأَيْتُ طَالِبَيْنِ.'),
      question('Manakah bentuk manshub yang benar untuk isim mufrad الْمُعَلِّمُ?', ['الْمُعَلِّمَ', 'الْمُعَلِّمُ', 'الْمُعَلِّمِ'], 'الْمُعَلِّمَ', 'Fathah pada akhir kata menunjukkan nashab isim mufrad.'),
    ]),
    quiz('nah-08', 'Isim-Isim Majrur dan Huruf Jar', 'Pahami pengaruh huruf jar dan susunan idhafah.', 'Menengah', [
      question('Kata الْمَسْجِدِ pada فِي الْمَسْجِدِ berstatus...', ['Majrur', 'Marfu’', 'Manshub'], 'Majrur', 'فِي adalah huruf jar sehingga isim setelahnya menjadi majrur.'),
      question('Manakah yang termasuk huruf jar?', ['إِلَى', 'هَلْ', 'لَنْ'], 'إِلَى', 'إِلَى bermakna menuju/kepada dan termasuk huruf jar.'),
      question('Dalam كِتَابُ الطَّالِبِ, الطَّالِبِ berkedudukan sebagai...', ['Mudhaf ilaih', 'Mudhaf', 'Fa’il'], 'Mudhaf ilaih', 'Kata kedua dalam susunan idhafah disebut mudhaf ilaih dan berstatus majrur.'),
      question('Tanda jar asli pada isim mufrad adalah...', ['Kasrah', 'Fathah', 'Dhammah'], 'Kasrah', 'Kasrah merupakan tanda jar asli pada isim mufrad.'),
      question('Manakah frasa yang mengandung huruf jar?', ['مِنَ الْبَيْتِ', 'الْبَيْتُ كَبِيرٌ', 'فَتَحَ الْبَابَ'], 'مِنَ الْبَيْتِ', 'مِنْ adalah huruf jar dan الْبَيْتِ adalah isim majrur.'),
      question('Tanda jar pada jamak mudzakkar salim adalah...', ['Ya’', 'Wawu', 'Alif'], 'Ya’', 'Jamak mudzakkar salim dijarkan dengan ya’, seperti بِالْمُعَلِّمِينَ.'),
      question('Dalam بَابُ الْمَدْرَسَةِ, kata بَابُ adalah...', ['Mudhaf', 'Mudhaf ilaih', 'Harf jar'], 'Mudhaf', 'Kata pertama pada susunan idhafah disebut mudhaf.'),
    ]),
    quiz('nah-09', 'Tanda-Tanda I’rab', 'Bedakan rafa’, nashab, jar, dan jazm beserta tanda asalnya.', 'Lanjutan', [
      question('Tanda asli rafa’ pada isim mufrad adalah...', ['Dhammah', 'Fathah', 'Kasrah'], 'Dhammah', 'Isim mufrad dirafa’kan dengan dhammah.'),
      question('Tanda asli nashab pada isim mufrad adalah...', ['Fathah', 'Dhammah', 'Sukun'], 'Fathah', 'Isim mufrad dinashabkan dengan fathah.'),
      question('Tanda asli jar pada isim mufrad adalah...', ['Kasrah', 'Fathah', 'Wawu'], 'Kasrah', 'Isim mufrad dijarkan dengan kasrah.'),
      question('Tanda asli jazm pada fi’il mudhari’ adalah...', ['Sukun', 'Dhammah', 'Kasrah'], 'Sukun', 'Fi’il mudhari’ majzum dengan sukun jika shahih akhir dan tidak ada tanda pengganti.'),
      question('Isim mutsanna dirafa’kan dengan...', ['Alif', 'Ya’', 'Wawu'], 'Alif', 'Alif merupakan tanda rafa’ pada isim mutsanna.'),
      question('Jamak mudzakkar salim dinashabkan dengan...', ['Ya’', 'Wawu', 'Alif'], 'Ya’', 'Jamak mudzakkar salim dinashabkan dengan ya’, seperti رَأَيْتُ الْمُعَلِّمِينَ.'),
      question('Fi’il mudhari’ setelah لَمْ menjadi...', ['Majzum', 'Manshub', 'Majrur'], 'Majzum', 'لَمْ adalah huruf jazm yang menjazmkan fi’il mudhari’ setelahnya.'),
    ]),
    quiz('nah-10', 'Kana dan Inna', 'Pahami perubahan hukum mubtada-khabar setelah masuknya nawasikh.', 'Lanjutan', [
      question('Apa pengaruh كَانَ terhadap jumlah ismiyah?', ['Merafa’kan isim dan menashabkan khabar', 'Menashabkan isim dan merafa’kan khabar', 'Menjarkan keduanya'], 'Merafa’kan isim dan menashabkan khabar', 'كَانَ dan kelompoknya disebut kāna wa akhawātuhā.'),
      question('Apa pengaruh إِنَّ terhadap mubtada dan khabar?', ['Menashabkan isim dan merafa’kan khabar', 'Merafa’kan keduanya', 'Menjazmkan fi’il'], 'Menashabkan isim dan merafa’kan khabar', 'إِنَّ dan kelompoknya menashabkan isim dan merafa’kan khabar.'),
      question('Pada كَانَ الطَّالِبُ مُجْتَهِدًا, الطَّالِبُ adalah...', ['Isim kana', 'Khabar kana', 'Maf’ul bih'], 'Isim kana', 'Isim كَانَ tetap berstatus marfu’.'),
      question('Pada إِنَّ الْعِلْمَ نَافِعٌ, نَافِعٌ adalah...', ['Khabar inna', 'Isim inna', 'Fa’il'], 'Khabar inna', 'Khabar إِنَّ berstatus marfu’.'),
      question('Manakah kalimat yang benar setelah كَانَ?', ['كَانَ الْجَوُّ بَارِدًا', 'كَانَ الْجَوَّ بَارِدٌ', 'كَانَ الْجَوِّ بَارِدًا'], 'كَانَ الْجَوُّ بَارِدًا', 'Isim kāna الْجَوُّ marfu’ dan khabarnya بَارِدًا manshub.'),
      question('Manakah kalimat yang benar setelah إِنَّ?', ['إِنَّ الْبَيْتَ وَاسِعٌ', 'إِنَّ الْبَيْتُ وَاسِعًا', 'إِنَّ الْبَيْتِ وَاسِعٌ'], 'إِنَّ الْبَيْتَ وَاسِعٌ', 'Isim إِنَّ الْبَيْتَ manshub, sedangkan khabarnya وَاسِعٌ marfu’.'),
      question('كَانَ dan إِنَّ termasuk kelompok...', ['Nawasikh', 'Huruf athaf', 'Huruf nida’'], 'Nawasikh', 'Nawasikh adalah unsur yang mengubah hukum i’rab pada susunan tertentu.'),
    ]),
  ],
  shorof: [
    quiz('sho-01', 'Madhi, Mudhari’, dan Amr', 'Pahami tiga bentuk dasar fi’il dan penggunaannya.', 'Pemula', [
      question('Apa bentuk mudhari’ dari كَتَبَ?', ['يَكْتُبُ', 'اُكْتُبْ', 'كَاتِبٌ'], 'يَكْتُبُ', 'يَكْتُبُ adalah bentuk mudhari’ dari كَتَبَ.'),
      question('Apa bentuk amr dari كَتَبَ?', ['اُكْتُبْ', 'يَكْتُبُ', 'مَكْتُوبٌ'], 'اُكْتُبْ', 'اُكْتُبْ berarti tulislah.'),
      question('Kata فَتَحَ menunjukkan waktu...', ['Lampau', 'Sedang/akan', 'Perintah'], 'Lampau', 'فَتَحَ adalah fi’il madhi.'),
      question('Kata يَفْتَحُ merupakan bentuk...', ['Mudhari’', 'Madhi', 'Amr'], 'Mudhari’', 'يَفْتَحُ menunjukkan pekerjaan membuka yang sedang atau akan terjadi.'),
      question('Apa makna اُدْخُلْ?', ['Masuklah!', 'Dia masuk', 'Dia sedang masuk'], 'Masuklah!', 'اُدْخُلْ adalah fi’il amr dari دَخَلَ.'),
      question('Manakah pasangan madhi–mudhari’ yang benar?', ['نَصَرَ – يَنْصُرُ', 'نَصَرَ – اُنْصُرْ', 'نَاصِرٌ – يَنْصُرُ'], 'نَصَرَ – يَنْصُرُ', 'نَصَرَ adalah madhi dan يَنْصُرُ adalah mudhari’.'),
      question('Fi’il amr pada umumnya digunakan untuk...', ['Meminta melakukan pekerjaan', 'Menceritakan masa lampau', 'Menyebutkan benda'], 'Meminta melakukan pekerjaan', 'Fi’il amr menyatakan perintah atau permintaan.'),
    ]),
    quiz('sho-02', 'Mengenal Wazan dan Mauzun', 'Temukan pola فَعَلَ dan huruf asal sebuah kata.', 'Pemula', [
      question('Wazan dasar untuk كَتَبَ adalah...', ['فَعَلَ', 'فَاعِلٌ', 'مَفْعُولٌ'], 'فَعَلَ', 'كَتَبَ memiliki tiga huruf asal yang mengikuti pola فَعَلَ.'),
      question('Pada wazan فَعَلَ, huruf ك pada كَتَبَ menempati posisi...', ['فَاءُ الْفِعْلِ', 'عَيْنُ الْفِعْلِ', 'لَامُ الْفِعْلِ'], 'فَاءُ الْفِعْلِ', 'Huruf pertama akar kata menempati fa’ fi’il.'),
      question('Huruf ت pada كَتَبَ menempati posisi...', ['عَيْنُ الْفِعْلِ', 'فَاءُ الْفِعْلِ', 'لَامُ الْفِعْلِ'], 'عَيْنُ الْفِعْلِ', 'Huruf kedua akar kata menempati ‘ain fi’il.'),
      question('Huruf ب pada كَتَبَ menempati posisi...', ['لَامُ الْفِعْلِ', 'فَاءُ الْفِعْلِ', 'عَيْنُ الْفِعْلِ'], 'لَامُ الْفِعْلِ', 'Huruf ketiga akar kata menempati lam fi’il.'),
      question('Kata نَصَرَ mengikuti pola...', ['فَعَلَ', 'فَعِلَ', 'فَعُلَ'], 'فَعَلَ', 'نَصَرَ memiliki fathah pada fa’ dan ‘ain fi’il.'),
      question('Istilah mauzun berarti...', ['Kata yang ditimbang dengan wazan', 'Pola timbangan', 'Huruf jar'], 'Kata yang ditimbang dengan wazan', 'Wazan adalah pola; mauzun adalah kata yang mengikuti pola tersebut.'),
      question('Apa fungsi ilmu shorof?', ['Mengkaji perubahan bentuk kata', 'Menentukan posisi kata dalam kalimat saja', 'Menentukan tanda baca kalimat saja'], 'Mengkaji perubahan bentuk kata', 'Ilmu shorof membahas perubahan bentuk kata dan turunannya.'),
    ]),
    quiz('sho-03', 'Fi’il Tsulatsi Mujarrad', 'Kenali bentuk dasar tiga huruf dan variasi harakatnya.', 'Menengah', [
      question('Tsulatsi berarti memiliki berapa huruf asal?', ['Tiga', 'Empat', 'Lima'], 'Tiga', 'Tsulatsi berasal dari kata tsalatsah yang berarti tiga.'),
      question('Mujarrad berarti...', ['Tanpa huruf tambahan pada akar pola', 'Memiliki tiga huruf tambahan', 'Kata benda tempat'], 'Tanpa huruf tambahan pada akar pola', 'Tsulatsi mujarrad terdiri dari tiga huruf asli tanpa tambahan dalam bentuk dasarnya.'),
      question('Salah satu pola tsulatsi mujarrad adalah...', ['فَعَلَ – يَفْعُلُ', 'اِسْتَفْعَلَ – يَسْتَفْعِلُ', 'تَفَاعَلَ – يَتَفَاعَلُ'], 'فَعَلَ – يَفْعُلُ', 'فَعَلَ – يَفْعُلُ adalah salah satu bab fi’il tsulatsi mujarrad.'),
      question('Pasangan نَصَرَ – يَنْصُرُ mengikuti pola...', ['فَعَلَ – يَفْعُلُ', 'فَعِلَ – يَفْعَلُ', 'فَعُلَ – يَفْعُلُ'], 'فَعَلَ – يَفْعُلُ', 'Akar ن ص ر mengikuti pola نَصَرَ يَنْصُرُ.'),
      question('Kata عَلِمَ – يَعْلَمُ mengikuti pola...', ['فَعِلَ – يَفْعَلُ', 'فَعَلَ – يَفْعُلُ', 'فَعُلَ – يَفْعُلُ'], 'فَعِلَ – يَفْعَلُ', 'Akar ع ل م mengikuti pola عَلِمَ يَعْلَمُ.'),
      question('Kata كَرُمَ – يَكْرُمُ mengikuti pola...', ['فَعُلَ – يَفْعُلُ', 'فَعَلَ – يَفْعِلُ', 'فَعِلَ – يَفْعَلُ'], 'فَعُلَ – يَفْعُلُ', 'Akar ك ر م mengikuti pola كَرُمَ يَكْرُمُ.'),
      question('Kata حَسُنَ – يَحْسُنُ bermakna...', ['Menjadi baik/indah', 'Menulis', 'Membuka'], 'Menjadi baik/indah', 'حَسُنَ adalah fi’il yang bermakna menjadi baik atau indah.'),
    ]),
    quiz('sho-04', 'Masdar', 'Kenali masdar sebagai bentuk kata yang menunjukkan peristiwa.', 'Menengah', [
      question('Masdar pada dasarnya menunjukkan...', ['Peristiwa tanpa terikat waktu', 'Pelaku pekerjaan', 'Objek yang dikenai pekerjaan'], 'Peristiwa tanpa terikat waktu', 'Masdar adalah isim yang menunjukkan makna pekerjaan tanpa terikat waktu.'),
      question('Masdar dari كَتَبَ yang umum digunakan adalah...', ['كِتَابَةٌ', 'كَاتِبٌ', 'مَكْتُوبٌ'], 'كِتَابَةٌ', 'كِتَابَةٌ bermakna kegiatan menulis.'),
      question('Masdar dari قَرَأَ adalah...', ['قِرَاءَةٌ', 'قَارِئٌ', 'مَقْرُوءٌ'], 'قِرَاءَةٌ', 'قِرَاءَةٌ berarti kegiatan membaca.'),
      question('Masdar dari جَلَسَ adalah...', ['جُلُوسٌ', 'جَالِسٌ', 'مَجْلُوسٌ'], 'جُلُوسٌ', 'جُلُوسٌ bermakna duduk atau kegiatan duduk.'),
      question('Manakah yang merupakan masdar?', ['تَعْلِيمٌ', 'مُعَلِّمٌ', 'مُعَلَّمٌ'], 'تَعْلِيمٌ', 'تَعْلِيمٌ adalah masdar dari عَلَّمَ.'),
      question('Masdar dari اِسْتَغْفَرَ adalah...', ['اِسْتِغْفَارٌ', 'مُسْتَغْفِرٌ', 'مُسْتَغْفَرٌ'], 'اِسْتِغْفَارٌ', 'اِسْتِغْفَارٌ berarti permohonan ampun.'),
      question('Manakah pernyataan yang tepat tentang masdar?', ['Tidak menunjukkan waktu tertentu', 'Selalu menunjukkan masa lampau', 'Selalu menjadi fi’il amr'], 'Tidak menunjukkan waktu tertentu', 'Masdar adalah isim, bukan fi’il yang terikat waktu.'),
    ]),
    quiz('sho-05', 'Isim Fa’il dan Isim Maf’ul', 'Bedakan pelaku pekerjaan dan objek yang dikenai pekerjaan.', 'Menengah', [
      question('Isim fa’il dari كَتَبَ adalah...', ['كَاتِبٌ', 'مَكْتُوبٌ', 'كِتَابَةٌ'], 'كَاتِبٌ', 'كَاتِبٌ bermakna orang yang menulis.'),
      question('Isim maf’ul dari كَتَبَ adalah...', ['مَكْتُوبٌ', 'كَاتِبٌ', 'يَكْتُبُ'], 'مَكْتُوبٌ', 'مَكْتُوبٌ bermakna sesuatu yang ditulis.'),
      question('Isim fa’il dari نَصَرَ adalah...', ['نَاصِرٌ', 'مَنْصُورٌ', 'نَصْرٌ'], 'نَاصِرٌ', 'نَاصِرٌ berarti penolong.'),
      question('Isim maf’ul dari فَتَحَ adalah...', ['مَفْتُوحٌ', 'فَاتِحٌ', 'فَتْحٌ'], 'مَفْتُوحٌ', 'مَفْتُوحٌ berarti sesuatu yang dibuka.'),
      question('Pola umum isim fa’il dari fi’il tsulatsi mujarrad adalah...', ['فَاعِلٌ', 'مَفْعُولٌ', 'فَعَّالَةٌ'], 'فَاعِلٌ', 'Contohnya كَتَبَ menjadi كَاتِبٌ.'),
      question('Pola umum isim maf’ul dari fi’il tsulatsi mujarrad adalah...', ['مَفْعُولٌ', 'فَاعِلٌ', 'فَعِيلٌ'], 'مَفْعُولٌ', 'Contohnya كَتَبَ menjadi مَكْتُوبٌ.'),
      question('Kata مَفْهُومٌ merupakan...', ['Isim maf’ul', 'Isim fa’il', 'Fi’il madhi'], 'Isim maf’ul', 'مَفْهُومٌ berarti sesuatu yang dipahami.'),
    ]),
    quiz('sho-06', 'Tashrif Lughawi', 'Hubungkan perubahan fi’il dengan dhamir pelakunya.', 'Menengah', [
      question('كَتَبْتُ berarti...', ['Saya telah menulis', 'Dia telah menulis', 'Mereka telah menulis'], 'Saya telah menulis', 'Akhiran تُ pada fi’il madhi menunjukkan dhamir أَنَا.'),
      question('كَتَبْنَا berarti...', ['Kami telah menulis', 'Kamu telah menulis', 'Dia perempuan telah menulis'], 'Kami telah menulis', 'Akhiran نَا menunjukkan dhamir نَحْنُ.'),
      question('كَتَبُوا berarti...', ['Mereka laki-laki telah menulis', 'Kalian perempuan telah menulis', 'Saya telah menulis'], 'Mereka laki-laki telah menulis', 'Akhiran وا menunjukkan jamak mudzakkar ghaib.'),
      question('تَكْتُبِينَ digunakan untuk dhamir...', ['أَنْتِ', 'أَنْتُمْ', 'هُوَ'], 'أَنْتِ', 'Bentuk تَكْتُبِينَ adalah mudhari’ untuk مخاطبة tunggal perempuan.'),
      question('يَكْتُبَانِ menunjukkan...', ['Dua orang laki-laki sedang menulis', 'Satu perempuan menulis', 'Banyak perempuan menulis'], 'Dua orang laki-laki sedang menulis', 'Akhiran انِ menunjukkan mutsanna pada bentuk mudhari’.'),
      question('نَكْتُبُ berarti...', ['Kami menulis', 'Dia menulis', 'Kamu menulis'], 'Kami menulis', 'Awalan نَ pada bentuk ini menunjukkan dhamir نَحْنُ.'),
      question('أَكْتُبُ berarti...', ['Saya menulis', 'Kamu menulis', 'Mereka menulis'], 'Saya menulis', 'Awalan أَ menunjukkan dhamir أَنَا.'),
    ]),
    quiz('sho-07', 'Fi’il Tsulatsi Mazid', 'Kenali huruf tambahan dan beberapa pola fi’il mazid.', 'Lanjutan', [
      question('Fi’il mazid adalah fi’il yang...', ['Memiliki huruf tambahan dari bentuk mujarrad', 'Selalu terdiri dari dua huruf', 'Tidak memiliki akar kata'], 'Memiliki huruf tambahan dari bentuk mujarrad', 'Mazid berarti ada tambahan huruf pada bentuk dasar.'),
      question('Kata أَكْرَمَ mengikuti pola...', ['أَفْعَلَ', 'فَاعَلَ', 'اِسْتَفْعَلَ'], 'أَفْعَلَ', 'أَكْرَمَ memiliki tambahan hamzah di awal sehingga mengikuti أَفْعَلَ.'),
      question('Kata عَلَّمَ mengikuti pola...', ['فَعَّلَ', 'أَفْعَلَ', 'اِنْفَعَلَ'], 'فَعَّلَ', 'Pola فَعَّلَ memiliki tasydid pada ‘ain fi’il.'),
      question('Kata قَاتَلَ mengikuti pola...', ['فَاعَلَ', 'فَعَّلَ', 'اِفْتَعَلَ'], 'فَاعَلَ', 'Pola فَاعَلَ memiliki alif setelah fa’ fi’il.'),
      question('Kata اِسْتَغْفَرَ mengikuti pola...', ['اِسْتَفْعَلَ', 'اِنْفَعَلَ', 'تَفَعَّلَ'], 'اِسْتَفْعَلَ', 'Pola اِسْتَفْعَلَ memiliki tambahan ا س ت di awal.'),
      question('Mudhari’ dari أَكْرَمَ adalah...', ['يُكْرِمُ', 'يَكْرُمُ', 'اُكْرِمْ'], 'يُكْرِمُ', 'أَكْرَمَ يُكْرِمُ adalah pasangan madhi-mudhari’ pada pola if’al.'),
      question('Masdar dari اِسْتَغْفَرَ adalah...', ['اِسْتِغْفَارٌ', 'غَافِرٌ', 'مَغْفُورٌ'], 'اِسْتِغْفَارٌ', 'Masdar pola اِسْتَفْعَلَ umumnya mengikuti اِسْتِفْعَالٌ.'),
    ]),
    quiz('sho-08', 'Fi’il Shahih dan Mu’tal', 'Kenali pembagian fi’il berdasarkan huruf asalnya.', 'Lanjutan', [
      question('Fi’il shahih adalah fi’il yang huruf asalnya...', ['Tidak mengandung huruf illat', 'Selalu diawali alif', 'Memiliki dua huruf illat'], 'Tidak mengandung huruf illat', 'Huruf illat utama adalah ا، و، ي.'),
      question('Huruf illat terdiri dari...', ['ا، و، ي', 'ب، ت، ث', 'س، ش، ص'], 'ا، و، ي', 'Alif, wawu, dan ya’ merupakan huruf illat.'),
      question('Fi’il مَدَّ termasuk contoh...', ['Mudha’af', 'Mitsal', 'Ajwaf'], 'Mudha’af', 'مَدَّ memiliki penggandaan huruf kedua dan ketiga.'),
      question('Fi’il وَعَدَ termasuk fi’il...', ['Mitsal', 'Ajwaf', 'Naqis'], 'Mitsal', 'Fi’il mitsal memiliki huruf illat pada fa’ fi’il.'),
      question('Fi’il قَالَ termasuk fi’il...', ['Ajwaf', 'Mitsal', 'Lafif mafruq'], 'Ajwaf', 'Fi’il ajwaf memiliki huruf illat pada ‘ain fi’il.'),
      question('Fi’il دَعَا termasuk fi’il...', ['Naqis', 'Mitsal', 'Mudha’af'], 'Naqis', 'Fi’il naqis memiliki huruf illat pada lam fi’il.'),
      question('Fi’il وَفَى termasuk contoh...', ['Lafif mafruq', 'Ajwaf', 'Mudha’af'], 'Lafif mafruq', 'Fi’il lafif mafruq memiliki dua huruf illat yang terpisah oleh huruf shahih.'),
    ]),
  ],
  kalimat: [
    builder('kal-01', 'Kalimat Nominal Sederhana', 'Susun mubtada dan khabar menjadi jumlah ismiyah.', 'Pemula', [
      sentence('Susun kalimat: Rumah itu besar.', 'Rumah itu besar.', ['كَبِيرٌ', 'الْبَيْتُ'], ['الْبَيْتُ', 'كَبِيرٌ'], 'الْبَيْتُ adalah mubtada dan كَبِيرٌ adalah khabar; keduanya marfu’.'),
      sentence('Susun kalimat: Ilmu itu bermanfaat.', 'Ilmu itu bermanfaat.', ['نَافِعٌ', 'الْعِلْمُ'], ['الْعِلْمُ', 'نَافِعٌ'], 'الْعِلْمُ menjadi mubtada dan نَافِعٌ menjadi khabar.'),
      sentence('Susun kalimat: Guru itu hadir.', 'Guru itu hadir.', ['حَاضِرٌ', 'الْمُعَلِّمُ'], ['الْمُعَلِّمُ', 'حَاضِرٌ'], 'الْمُعَلِّمُ adalah mubtada dan حَاضِرٌ adalah khabar.'),
      sentence('Susun kalimat: Masjid itu dekat.', 'Masjid itu dekat.', ['قَرِيبٌ', 'الْمَسْجِدُ'], ['الْمَسْجِدُ', 'قَرِيبٌ'], 'الْمَسْجِدُ adalah mubtada dan قَرِيبٌ adalah khabar.'),
      sentence('Susun kalimat: Fatimah adalah siswi.', 'Fatimah adalah siswi.', ['طَالِبَةٌ', 'فَاطِمَةُ'], ['فَاطِمَةُ', 'طَالِبَةٌ'], 'فَاطِمَةُ menjadi mubtada dan طَالِبَةٌ menjadi khabar.'),
    ]),
    builder('kal-02', 'Kalimat Verbal Sederhana', 'Susun fi’il, fa’il, dan maf’ul bih.', 'Pemula', [
      sentence('Susun kalimat: Ahmad membaca buku.', 'Ahmad membaca buku.', ['الْكِتَابَ', 'أَحْمَدُ', 'يَقْرَأُ'], ['يَقْرَأُ', 'أَحْمَدُ', 'الْكِتَابَ'], 'يَقْرَأُ adalah fi’il, أَحْمَدُ adalah fa’il, dan الْكِتَابَ adalah maf’ul bih.'),
      sentence('Susun kalimat: Ali membuka pintu.', 'Ali membuka pintu.', ['الْبَابَ', 'عَلِيٌّ', 'يَفْتَحُ'], ['يَفْتَحُ', 'عَلِيٌّ', 'الْبَابَ'], 'يَفْتَحُ adalah fi’il, عَلِيٌّ fa’il, dan الْبَابَ maf’ul bih.'),
      sentence('Susun kalimat: Anak itu minum air.', 'Anak itu minum air.', ['الْمَاءَ', 'الْوَلَدُ', 'يَشْرَبُ'], ['يَشْرَبُ', 'الْوَلَدُ', 'الْمَاءَ'], 'Fi’il يَشْرَبُ diikuti fa’il الْوَلَدُ dan objek الْمَاءَ.'),
      sentence('Susun kalimat: Fatimah menulis pelajaran.', 'Fatimah menulis pelajaran.', ['الدَّرْسَ', 'فَاطِمَةُ', 'تَكْتُبُ'], ['تَكْتُبُ', 'فَاطِمَةُ', 'الدَّرْسَ'], 'تَكْتُبُ adalah fi’il mudhari’, فَاطِمَةُ fa’il, dan الدَّرْسَ maf’ul bih.'),
      sentence('Susun kalimat: Siswa memahami pelajaran.', 'Siswa memahami pelajaran.', ['الدَّرْسَ', 'الطَّالِبُ', 'يَفْهَمُ'], ['يَفْهَمُ', 'الطَّالِبُ', 'الدَّرْسَ'], 'يَفْهَمُ adalah fi’il, الطَّالِبُ fa’il, dan الدَّرْسَ maf’ul bih.'),
    ]),
    builder('kal-03', 'Kata Sifat dan yang Disifati', 'Rangkai na’at dan man’ut dengan susunan yang sesuai.', 'Menengah', [
      sentence('Susun frasa: Buku baru.', 'Buku baru.', ['جَدِيدٌ', 'كِتَابٌ'], ['كِتَابٌ', 'جَدِيدٌ'], 'Na’at mengikuti man’ut dalam jenis, jumlah, ma’rifah-nakirah, dan i’rab.'),
      sentence('Susun frasa: Siswi rajin.', 'Siswi rajin.', ['مُجْتَهِدَةٌ', 'طَالِبَةٌ'], ['طَالِبَةٌ', 'مُجْتَهِدَةٌ'], 'طَالِبَةٌ adalah man’ut dan مُجْتَهِدَةٌ adalah na’at yang menyesuaikan bentuk feminin.'),
      sentence('Susun frasa: Masjid yang besar.', 'Masjid yang besar.', ['كَبِيرٌ', 'الْمَسْجِدُ'], ['الْمَسْجِدُ', 'كَبِيرٌ'], 'Na’at mengikuti man’ut; keduanya ma’rifah dan marfu’ dalam contoh ini.'),
      sentence('Susun frasa: Dua siswa yang rajin.', 'Dua siswa yang rajin.', ['مُجْتَهِدَانِ', 'طَالِبَانِ'], ['طَالِبَانِ', 'مُجْتَهِدَانِ'], 'Keduanya mutsanna mudzakkar dan marfu’ dengan alif.'),
      sentence('Susun frasa: Rumah yang indah.', 'Rumah yang indah.', ['جَمِيلٌ', 'بَيْتٌ'], ['بَيْتٌ', 'جَمِيلٌ'], 'بَيْتٌ adalah man’ut dan جَمِيلٌ adalah na’at.'),
    ]),
    builder('kal-04', 'Susunan Idhafah', 'Susun mudhaf dan mudhaf ilaih menjadi satu frasa.', 'Menengah', [
      sentence('Susun frasa: Buku siswa.', 'Buku siswa.', ['الطَّالِبِ', 'كِتَابُ'], ['كِتَابُ', 'الطَّالِبِ'], 'كِتَابُ adalah mudhaf dan الطَّالِبِ adalah mudhaf ilaih yang majrur.'),
      sentence('Susun frasa: Pintu rumah.', 'Pintu rumah.', ['الْبَيْتِ', 'بَابُ'], ['بَابُ', 'الْبَيْتِ'], 'بَابُ menjadi mudhaf dan الْبَيْتِ menjadi mudhaf ilaih.'),
      sentence('Susun frasa: Guru sekolah.', 'Guru sekolah.', ['الْمَدْرَسَةِ', 'مُعَلِّمُ'], ['مُعَلِّمُ', 'الْمَدْرَسَةِ'], 'مُعَلِّمُ adalah mudhaf dan الْمَدْرَسَةِ mudhaf ilaih.'),
      sentence('Susun frasa: Kunci mobil.', 'Kunci mobil.', ['السَّيَّارَةِ', 'مِفْتَاحُ'], ['مِفْتَاحُ', 'السَّيَّارَةِ'], 'مِفْتَاحُ menjadi mudhaf; السَّيَّارَةِ menjadi mudhaf ilaih.'),
      sentence('Susun frasa: Nama guru.', 'Nama guru.', ['الْمُعَلِّمِ', 'اِسْمُ'], ['اِسْمُ', 'الْمُعَلِّمِ'], 'اِسْمُ adalah mudhaf dan الْمُعَلِّمِ adalah mudhaf ilaih.'),
    ]),
    builder('kal-05', 'Frasa Huruf Jar', 'Rangkai huruf jar dengan isim majrur.', 'Menengah', [
      sentence('Susun frasa: Di dalam kelas.', 'Di dalam kelas.', ['الْفَصْلِ', 'فِي'], ['فِي', 'الْفَصْلِ'], 'فِي adalah huruf jar dan الْفَصْلِ adalah isim majrur.'),
      sentence('Susun frasa: Dari rumah.', 'Dari rumah.', ['الْبَيْتِ', 'مِنْ'], ['مِنْ', 'الْبَيْتِ'], 'مِنْ adalah huruf jar; الْبَيْتِ menjadi majrur.'),
      sentence('Susun frasa: Ke masjid.', 'Ke masjid.', ['الْمَسْجِدِ', 'إِلَى'], ['إِلَى', 'الْمَسْجِدِ'], 'إِلَى merupakan huruf jar dan الْمَسْجِدِ isim majrur.'),
      sentence('Susun frasa: Dengan pena.', 'Dengan pena.', ['الْقَلَمِ', 'بِـ'], ['بِـ', 'الْقَلَمِ'], 'بِـ adalah huruf jar dan الْقَلَمِ menjadi majrur.'),
      sentence('Susun frasa: Di atas meja.', 'Di atas meja.', ['الْمَائِدَةِ', 'عَلَى'], ['عَلَى', 'الْمَائِدَةِ'], 'عَلَى adalah huruf jar dan الْمَائِدَةِ adalah isim majrur.'),
    ]),
    builder('kal-06', 'Kalimat dengan Kata Tunjuk', 'Gunakan isim isyarah untuk menunjuk benda atau orang.', 'Pemula', [
      sentence('Susun kalimat: Ini sebuah buku.', 'Ini sebuah buku.', ['كِتَابٌ', 'هٰذَا'], ['هٰذَا', 'كِتَابٌ'], 'هٰذَا adalah isim isyarah untuk mudzakkar dekat dan menjadi mubtada.'),
      sentence('Susun kalimat: Ini sebuah sekolah.', 'Ini sebuah sekolah.', ['مَدْرَسَةٌ', 'هٰذِهِ'], ['هٰذِهِ', 'مَدْرَسَةٌ'], 'هٰذِهِ digunakan untuk isim muannats dekat.'),
      sentence('Susun kalimat: Itu seorang guru.', 'Itu seorang guru.', ['مُعَلِّمٌ', 'ذٰلِكَ'], ['ذٰلِكَ', 'مُعَلِّمٌ'], 'ذٰلِكَ adalah isim isyarah untuk mudzakkar jauh.'),
      sentence('Susun kalimat: Itu sebuah mobil.', 'Itu sebuah mobil.', ['سَيَّارَةٌ', 'تِلْكَ'], ['تِلْكَ', 'سَيَّارَةٌ'], 'تِلْكَ digunakan untuk isim muannats jauh.'),
      sentence('Susun kalimat: Ini dua siswa.', 'Ini dua siswa.', ['طَالِبَانِ', 'هٰذَانِ'], ['هٰذَانِ', 'طَالِبَانِ'], 'هٰذَانِ adalah isim isyarah mutsanna mudzakkar dalam keadaan rafa’.'),
    ]),
    builder('kal-07', 'Kalimat dengan Dhamir', 'Latih penggunaan kata ganti dalam kalimat sederhana.', 'Menengah', [
      sentence('Susun kalimat: Saya seorang siswa.', 'Saya seorang siswa.', ['طَالِبٌ', 'أَنَا'], ['أَنَا', 'طَالِبٌ'], 'أَنَا adalah dhamir orang pertama tunggal.'),
      sentence('Susun kalimat: Dia (laki-laki) seorang guru.', 'Dia seorang guru.', ['مُعَلِّمٌ', 'هُوَ'], ['هُوَ', 'مُعَلِّمٌ'], 'هُوَ adalah dhamir orang ketiga tunggal mudzakkar.'),
      sentence('Susun kalimat: Dia (perempuan) rajin.', 'Dia rajin.', ['مُجْتَهِدَةٌ', 'هِيَ'], ['هِيَ', 'مُجْتَهِدَةٌ'], 'هِيَ adalah dhamir orang ketiga tunggal muannats.'),
      sentence('Susun kalimat: Kami muslim.', 'Kami muslim.', ['مُسْلِمُونَ', 'نَحْنُ'], ['نَحْنُ', 'مُسْلِمُونَ'], 'نَحْنُ adalah dhamir orang pertama jamak.'),
      sentence('Susun kalimat: Kamu (perempuan) siswi.', 'Kamu siswi.', ['طَالِبَةٌ', 'أَنْتِ'], ['أَنْتِ', 'طَالِبَةٌ'], 'أَنْتِ adalah dhamir orang kedua tunggal muannats.'),
    ]),
    builder('kal-08', 'Kalimat dengan Keterangan Tempat', 'Susun kalimat dengan zharaf makan sederhana.', 'Menengah', [
      sentence('Susun kalimat: Buku itu di atas meja.', 'Buku itu di atas meja.', ['الْمَائِدَةِ', 'عَلَى', 'الْكِتَابُ'], ['الْكِتَابُ', 'عَلَى', 'الْمَائِدَةِ'], 'الْكِتَابُ adalah mubtada dan عَلَى الْمَائِدَةِ merupakan syibhul jumlah sebagai khabar.'),
      sentence('Susun kalimat: Siswa di dalam kelas.', 'Siswa di dalam kelas.', ['الْفَصْلِ', 'فِي', 'الطَّالِبُ'], ['الطَّالِبُ', 'فِي', 'الْفَصْلِ'], 'الطَّالِبُ mubtada; فِي الْفَصْلِ menjadi khabar berupa jar-majrur.'),
      sentence('Susun kalimat: Kucing di bawah kursi.', 'Kucing di bawah kursi.', ['الْكُرْسِيِّ', 'تَحْتَ', 'الْقِطُّ'], ['الْقِطُّ', 'تَحْتَ', 'الْكُرْسِيِّ'], 'الْقِطُّ mubtada dan تَحْتَ الْكُرْسِيِّ menjadi keterangan tempat.'),
      sentence('Susun kalimat: Guru di depan sekolah.', 'Guru di depan sekolah.', ['الْمَدْرَسَةِ', 'أَمَامَ', 'الْمُعَلِّمُ'], ['الْمُعَلِّمُ', 'أَمَامَ', 'الْمَدْرَسَةِ'], 'الْمُعَلِّمُ mubtada dan أَمَامَ الْمَدْرَسَةِ adalah keterangan tempat.'),
      sentence('Susun kalimat: Masjid dekat rumah.', 'Masjid dekat rumah.', ['الْبَيْتِ', 'قَرِيبٌ مِنَ', 'الْمَسْجِدُ'], ['الْمَسْجِدُ', 'قَرِيبٌ مِنَ', 'الْبَيْتِ'], 'الْمَسْجِدُ mubtada dan قَرِيبٌ مِنَ الْبَيْتِ menjadi khabar.'),
    ]),
    builder('kal-09', 'Kalimat Negatif Sederhana', 'Kenali penggunaan لا dan مَا dalam contoh dasar.', 'Lanjutan', [
      sentence('Susun kalimat: Saya tidak tahu.', 'Saya tidak tahu.', ['أَعْلَمُ', 'لَا', 'أَنَا'], ['أَنَا', 'لَا', 'أَعْلَمُ'], 'أَنَا adalah subjek dhamir, لَا menafikan, dan أَعْلَمُ adalah fi’il mudhari’.'),
      sentence('Susun kalimat: Dia tidak pergi.', 'Dia tidak pergi.', ['يَذْهَبُ', 'لَا', 'هُوَ'], ['هُوَ', 'لَا', 'يَذْهَبُ'], 'لَا النَّافِيَةُ menafikan fi’il mudhari’ tanpa menjazmkannya.'),
      sentence('Susun kalimat: Siswa tidak hadir.', 'Siswa tidak hadir.', ['حَاضِرًا', 'لَيْسَ', 'الطَّالِبُ'], ['لَيْسَ', 'الطَّالِبُ', 'حَاضِرًا'], 'لَيْسَ termasuk saudara kana; isimnya marfu’ dan khabarnya manshub.'),
      sentence('Susun kalimat: Saya belum membaca.', 'Saya belum membaca.', ['أَقْرَأْ', 'لَمْ', 'أَنَا'], ['أَنَا', 'لَمْ', 'أَقْرَأْ'], 'لَمْ menjazmkan fi’il mudhari’ dan mengalihkan makna ke masa lampau.'),
      sentence('Susun kalimat: Jangan kamu lalai!', 'Jangan kamu lalai!', ['تَغْفُلْ', 'لَا', 'أَنْتَ'], ['لَا', 'تَغْفُلْ', 'أَنْتَ'], 'لَا النَّاهِيَةُ digunakan untuk larangan dan menjazmkan fi’il mudhari’.'),
    ]),
    builder('kal-10', 'Kalimat dan Keterangan Waktu', 'Rangkai kalimat dengan keterangan waktu sederhana.', 'Menengah', [
      sentence('Susun kalimat: Saya belajar pada pagi hari.', 'Saya belajar pada pagi hari.', ['صَبَاحًا', 'أَدْرُسُ', 'أَنَا'], ['أَنَا', 'أَدْرُسُ', 'صَبَاحًا'], 'أَنَا adalah subjek, أَدْرُسُ fi’il mudhari’, dan صَبَاحًا keterangan waktu.'),
      sentence('Susun kalimat: Ahmad pergi ke sekolah hari ini.', 'Ahmad pergi ke sekolah hari ini.', ['الْمَدْرَسَةِ', 'إِلَى', 'الْيَوْمَ', 'أَحْمَدُ', 'يَذْهَبُ'], ['يَذْهَبُ', 'أَحْمَدُ', 'إِلَى', 'الْمَدْرَسَةِ', 'الْيَوْمَ'], 'Fi’il diikuti fa’il, jar-majrur sebagai tujuan, dan keterangan waktu.'),
      sentence('Susun kalimat: Kami membaca setiap hari.', 'Kami membaca setiap hari.', ['كُلَّ يَوْمٍ', 'نَقْرَأُ', 'نَحْنُ'], ['نَحْنُ', 'نَقْرَأُ', 'كُلَّ يَوْمٍ'], 'نَحْنُ adalah dhamir, نَقْرَأُ fi’il, dan كُلَّ يَوْمٍ keterangan waktu.'),
      sentence('Susun kalimat: Anak-anak bermain pada sore hari.', 'Anak-anak bermain pada sore hari.', ['مَسَاءً', 'يَلْعَبُ', 'الْأَوْلَادُ'], ['يَلْعَبُ', 'الْأَوْلَادُ', 'مَسَاءً'], 'يَلْعَبُ adalah fi’il, الْأَوْلَادُ fa’il, dan مَسَاءً keterangan waktu.'),
      sentence('Susun kalimat: Ibu memasak di dapur.', 'Ibu memasak di dapur.', ['فِي الْمَطْبَخِ', 'تَطْبُخُ', 'الْأُمُّ'], ['تَطْبُخُ', 'الْأُمُّ', 'فِي الْمَطْبَخِ'], 'Fi’il تَطْبُخُ diikuti fa’il الْأُمُّ dan keterangan tempat فِي الْمَطْبَخِ.'),
    ]),
  ],
}

export function getExerciseCount(lesson: Lesson): number {
  if (lesson.mode === 'matching') return lesson.pairs?.length ?? 0
  if (lesson.mode === 'builder') return lesson.sentences?.length ?? 0
  return lesson.questions?.length ?? 0
}

export const totalExerciseCount = (Object.values(lessons).flat()).reduce((sum, lesson) => sum + getExerciseCount(lesson), 0)
