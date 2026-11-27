class Pecahan_3355 {
    constructor(p, q) {
        this.pembilang = p;
        this.penyebut = q;
    }

    add_3355(x) {
        const pembilangBaru =
            this.pembilang * x.penyebut +
            x.pembilang * this.penyebut;

        const penyebutBaru =
            this.penyebut * x.penyebut;

        return new Pecahan_3355(
            pembilangBaru,
            penyebutBaru
        );
    }

    toString_3355() {
        return `${this.pembilang}/${this.penyebut}`;
    }
}

const a_3355 = new Pecahan_3355(1, 2);
const b_3355 = new Pecahan_3355(1, 3);

const hasil_3355 = a_3355.add_3355(b_3355);

console.log(hasil_3355.toString_3355());