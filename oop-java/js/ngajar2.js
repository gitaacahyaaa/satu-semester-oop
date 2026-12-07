// Langkah tambahan Mode Ngajar. Disisipkan ke NG (lihat ngajar.js untuk format).
// K(x, y, [baris kode], ukuran) = potongan kode Java di papan.
const K = (x, y, l, s = 15) => ['K', x, y, l, s];

NG[0].s.splice(0, 0,
  { j: 'Prosedural vs OOP',
    b: [T(150, 28, 'Prosedural', 16, 'a'), T(450, 28, 'OOP', 16, 'a'),
      B(20, 45, 130, 40, 'nama'), B(20, 95, 130, 40, 'nim'), B(20, 145, 130, 40, 'cetak()'), T(85, 210, 'data & fungsi terpisah', 13),
      B(360, 45, 200, 140, 'Mahasiswa', ['nama', 'nim', 'cetak()']), T(460, 210, 'satu paket: data + aksi', 13),
      T(300, 270, 'OOP: data dan aksinya dikelompokkan dalam satu object', 14, 'a')],
    k: ['Prosedural = fungsi + data terpisah', 'OOP = data + aksi satu paket'],
    u: 'Di pemrograman prosedural, data dan fungsi hidup sendiri-sendiri. Program besar jadi sulit dilacak: fungsi mana yang mengubah data yang mana? Di OOP, kita bungkus data dan aksi yang berkaitan jadi satu object, misalnya Mahasiswa punya nama, nim, dan bisa cetak(). Lebih rapi dan lebih dekat ke cara kita memikirkan benda di dunia nyata.' },
  { j: 'Struktur program Java',
    b: [K(40, 70, ['public class Main {', '  public static void main(String[] a) {', '    System.out.println("Halo");', '  }', '}']),
      T(520, 70, '← nama class', 13, 'a'), T(520, 94, '← titik awal program', 13, 'a'), T(520, 118, '← cetak ke layar', 13, 'a'),
      T(300, 230, 'Urutannya: class → main → perintah', 14)],
    k: ['class = wadah', 'main = titik mulai'],
    u: 'Setiap program Java dibungkus dalam class. Di dalamnya ada method main, yaitu tempat program mulai dijalankan. Perintah println mencetak teks ke layar. Nama file harus sama dengan nama class yang public, jadi Main.java.' });

NG[2].s.splice(1, 0,
  { j: 'for, while, do-while',
    b: [B(20, 40, 170, 60, 'for', ['tahu jumlah ulang']), B(215, 40, 170, 60, 'while', ['cek dulu, baru jalan']), B(410, 40, 170, 60, 'do-while', ['jalan dulu, baru cek']),
      B(40, 120, 60, 36, 'cek'), A(100, 138, 120, 138), B(120, 120, 60, 36, 'isi'),
      B(235, 120, 60, 36, 'cek'), A(295, 138, 315, 138), B(315, 120, 60, 36, 'isi'),
      B(430, 120, 60, 36, 'isi'), A(490, 138, 510, 138), B(510, 120, 60, 36, 'cek'),
      T(300, 230, 'do-while selalu jalan minimal 1 kali', 15, 'a')],
    k: ['for: jumlah pasti', 'while: cek dulu', 'do-while: jalan dulu'],
    u: 'Ketiganya sama-sama mengulang. Pakai for kalau jumlah ulangnya jelas, misalnya menyusuri array. While cocok kalau kita tidak tahu berapa kali, misalnya sampai input valid. Do-while sama seperti while, bedanya isi dijalankan dulu baru kondisi dicek, jadi minimal satu kali.' });

NG[4].s.push(
  { j: 'Interaksi antarobject',
    b: [B(40, 60, 150, 56, 'p', ['Pelanggan']), A(190, 80, 410, 80, 'k.hitung(50000)'),
      B(410, 60, 150, 56, 'k', ['Kasir']), A(410, 105, 190, 105, 'return kembalian'),
      T(300, 190, 'Object berinteraksi lewat pemanggilan method', 15, 'a'),
      T(300, 225, 'p butuh k → p memegang reference ke k', 14)],
    k: ['Panggil: objek.method()', 'Hasil balik: return'],
    u: 'Program nyata terdiri dari banyak object yang saling bicara. Pelanggan meminta Kasir menghitung lewat k.hitung(50000). Kasir bekerja lalu mengembalikan kembalian. Agar bisa memanggil, Pelanggan harus memegang reference ke Kasir.' });

