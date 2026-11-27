class Pelanggan {
    static jumlahPelanggan = 0;
    static biayaJasa = 25000;
    static jumlahServis = 0;
    static totalJasa = 0;

    constructor(nama, saldo) {
        this.nama = nama;
        this.saldo = saldo;
        Pelanggan.jumlahPelanggan++;
    }

    static valid(biayaSuku) {
        return biayaSuku > 0;
    }

    static hitungTotal(biayaSuku) {
        return biayaSuku + Pelanggan.biayaJasa;
    }

    static cukup(pelanggan, biayaSuku) {
        return Pelanggan.valid(biayaSuku) &&
            pelanggan.saldo >= Pelanggan.hitungTotal(biayaSuku);
    }

    static servis(pelanggan, biayaSuku) {
        if (!Pelanggan.cukup(pelanggan, biayaSuku)) {
            return false;
        }

        pelanggan.saldo -= Pelanggan.hitungTotal(biayaSuku);
        Pelanggan.jumlahServis++;
        Pelanggan.totalJasa += Pelanggan.biayaJasa;

        return true;
    }

    ringkas() {
        return `${this.nama}: saldo ${this.saldo} (biaya jasa ${Pelanggan.biayaJasa})`;
    }

    static laporan() {
        return `Pelanggan: ${Pelanggan.jumlahPelanggan} | Servis: ${Pelanggan.jumlahServis} | Jasa: ${Pelanggan.totalJasa}`;
    }
}

const a = new Pelanggan("Bagas", 300000);
const b = new Pelanggan("Laras", 40000);

console.log(Pelanggan.servis(a, 100000));
console.log(Pelanggan.servis(b, 100000));
console.log(Pelanggan.servis(a, 0));
Pelanggan.biayaJasa = 30000;
console.log(Pelanggan.servis(a, 120000));
console.log(a.ringkas());
console.log(b.ringkas());
console.log(Pelanggan.laporan());