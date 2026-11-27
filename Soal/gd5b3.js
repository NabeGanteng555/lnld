class Karakter {
    constructor(nama, role) {
        this.nama = nama;
        this.role = role;
    }

    serang() {
        console.log(
            "Karakter melakukan serangan dasar."
        );
    }

    gunakanSkill() {
        console.log(
            "Karakter menggunakan skill khusus."
        );
    }
}

class Penyihir extends Karakter {
    constructor(nama) {
        super(nama, "Mage");
    }

    serang() {
        console.log(
            `Penyihir ${this.nama} menembakkan bola api!`
        );
    }

    gunakanSkill() {
        console.log(
            `Penyihir ${this.nama} mengeluarkan sihir badai salju!`
        );
    }
}

class Ksatria extends Karakter {
    constructor(nama) {
        super(nama, "Tank");
    }

    serang() {
        console.log(
            `Ksatria ${this.nama} menebas musuh dengan pedang!`
        );
    }

    gunakanSkill() {
        console.log(
            `Ksatria ${this.nama} menggunakan skill perisai pelindung!`
        );
    }
}

const karakter = new Karakter("Alex", "Fighter");
const penyihir = new Penyihir("Luna");
const ksatria = new Ksatria("Arthur");

console.log("=== Karakter ===");
console.log(
    `Nama: ${karakter.nama}, Role: ${karakter.role}`
);
karakter.serang();
karakter.gunakanSkill();

console.log("\n=== Penyihir ===");
console.log(
    `Nama: ${penyihir.nama}, Role: ${penyihir.role}`
);
penyihir.serang();
penyihir.gunakanSkill();

console.log("\n=== Ksatria ===");
console.log(
    `Nama: ${ksatria.nama}, Role: ${ksatria.role}`
);
ksatria.serang();
ksatria.gunakanSkill();