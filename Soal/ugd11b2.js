class SukuCadang {
    constructor(nama, harga, stok) {
        this.nama = nama;
        this.harga = harga;
        this.stok = stok;
    }
}

class Bengkel {
    static totalServis = 0;

    constructor(nama) {
        this.nama = nama;
        this.daftarSukuCadang = [];
    }

    tambahSukuCadang(sukuCadang) {
        if (!(sukuCadang instanceof SukuCadang)) {
            throw new Error("Hanya objek SukuCadang yang dapat ditambahkan!");
        }

        this.daftarSukuCadang.push(sukuCadang);
    }

    pakai(nama, jumlah) {
        const sukuCadang = this.daftarSukuCadang.find(
            item => item.nama === nama
        );

        if (!sukuCadang) {
            throw new Error(`Suku cadang ${nama} tidak ditemukan!`);
        }

        if (sukuCadang.stok < jumlah) {
            throw new Error(`Stok ${nama} tidak mencukupi!`);
        }

        sukuCadang.stok -= jumlah;
        Bengkel.totalServis++;

        console.log(
            `[DIPAKAI] ${jumlah} ${nama} senilai Rp ${sukuCadang.harga * jumlah}.`
        );
    }

    static hitungNilaiStok(bengkel) {
        return bengkel.daftarSukuCadang.reduce(
            (total, item) => total + (item.harga * item.stok), 0
        );
    }
}


const bengkel = new Bengkel("Bengkel Maju Jaya");

bengkel.tambahSukuCadang(new SukuCadang("Oli Mesin", 55000, 12));
bengkel.tambahSukuCadang(new SukuCadang("Kampas Rem", 85000, 6));

try {
    bengkel.pakai("Oli Mesin", 2);
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

try {
    bengkel.pakai("Kampas Rem", 8);
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

try {
    bengkel.pakai("Busi", 1);
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

try {
    bengkel.tambahSukuCadang({ nama: "Suku Cadang Palsu" });
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

console.log(
    "Nilai Stok Akhir: Rp " + Bengkel.hitungNilaiStok(bengkel)
);

console.log("Total Servis Berhasil:", Bengkel.totalServis);