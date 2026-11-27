class RekeningBank_3355 {
    constructor(noRek, saldo) {
        if (new.target === RekeningBank_3355) {
            throw new Error(
                "Kelas RekeningBank adalah kelas abstrak!"
            );
        }

        this.noRek = noRek;
        this.saldo = saldo;
    }

    hitungBunga_3355() {
        throw new Error(
            "Metode hitungBunga_3355() harus diimplementasikan!"
        );
    }

    setor_3355(jumlah) {
        this.saldo += jumlah;

        console.log(
            "Setor berhasil. Saldo terbaru: Rp" + this.saldo
        );
    }

    info_3355() {
        console.log("Jenis Rekening: " + this.constructor.name);
        console.log("Nomor Rekening: " + this.noRek);
        console.log("Saldo: Rp" + this.saldo);
        console.log("Bunga: Rp" + this.hitungBunga_3355());
        console.log("-----------------------------");
    }
}

class Tabungan_3355 extends RekeningBank_3355 {
    hitungBunga_3355() {
        return this.saldo * 0.02;
    }
}

class Deposito_3355 extends RekeningBank_3355 {
    constructor(noRek, saldo, tenorBulan) {
        super(noRek, saldo);
        this.tenorBulan = tenorBulan;
    }

    hitungBunga_3355() {
        return this.saldo * 0.05 * (this.tenorBulan / 12);
    }
}

const tabungan1_3355 =
    new Tabungan_3355("TB001", 1000000);

const tabungan2_3355 =
    new Tabungan_3355("TB002", 2000000);

const deposito1_3355 =
    new Deposito_3355("DP001", 5000000, 6);

// Melakukan setor
console.log("=== TRANSAKSI SETOR ===");
tabungan1_3355.setor_3355(500000);

console.log("\n=== INFORMASI REKENING ===");
tabungan1_3355.info_3355();
tabungan2_3355.info_3355();
deposito1_3355.info_3355();

console.log("=== UJI KELAS ABSTRAK ===");

try {
    const rekening_3355 =
        new RekeningBank_3355("RK001", 1000000);
} catch (error) {
    console.log("Error: " + error.message);
}