class Supir {
    constructor(nama, jumlah) {
        this.nama = nama;
        this.#jumlah = 0;
    }
    
    #jumlah

    tambahKomisi3355(jumlah) {
        this.#jumlah+=jumlah
        console.log (`Komisi berhasil di tambah`)
    }

    getInfo3355() {
        console.log (`Supir: ${this.nama} | Total Komisi Private: Rp ${this.#jumlah}`)
    }

}
const supir1 = new Supir("Joko",0);
supir1.tambahKomisi3355(50000);
supir1.getInfo3355();