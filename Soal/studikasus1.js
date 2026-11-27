class MobilRental {
    constructor(merk, platNomor, tahun) {
        this.merk = merk;
        this.platNomor = platNomor;
        this.tahun = tahun;
        this.statusSewa = "Tersedia";
    }

    sewaMobil() {
        this.statusSewa = "Disewa";
    }

    kembalikanMobil() {
        this.statusSewa = "Tersedia";
    }

    infoMobil() {
        console.log(`Merk       : ${this.merk}`);
        console.log(`Plat Nomor : ${this.platNomor}`);
        console.log(`Tahun      : ${this.tahun}`);
    }

    statusKetersediaan() {
        console.log(`Status     : ${this.statusSewa}`);
    }
}


const mobil1 = new MobilRental("Toyota Avanza", "AB 1234 CD", 2022);
const mobil2 = new MobilRental("Honda Brio", "AB 5678 EF", 2023);
const mobil3 = new MobilRental("Mitsubishi Xpander", "AB 9012 GH", 2021);


mobil1.sewaMobil();
mobil2.sewaMobil();

mobil1.kembalikanMobil();


console.log("=== INFORMASI SEMUA MOBIL ===");

console.log("\nMobil 1");
mobil1.infoMobil();

console.log("\nMobil 2");
mobil2.infoMobil();

console.log("\nMobil 3");
mobil3.infoMobil();


console.log("\n=== STATUS KETERSEDIAAN ===");

console.log("\nMobil 1");
mobil1.statusKetersediaan();

console.log("\nMobil 2");
mobil2.statusKetersediaan();

console.log("\nMobil 3");
mobil3.statusKetersediaan();