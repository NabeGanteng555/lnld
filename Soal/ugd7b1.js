class HitungLuas_3355 {
    luas(sisi, lebar) {
        if (arguments.length === 1) {
            console.log("Luas persegi: " + sisi * sisi);
        } else if (arguments.length === 2) {
            console.log("Luas persegi panjang: " + sisi * lebar);
        } else {
            console.log("Jumlah parameter tidak sesuai.");
        }
    }
}

const hitung_3355 = new HitungLuas_3355();

hitung_3355.luas(5);
hitung_3355.luas(6, 4);
hitung_3355.luas(2, 3, 4);