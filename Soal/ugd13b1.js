class DataKlaim {
    constructor(namaNasabah, nomorPolis, nominalKlaim, batasPlafon) {
        this.namaNasabah = namaNasabah;
        this.nomorPolis = nomorPolis;
        this.nominalKlaim = nominalKlaim;
        this.batasPlafon = batasPlafon;
    }
}

class ValidatorKlaim {
    validasi(klaim) {
        if (klaim.nominalKlaim <= 0 || klaim.nominalKlaim > klaim.batasPlafon) {
            throw new Error("Klaim tidak valid! Nominal klaim melebihi batas plafon atau tidak sesuai.");
        }
        return true;
    }
}

class KalkulatorKlaim {
    hitungBersih(klaim) {
        return klaim.nominalKlaim - 25000;
    }
}

class KuitansiPrinter {
    cetak(klaim, danaBersih) {
        console.log("==========================================");
        console.log("KUITANSI PENCAIRAN KLAIM ASURANSI");
        console.log(`Nasabah : ${klaim.namaNasabah} (${klaim.nomorPolis})`);
        console.log(`Klaim Awal : Rp ${klaim.nominalKlaim}`);
        console.log(`Cair Bersih : Rp ${danaBersih}`);
        console.log("==========================================");
    }
}

class KlaimRepository {
    simpan(klaim) {
        console.log("Data klaim polis " + klaim.nomorPolis + " berhasil disimpan ke database.");
    }
}

function prosesPengajuanKlaim(klaim) {
    const validator = new ValidatorKlaim();
    const kalkulator = new KalkulatorKlaim();
    const printer = new KuitansiPrinter();
    const repository = new KlaimRepository();

    try {
        validator.validasi(klaim);
        const danaBersih = kalkulator.hitungBersih(klaim);
        printer.cetak(klaim, danaBersih);
        repository.simpan(klaim);
    } catch (error) {
        console.log("Pengajuan Gagal: " + error.message);
    }
}

const klaim1 = new DataKlaim(
    "Raka Pratama", "POL-8821", 2000000, 5000000
);

prosesPengajuanKlaim(klaim1);

const klaim2 = new DataKlaim(
    "Dewi", "POL-9910", 7500000, 5000000
);

prosesPengajuanKlaim(klaim2);