class mataKuliah {
    constructor(nama, sks) {
        this.nama = nama;
        this.sks = sks;
    }
}

class KRS {
    static totalKRS = 0;

    constructor(npm) {
        this.npm = npm;
        this.daftarMatkul = [];
        KRS.totalKRS++;
    }

    ambilMatkul(nama, sks) {
        const matkul = new mataKuliah(nama, sks);
        this.daftarMatkul.push(matkul);
    }

    static hitungTotalSKS(krs) {
        return krs.daftarMatkul.reduce(
            (total, matkul) => total + matkul.sks, 0
        );
    }

    static getTotalKRS() {
        return KRS.totalKRS;
    }
}

const krs1 = new KRS("230711001");
krs1.ambilMatkul("Pemrograman Berorientasi Objek", 4);
krs1.ambilMatkul("Basis Data", 3);
console.log(krs1);
console.log(
    "Total SKS KRS 230711001: " +
    KRS.hitungTotalSKS(krs1)
);

const krs2 = new KRS("230711002");
krs2.ambilMatkul("Pemrograman Web", 3);
console.log(
    "Jumlah KRS dibuat: " + KRS.getTotalKRS()
);