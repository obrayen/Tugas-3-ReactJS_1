let a = 10;
let b = 5;
const tambah = (a, b) => a + b;
const kurang = (a, b) => a - b;
const kali = (a, b) => a * b;
const bagi = (a, b) => a / b;
const pangkat = (a, b) => Math.pow(a, b);
const modulus = (a, b) => a % b;

console.log(`Hasil penjumlahan: ${tambah(a, b)}`);
console.log(`Hasil pengurangan: ${kurang(a, b)}`);
console.log(`Hasil perkalian: ${kali(a, b)}`);
console.log(`Hasil pembagian: ${bagi(a, b)}`);
console.log(`Hasil perpangkatan: ${pangkat(a, b)}`);
console.log(`Hasil modulus: ${modulus(a, b)}`);