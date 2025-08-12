class Person {
    constructor(nama) {
        this.nama = nama;
    }
    sapa() {
        console.log(`Halo, saya ${this.nama}`);
    }
}

class Pelajar extends Person {
    constructor(nama, sekolah) {
        super(nama);
        this.sekolah = sekolah;
    }
    info() {
        console.log(`${this.nama} bersekolah di ${this.sekolah}`);
    }
}

const siswa1 = new Pelajar("Ani", "SMK TI Bazma");
siswa1.sapa();
siswa1.info();
