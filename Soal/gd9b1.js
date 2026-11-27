function prosesPesan(isiPesan) {
    if (typeof isiPesan === "number") {
        console.log("Kode Token Keamanan: " + isiPesan);
    } else if (typeof isiPesan === "string") {
        console.log("Pesan Broadcast: " + isiPesan);
    } else if (typeof isiPesan === "object" && isiPesan !== null) {
        console.log(
            "Dari: " + isiPesan.pengirim +
            " | Ke: " + isiPesan.penerima +
            " | Konten: " + isiPesan.teks
        );
    }
}

let pesan = 2092;
prosesPesan(pesan);

pesan = "Sistem akan segera diperbarui";
prosesPesan(pesan);

pesan = {pengirim: "Admin", penerima: "Semua Pengguna", teks: "Harap logout sebelum pemeliharaan sistem"};
prosesPesan(pesan);