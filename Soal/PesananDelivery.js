class PesananDelivery {
    constructor(idPesanan, namaPelanggan, koordinatGPS) {
        this.idPesanan = idPesanan;
        this.namaPelanggan = namaPelanggan;
        this.#koordinatGPS = koordinatGPS;

        this.statusMembership = "Aktif";
        this.#saldoDeposit = 0;
    }

    #koordinatGPS;
    #saldoDeposit;

    suspendMember() {
        this.statusMembership = "Dibekukan";
    }

    aktifkanMember() {
        this.statusMembership = "Aktif";
    }

    topupSaldo(nominal) {
        this.#saldoDeposit = this.#saldoDeposit + nominal;
    }

    infoMember() {
        console.log("ID Pesanan     :", this.idPesanan);
        console.log("Nama Pelanggan :", this.namaPelanggan);
        console.log("Status Member  :", this.statusMembership);
        console.log("Saldo Deposit  : Rahasia");
    }
}

module.exports = PesananDelivery;