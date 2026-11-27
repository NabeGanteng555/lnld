class PemutarAudio {
    putarMedia(judul) {
        console.log("Memutar file audio lagu: " + judul);
    }
}

class PemutarVideo {
    putarMedia(judul) {
        console.log("Menampilkan video film berdurasi penuh: " + judul);
    }
}

function jalankanMedia(player, judul) {
    player.putarMedia(judul);
}

const audio = new PemutarAudio();
const video = new PemutarVideo();

jalankanMedia(audio, "High on Life");
jalankanMedia(video, "Project: Hail Mary");