NG[5].s.splice(1, 0,
  { j: 'Default vs parameterized',
    b: [B(20, 40, 260, 90, 'Default constructor', ['Siswa() { }', 'dibuat Java otomatis']),
      B(320, 40, 260, 90, 'Parameterized', ['Siswa(String nim)', 'kita yang tentukan']),
      T(300, 175, 'Kalau kita tulis constructor sendiri → yang otomatis hilang', 15, 'a'),
      T(300, 215, 'new Siswa() jadi error kalau tidak ditulis lagi', 14)],
    k: ['Default = otomatis', 'Parameterized = isi data awal'],
    u: 'Kalau kita tidak menulis constructor, Java menyediakan default yang kosong. Begitu kita menulis constructor sendiri, yang otomatis itu hilang. Jadi kalau masih mau new Siswa() tanpa argumen, kita harus tulis constructor kosongnya sendiri.' },
  { j: 'Keyword this',
    b: [K(40, 60, ['Siswa(String nama) {', '  this.nama = nama;', '}'], 16),
      T(470, 84, 'this.nama → atribut object', 13, 'a'), T(470, 110, 'nama → parameter (bahan masuk)', 13),
      T(300, 200, 'Nama sama? this yang membedakan', 15, 'a')],
    k: ['this = object ini', 'this.nama = atribut'],
    u: 'Di constructor, nama parameter sering sama dengan nama atribut. Tanpa this, Java bingung dan nama = nama hanya mengisi parameter dengan dirinya sendiri. Dengan this.nama, kita jelas menunjuk atribut milik object yang sedang dibuat.' });

NG[6].s.push(
  { j: 'Melacak setor() langkah demi langkah',
    b: [B(20, 40, 110, 44, 'setor(500)'), A(130, 62, 180, 62), B(180, 40, 110, 44, '500 > 0 ✓'), A(290, 62, 340, 62), B(340, 40, 160, 44, 'saldo = 500'),
      B(20, 130, 110, 44, 'setor(-100)'), A(130, 152, 180, 152), B(180, 130, 110, 44, '-100 > 0 ✗'), A(290, 152, 340, 152), B(340, 130, 160, 44, 'saldo tetap 500'),
      T(300, 235, 'getSaldo() → 500.0', 16, 'a')],
    k: ['Valid → ubah', 'Tidak valid → tolak'],
    u: 'Ikuti dua panggilan pada Rekening. setor(500): 500 lebih dari 0, jadi saldo jadi 500. setor(-100): -100 tidak lebih dari 0, jadi ditolak dan saldo tetap 500. Itu sebabnya getSaldo() mengeluarkan 500.0. Tanpa validasi, saldo bisa jadi 400, padahal tidak masuk akal.' });

NG[10].s.splice(1, 0,
  { j: 'Pewarisan atribut dan method',
    b: [B(30, 30, 220, 100, 'Hewan', ['nama', 'umur', 'makan()']),
      B(330, 30, 240, 120, 'Kucing', ['(warisan) nama, umur, makan()', 'warnaBulu', 'meong()']),
      A(330, 90, 250, 90, 'extends'),
      T(300, 210, 'Subclass = warisan + tambahan sendiri', 15, 'a')],
    k: ['Warisan: tidak tulis ulang', 'Tambahan: milik sendiri'],
    u: 'Kucing tidak perlu menulis ulang nama, umur, dan makan(). Semua itu sudah diwarisi dari Hewan. Kucing hanya menambahkan hal yang khas untuknya, seperti warnaBulu dan meong(). Inilah gunanya inheritance: menghindari kode yang diulang.' });
