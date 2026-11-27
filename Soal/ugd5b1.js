class Pelayan {
    catatPesanan_3355(...args) {
        if (args.length === 1) {
            return "Memesan 1 porsi " + args[0];
        } else if (args.length === 2) {
            return "Memesan " + args[1] + " porsi " + args[0];
        } else if (args.length === 3) {
            return "Memesan " + args[1] + " porsi " + args[0]
                + " dengan catatan: " + args[2];
        }
    }
}

const pelayan3355 = new Pelayan();

console.log(pelayan3355.catatPesanan_3355("Nasi Goreng"));
console.log(pelayan3355.catatPesanan_3355("Mie Ayam", 2));
console.log(pelayan3355.catatPesanan_3355("Ayam Bakar", 3, "Tanpa sayur"));