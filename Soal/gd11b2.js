class Pemesanan {
    static total = 0;
    static hargaTiket = 35000;

    constructor(film, jumlah) {
        this.film = film;
        this.jumlah = jumlah;
        Pemesanan.total++;
    }

    static jumlahValid(jumlah) {
        return jumlah >= 1 && jumlah <= 10;
    }

    static hitungBayar(p) {
        return p.jumlah * Pemesanan.hargaTiket;
    }

    static ubahHarga(hargaBaru) {
        if (hargaBaru > 0) {
            Pemesanan.hargaTiket = hargaBaru;
            return true;
        }
        return false;
    }

    static totalBayar(daftar) {
        let total = 0;
        for (let p of daftar) {
            total += Pemesanan.hitungBayar(p);
        }
        return total;
    }

    static tertinggi(daftar) {
        let terbesar = daftar[0];

        for (let p of daftar) {
            if (Pemesanan.hitungBayar(p) > Pemesanan.hitungBayar(terbesar)) {
                terbesar = p;
            }
        }
        return terbesar.film;
    }

    static laporan() {
        return `Total pemesanan: ${Pemesanan.total} | Harga tiket: ${Pemesanan.hargaTiket}`;
    }

    info() {
        return `${this.film} | ${this.jumlah} tiket | ${Pemesanan.hitungBayar(this)}`;
    }
}

console.log(Pemesanan.jumlahValid(4));
console.log(Pemesanan.jumlahValid(15));

const a = new Pemesanan("Pengabdi Setan", 2);
const b = new Pemesanan("Laskar Pelangi", 4);
const c = new Pemesanan("Dilan 1990", 1);

const daftar = [a, b, c];

console.log(a.info());
console.log(b.info());
console.log(c.info());

console.log(Pemesanan.totalBayar(daftar));
console.log(Pemesanan.tertinggi(daftar));
console.log(Pemesanan.laporan());
console.log("Ubah ke -1000:", Pemesanan.ubahHarga(-1000));
console.log("Total pembayaran:", Pemesanan.totalBayar(daftar));
console.log("Ubah ke 40000:", Pemesanan.ubahHarga(40000));
console.log("Total pembayaran:", Pemesanan.totalBayar(daftar));
console.log(Pemesanan.laporan());
console.log("Lewat objek:", a.total);