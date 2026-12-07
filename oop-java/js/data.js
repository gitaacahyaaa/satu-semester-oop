// Data materi (M) dan glosarium (G). Edit di sini untuk menambah/mengubah materi.
// Format tiap materi: [judul, [topik], analogi, kode, output, [soal, [opsi], indeksBenar, pembahasan], kesalahanUmum]
const M=[
["Pengantar OOP dan Java",["Pengertian OOP","Prosedural vs OOP","Struktur program Java","Class, object, atribut, method"],"Class itu seperti cetakan kue; object adalah kue yang dicetak. Satu cetakan bisa menghasilkan banyak kue.",`class Mahasiswa {
    String nama;            // atribut
    void sapa() {           // method
        System.out.println("Halo, " + nama);
    }
}
public class Main {
    public static void main(String[] args) {
        Mahasiswa m = new Mahasiswa();
        m.nama = "Budi";
        m.sapa();
    }
}`,"Halo, Budi",["Object dibuat dari apa?",["Class","Method","Package"],0,"Object adalah instance dari class."],"Lupa membuat object dengan new lalu langsung memanggil method."],
["Dasar Java",["Variabel & tipe data","Operator","Input/output","Percabangan"],"Variabel seperti kotak berlabel dengan tipe isi tertentu: kotak angka tidak boleh diisi teks.",`int nilai = 75;
double rata = 80.5;
String status = (nilai >= 70) ? "Lulus" : "Remedial";
if (nilai > 90) {
    System.out.println("A");
} else {
    System.out.println(status);
}`,"Lulus",["Tipe data untuk bilangan desimal?",["int","double","boolean"],1,"double menyimpan bilangan pecahan."],"Memakai = (assignment) padahal maksudnya == (perbandingan)."],
["Perulangan dan Array",["for, while, do-while","Array & indeks","Total & rata-rata"],"Array seperti rak berlaci bernomor; nomor laci dimulai dari 0.",`int[] n = {80, 70, 90};
int total = 0;
for (int i = 0; i < n.length; i++) {
    total += n[i];
}
System.out.println(total + " " + (double) total / n.length);`,"240 80.0",["Indeks pertama array?",["1","0","-1"],1,"Indeks array Java dimulai dari 0."],"Memakai i <= n.length sehingga terjadi ArrayIndexOutOfBoundsException."],
["Class dan Object",["Class & object","Atribut & method","Membuat object"],"Class Mobil = rancangan. Mobil milik Anda dan milik tetangga = dua object berbeda.",`class Mobil {
    String warna;
}
Mobil a = new Mobil(); a.warna = "Merah";
Mobil b = new Mobil(); b.warna = "Biru";
System.out.println(a.warna + " " + b.warna);`,"Merah Biru",["Berapa object yang dibuat kode di atas?",["1","2","0"],1,"Dua kali new = dua object, masing-masing punya atribut sendiri."],"Menganggap class dan object itu sama."],
["Method dan Interaksi Object",["Parameter & return","Pemanggilan method","Reference object"],"Method seperti mesin kopi: input biji (parameter), output kopi (return).",`class Kalkulator {
    int tambah(int a, int b) { return a + b; }
}
Kalkulator k = new Kalkulator();
Kalkulator k2 = k;          // reference sama
System.out.println(k2.tambah(2, 3));`,"5",["Kata kunci untuk mengembalikan nilai?",["return","void","break"],0,"return mengirim nilai balik ke pemanggil."],"Method bertipe int tapi lupa return."],
["Constructor, Static, Final",["Constructor","this","Static","Final"],"Constructor seperti proses registrasi: data awal diisi saat object lahir.",`class Siswa {
    static int jumlah = 0;
    final String nim;
    String nama;
    Siswa(String nim, String nama) {
        this.nim = nim; this.nama = nama; jumlah++;
    }
}
new Siswa("01", "A"); new Siswa("02", "B");
System.out.println(Siswa.jumlah);`,"2",["Atribut static dimiliki oleh…",["Tiap object","Class (bersama)","Method"],1,"Static dipakai bersama oleh semua object."],"Mengubah variabel final setelah diberi nilai."],
["Encapsulation",["Access modifier","Getter & setter","Validasi data"],"Rekening bank: saldo tidak boleh diubah sembarangan, hanya lewat teller (method).",`class Rekening {
    private double saldo;
    public void setor(double j) {
        if (j > 0) saldo += j;
    }
    public double getSaldo() { return saldo; }
}
Rekening r = new Rekening();
r.setor(500); r.setor(-100);
System.out.println(r.getSaldo());`,"500.0",["Mengapa saldo dibuat private?",["Agar lebih cepat","Agar hanya diubah lewat method tervalidasi","Agar static"],1,"Encapsulation melindungi data dari perubahan tidak valid."],"Membuat atribut public lalu data jadi bisa diisi nilai tidak masuk akal."],
["Persiapan UTS",["Review 01–07","Prediksi output"],"Latihan gabungan: kerjakan Mode Evaluasi UTS.",`int x = 5;
Siswa.jumlah = 0;
System.out.println(x++ + ++x);`,"12",["Hasil x++ + ++x dengan x=5?",["11","12","10"],1,"x++ bernilai 5 (x jadi 6), ++x bernilai 7. Total 12."],"Salah menghitung urutan increment."],
["Association dan Aggregation",["Has-a","Association","Aggregation"],"Dosen mengajar MataKuliah; mata kuliah tetap ada walau dosen berganti.",`class MataKuliah { String nama; MataKuliah(String n){nama=n;} }
class Dosen {
    MataKuliah mk;           // has-a
    Dosen(MataKuliah mk) { this.mk = mk; }
}
MataKuliah oop = new MataKuliah("OOP");
Dosen d = new Dosen(oop);
System.out.println(d.mk.nama);`,"OOP",["Pada aggregation, jika Dosen dihapus…",["MataKuliah ikut hilang","MataKuliah tetap ada","Error"],1,"Aggregation: hubungan lemah, bagian hidup mandiri."],"Mengira has-a sama dengan is-a."],
["Composition",["Kepemilikan kuat","Beda association/aggregation/composition","Lifecycle"],"Rumah dan Ruang: kalau rumah dihancurkan, ruangnya ikut hilang.",`class Rumah {
    private Ruang r;
    Rumah() { r = new Ruang(); }   // dibuat di dalam
}
class Ruang {}`,"(tidak ada output)",["Ciri composition?",["Part dibuat & dimiliki whole","Part dikirim dari luar","Tidak ada hubungan"],0,"Part lahir dan mati bersama whole."],"Menyamakan composition dengan aggregation."],
["Inheritance",["extends","is-a","super"],"Kucing adalah Hewan: otomatis mewarisi ciri hewan.",`class Hewan { void makan(){ System.out.println("makan"); } }
class Kucing extends Hewan {}
new Kucing().makan();`,"makan",["Keyword pewarisan di Java?",["implements","extends","inherits"],1,"class Anak extends Induk."],"Membuat inheritance padahal hubungannya has-a."],
["Overriding dan Protected",["@Override","protected","Urutan constructor"],"Anak mewarisi resep ibu, lalu mengubah rasanya.",`class Hewan { Hewan(){System.out.print("H ");} void suara(){System.out.println("...");} }
class Kucing extends Hewan {
    Kucing(){ System.out.print("K "); }
    @Override void suara(){ System.out.println("Meong"); }
}
new Kucing().suara();`,"H K Meong",["Constructor mana yang jalan lebih dulu?",["Subclass","Superclass","Acak"],1,"Superclass dibuat dulu."],"Lupa @Override sehingga typo nama method tidak terdeteksi."],
["Overloading dan Polymorphism",["Overloading","Overriding vs overloading","Dynamic dispatch"],"Satu tombol 'bunyi', hasil berbeda tergantung hewannya.",`Hewan h = new Kucing();   // reference Hewan, object Kucing
h.suara();                 // method milik Kucing
// overloading: nama sama, parameter beda
int tambah(int a,int b)
double tambah(double a,double b)`,"Meong",["Method mana yang dijalankan saat runtime?",["Berdasar tipe reference","Berdasar tipe object","Acak"],1,"Dynamic dispatch memilih berdasar object aktual."],"Mengira overloading terjadi karena beda return type saja."],
["Abstract Class",["abstract class","abstract method","Subclass konkret"],"BangunDatar itu konsep; baru Persegi atau Lingkaran yang nyata.",`abstract class BangunDatar {
    abstract double luas();
}
class Persegi extends BangunDatar {
    double s = 4;
    double luas() { return s * s; }
}
System.out.println(new Persegi().luas());`,"16.0",["Bisakah abstract class di-new langsung?",["Bisa","Tidak bisa","Bisa jika kosong"],1,"Abstract class tidak dapat diinstansiasi."],"Subclass lupa mengimplementasi abstract method."],
["Interface",["implements","Kontrak","Interface vs abstract class"],"Interface = kontrak: siapa pun yang mau jadi 'Pembayaran' wajib punya method bayar().",`interface Bayar { void bayar(int n); }
class Tunai implements Bayar {
    public void bayar(int n){ System.out.println("Tunai " + n); }
}
Bayar b = new Tunai(); b.bayar(100);`,"Tunai 100",["Class boleh implements berapa interface?",["Satu","Banyak","Nol"],1,"Java mendukung banyak interface."],"Lupa public saat mengimplementasi method interface."],
["Persiapan UAS",["Review 09–15","Latihan gabungan"],"Kerjakan Mode Evaluasi UAS untuk latihan penuh.",`Hewan h = new Kucing();
Hewan.suara();`,"Error: suara() bukan static",["Apa masalah kode di atas?",["Tidak ada","suara() dipanggil seperti static","h tidak boleh Hewan"],1,"Method instance harus dipanggil lewat object (h.suara())."],"Salah membaca tipe reference vs tipe object."]
];
const G=[["Class","Cetakan/rancangan object"],["Object","Hasil nyata dari class (instance)"],["Constructor","Method khusus saat object dibuat"],["Encapsulation","Menyembunyikan data lewat private + getter/setter"],["Inheritance","Pewarisan dari superclass ke subclass"],["Polymorphism","Satu reference, banyak perilaku"],["Abstract class","Class setengah jadi, tidak bisa di-new"],["Interface","Kontrak method yang wajib diimplementasi"]];
