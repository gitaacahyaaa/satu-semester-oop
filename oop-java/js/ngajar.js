// ============================================================
// MODE NGAJAR – simulasi jadi dosen.
// Tiap pertemuan = beberapa langkah. Tiap langkah berisi:
//   j = judul langkah
//   b = gambar di papan tulis (daftar elemen, digambar berurutan)
//   k = kata kunci yang ditulis di papan
//   u = skrip yang diucapkan (singkat)
// Elemen gambar:
//   ['B', x, y, w, h, judul, [baris...], putus-putus?]   kotak
//   ['A', x1, y1, x2, y2, label, putus-putus?]            panah
//   ['T', x, y, teks, ukuran, 'a'(aksen kuning)]          tulisan
// Kanvas papan: 600 x 300.
// ============================================================

const B = (x, y, w, h, t, l = [], d) => ['B', x, y, w, h, t, l, d];
const A = (x1, y1, x2, y2, l = '', d) => ['A', x1, y1, x2, y2, l, d];
const T = (x, y, t, s = 15, a) => ['T', x, y, t, s, a];

const NG = [
  { // 01
    s: [
      { j: 'Class vs Object',
        b: [T(300, 26, 'CLASS = cetakan, OBJECT = hasil cetak', 16, 'a'),
          B(30, 50, 190, 120, 'Mahasiswa', ['nama', 'nim', 'sapa()']),
          A(220, 110, 330, 110, 'new'),
          B(335, 50, 150, 56, 'obj1', ['nama = Budi']),
          B(335, 118, 150, 56, 'obj2', ['nama = Ani']),
          T(300, 225, '1 class → banyak object', 15)],
        k: ['Class = cetakan', 'Object = hasil cetak', 'new = bikin object'],
        u: 'Bayangkan cetakan kue. Cetakannya cuma satu, tapi kue yang dihasilkan bisa banyak. Di Java, cetakannya kita sebut class, kuenya object. Cara mencetaknya pakai kata new.' },
      { j: 'Atribut dan method',
        b: [B(160, 30, 280, 130, 'Mobil', ['ATRIBUT (data): warna, kecepatan', 'METHOD (aksi): jalan(), rem()']),
          T(300, 215, 'Atribut = kata benda · Method = kata kerja', 15, 'a')],
        k: ['Atribut = data / ciri', 'Method = aksi / perilaku'],
        u: 'Setiap benda punya ciri dan bisa melakukan sesuatu. Mobil punya warna (itu atribut), dan bisa jalan (itu method).' }],
    q: ['Bedanya class dan object apa sih?', 'Class itu rancangan, belum ada isinya. Object itu wujud nyata dari rancangan tadi, dengan isi data sendiri.'] },
  { // 02
    s: [
      { j: 'Tipe data',
        b: [B(30, 60, 150, 80, 'int', ['bilangan bulat', '75']),
          B(225, 60, 150, 80, 'double', ['desimal', '80.5']),
          B(420, 60, 150, 80, 'String', ['teks', '"Budi"']),
          T(300, 200, 'Tipe data = jenis isi kotak variabel', 15, 'a')],
        k: ['Variabel = kotak berlabel', 'int / double / String'],
        u: 'Variabel itu kotak untuk menyimpan data. Tiap kotak ada jenis isinya: kotak angka bulat nggak boleh diisi teks.' },
      { j: 'Percabangan if-else',
        b: [B(200, 20, 200, 50, 'nilai >= 70 ?'),
          A(250, 70, 130, 150, 'ya'), A(350, 70, 470, 150, 'tidak'),
          B(60, 150, 140, 50, 'Lulus'), B(400, 150, 140, 50, 'Remedial'),
          T(300, 260, 'if (kondisi) { ... } else { ... }', 14, 'a')],
        k: ['if = cek kondisi', 'else = kalau tidak'],
        u: 'Program bisa memilih jalan. Kita cek kondisinya. Kalau benar, jalan ke kiri. Kalau salah, jalan ke kanan.' }],
    q: ['Kenapa pakai == bukan = di if?', '= itu mengisi nilai (assignment). == itu membandingkan dua nilai.'] },
  { // 03
    s: [
      { j: 'Array dan indeks',
        b: [...[80, 70, 90, 60, 75].flatMap((v, i) => [B(60 + i * 90, 60, 80, 50, String(v)), T(100 + i * 90, 135, '[' + i + ']', 14, 'a')]),
          T(300, 200, 'n.length = 5 · indeks 0 sampai 4', 15)],
        k: ['Array = rak berlaci', 'Indeks mulai dari 0', 'length = jumlah laci'],
        u: 'Array itu deretan kotak bernomor. Nomornya, yang kita sebut indeks, mulai dari nol, bukan satu. Jadi lima isi berarti indeks 0 sampai 4.' },
      { j: 'Perulangan untuk total',
        b: [B(30, 40, 140, 50, 'i = 0'), A(170, 65, 230, 65),
          B(230, 40, 150, 50, 'i < length ?'), A(380, 65, 440, 65, 'ya'),
          B(440, 40, 130, 50, 'total += n[i]'), A(505, 90, 505, 140),
          B(440, 140, 130, 50, 'i++'), A(440, 165, 305, 165), A(305, 165, 305, 92, 'ulang'),
          T(300, 240, 'for / while: ulangi selama kondisi benar', 15, 'a')],
        k: ['for = ulang terhitung', 'total += n[i]', 'rata-rata = total / length'],
        u: 'Loop itu seperti menyusuri laci satu per satu. Mulai dari nol, cek masih ada laci atau tidak, tambahkan isinya ke total, lalu pindah ke laci berikutnya.' }],
    q: ['Kenapa i <= n.length bikin error?', 'Karena indeks terakhir adalah length-1. Kalau sampai length, itu laci yang tidak ada, hasilnya ArrayIndexOutOfBoundsException.'] },
  { // 04
    s: [
      { j: 'Satu class, banyak object',
        b: [B(20, 40, 170, 100, 'Mobil (class)', ['warna']),
          A(190, 73, 260, 73, 'new'), A(190, 143, 260, 143, 'new'),
          B(260, 45, 150, 56, 'object a', ['warna = Merah']),
          B(260, 115, 150, 56, 'object b', ['warna = Biru']),
          T(300, 230, 'Isi object tidak saling ganggu', 15, 'a')],
        k: ['Tiap object punya data sendiri'],
        u: 'Dari satu class Mobil, kita bikin dua object. Mobil pertama merah, mobil kedua biru. Mengubah warna yang satu tidak memengaruhi yang lain.' },
      { j: 'Membaca satu baris pembuatan object',
        b: [T(300, 60, 'Mobil a = new Mobil();', 22),
          A(200, 72, 130, 125), T(130, 142, 'tipe class', 13),
          A(243, 72, 243, 160), T(243, 177, 'nama variabel', 13),
          A(340, 72, 440, 125), T(440, 142, 'bikin object', 13, 'a')],
        k: ['Tipe  nama = new Tipe();'],
        u: 'Satu baris ini punya tiga bagian: tipe class, nama variabel untuk memegang object, dan new yang benar-benar membuat objectnya.' }],
    q: ['Apa bedanya Mobil a; dengan Mobil a = new Mobil();?', 'Yang pertama hanya menyiapkan variabel, belum ada object. Yang kedua membuat object dan menghubungkannya ke a.'] },
  { // 05
    s: [
      { j: 'Method = mesin',
        b: [B(20, 90, 140, 60, 'argumen', ['2 , 3']), A(160, 120, 220, 120),
          B(220, 70, 160, 100, 'tambah(a, b)', ['int c = a + b;']), A(380, 120, 440, 120),
          B(440, 90, 140, 60, 'return', ['5']),
          T(300, 230, 'masuk: parameter · keluar: return', 15, 'a')],
        k: ['Parameter = wadah input', 'Argumen = nilai yang dikirim', 'return = hasil'],
        u: 'Method itu mesin. Kita masukkan bahan, itu argumen. Di dalam mesin, bahan ditampung sebagai parameter. Lalu mesin mengeluarkan hasil lewat return.' },
      { j: 'Reference object',
        b: [B(30, 40, 100, 40, 'k'), B(30, 120, 100, 40, 'k2'),
          A(130, 60, 260, 110), A(130, 140, 260, 110),
          B(260, 80, 170, 70, 'object Kalkulator', ['(cuma satu)']),
          T(300, 215, 'k2 = k → salin alamat, bukan object baru', 15, 'a')],
        k: ['Variabel object = penunjuk', 'k2 = k → satu object, dua nama'],
        u: 'Variabel object itu bukan object-nya, tapi penunjuk ke object. Jadi kalau k2 diisi k, keduanya menunjuk object yang sama.' }],
    q: ['Kalau lewat k2 saya ubah data, apakah k ikut berubah?', 'Ya, karena keduanya menunjuk object yang sama.'] },
  { // 06
    s: [
      { j: 'Constructor',
        b: [T(300, 30, 'new Siswa("01", "A")', 18),
          A(300, 45, 300, 85, '1. memori disiapkan'),
          B(200, 90, 200, 50, 'Constructor jalan'),
          A(300, 140, 300, 180, '2. isi nim & nama'),
          B(220, 185, 160, 56, 'object siap', ['nim=01, nama=A']),
          T(300, 275, 'Constructor = proses registrasi saat object lahir', 14, 'a')],
        k: ['Constructor = nama sama dengan class', 'this = object ini sendiri'],
        u: 'Constructor itu seperti registrasi. Begitu object lahir, data awalnya langsung diisi. this artinya object yang sedang dibuat ini.' },
      { j: 'Static dan final',
        b: [B(200, 20, 200, 70, 'class Siswa', ['static jumlah = 2']),
          A(250, 90, 130, 150), A(350, 90, 470, 150),
          B(60, 150, 140, 56, 'object A', ['nama = A']), B(400, 150, 140, 56, 'object B', ['nama = B']),
          T(300, 250, 'static = milik class, dipakai bersama · final = tidak boleh diubah', 14, 'a')],
        k: ['static = milik class', 'final = konstan'],
        u: 'Atribut biasa dimiliki tiap object. Atribut static dimiliki class dan dipakai bersama, cocok untuk penghitung. Kalau final, nilainya terkunci setelah diisi.' }],
    q: ['Kenapa static method tidak bisa memakai atribut biasa?', 'Static method dipanggil lewat class tanpa object, jadi belum ada object yang datanya dipakai.'] },
  { // 07
    s: [
      { j: 'Private dan public',
        b: [B(210, 30, 200, 120, 'Rekening', ['private saldo', 'public setor()', 'public getSaldo()']),
          B(20, 60, 100, 50, 'main'),
          A(120, 70, 210, 70, 'setor()'),
          T(160, 135, '✗ rek.saldo = -9', 13, 'a'),
          T(300, 215, 'private = dikunci · public = pintu resmi', 15)],
        k: ['private = hanya dalam class', 'public = bisa diakses luar'],
        u: 'Saldo rekening tidak boleh diutak-atik sembarangan. Jadi dikunci pakai private. Orang luar hanya bisa lewat method resmi yang kita sediakan.' },
      { j: 'Validasi di setter',
        b: [B(200, 20, 200, 50, 'jumlah > 0 ?'),
          A(250, 70, 130, 140, 'ya'), A(350, 70, 470, 140, 'tidak'),
          B(50, 140, 170, 50, 'saldo += jumlah'), B(390, 140, 170, 50, 'abaikan / tolak'),
          T(300, 240, 'Setter = penjaga pintu: cek dulu sebelum mengubah data', 14, 'a')],
        k: ['Getter = baca', 'Setter = ubah + validasi'],
        u: 'Method setter itu penjaga pintu. Sebelum mengubah saldo, dia cek dulu apakah nilainya masuk akal.' }],
    q: ['Kenapa tidak dibuat public saja biar simpel?', 'Karena siapa pun bisa mengisi nilai tidak valid, misalnya saldo negatif. Dengan private, perubahan harus lewat method yang bisa mengecek.'] },
  { // 08
    s: [
      { j: 'Peta materi 01–07',
        b: [...['Class', 'Constructor', 'Method', 'Static/Final', 'Encapsulation'].flatMap((l, i) => [B(15 + i * 115, 70, 100, 40, l), ...(i < 4 ? [A(115 + i * 115, 90, 130 + i * 115, 90)] : [])]),
          T(300, 170, 'Satu class lengkap = gabungan kelimanya', 15, 'a')],
        k: ['Class → Constructor → Method → Static → Encapsulation'],
        u: 'Semua materi tadi nyambung dalam satu class. Class jadi cetakan, constructor mengisi data awal, method melakukan aksi, static dan final mengatur kepemilikan, encapsulation menjaga datanya.' },
      { j: 'Menelusuri output',
        b: [T(300, 50, 'int x = 5;', 18),
          T(300, 100, 'x++  → pakai 5, lalu x jadi 6', 15),
          T(300, 140, '++x  → x jadi 7, lalu pakai 7', 15),
          T(300, 200, 'hasil = 5 + 7 = 12', 20, 'a')],
        k: ['Tulis nilai variabel tiap baris', 'x++ : pakai dulu · ++x : tambah dulu'],
        u: 'Untuk menebak output, jangan dikira-kira. Tulis nilai variabel baris demi baris, seperti menjalankan komputer di kertas.' }],
    q: ['Cara cepat latihan soal UTS?', 'Kerjakan trace manual dulu baru cek jawabannya, lalu ulangi soal yang salah.'] },
  { // 09
    s: [
      { j: 'Association',
        b: [B(60, 40, 140, 45, 'Dosen'), A(200, 62, 400, 62, 'mengajar'), B(400, 40, 140, 45, 'Mahasiswa'),
          T(300, 120, 'Association = hubungan biasa (saling kenal)', 14, 'a'),
          B(60, 160, 140, 45, 'Jurusan'), A(200, 182, 400, 182, 'punya (has-a)'), B(400, 160, 140, 45, 'Dosen'),
          T(300, 240, 'Aggregation = punya, anggota boleh hidup sendiri', 14, 'a')],
        k: ['has-a = punya', 'Association = kenal', 'Aggregation = punya, tapi mandiri'],
        u: 'Object bisa berhubungan dengan object lain. Kalau sekadar kenal atau memakai, itu association. Kalau satu object punya yang lain, itu has-a.' },
      { j: 'Aggregation: Dosen dan MataKuliah',
        b: [B(40, 80, 170, 70, 'Dosen', ['MataKuliah mk']), A(210, 115, 390, 115, 'has-a'), B(390, 80, 170, 70, 'MataKuliah', ['nama = OOP']),
          T(300, 200, 'Dosen berganti, mata kuliah tetap ada', 15, 'a')],
        k: ['MataKuliah dibuat di luar, dikirim ke Dosen'],
        u: 'MataKuliah dibuat sendiri di luar, lalu dikirim ke Dosen lewat constructor. Kalau dosen dihapus, mata kuliah tetap hidup.' }],
    q: ['has-a sama is-a, bedanya apa?', 'has-a artinya punya (Dosen punya MataKuliah). is-a artinya jenis dari (Kucing adalah Hewan), dipakai di inheritance.'] },
  { // 10
    s: [
      { j: 'Composition',
        b: [B(60, 40, 320, 170, 'Rumah'),
          B(90, 90, 110, 60, 'Ruang', ['Kamar']), B(230, 90, 110, 60, 'Ruang', ['Dapur']),
          T(480, 100, 'Rumah dibongkar', 14), T(480, 125, '→ ruang hilang ✗', 14, 'a'),
          T(300, 255, 'Part dibuat di dalam, ikut mati bersama whole', 14, 'a')],
        k: ['Composition = kepemilikan kuat', 'Part dibuat di dalam constructor whole'],
        u: 'Ruangan tidak bisa berdiri tanpa rumah. Rumah dibuat, ruangannya dibuat di dalamnya. Rumah dihancurkan, ruangannya ikut hilang.' },
      { j: 'Tiga hubungan dibandingkan',
        b: [B(20, 40, 170, 110, 'Association', ['saling kenal', 'tanpa kepemilikan']),
          B(215, 40, 170, 110, 'Aggregation', ['punya', 'bagian boleh mandiri']),
          B(410, 40, 170, 110, 'Composition', ['punya kuat', 'bagian ikut hilang']),
          T(300, 200, 'Makin ke kanan, hubungan makin erat', 15, 'a')],
        k: ['Tanya: kalau induk hilang, bagian ikut hilang?'],
        u: 'Cara membedakan: tanya apa yang terjadi pada bagiannya kalau pemiliknya hilang. Tetap hidup berarti aggregation, ikut hilang berarti composition.' }],
    q: ['Di kode, bagaimana mengenali composition?', 'Object bagian dibuat dengan new di dalam constructor class pemilik, bukan dikirim dari luar.'] },
  { // 11
    s: [
      { j: 'Inheritance dan is-a',
        b: [B(210, 30, 180, 60, 'Hewan', ['makan()']),
          B(60, 170, 180, 60, 'Kucing', ['meong()']), B(360, 170, 180, 60, 'Anjing', ['gonggong()']),
          A(150, 170, 270, 92, 'is-a'), A(450, 170, 330, 92, 'is-a'),
          T(300, 270, 'Kucing IS-A Hewan → class Kucing extends Hewan', 14, 'a')],
        k: ['extends = mewarisi', 'Superclass → Subclass', 'is-a = adalah jenis'],
        u: 'Kucing itu hewan, anjing juga hewan. Ciri umum, seperti makan, kita tulis sekali di Hewan. Kucing dan Anjing otomatis mewarisinya.' },
      { j: 'Warisan dan super',
        b: [B(150, 30, 300, 130, 'Kucing', ['(warisan) makan()', '(milik sendiri) meong()', 'super.makan() → panggil milik induk']),
          T(300, 220, 'extends = mewarisi · super = memanggil induk', 15, 'a')],
        k: ['Warisan = tidak perlu tulis ulang', 'super = akses induk'],
        u: 'Kucing otomatis punya makan() dari induk, ditambah method miliknya sendiri. Kalau mau memanggil versi induk secara eksplisit, pakai super.' }],
    q: ['Kapan sebaiknya tidak pakai inheritance?', 'Kalau hubungannya bukan is-a. Mobil punya Mesin itu has-a, bukan Mobil extends Mesin.'] },
  { // 12
    s: [
      { j: 'Overriding',
        b: [B(30, 40, 230, 90, 'Hewan', ['suara() { "..." }']),
          B(340, 40, 230, 90, 'Kucing', ['@Override', 'suara() { "Meong" }']),
          A(340, 85, 260, 85, 'extends'),
          T(300, 190, 'Nama & parameter sama, isi diganti → overriding', 15, 'a')],
        k: ['Overriding = ganti isi method warisan', '@Override'],
        u: 'Anak mewarisi method dari induk, lalu mengubah isinya supaya sesuai dirinya. Anotasi @Override membantu kompiler mengecek kalau kita salah tulis.' },
      { j: 'Urutan constructor',
        b: [T(300, 40, 'new Kucing()', 20),
          B(220, 70, 160, 40, '1. Hewan()'), A(300, 110, 300, 140), B(220, 140, 160, 40, '2. Kucing()'),
          T(300, 230, 'Induk dibangun dulu, baru anak', 15, 'a'),
          T(300, 265, 'protected: bisa diakses subclass', 13)],
        k: ['Induk dulu, anak kemudian', 'protected = untuk subclass'],
        u: 'Anak tidak bisa berdiri tanpa induk, jadi constructor induk selalu jalan lebih dulu.' }],
    q: ['Apa gunanya @Override kalau tanpa itu tetap jalan?', 'Kompiler akan error jika method tersebut ternyata tidak meng-override apa pun, misalnya salah ketik nama.'] },
  { // 13
    s: [
      { j: 'Overloading',
        b: [B(20, 50, 260, 60, 'tambah(int a, int b)'), B(320, 50, 260, 60, 'tambah(double a, double b)'),
          T(300, 160, 'Nama sama, parameter beda → overloading', 16, 'a'),
          T(300, 200, 'Dipilih saat kompilasi, dari argumen', 14)],
        k: ['Overloading = nama sama, parameter beda'],
        u: 'Satu nama method boleh dipakai berkali-kali selama daftar parameternya berbeda. Java memilih yang cocok dari argumen yang kita kirim.' },
      { j: 'Polymorphism dan dynamic dispatch',
        b: [T(300, 30, 'Hewan h = new Kucing();', 20),
          B(60, 70, 170, 56, 'h', ['tipe reference: Hewan']), A(230, 98, 330, 98),
          B(330, 70, 210, 56, 'object aktual', ['Kucing']),
          T(300, 175, 'h.suara() → yang jalan: Kucing.suara()', 17, 'a'),
          T(300, 215, 'Dipilih saat runtime, dari OBJEK', 14)],
        k: ['Reference: Hewan', 'Object: Kucing', 'Yang jalan = method object'],
        u: 'Variabelnya bertipe Hewan, tapi isinya object Kucing. Saat dipanggil, Java melihat object aslinya, jadi yang jalan suara milik Kucing.' }],
    q: ['Overloading dan overriding beda di mana?', 'Overloading: nama sama, parameter beda, dalam satu class. Overriding: nama dan parameter sama, di subclass, mengganti isi.'] },
  { // 14
    s: [
      { j: 'Abstract class',
        b: [B(190, 20, 220, 80, 'BangunDatar', ['abstract luas();'], 1),
          B(60, 160, 180, 70, 'Persegi', ['luas() { s*s }']), B(360, 160, 180, 70, 'Lingkaran', ['luas() { π*r*r }']),
          A(150, 160, 250, 100, 'extends'), A(450, 160, 350, 100, 'extends'),
          T(480, 50, 'new BangunDatar() ✗', 14, 'a'),
          T(300, 270, 'Abstract = setengah jadi; subclass wajib melengkapi', 14)],
        k: ['abstract class: tidak bisa di-new', 'abstract method: tanpa isi'],
        u: 'BangunDatar itu cuma konsep, kita tidak bisa menggambar bangun datar yang bentuknya tidak jelas. Jadi dia abstract. Persegi dan Lingkaran yang wajib mengisi cara menghitung luas.' },
      { j: 'Class biasa vs abstract',
        b: [B(40, 40, 240, 130, 'Class biasa', ['bisa di-new', 'semua method ada isi']),
          B(320, 40, 240, 130, 'Abstract class', ['tidak bisa di-new', 'boleh ada method kosong']),
          T(300, 220, 'Pakai abstract bila induk hanya konsep', 15, 'a')],
        k: ['Subclass konkret wajib implement semua abstract method'],
        u: 'Kalau induknya masih konsep dan belum tahu cara kerjanya, jadikan abstract supaya anak-anaknya dipaksa melengkapi.' }],
    q: ['Apa jadinya kalau subclass lupa implement abstract method?', 'Error kompilasi, kecuali subclass itu juga dijadikan abstract.'] },
  { // 15
    s: [
      { j: 'Interface sebagai kontrak',
        b: [B(210, 20, 180, 56, '«interface» Bayar', ['bayar()'], 1),
          B(60, 160, 180, 56, 'Tunai', ['bayar() {...}']), B(360, 160, 180, 56, 'Transfer', ['bayar() {...}']),
          A(150, 160, 250, 76, 'implements', 1), A(450, 160, 350, 76, 'implements', 1),
          T(300, 260, 'Interface = kontrak: wajib punya method bayar()', 14, 'a')],
        k: ['interface = kontrak', 'implements = menyanggupi kontrak'],
        u: 'Interface itu kontrak. Siapa pun yang mau jadi Bayar wajib punya method bayar(), cara kerjanya bebas.' },
      { j: 'Interface vs abstract class',
        b: [B(30, 40, 260, 130, 'Abstract class', ['is-a, boleh punya atribut', 'extends hanya satu']),
          B(310, 40, 260, 130, 'Interface', ['kemampuan / kontrak', 'implements boleh banyak']),
          T(300, 220, 'Satu rumpun → abstract class · beda rumpun → interface', 14, 'a')],
        k: ['abstract class = rumpun yang sama', 'interface = kemampuan yang sama'],
        u: 'Pakai abstract class kalau class-class itu satu rumpun. Pakai interface kalau class berbeda rumpun tapi punya kemampuan yang sama.' }],
    q: ['Kenapa Java tidak mengizinkan extends dua class?', 'Untuk menghindari ambigu kalau dua induk punya method sama. Sebagai gantinya, class boleh implements banyak interface.'] },
  { // 16
    s: [
      { j: 'Peta hubungan class',
        b: [B(30, 30, 250, 90, 'HAS-A (punya)', ['Association', 'Aggregation', 'Composition']),
          B(320, 30, 250, 90, 'IS-A (turunan)', ['Inheritance', 'Abstract class', 'Interface']),
          T(300, 170, 'Tanya dulu: "punya" atau "adalah"?', 17, 'a')],
        k: ['Punya → has-a', 'Adalah → is-a'],
        u: 'Hampir semua soal studi kasus dimulai dari satu pertanyaan: hubungan dua class itu punya atau adalah.' },
      { j: 'Membaca soal polymorphism',
        b: [B(20, 60, 160, 50, '1. Tipe reference'), A(180, 85, 220, 85),
          B(220, 60, 160, 50, '2. Object aktual'), A(380, 85, 420, 85),
          B(420, 60, 160, 50, '3. Method object'),
          T(300, 170, 'Boleh dipanggil? lihat reference · Dijalankan? lihat object', 14, 'a')],
        k: ['Reference menentukan boleh/tidak', 'Object menentukan isi yang jalan'],
        u: 'Cek tiga hal berurutan: tipe reference-nya, object aslinya, lalu method milik object itu yang dijalankan.' }],
    q: ['Strategi mengerjakan analisis kode UAS?', 'Gambar dulu diagram class dan object-nya, lalu telusuri satu per satu dari reference ke object.'] }
];

