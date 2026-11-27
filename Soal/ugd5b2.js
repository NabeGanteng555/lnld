class Menu {
    #kodeMenu;

    constructor(kodeMenu, namaMenu, harga) {
        this.#kodeMenu = kodeMenu;
        this.namaMenu = namaMenu;
        this.harga = harga;
    }

    caraSaji() {
        console.log("Dihidangkan di atas meja pelanggan.");
    }
}

class Makanan extends Menu {
    constructor(kodeMenu, namaMenu, harga) {
        super(kodeMenu, namaMenu, harga);
    }

    caraSaji() {
        console.log("Makanan " + this.namaMenu +
            " disajikan hangat di atas piring.");
    }
}

class Minuman extends Menu {
    constructor(kodeMenu, namaMenu, harga) {
        super(kodeMenu, namaMenu, harga);
    }

    caraSaji() {
        console.log("Minuman " + this.namaMenu +
            " disajikan dingin di dalam gelas.");
    }
}

const makanan3355 = new Makanan("M001", "Nasi Goreng", 20000);
const minuman3355 = new Minuman("D001", "Es Teh", 5000);

makanan3355.caraSaji();
minuman3355.caraSaji();