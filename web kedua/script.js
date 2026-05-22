// Database Kamus Kosakata (Silakan ditambah atau disesuaikan lagi katanya)
const kamusData = [
    { inggris: "Eat", indonesia: "Makan", muyu: "Ani" },
    { inggris: "Drink", indonesia: "Minum", muyu: "Og ani"},
    { inggris: "Water", indonesia: "Air", muyu: "Ok"},
    { inggris: "House", indonesia: "Rumah", muyu: "Ambip"},
    { inggris: "Man", indonesia: "Laki-laki", muyu: "Katuk"},
    { inggris: "Woman", indonesia: "Perempuan", muyu: "Kon"},
    { inggris: "Father", indonesia: "Ayah / Bapak", muyu: "Emba" },
    { inggris: "Mother", indonesia: "Ibu / Mama", muyu: "Ena" },
    { inggris: "Good", indonesia: "Bagus / Baik", muyu: "Amba" },
    { inggris: "One", indonesia: "Satu", muyu: "Kupkop" }
];

const dictionaryBody = document.getElementById('dictionaryBody');
const searchInput = document.getElementById('searchInput');
const noResult = document.getElementById('noResult');

// Fungsi untuk menampilkan semua data ke dalam tabel
function tampilkanData(data) {
    dictionaryBody.innerHTML = "";
    
    if (data.length === 0) {
        noResult.style.display = "block";
        return;
    }
    
    noResult.style.display = "none";
    
    data.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${item.inggris}</strong></td>
            <td>${item.indonesia}</td>
            <td><span style="color: #2c3e50; font-weight: 500;">${item.muyu}</span></td>
        `;
        dictionaryBody.appendChild(row);
    });
}

// Fungsi Pencarian Real-time
searchInput.addEventListener('input', (e) => {
    const kataKunci = e.target.value.toLowerCase().trim();
    
    const hasilFilter = kamusData.filter(item => {
        return item.inggris.toLowerCase().includes(kataKunci) || 
               item.indonesia.toLowerCase().includes(kataKunci) || 
               item.muyu.toLowerCase().includes(kataKunci);
    });
    
    tampilkanData(hasilFilter);
});

// Jalankan fungsi pertama kali saat halaman dimuat
tampilkanData(kamusData);