NG[10].s.push(
  { j: 'Uji is-a sebelum extends',
    b: [B(20, 40, 170, 50, 'Kucing'), A(190, 65, 290, 65, 'is-a ?'), B(290, 40, 170, 50, 'Hewan'), T(520, 70, '✓ extends', 16, 'a'),
      B(20, 140, 170, 50, 'Mobil'), A(190, 165, 290, 165, 'is-a ?'), B(290, 140, 170, 50, 'Mesin'), T(520, 170, '✗ has-a', 16, 'a'),
      T(300, 250, 'Mobil PUNYA Mesin, bukan Mobil ADALAH Mesin', 14)],
    k: ['Adalah → extends', 'Punya → atribut'],
    u: 'Sebelum memakai extends, ucapkan kalimatnya: Kucing adalah Hewan, masuk akal, jadi boleh. Mobil adalah Mesin, janggal. Yang benar Mobil punya Mesin, berarti Mesin disimpan sebagai atribut, bukan diwarisi.' });

NG[11].s.splice(1, 0,
  { j: 'Satu panggilan, hasil beda',
    b: [B(20, 50, 170, 56, 'new Hewan()', ['"..."']), B(215, 50, 170, 56, 'new Kucing()', ['"Meong"']), B(410, 50, 170, 56, 'new Anjing()', ['"Guk"']),
      T(300, 150, 'Panggilan sama .suara() → hasil beda sesuai object', 15, 'a'),
      T(300, 190, 'Method yang ditimpa: nama & parameter sama', 13)],
    k: ['Tiap subclass punya versinya'],
    u: 'Ketiga object punya method suara() dengan nama dan parameter yang sama. Subclass menimpa versi induk dengan isinya sendiri. Jadi kalau dipanggil, yang keluar sesuai jenis objectnya.' },
  { j: 'Memakai super di method',
    b: [K(30, 40, ['void suara() {', '  super.suara();', '  System.out.println("Meong");', '}']),
      T(470, 64, '← jalankan versi induk dulu', 13, 'a'), T(470, 88, '← lalu tambah milik sendiri', 13, 'a'),
      T(300, 190, 'Output: ... lalu Meong', 16, 'a'), T(300, 225, 'super.method() = panggil method milik induk', 14)],
    k: ['super.suara() = versi induk'],
    u: 'Overriding tidak harus membuang isi induk. Dengan super.suara() kita jalankan versi induk dulu, lalu menambah perilaku sendiri. Hasilnya tercetak tiga titik dari induk, lalu Meong.' });

NG[12].s.splice(1, 0,
  { j: 'Constructor overloading',
    b: [B(20, 30, 250, 50, 'Mahasiswa()'), B(20, 95, 250, 50, 'Mahasiswa(String n)'), B(20, 160, 250, 50, 'Mahasiswa(String n, int u)'),
      T(460, 59, 'new Mahasiswa()', 14), A(350, 55, 272, 55),
      T(460, 124, 'new Mahasiswa("Ani")', 14), A(350, 120, 272, 120),
      T(460, 189, 'new Mahasiswa("Ani", 20)', 14), A(350, 185, 272, 185),
      T(300, 255, 'Java memilih dari jumlah dan tipe argumen', 14, 'a')],
    k: ['Constructor boleh banyak'],
    u: 'Constructor juga bisa di-overload. Satu class boleh punya beberapa constructor selama parameternya berbeda. Saat kita memanggil new, Java mencocokkan jumlah dan tipe argumen dengan constructor yang tepat.' });
NG[12].s.push(
  { j: 'Kenapa polymorphism berguna',
    b: [T(300, 28, 'Hewan[] z = { new Kucing(), new Anjing() };', 15),
      B(100, 60, 160, 56, 'z[0]', ['Kucing']), B(340, 60, 160, 56, 'z[1]', ['Anjing']),
      A(180, 116, 180, 168, 'suara()'), A(420, 116, 420, 168, 'suara()'),
      B(110, 170, 140, 44, '"Meong"'), B(350, 170, 140, 44, '"Guk"'),
      T(300, 255, 'for (Hewan h : z) h.suara();  → satu kode, banyak perilaku', 13, 'a')],
    k: ['Satu array, banyak jenis', 'Kode tidak perlu if-else'],
    u: 'Karena Kucing dan Anjing sama-sama Hewan, keduanya bisa disimpan dalam satu array Hewan. Satu loop memanggil suara() ke semuanya, dan masing-masing menjawab dengan versinya. Tanpa polymorphism, kita butuh if-else untuk tiap jenis hewan.' });