// ---------- gambar papan ----------
function draw(items) {
  let o = '<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0L8,4L0,8z" fill="currentColor"/></marker></defs>';
  items.forEach((e, i) => {
    const d = `style="animation-delay:${i * 0.45}s"`;
    if (e[0] == 'B') {
      const [, x, y, w, h, t, ls = [], dash] = e;
      o += `<g class="w" ${d}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="none" stroke="currentColor" stroke-width="2" ${dash ? 'stroke-dasharray="6 4"' : ''}/>` +
        `<text x="${x + w / 2}" y="${y + 17}" text-anchor="middle" font-weight="700" font-size="14">${esc(t)}</text>` +
        ls.map((l, k) => `<text x="${x + w / 2}" y="${y + 36 + k * 16}" text-anchor="middle" font-size="12" opacity=".85">${esc(l)}</text>`).join('') + '</g>';
    } else if (e[0] == 'A') {
      const [, x1, y1, x2, y2, l, dash] = e, mx = (x1 + x2) / 2, my = (y1 + y2) / 2, vert = Math.abs(x2 - x1) < Math.abs(y2 - y1);
      o += `<g class="w" ${d}><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="2" ${dash ? 'stroke-dasharray="6 4"' : ''} marker-end="url(#ah)"/>` +
        (l ? `<text class="a" x="${vert ? mx + 10 : mx}" y="${vert ? my + 4 : my - 8}" text-anchor="${vert ? 'start' : 'middle'}" font-size="12">${esc(l)}</text>` : '') + '</g>';
    } else if (e[0] == 'K') {
      const [, x, y, ls, sz = 15] = e;
      o += `<g class="w" ${d} font-family="ui-monospace,Menlo,Consolas,monospace" font-size="${sz}">` +
        ls.map((l, k) => `<text x="${x}" y="${y + k * 24}" xml:space="preserve">${esc(l)}</text>`).join('') + '</g>';
    } else {
      const [, x, y, t, s = 15, a] = e;
      o += `<text class="w ${a ? 'a' : ''}" ${d} x="${x}" y="${y}" text-anchor="middle" font-size="${s}">${esc(t)}</text>`;
    }
  });
  return o;
}

