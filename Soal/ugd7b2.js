class Pekerjaan_3355 {
    tugasUtama_3355() {
        console.log("Tugas utama pekerjaan");
    }
}

class Dokter_3355 extends Pekerjaan_3355 {
    tugasUtama_3355() {
        console.log("Dokter memeriksa dan mengobati pasien");
    }
}

class Guru_3355 extends Pekerjaan_3355 {
    tugasUtama_3355() {
        console.log("Guru mengajar dan mendidik siswa");
    }
}

class Petani_3355 extends Pekerjaan_3355 {
    tugasUtama_3355() {
        console.log("Petani menanam dan merawat tanaman");
    }
}

function tampilkanTugasUtama_3355(pekerjaan) {
    pekerjaan.tugasUtama_3355();
}

const dokter_3355 = new Dokter_3355();
const guru_3355 = new Guru_3355();
const petani_3355 = new Petani_3355();

tampilkanTugasUtama_3355(dokter_3355);
tampilkanTugasUtama_3355(guru_3355);
tampilkanTugasUtama_3355(petani_3355);