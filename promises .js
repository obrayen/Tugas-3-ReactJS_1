const getData = () => {
    return new Promise((resolve) => {
        setTimeout(() => resolve("Data berhasil diambil!"), 1000);
    });
};

// Versi async/await
const ambilData = async () => {
    const hasil = await getData();
    console.log(hasil);
};

ambilData();
