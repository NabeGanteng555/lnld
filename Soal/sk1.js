class PasienRS {
    constructor(namaPasien, nomorKamar, rekamMedisRahasia) {
        this.namaPasien = namaPasien;
        this.nomorKamar = nomorKamar;
        this.#rekamMedisRahasia = rekamMedisRahasia;

        this._statusKritis = "Stabil";
    }

    #rekamMedisRahasia;

    eskalasiKritis_3355() {
        this._statusKritis = "Kritis";
    }

    pemulihanPasien_3355() {
        this._statusKritis = "Stabil";
    }

    getRekamMedis_3355() {
        return this.#rekamMedisRahasia;
    }

    infoPasienDasar_3355() {
        console.log("Nama Pasien  :", this.namaPasien);
        console.log("Nomor Kamar  :", this.nomorKamar);
        console.log("Status       :", this._statusKritis);
    }
}


class RawatInap extends PasienRS {
    constructor(namaPasien, nomorKamar, rekamMedisRahasia, biayaHarian) {
        super(namaPasien, nomorKamar, rekamMedisRahasia);

        this.biayaHarian = biayaHarian;
    }

    hitungEstimasiBiaya_3355(jumlahHari) {
        return this.biayaHarian * jumlahHari;
    }

    cetakRekamMedisInap_3355(jumlahHari) {
        console.log("===== LAPORAN RAWAT INAP =====");

        this.infoPasienDasar_3355();

        console.log("Biaya Harian :", "Rp" + this.biayaHarian);
        console.log("Lama Rawat   :", jumlahHari + " hari");
        console.log(
            "Estimasi Biaya :",
            "Rp" + this.hitungEstimasiBiaya_3355(jumlahHari)
        );

        console.log("Rekam Medis  :", this.getRekamMedis_3355());
    }
}


const pasien3355 = new RawatInap(
    "Budi Santoso",
    "A-12",
    "Demam tinggi dan hasil lab menunjukkan infeksi.",
    350000
);

pasien3355.eskalasiKritis_3355();
console.log("=== KONDISI SETELAH ESKALASI ===");
pasien3355.infoPasienDasar_3355();
pasien3355.pemulihanPasien_3355();
console.log("\n=== LAPORAN AKHIR ===");
pasien3355.cetakRekamMedisInap_3355(4);