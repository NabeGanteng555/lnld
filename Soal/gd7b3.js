class Perangkat {
  nyalakan() {
    console.log("Perangkat menyala.");
  }
}

class Laptop extends Perangkat {
  nyalakan() {
    console.log("Laptop menyala dengan menekan tombol power.");
  }
}

class Ponsel extends Perangkat {
  nyalakan() {
    console.log("Ponsel menyala dengan menekan tombol samping.");
  }
}

function nyalakanPerangkat(perangkat) {
  perangkat.nyalakan();
}

const laptopKu = new Laptop();
const ponselKu = new Ponsel();

nyalakanPerangkat(laptopKu);
nyalakanPerangkat(ponselKu);