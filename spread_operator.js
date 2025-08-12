// Array
const angka1 = [1, 2, 3];
const angka2 = [4, 5, 6];
const gabunganArray = [...angka1, ...angka2];
console.log(gabunganArray);

// Object
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
const gabunganObj = { ...obj1, ...obj2 };
console.log(gabunganObj);
