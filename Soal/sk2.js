class Logistik {
    constructor(resi, kotaTujuan, manifestGudang) {
        this.resi = resi;
        this.kotaTujuan = kotaTujuan;
        this.#manifestGudang = manifestGudang;

        this._statusKurir = "Standby";
    }

    #manifestGudang;

    mulaiPengiriman_3355() {
        this._statusKurir = "Dalam Pengiriman";
    }

    selesaikanPengiriman_3355() {
        this._statusKurir = "Selesai";
    }

    getManifest_3355() {
        return this.#manifestGudang;
    }

    infoDasar_3355() {
        console.log("Resi          :", this.resi);
        console.log("Kota Tujuan   :", this.kotaTujuan);
        console.log("Status Kurir  :", this._statusKurir);
    }
}


class Darat extends Logistik {
    constructor(resi, kotaTujuan, manifestGudang, platNomor) {
        super(resi, kotaTujuan, manifestGudang);

        this.platNomor = platNomor;
    }

    cekJalurDarat_3355() {
        console.log("Jalur Darat   : Jalur Nasional");
    }
}


class Udara extends Logistik {
    constructor(resi, kotaTujuan, manifestGudang, kodePenerbangan) {
        super(resi, kotaTujuan, manifestGudang);

        this.kodePenerbangan = kodePenerbangan;
    }

    cekJalurUdara_3355() {
        console.log("Jalur Udara   : Penerbangan Langsung");
    }
}


class KargoDarurat extends Darat {
    constructor(
        resi,
        kotaTujuan,
        manifestGudang,
        platNomor,
        beratMuatan
    ) {
        super(resi, kotaTujuan, manifestGudang, platNomor);

        this.beratMuatan = beratMuatan;
    }

    hitungRisiko_3355() {
        if (this.beratMuatan > 100) {
            return "Risiko Tinggi";
        } else {
            return "Risiko Rendah";
        }
    }

    infoLengkap_3355() {
        console.log("===== KARGO DARURAT =====");

        this.infoDasar_3355();

        console.log("Plat Nomor   :", this.platNomor);
        console.log("Berat Muatan :", this.beratMuatan + " kg");
        console.log("Risiko       :", this.hitungRisiko_3355());

        console.log("Manifest     :", this.getManifest_3355());

        this.cekJalurDarat_3355();
    }
}


class KargoKilat extends Udara {
    constructor(
        resi,
        kotaTujuan,
        manifestGudang,
        kodePenerbangan,
        estimasiJam
    ) {
        super(resi, kotaTujuan, manifestGudang, kodePenerbangan);

        this.estimasiJam = estimasiJam;
    }

    kalkulasiPrioritas_3355() {
        if (this.estimasiJam <= 5) {
            return "Prioritas Tinggi";
        } else {
            return "Prioritas Normal";
        }
    }

    infoLengkap_3355() {
        console.log("===== KARGO KILAT =====");

        this.infoDasar_3355();

        console.log("Kode Penerbangan :", this.kodePenerbangan);
        console.log("Estimasi Waktu   :", this.estimasiJam + " jam");
        console.log("Prioritas        :", this.kalkulasiPrioritas_3355());

        console.log("Manifest         :", this.getManifest_3355());

        this.cekJalurUdara_3355();
    }
}


const kargoDarurat3355 = new KargoDarurat(
    "JKT-3355-D",
    "Yogyakarta",
    "MF-DARURAT-3355",
    "B 3355 XYZ",
    120
);


const kargoKilat3355 = new KargoKilat(
    "JKT-3355-U",
    "Surabaya",
    "MF-KILAT-3355",
    "GA-3355",
    4
);


kargoDarurat3355.mulaiPengiriman_3355();

kargoKilat3355.mulaiPengiriman_3355();

kargoDarurat3355.selesaikanPengiriman_3355();


console.log("================================");
console.log("       LAPORAN PENGIRIMAN");
console.log("================================\n");

kargoDarurat3355.infoLengkap_3355();

console.log("\n");

kargoKilat3355.infoLengkap_3355();