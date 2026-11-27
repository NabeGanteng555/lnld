class TolRFID {
    potongTarif(transaksi) {
        console.log(`[RFID TAP] Memotong saldo kartu golongan ${transaksi.golongan} sebesar Rp ${transaksi.biaya} via sensor antena.`);
    }
}

class TolOnBoardUnit {
    potongTarif(transaksi) {
        console.log(`[OBU SENSOR] Mendeteksi transponder mobil golongan ${transaksi.golongan}, memotong debit Rp ${transaksi.biaya} otomatis.`);
    }
}

class ReaderTolMacet {
    gesekKarcis(transaksi) {
        console.log("Membaca karcis tol...");
    }
}

function prosesGerbangTol(pembacaKartu, dataBiaya, golonganKendaraan) {
    let palangTolTerangkat = false;

    try {
        palangTolTerangkat = true;
        console.log("[PALANG TOL] Motor hidrolik aktif, palang gerbang terangkat ke atas.");

        if (typeof dataBiaya !== "number" && typeof dataBiaya !== "string") {
            throw new Error("Format tarif tol tidak terbaca oleh sistem!");
        }

        let biayaValid = Number(dataBiaya);

        if (Number.isNaN(biayaValid)) {
            throw new Error("Format tarif tol tidak terbaca oleh sistem!");
        }

        if (biayaValid <= 0) {
            throw new Error("Besaran tarif tol tidak valid (harus lebih besar dari 0)!");
        }

        let transaksi = {
            biaya: biayaValid,
            golongan: golonganKendaraan
        };

        pembacaKartu.potongTarif(transaksi);

        console.log("[SUKSES] Pembayaran tol terverifikasi, lampu hijau menyala.");

    } catch (error) {
        console.log("[PALANG DITAHAN] Transaksi tol gagal diproses: " + error.message);

    } finally {
        if (palangTolTerangkat === true) {
            palangTolTerangkat = false;
            console.log("[FINALLY CLEANUP] Menurunkan palang gerbang tol, menyalakan lampu merah stop, dan merekam nomor polisi ke server.");
        }
    }
}


console.log("\n--- UJI 1: SUKSES RFID ---");
prosesGerbangTol(
    new TolRFID(),
    10500,
    "Golongan 1 (Sedan)"
);

console.log("\n--- UJI 2: SUKSES OBU ---");
prosesGerbangTol(
    new TolOnBoardUnit(),
    "25000",
    "Golongan 3 (Truk)"
);

console.log("\n--- UJI 3: GAGAL VALIDASI ---");
prosesGerbangTol(
    new TolRFID(),
    [5000, 10000],
    "Golongan 1"
);

console.log("\n--- UJI 4: GAGAL DUCK TYPING ---");
prosesGerbangTol(
    new ReaderTolMacet(),
    17000,
    "Golongan 1"
);