class StafPenjualan {
    constructor(namaStaf, totalOmzet) {
        this.namaStaf = namaStaf;
        this.totalOmzet = totalOmzet;
    }

    hitungKomisi() {
        throw new Error("Method 'hitungKomisi' wajib diimplementasikan!");
    }
}

class SalesJunior extends StafPenjualan {
    hitungKomisi() {
        return this.totalOmzet * 0.04;
    }
}

class SalesSenior extends StafPenjualan {
    hitungKomisi() {
        return this.totalOmzet * 0.08;
    }
}

class SupervisorArea extends StafPenjualan {
    hitungKomisi() {
        return (this.totalOmzet * 0.12) + 1500000;
    }
}

class DirekturRegional extends StafPenjualan {
    hitungKomisi() {
        return (this.totalOmzet * 0.18) + 3000000;
    }
}

class MesinKomisiPenjualan {
    rekapKomisiTim(daftarStaf) {
        let totalAnggaran = 0;

        console.log("===== REKAP KOMISI TIM PENJUALAN =====");

        daftarStaf.forEach(staf => {
            const komisi = staf.hitungKomisi();
            totalAnggaran += komisi;

            console.log("Nama Staf : " + staf.namaStaf);
            console.log("Total Omzet : Rp " + staf.totalOmzet);
            console.log("Komisi : Rp " + komisi);
            console.log("-------------------------------------");
        });

        console.log("TOTAL ANGGARAN KOMISI : Rp " + totalAnggaran);
    }
}

const daftarStaf = [
    new SalesJunior("Bima", 20000000),
    new SalesSenior("Laras", 50000000),
    new SupervisorArea("Hendra", 80000000),
    new DirekturRegional("Nadia", 150000000)
];

const mesin = new MesinKomisiPenjualan();
mesin.rekapKomisiTim(daftarStaf);