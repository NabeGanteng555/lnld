class MobilRental {
    constructor(platNomor, jenisKendaraan, riwayatKerusakan) {
        this.platNomor = platNomor;
        this.jenisKendaraan = jenisKendaraan;
        this.#riwayatKerusakan = riwayatKerusakan;
        this._statusRental = "Tersedia";
    }

    #riwayatKerusakan;

    sewaMobil_3355() {
        this._statusRental = "Disewa";
    }

    kembalikanMobil_3355() {
        this._statusRental = "Tersedia";
    }

    catatKerusakan_3355(laporan) {
        this.#riwayatKerusakan.push(laporan);
    }

    infoMobil_3355() {
        console.log(`Plat Nomor       : ${this.platNomor}`);
        console.log(`Jenis Kendaraan  : ${this.jenisKendaraan}`);
        console.log(`Status Rental    : ${this._statusRental}`);
    }

    tampilkanLog_3355() {
        console.log("Log Kerusakan:");
        this.#riwayatKerusakan.forEach((log, index) => {
            console.log(`${index + 1}. ${log}`);
        });
    }
}


const mobil1 = new MobilRental(
    "AB 2233 SL",
    "BYD Seal",
    []
);

const mobil2 = new MobilRental(
    "AB 2424 RFS",
    "Honda Civic",
    []
);

const mobil3 = new MobilRental(
    "AB 1 SHH",
    "Mitsubishi Pajero",
    []
);


mobil1.sewaMobil_3355();
mobil2.sewaMobil_3355();


mobil1.catatKerusakan_3355(
    "Bemper depan mengalami kerusakan parah setelah kecelakaan."
);


mobil1.kembalikanMobil_3355();


console.log("===== INFORMASI MOBIL =====");

console.log("\nMobil 1");
mobil1.infoMobil_3355();

console.log("\nMobil 2");
mobil2.infoMobil_3355();

console.log("\nMobil 3");
mobil3.infoMobil_3355();


console.log("\n===== LOG KERUSAKAN MOBIL 1 =====");
mobil1.tampilkanLog_3355();

console.log("\n===== LOG AKTIVITAS =====");
console.log("Mobil 1: Disewa → Kerusakan dicatat → Dikembalikan");
console.log("Mobil 2: Disewa");
console.log("Mobil 3: Tidak disewa");