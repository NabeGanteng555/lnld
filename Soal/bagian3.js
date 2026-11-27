class KarakterGame {
    constructor(username, kelasKarakter, level) {
        this.username = username;
        this.kelasKarakter = kelasKarakter;
        this.level = level;
    }

    loginPemain() {
        console.log("Player " + this.username + 
            " telah login sebagai " + this.kelasKarakter + 
            " level " + this.level + ".");
    }
}

const player1 = new KarakterGame("Kirit0", "Swordsman", 45);

player1.loginPemain();

function buatKarakter(username, kelasKarakter, level) {
    return {
        username: username,
        kelasKarakter: kelasKarakter,
        level: level,

        loginPemain: function() {
            console.log("Player " + this.username + 
                " telah login sebagai " + this.kelasKarakter + 
                " level " + this.level + ".");
        }
    };
}

const player2 = buatKarakter("Asuna99", "Healer", 42);

player2.loginPemain();

const karakterPrototype = {
    loginPemain: function() {
        console.log("Player " + this.username + 
            " telah login sebagai " + this.kelasKarakter + 
            " level " + this.level + ".");
    }
};

const player3 = Object.create(karakterPrototype);

player3.username = "KleinBro";
player3.kelasKarakter = "Warrior";
player3.level = 40;

player3.loginPemain();