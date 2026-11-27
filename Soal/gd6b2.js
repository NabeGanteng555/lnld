class Perangkat {
  constructor(nama) {
    if (new.target === Perangkat) {
      throw new Error("Perangkat adalah kelas abstrak!");
    }
    this.nama = nama;
    this.aktif = false;
  }

  status() {
    throw new Error("Metode status() harus diimplementasikan!");
  }

  nyalakan() {
    this.aktif = true;
    return `${this.nama} dinyalakan.`;
  }

  matikan() {
    this.aktif = false;
    return `${this.nama} dimatikan.`;
  }
}

const IDapatDiatur = {
  atur(nilai) {
    throw new Error("Metode atur() harus diimplementasikan!");
  }
};

const IPenjadwalan = {
  jadwalkan(jam) {
    throw new Error("Metode jadwalkan() harus diimplementasikan!");
  }
};

class Lampu extends Perangkat {
  constructor(nama) {
    super(nama);
    this.kecerahan = 0;
  }

  status() {
    return `${this.nama}: ${this.aktif ? 'ON' : 'OFF'}, kecerahan ${this.kecerahan}%`;
  }

  atur(nilai) {
    this.kecerahan = nilai;
    return `Kecerahan ${this.nama} diatur ke ${nilai}%.`;
  }

  jadwalkan(jam) {
    return `${this.nama} dijadwalkan menyala pukul ${jam}.`;
  }
}

class AC extends Perangkat {
  constructor(nama) {
    super(nama);
    this.suhu = 0;
  }

  status() {
    return `${this.nama}: ${this.aktif ? 'ON' : 'OFF'}, suhu ${this.suhu}°C`;
  }

  atur(nilai) {
    this.suhu = nilai;
    return `Suhu ${this.nama} diatur ke ${nilai}°C.`;
  }

  jadwalkan(jam) {
    return `${this.nama} dijadwalkan menyala pukul ${jam}.`;
  }
}

try {
  new Perangkat("X");
} catch (e) {
  console.log("Error:", e.message);
}

const daftar1 = new Lampu("Lampu Tamu");
const daftar2 = new AC("AC Kamar");

console.log(daftar1.nyalakan());
console.log(daftar2.nyalakan());
console.log(daftar1.atur(70));
console.log(daftar2.atur(22));
console.log(daftar2.jadwalkan("22:00"));
console.log(daftar1.status());
console.log(daftar2.status());