// ---------- tampilan ----------
let TP = null, TS = 0, TH = false;

function ngajar() {
  S.taught = S.taught || {};
  if (TP === null) {
    $('m').innerHTML = `<h2>Mode Ngajar</h2><p class="muted">Kamu jadi dosen. Tiap langkah: lihat apa yang ditulis di papan, baca skripnya, lalu coba jelaskan sendiri tanpa lihat skrip.</p>` +
      M.map((m, i) => `<div class="card row" style="justify-content:space-between"><span>${S.taught[i] ? '✓ ' : ''}<b>${String(i + 1).padStart(2, '0')}</b> · ${m[0]}</span><button class="btn" onclick="TP=${i};TS=0;ngajar()">Mulai ngajar</button></div>`).join('');
    return;
  }
  const p = NG[TP], n = p.s.length, st = p.s[TS];
  let body;
  if (TS < n) {
    body = `<div class="board"><svg viewBox="0 0 600 300" role="img" aria-label="Papan tulis">${draw(st.b)}</svg></div>
<div class="row" style="margin:8px 0"><button class="btn g" onclick="ngajar()">▶ Gambar ulang</button><button class="btn g" onclick="TH=!TH;ngajar()">${TH ? '☑' : '☐'} Mode latihan (skrip diburamkan)</button></div>
<div class="card"><b>✍️ Tulis di papan</b><div style="margin-top:6px">${st.k.map(k => `<span class="chip">${esc(k)}</span>`).join('')}</div></div>
<div class="card"><b>🗣️ Ucapkan</b><p class="say ${TH ? 'blur' : ''}" onclick="this.classList.remove('blur')">${esc(st.u)}</p>${TH ? '<span class="muted">Coba jelaskan dulu, klik teks untuk mengintip.</span>' : ''}</div>`;
  } else {
    body = `<div class="card"><b>🙋 Mahasiswa bertanya</b><p>"${esc(p.q[0])}"</p><button class="btn g" onclick="this.nextElementSibling.hidden=false;this.hidden=true">Tampilkan jawaban</button><p hidden class="say">${esc(p.q[1])}</p></div>
<button class="btn" onclick="S.taught[${TP}]=true;save();TP=null;ngajar()">✓ Aku sudah bisa mengajarkan ini</button>`;
  }
  $('m').innerHTML = `<button class="btn g" onclick="TP=null;ngajar()">← Daftar pertemuan</button><h2 style="margin-top:12px">Pertemuan ${String(TP + 1).padStart(2, '0')} · ${M[TP][0]}</h2>
<p class="muted">${TS < n ? `Langkah ${TS + 1}/${n}: ${st.j}` : 'Sesi tanya jawab'}</p>${body}
<div class="row" style="justify-content:space-between;margin-top:12px"><button class="btn g" ${TS ? '' : 'disabled'} onclick="TS--;ngajar()">← Sebelumnya</button><button class="btn" ${TS < n ? '' : 'disabled'} onclick="TS++;ngajar()">${TS < n - 1 ? 'Langkah berikutnya →' : 'Tanya jawab →'}</button></div>`;
}
