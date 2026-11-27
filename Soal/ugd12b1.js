class Pelanggan {
    static jumlahPelanggan = 0;
    static biayaJasa = 25000;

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
}

const a = new Pelanggan("Bagas", 300000);
const b = new Pelanggan("Laras", 40000);

console.log(Pelanggan.hitungTotal(100000));
console.log(Pelanggan.cukup(a, 100000));
console.log(Pelanggan.cukup(b, 100000));
console.log(Pelanggan.valid(0));
console.log("Jumlah pelanggan: " + Pelanggan.jumlahPelanggan);
console.log(a.jumlahPelanggan);