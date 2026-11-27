class Kendaraan {
    constructor(plat, tarifPerHari) {
        if (new.target === Kendaraan) {
            throw new Error("Kendaraan adalah kelas abstrak!");
        }

        this.plat = plat;
        this.tarifPerHari = tarifPerHari;
    }

    hitungSewa(hari) {
        throw new Error(
            "Metode hitungSewa() harus diimplementasikan!"
        );
    }

    info(hari) {
        return `${this.constructor.name} - ${this.plat} - ` +
            `${hari} hari: Rp${this.hitungSewa(hari).toLocaleString("id-ID")}`;
    }
}

class Motor extends Kendaraan {
    hitungSewa(hari) {
        return this.tarifPerHari * hari;
    }
}

class Mobil extends Kendaraan {
    constructor(plat, tarifPerHari, denganSupir = false) {
        super(plat, tarifPerHari);
        this.denganSupir = denganSupir;
    }

    hitungSewa(hari) {
        const biayaSupir = this.denganSupir
            ? 150000 * hari
            : 0;

        return this.tarifPerHari * hari + biayaSupir;
    }
}

try {
    const kendaraan = new Kendaraan("AB 1234 CD", 100000);
} catch (error) {
    console.log(error.message);
}

const motor = new Motor("AB 2345 EF", 80000);
const mobil = new Mobil("AB 6789 GH", 300000, true);
console.log(motor.info(3));
console.log(mobil.info(2));