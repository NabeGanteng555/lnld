class Karyawan {
    constructor(nama, departemen, idKaryawan) {
        this.nama = nama;
        this.departemen = departemen;
        this.idKaryawan = idKaryawan;
        this.statusKerja = "Aktif";
    }

    ambilCuti() {
        this.statusKerja = "Cuti";
    }

    kembaliKerja() {
        this.statusKerja = "Aktif";
    } 

    infoKaryawan() {
        console.log(`Nama        : ${this.nama}`);
        console.log(`Departemen  : ${this.departemen}`);
        console.log(`ID Karyawan : ${this.idKaryawan}`);
    }

    statusKeaktifan() {
        console.log(`Status Kerja: ${this.statusKerja}`);
    }
}

const karyawan1 = new Karyawan(
    "Budi Santoso",
    "IT",
    "K001"
);

const karyawan2 = new Karyawan(
    "Siti Aminah",
    "Marketing",
    "K002"
);

const karyawan3 = new Karyawan(
    "Andi Wijaya",
    "Keuangan",
    "K003"
);


karyawan1.ambilCuti();
karyawan2.ambilCuti();

karyawan1.kembaliKerja();


console.log("=== INFORMASI SEMUA KARYAWAN ===");

console.log("\nKaryawan 1");
karyawan1.infoKaryawan();

console.log("\nKaryawan 2");
karyawan2.infoKaryawan();

console.log("\nKaryawan 3");
karyawan3.infoKaryawan();


console.log("\n=== STATUS KERJA KARYAWAN ===");

console.log("\nKaryawan 1");
karyawan1.statusKeaktifan();

console.log("\nKaryawan 2");
karyawan2.statusKeaktifan();

console.log("\nKaryawan 3");
karyawan3.statusKeaktifan();    