class Perangkat_3355 {
    constructor(nama, tahun){
        this.nama = nama;
        this.tahun = tahun;

    }
    inf0_3355(){
        console.log(`${this.nama} dibuat pada tahun ${this.tahun}`);
    }
}

class Laptop_3355 extends Perangkat_3355 {
    constructor (nama, tahun, processor){
        super (nama, tahun);
        this.processor = processor;
    }
    spesifikasi_3355(){
        console.log(`${this.nama} menggunakan processor ${this.processor}`);
        console.log(`${this.nama} Diproduksi tahun ${this.tahun}`)
    }
}

class LaptopGaming_3355 extends Laptop_3355 {
    constructor(nama, tahun, processor, grafis) {
        super(nama, tahun, processor)
        this.grafis = grafis
    }

    infoLaptopGaming_3355() {
        console.log (`${this.nama} diproduksi tahun ${this.tahun}`)
        console.log (`${this.nama} Menggunakan processor ${this.processor}`)
        console.log (`${this.nama} menggunakan kartu graifs ${this.grafis} untuk bermaimn game\n`)
    }
}

const laptop1 = new Laptop_3355(`Asus`,2024,`Intel i7`)
const laptop2 = new Laptop_3355(`Lenovo`, 2023,`AMD Ryzen 5`)
const laptop3 = new LaptopGaming_3355 (`Razer`,2025,`Ryzen 7`, `RTX 4060`)
const laptop4 = new LaptopGaming_3355 (`MSI`,2024,`Intel i9`, `RTX 4070`)

console.log (`=== Objek Laptop ===`)
laptop1.spesifikasi_3355()
laptop2.spesifikasi_3355()
console.log (`=== Objek Laptop Gaming ===`)
laptop3.infoLaptopGaming_3355()
laptop4.infoLaptopGaming_3355()