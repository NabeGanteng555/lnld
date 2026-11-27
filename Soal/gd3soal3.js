class KendaraanRental {
    #nomorRangka;
    constructor(merk, warna, nomorRangka) {
        this.merk = merk;
        this.warna = warna;
        this.#nomorRangka = nomorRangka;
    }
    tampilkanData3355() {
        console.log("Mobil " + this.merk + " warna " + this.warna);
    }
}
const mobil1 = new KendaraanRental(
    "Cherry",
    "Hitam",
    "C17278"
);
function createKendaraan3355(merk, warna, nomorRangka) {
    return new KendaraanRental(merk, warna, nomorRangka);
}
const mobil2 = createKendaraan3355(
    "Hyundai",
    "Pink",
    "H13083"
);
const kendaraanProto = {
    tampilkanData3355: function() {
        console.log("Mobil " + this.merk + " warna " + this.warna);
    }
};
const mobil3 = Object.create(kendaraanProto);
mobil3.merk = "Lepas";
mobil3.warna = "Hijau";
mobil3.nomorRangka = "L20420";

mobil1.tampilkanData3355();
mobil2.tampilkanData3355();
mobil3.tampilkanData3355();