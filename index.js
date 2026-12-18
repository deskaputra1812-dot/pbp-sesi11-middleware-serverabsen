const mahasiswaNim = '20250040030'; // Sesuaikan dengan NIM yang ada di tabelmu
const updatedData = {
    nim: '20250040030',
    nama: 'Deska Wahyu Eka Putra',
    prodi: 'Keperawatan'
};

fetch(`http://localhost:3000/mahasiswa/${mahasiswaNim}`, {
    method: 'PUT',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(updatedData)
})
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error('Error:', error));