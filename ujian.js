// --- 1. AMBIL DATA DARI LOCAL STORAGE ---
// Kita butuh DUA kunci sekarang: Paket apa? dan Mapel apa?
const paketAktif = localStorage.getItem('user_paket'); // Contoh: "Paket A (Setara SD)"
const mapelAktif = localStorage.getItem('current_mapel'); // Contoh: "matematika"

// Cek data (Debugging)
console.log("Paket:", paketAktif);
console.log("Mapel:", mapelAktif);

// Validasi: Jika data tidak lengkap, kembalikan ke dashboard
if (!paketAktif || !mapelAktif) {
    alert("Data sesi tidak valid! Harap pilih paket dari halaman awal.");
    window.location.href = 'dashboard.html';
}

// Update Judul Halaman
document.getElementById('judulMapel').innerText = `${paketAktif} - ${mapelAktif.toUpperCase()}`;


// --- 2. DATABASE SOAL (STRUKTUR BERTINGKAT) ---
// Perhatikan: Kuncinya harus SAMA PERSIS dengan yang ada di index.html
const databaseSoal = {
    // === PAKET A (SD) ===
    "Paket A (Setara SD)": {
        'matematika':[
            { "q": "24 + 36 = …", "options": ["50", "60", "70", "80"], "answer": 1 },
            { "q": "80 − 45 = …", "options": ["25", "30", "35", "40"], "answer": 2 },
            { "q": "7 × 6 = …", "options": ["36", "40", "42", "48"], "answer": 2 },
            { "q": "72 ÷ 8 = …", "options": ["7", "8", "9", "10"], "answer": 2 },
            { "q": "9² = …", "options": ["18", "27", "72", "81"], "answer": 3 },
          
            { "q": "Pecahan senilai dengan ½ adalah …", "options": ["1/3", "2/4", "3/5", "4/7"], "answer": 1 },
            { "q": "¼ dari 40 adalah …", "options": ["5", "8", "10", "20"], "answer": 2 },
            { "q": "0,5 dalam bentuk pecahan adalah …", "options": ["1/4", "1/3", "1/2", "2/3"], "answer": 2 },
            { "q": "Keliling persegi sisi 6 cm adalah …", "options": ["18 cm", "24 cm", "30 cm", "36 cm"], "answer": 1 },
            { "q": "Luas persegi sisi 8 cm adalah …", "options": ["16", "32", "64", "72"], "answer": 2 },
          
            { "q": "1 jam = …", "options": ["30 menit", "45 menit", "60 menit", "90 menit"], "answer": 2 },
            { "q": "Bilangan genap adalah …", "options": ["15", "21", "28", "35"], "answer": 2 },
            { "q": "Bilangan prima terkecil adalah …", "options": ["1", "2", "3", "4"], "answer": 1 },
            { "q": "5 lusin sama dengan …", "options": ["50", "55", "60", "65"], "answer": 2 },
            { "q": "3/4 dari 20 adalah …", "options": ["10", "12", "15", "18"], "answer": 2 },
          
            { "q": "Sudut siku-siku besarnya …", "options": ["45°", "60°", "90°", "180°"], "answer": 2 },
            { "q": "1 kg = …", "options": ["100 g", "500 g", "1.000 g", "10.000 g"], "answer": 2 },
            { "q": "12 + 18 ÷ 6 = …", "options": ["5", "15", "18", "30"], "answer": 1 },
            { "q": "Rata-rata dari 4, 6, 10 adalah …", "options": ["5", "6", "7", "8"], "answer": 3 },
            { "q": "Bangun datar yang memiliki 3 sisi adalah …", "options": ["Persegi", "Lingkaran", "Segitiga", "Persegi panjang"], "answer": 2 },
          
            { "q": "100 ÷ 5 = …", "options": ["15", "20", "25", "30"], "answer": 1 },
            { "q": "6 × 9 = …", "options": ["45", "48", "54", "56"], "answer": 2 },
            { "q": "Bilangan ganjil adalah …", "options": ["8", "10", "12", "15"], "answer": 3 },
            { "q": "½ + ½ = …", "options": ["½", "1", "1½", "2"], "answer": 1 },
            { "q": "25% dari 200 = …", "options": ["25", "50", "75", "100"], "answer": 1 },
          
            { "q": "Panjang penggaris standar adalah …", "options": ["20 cm", "25 cm", "30 cm", "50 cm"], "answer": 2 },
            { "q": "4² = …", "options": ["8", "12", "16", "20"], "answer": 2 },
            { "q": "60 menit = …", "options": ["½ jam", "1 jam", "1½ jam", "2 jam"], "answer": 1 },
            { "q": "Bilangan kelipatan 5 adalah …", "options": ["12", "18", "20", "22"], "answer": 2 },
            { "q": "Luas persegi panjang p=10 l=4 adalah …", "options": ["20", "40", "60", "80"], "answer": 1 },
          
            { "q": "7 + 8 × 2 = …", "options": ["30", "23", "22", "16"], "answer": 1 },
            { "q": "Pecahan terkecil adalah …", "options": ["1/2", "2/3", "3/4", "1/4"], "answer": 3 },
            { "q": "90 − 55 = …", "options": ["25", "30", "35", "40"], "answer": 2 },
            { "q": "3 × 12 = …", "options": ["24", "30", "36", "48"], "answer": 2 },
            { "q": "Bangun datar tanpa sudut adalah …", "options": ["Persegi", "Segitiga", "Lingkaran", "Jajar genjang"], "answer": 2 },
          
            { "q": "10 × 10 = …", "options": ["10", "50", "100", "1000"], "answer": 2 },
            { "q": "2 jam = …", "options": ["60 menit", "90 menit", "120 menit", "180 menit"], "answer": 2 },
            { "q": "Pecahan 3/6 disederhanakan menjadi …", "options": ["1/3", "1/2", "2/3", "3/4"], "answer": 1 },
            { "q": "45 ÷ 9 = …", "options": ["4", "5", "6", "7"], "answer": 1 },
            { "q": "Hasil dari 5 + 15 − 10 adalah …", "options": ["5", "10", "15", "20"], "answer": 1 }
          ],
        'bahasa': [
            { "q": "Lawan kata besar adalah …", "options": ["Panjang", "Tinggi", "Kecil", "Lebar"], "answer": 2 },
            { "q": "Sinonim kata pandai adalah …", "options": ["Bodoh", "Pintar", "Malas", "Lemah"], "answer": 1 },
            { "q": "Kalimat tanya diakhiri tanda …", "options": [".", "!", ",", "?"], "answer": 3 },
            { "q": "Huruf kapital digunakan pada awal …", "options": ["Kata hubung", "Kata depan", "Kalimat", "Imbuhan"], "answer": 2 },
            { "q": "Kata bermain termasuk kata …", "options": ["Benda", "Kerja", "Sifat", "Ganti"], "answer": 1 },
          
            { "q": "Cerita yang bersifat khayalan disebut …", "options": ["Fakta", "Nonfiksi", "Fiksi", "Berita"], "answer": 2 },
            { "q": "Pantun bersajak …", "options": ["a-a-a-a", "a-b-a-b", "a-a-b-b", "b-b-a-a"], "answer": 1 },
            { "q": "Teks yang berisi petunjuk disebut …", "options": ["Narasi", "Deskripsi", "Prosedur", "Puisi"], "answer": 2 },
            { "q": "Kalimat perintah disebut kalimat …", "options": ["Berita", "Tanya", "Perintah", "Majemuk"], "answer": 2 },
            { "q": "Kata dan termasuk …", "options": ["Kata benda", "Kata kerja", "Kata hubung", "Kata sifat"], "answer": 2 },
          
            { "q": "Tokoh utama dalam cerita disebut …", "options": ["Antagonis", "Protagonis", "Figuran", "Narator"], "answer": 1 },
            { "q": "Cerita rakyat berasal dari …", "options": ["Sekolah", "Media", "Masyarakat", "Pemerintah"], "answer": 2 },
            { "q": "Kata baku dari aktifitas adalah …", "options": ["Aktifitas", "Aktifitas", "Aktivitas", "Aktifitas"], "answer": 2 },
            { "q": "Kalimat yang berisi pendapat disebut …", "options": ["Fakta", "Opini", "Perintah", "Tanya"], "answer": 1 },
            { "q": "Tanda baca akhir kalimat perintah adalah …", "options": [".", "?", "!", ","], "answer": 2 },
          
            { "q": "Puisi lama yang terdiri dari 4 baris disebut …", "options": ["Syair", "Pantun", "Gurindam", "Prosa"], "answer": 1 },
            { "q": "Judul buku ditulis menggunakan …", "options": ["Huruf kecil", "Huruf kapital", "Huruf miring", "Angka"], "answer": 1 },
            { "q": "Pesan dalam cerita disebut …", "options": ["Tema", "Amanat", "Tokoh", "Latar"], "answer": 1 },
            { "q": "Kata ganti orang pertama adalah …", "options": ["Dia", "Mereka", "Saya", "Kamu"], "answer": 2 },
            { "q": "Paragraf dengan gagasan utama di awal disebut …", "options": ["Induktif", "Deduktif", "Campuran", "Bebas"], "answer": 1 },
          
            { "q": "Antonim kata rajin adalah …", "options": ["Tekun", "Malas", "Pandai", "Cepat"], "answer": 1 },
            { "q": "Kata cantik termasuk kata …", "options": ["Kerja", "Benda", "Sifat", "Ganti"], "answer": 2 },
            { "q": "Kalimat berita disebut juga …", "options": ["Imperatif", "Interogatif", "Deklaratif", "Eksklamatif"], "answer": 2 },
            { "q": "Cerpen adalah singkatan dari …", "options": ["Cerita panjang", "Cerita pendek", "Cerita peristiwa", "Cerita pengalaman"], "answer": 1 },
            { "q": "Paragraf induktif memiliki ide pokok di …", "options": ["Awal", "Tengah", "Akhir", "Semua"], "answer": 2 },
          
            { "q": "Kata depan di dipisah jika menunjukkan …", "options": ["Waktu", "Tempat", "Pelaku", "Alat"], "answer": 1 },
            { "q": "Kalimat langsung menggunakan tanda …", "options": ["Kurung", "Hubung", "Petik", "Titik dua"], "answer": 2 },
            { "q": "Kata karena termasuk …", "options": ["Kata sifat", "Kata kerja", "Kata hubung", "Kata benda"], "answer": 2 },
            { "q": "Teks iklan bertujuan untuk …", "options": ["Menghibur", "Mempengaruhi", "Menceritakan", "Menjelaskan"], "answer": 1 },
            { "q": "Contoh kata baku adalah …", "options": ["Nomer", "Aktip", "Resiko", "Nomor"], "answer": 3 },
          
            { "q": "Cerita nyata disebut …", "options": ["Fiksi", "Nonfiksi", "Dongeng", "Legenda"], "answer": 1 },
            { "q": "Unsur cerita kecuali …", "options": ["Tokoh", "Alur", "Amanat", "Judul"], "answer": 3 },
            { "q": "Kalimat ajakan menggunakan kata …", "options": ["Jangan", "Tolong", "Ayo", "Sudah"], "answer": 2 },
            { "q": "Teks yang berisi pengalaman pribadi adalah …", "options": ["Deskripsi", "Narasi", "Eksposisi", "Prosedur"], "answer": 1 },
            { "q": "Kata mereka termasuk kata ganti …", "options": ["Orang pertama", "Orang kedua", "Orang ketiga", "Benda"], "answer": 2 },
          
            { "q": "Sinonim kata indah adalah …", "options": ["Buruk", "Jelek", "Elok", "Kusam"], "answer": 2 },
            { "q": "Surat resmi menggunakan bahasa …", "options": ["Santai", "Gaul", "Baku", "Daerah"], "answer": 2 },
            { "q": "Pantun terdiri dari …", "options": ["2 baris", "3 baris", "4 baris", "5 baris"], "answer": 2 },
            { "q": "Kalimat saran biasanya mengandung kata …", "options": ["Wajib", "Harus", "Sebaiknya", "Pasti"], "answer": 2 },
            { "q": "Cerita yang diwariskan turun-temurun disebut …", "options": ["Cerpen", "Novel", "Cerita rakyat", "Biografi"], "answer": 2 }
          ],
        'sains': [
            { "q": "Makhluk hidup yang dapat membuat makanan sendiri disebut …", "options": ["Heterotrof", "Autotrof", "Karnivora", "Omnivora"], "answer": 1 },
            { "q": "Bagian tumbuhan tempat terjadinya fotosintesis adalah …", "options": ["Akar", "Batang", "Daun", "Bunga"], "answer": 2 },
            { "q": "Alat pernapasan pada manusia adalah …", "options": ["Jantung", "Paru-paru", "Ginjal", "Hati"], "answer": 1 },
            { "q": "Hewan yang berkembang biak dengan bertelur disebut …", "options": ["Vivipar", "Ovipar", "Ovovivipar", "Hermafrodit"], "answer": 1 },
            { "q": "Sumber energi terbesar di bumi adalah …", "options": ["Air", "Angin", "Matahari", "Batu bara"], "answer": 2 },
          
            { "q": "Perubahan wujud dari padat ke cair disebut …", "options": ["Menguap", "Mencair", "Membeku", "Mengembun"], "answer": 1 },
            { "q": "Contoh benda cair adalah …", "options": ["Meja", "Udara", "Air", "Batu"], "answer": 2 },
            { "q": "Gaya yang menyebabkan benda jatuh ke bumi adalah …", "options": ["Gaya magnet", "Gaya gesek", "Gaya gravitasi", "Gaya dorong"], "answer": 2 },
            { "q": "Alat indera untuk melihat adalah …", "options": ["Telinga", "Hidung", "Kulit", "Mata"], "answer": 3 },
            { "q": "Organ peredaran darah manusia adalah …", "options": ["Paru-paru", "Jantung", "Lambung", "Hati"], "answer": 1 },
          
            { "q": "Tumbuhan hijau menghasilkan oksigen melalui proses …", "options": ["Respirasi", "Fotosintesis", "Fermentasi", "Transpirasi"], "answer": 1 },
            { "q": "Hewan pemakan daging disebut …", "options": ["Herbivora", "Omnivora", "Karnivora", "Insektivora"], "answer": 2 },
            { "q": "Benda yang dapat menghantarkan listrik disebut …", "options": ["Isolator", "Konduktor", "Resistor", "Generator"], "answer": 1 },
            { "q": "Planet terdekat dengan matahari adalah …", "options": ["Venus", "Bumi", "Merkurius", "Mars"], "answer": 2 },
            { "q": "Air mendidih pada suhu … derajat Celsius", "options": ["50", "75", "90", "100"], "answer": 3 },
          
            { "q": "Bagian bunga yang berfungsi sebagai alat kelamin betina adalah …", "options": ["Benang sari", "Mahkota", "Putik", "Kelopak"], "answer": 2 },
            { "q": "Rangka manusia berfungsi untuk …", "options": ["Mengedarkan darah", "Melindungi organ tubuh", "Mencerna makanan", "Mengatur pernapasan"], "answer": 1 },
            { "q": "Energi yang dimiliki benda karena geraknya disebut …", "options": ["Energi potensial", "Energi kimia", "Energi kinetik", "Energi panas"], "answer": 2 },
            { "q": "Contoh sumber energi alternatif adalah …", "options": ["Minyak bumi", "Batu bara", "Gas alam", "Angin"], "answer": 3 },
            { "q": "Bagian telinga yang berfungsi menerima getaran bunyi adalah …", "options": ["Gendang telinga", "Saluran eustachius", "Rumah siput", "Saraf pendengaran"], "answer": 0 },
          
    { "q": "Perpindahan penduduk dari desa ke kota disebut …", "options": ["Urbanisasi", "Transmigrasi", "Imigrasi", "Emigrasi"], "answer": 0 },
    { "q": "Pemerintah desa dipimpin oleh …", "options": ["Camat", "Lurah", "Kepala desa", "Bupati"], "answer": 2 },
    { "q": "Kegiatan ekonomi yang memanfaatkan sumber daya alam secara langsung adalah …", "options": ["Industri", "Pertanian", "Perdagangan", "Jasa"], "answer": 1 },
    { "q": "Barang yang digunakan untuk memenuhi kebutuhan disebut …", "options": ["Modal", "Jasa", "Barang", "Produksi"], "answer": 2 },
    { "q": "Kebutuhan sandang berarti kebutuhan akan …", "options": ["Makanan", "Pakaian", "Tempat tinggal", "Pendidikan"], "answer": 1 },

    { "q": "Kebutuhan primer adalah kebutuhan …", "options": ["Tambahan", "Mewah", "Pokok", "Sekunder"], "answer": 2 },
    { "q": "Contoh kebutuhan sekunder adalah …", "options": ["Makanan", "Pakaian", "Televisi", "Air"], "answer": 2 },
    { "q": "Contoh kebutuhan tersier adalah …", "options": ["Rumah", "Sepatu", "Mobil mewah", "Beras"], "answer": 2 },
    { "q": "Pasar adalah tempat terjadinya …", "options": ["Produksi", "Distribusi", "Konsumsi", "Jual beli"], "answer": 3 },
    { "q": "Uang berfungsi sebagai alat …", "options": ["Produksi", "Pertukaran", "Distribusi", "Konsumsi"], "answer": 1 },

    { "q": "Kegiatan ekspor adalah kegiatan …", "options": ["Membeli barang dari luar negeri", "Menjual barang ke luar negeri", "Mengirim barang antar kota", "Menjual barang di dalam negeri"], "answer": 1 },
    { "q": "Kegiatan impor adalah kegiatan …", "options": ["Menjual barang ke luar negeri", "Membeli barang dari luar negeri", "Menjual barang lokal", "Distribusi dalam negeri"], "answer": 1 },
    { "q": "Letak Indonesia yang strategis berada di antara dua …", "options": ["Samudra", "Benua", "Negara", "Pulau"], "answer": 0 },
    { "q": "Indonesia terletak di antara Benua Asia dan …", "options": ["Afrika", "Amerika", "Australia", "Eropa"], "answer": 2 },
    { "q": "Keragaman budaya Indonesia disebabkan oleh …", "options": ["Satu suku", "Satu bahasa", "Perbedaan suku dan daerah", "Satu adat"], "answer": 2 },

    { "q": "Alat transportasi air contohnya adalah …", "options": ["Pesawat", "Kereta api", "Kapal", "Bus"], "answer": 2 },
    { "q": "Tujuan utama kegiatan ekonomi adalah …", "options": ["Mencari keuntungan", "Memenuhi kebutuhan", "Menguasai pasar", "Menyimpan barang"], "answer": 1 },
    { "q": "Kegiatan ekonomi yang menghasilkan jasa contohnya adalah …", "options": ["Petani", "Nelayan", "Guru", "Peternak"], "answer": 2 },
    { "q": "Salah satu contoh kerja sama di lingkungan sekolah adalah …", "options": ["Belajar sendiri", "Gotong royong", "Bersaing", "Bertengkar"], "answer": 1 }
          ]          
    },

    // === PAKET B (SMP) ===
    "Paket B (Setara SMP)": {
        'matematika': [
            { "q": "25 + 37 = …", "options": ["52", "60", "62", "72"], "answer": 2 },
            { "q": "90 − 48 = …", "options": ["32", "40", "42", "52"], "answer": 2 },
            { "q": "8 × 7 = …", "options": ["48", "54", "56", "64"], "answer": 2 },
            { "q": "72 ÷ 9 = …", "options": ["6", "7", "8", "9"], "answer": 2 },
            { "q": "6² = …", "options": ["12", "18", "36", "42"], "answer": 2 },
          
            { "q": "Pecahan senilai dengan 2/4 adalah …", "options": ["1/2", "1/3", "3/4", "2/3"], "answer": 0 },
            { "q": "½ dari 60 adalah …", "options": ["20", "25", "30", "40"], "answer": 2 },
            { "q": "0,25 dalam bentuk pecahan adalah …", "options": ["1/2", "1/3", "1/4", "3/4"], "answer": 2 },
            { "q": "Keliling persegi dengan sisi 5 cm adalah …", "options": ["15 cm", "20 cm", "25 cm", "30 cm"], "answer": 1 },
            { "q": "Luas persegi panjang dengan p = 12 cm dan l = 5 cm adalah …", "options": ["50", "55", "60", "65"], "answer": 2 },
          
            { "q": "1 jam 30 menit sama dengan … menit", "options": ["60", "75", "90", "120"], "answer": 2 },
            { "q": "Bilangan prima di bawah 10 adalah …", "options": ["1, 2, 3", "2, 3, 5, 7", "3, 5, 7, 9", "2, 4, 6, 8"], "answer": 1 },
            { "q": "KPK dari 4 dan 6 adalah …", "options": ["8", "10", "12", "24"], "answer": 2 },
            { "q": "FPB dari 12 dan 18 adalah …", "options": ["2", "3", "6", "12"], "answer": 2 },
            { "q": "¾ dari 80 adalah …", "options": ["50", "55", "60", "65"], "answer": 2 },
          
            { "q": "Sudut lurus besarnya adalah …", "options": ["90°", "120°", "180°", "360°"], "answer": 2 },
            { "q": "1 kg = … gram", "options": ["100", "500", "1.000", "10.000"], "answer": 2 },
            { "q": "15 + 30 ÷ 5 = …", "options": ["9", "15", "21", "30"], "answer": 2 },
            { "q": "Rata-rata dari 6, 8, dan 10 adalah …", "options": ["6", "7", "8", "9"], "answer": 2 },
            { "q": "Bangun datar yang memiliki empat sisi sama panjang adalah …", "options": ["Persegi panjang", "Segitiga", "Persegi", "Lingkaran"], "answer": 2 },
          
            { "q": "120 ÷ 6 = …", "options": ["15", "18", "20", "24"], "answer": 2 },
            { "q": "9 × 8 = …", "options": ["64", "70", "72", "80"], "answer": 2 },
            { "q": "Bilangan ganjil berikut adalah …", "options": ["14", "16", "18", "21"], "answer": 3 },
            { "q": "¼ + ¼ = …", "options": ["¼", "½", "¾", "1"], "answer": 1 },
            { "q": "20% dari 150 adalah …", "options": ["20", "25", "30", "35"], "answer": 2 },
          
            { "q": "Panjang sisi segitiga sama sisi jika kelilingnya 18 cm adalah …", "options": ["5 cm", "6 cm", "7 cm", "9 cm"], "answer": 1 },
            { "q": "5³ = …", "options": ["25", "75", "100", "125"], "answer": 3 },
            { "q": "2 jam 15 menit sama dengan … menit", "options": ["120", "125", "135", "150"], "answer": 2 },
            { "q": "Kelipatan 6 berikut adalah …", "options": ["14", "18", "25", "28"], "answer": 1 },
            { "q": "Luas segitiga dengan alas 10 cm dan tinggi 6 cm adalah …", "options": ["20", "25", "30", "60"], "answer": 2 },
          
            { "q": "8 + 4 × 3 = …", "options": ["20", "24", "28", "36"], "answer": 0 },
            { "q": "Pecahan terbesar berikut adalah …", "options": ["1/2", "2/3", "3/4", "4/5"], "answer": 3 },
            { "q": "100 − 65 = …", "options": ["25", "30", "35", "40"], "answer": 2 },
            { "q": "4 × 15 = …", "options": ["45", "50", "60", "75"], "answer": 2 },
            { "q": "Bangun ruang yang memiliki 6 sisi berbentuk persegi adalah …", "options": ["Balok", "Kubus", "Tabung", "Kerucut"], "answer": 1 },
          
            { "q": "12 × 12 = …", "options": ["124", "134", "144", "154"], "answer": 2 },
            { "q": "180 menit sama dengan … jam", "options": ["2", "2,5", "3", "4"], "answer": 2 },
            { "q": "Pecahan 6/9 disederhanakan menjadi …", "options": ["1/3", "2/3", "3/4", "4/5"], "answer": 1 },
            { "q": "54 ÷ 6 = …", "options": ["7", "8", "9", "10"], "answer": 2 },
            { "q": "Hasil dari 20 + 30 − 15 adalah …", "options": ["25", "30", "35", "40"], "answer": 2 }
          ],
        'bahasa': [
            { "q": "Sinonim kata rajin adalah …", "options": ["Malas", "Tekun", "Lambat", "Bosan"], "answer": 1 },
            { "q": "Antonim kata tinggi adalah …", "options": ["Besar", "Rendah", "Panjang", "Lebar"], "answer": 1 },
            { "q": "Kalimat yang berisi pertanyaan disebut kalimat …", "options": ["Perintah", "Berita", "Tanya", "Seru"], "answer": 2 },
            { "q": "Huruf kapital digunakan pada awal …", "options": ["Kata sambung", "Kata depan", "Kalimat", "Imbuhan"], "answer": 2 },
            { "q": "Kata membaca termasuk kata …", "options": ["Benda", "Kerja", "Sifat", "Ganti"], "answer": 1 },
          
            { "q": "Cerita yang benar-benar terjadi disebut …", "options": ["Fiksi", "Dongeng", "Nonfiksi", "Legenda"], "answer": 2 },
            { "q": "Pantun memiliki jumlah baris sebanyak …", "options": ["2", "3", "4", "5"], "answer": 2 },
            { "q": "Kalimat perintah biasanya diakhiri tanda …", "options": ["Titik", "Tanya", "Seru", "Koma"], "answer": 2 },
            { "q": "Kata tetapi termasuk jenis kata …", "options": ["Benda", "Kerja", "Hubung", "Sifat"], "answer": 2 },
            { "q": "Tokoh yang bersifat baik dalam cerita disebut …", "options": ["Antagonis", "Protagonis", "Figuran", "Narator"], "answer": 1 },
          
            { "q": "Pesan moral dalam cerita disebut …", "options": ["Tema", "Tokoh", "Amanat", "Latar"], "answer": 2 },
            { "q": "Kalimat langsung ditandai dengan penggunaan tanda …", "options": ["Kurung", "Petik", "Hubung", "Titik dua"], "answer": 1 },
            { "q": "Kata ganti orang pertama tunggal adalah …", "options": ["Kami", "Mereka", "Saya", "Kalian"], "answer": 2 },
            { "q": "Paragraf yang gagasan utamanya terletak di awal disebut …", "options": ["Induktif", "Deduktif", "Campuran", "Naratif"], "answer": 1 },
            { "q": "Lawan kata bersih adalah …", "options": ["Rapi", "Kotor", "Indah", "Harum"], "answer": 1 },
          
            { "q": "Cerita rakyat yang dianggap pernah terjadi disebut …", "options": ["Fabel", "Legenda", "Dongeng", "Mite"], "answer": 1 },
            { "q": "Kata baku dari resiko adalah …", "options": ["Resiko", "Risiko", "Resiku", "Resiko"], "answer": 1 },
            { "q": "Teks yang berisi langkah-langkah disebut teks …", "options": ["Narasi", "Prosedur", "Deskripsi", "Eksposisi"], "answer": 1 },
            { "q": "Kalimat yang berisi pendapat pribadi disebut …", "options": ["Fakta", "Opini", "Perintah", "Larangan"], "answer": 1 },
            { "q": "Judul karangan sebaiknya ditulis dengan huruf …", "options": ["Kecil", "Kapital", "Miring", "Tebal"], "answer": 1 },
          
            { "q": "Kata yang menunjukkan sifat disebut kata …", "options": ["Kerja", "Benda", "Sifat", "Ganti"], "answer": 2 },
            { "q": "Paragraf induktif memiliki gagasan utama di bagian …", "options": ["Awal", "Tengah", "Akhir", "Semua"], "answer": 2 },
            { "q": "Kalimat ajakan biasanya menggunakan kata …", "options": ["Jangan", "Ayo", "Harus", "Sudah"], "answer": 1 },
            { "q": "Cerpen merupakan singkatan dari …", "options": ["Cerita panjang", "Cerita pendek", "Cerita peristiwa", "Cerita pengalaman"], "answer": 1 },
            { "q": "Kata depan di ditulis terpisah jika menunjukkan …", "options": ["Waktu", "Tempat", "Pelaku", "Alat"], "answer": 1 },
          
            { "q": "Bahasa yang digunakan dalam surat resmi adalah bahasa …", "options": ["Gaul", "Santai", "Baku", "Daerah"], "answer": 2 },
            { "q": "Teks iklan bertujuan untuk …", "options": ["Menghibur", "Mempengaruhi", "Mendidik", "Menceritakan"], "answer": 1 },
            { "q": "Sinonim kata indah adalah …", "options": ["Buruk", "Jelek", "Elok", "Kusam"], "answer": 2 },
            { "q": "Kalimat berita disebut juga kalimat …", "options": ["Imperatif", "Interogatif", "Deklaratif", "Eksklamatif"], "answer": 2 },
            { "q": "Kata mereka termasuk kata ganti orang …", "options": ["Pertama", "Kedua", "Ketiga", "Benda"], "answer": 2 },
          
            { "q": "Unsur cerita yang mengatur jalannya cerita disebut …", "options": ["Tokoh", "Alur", "Tema", "Latar"], "answer": 1 },
            { "q": "Cerita yang bersifat khayalan disebut …", "options": ["Fakta", "Nonfiksi", "Fiksi", "Biografi"], "answer": 2 },
            { "q": "Kalimat larangan biasanya diawali kata …", "options": ["Ayo", "Tolong", "Jangan", "Silakan"], "answer": 2 },
            { "q": "Teks yang berisi gambaran suatu objek disebut …", "options": ["Narasi", "Deskripsi", "Prosedur", "Eksposisi"], "answer": 1 },
            { "q": "Pantun memiliki bagian sampiran dan …", "options": ["Tema", "Isi", "Judul", "Amanat"], "answer": 1 },
          
            { "q": "Kata karena termasuk jenis kata …", "options": ["Benda", "Kerja", "Hubung", "Sifat"], "answer": 2 },
            { "q": "Surat pribadi bersifat …", "options": ["Resmi", "Formal", "Santai", "Baku"], "answer": 2 },
            { "q": "Cerita yang diwariskan secara turun-temurun disebut …", "options": ["Novel", "Cerpen", "Cerita rakyat", "Biografi"], "answer": 2 },
            { "q": "Kalimat yang diakhiri tanda seru disebut kalimat …", "options": ["Berita", "Tanya", "Seru", "Majemuk"], "answer": 2 }
          ],
        'sains': [
            { "q": "Makhluk hidup memerlukan makanan untuk …", "options": ["Bergerak", "Tumbuh dan berkembang", "Tidur", "Berpindah tempat"], "answer": 1 },
            { "q": "Bagian tumbuhan yang berfungsi menyerap air dan mineral adalah …", "options": ["Daun", "Batang", "Akar", "Bunga"], "answer": 2 },
            { "q": "Hewan yang memakan tumbuhan disebut …", "options": ["Karnivora", "Omnivora", "Herbivora", "Insektivora"], "answer": 2 },
            { "q": "Alat pernapasan pada ikan adalah …", "options": ["Paru-paru", "Kulit", "Insang", "Trakea"], "answer": 2 },
            { "q": "Sumber energi utama bagi kehidupan di bumi adalah …", "options": ["Air", "Angin", "Matahari", "Batu bara"], "answer": 2 },
          
            { "q": "Perubahan wujud dari cair menjadi gas disebut …", "options": ["Mencair", "Menguap", "Mengembun", "Membeku"], "answer": 1 },
            { "q": "Benda berikut yang termasuk benda padat adalah …", "options": ["Air", "Udara", "Batu", "Minyak"], "answer": 2 },
            { "q": "Gaya yang dapat mengubah arah gerak benda adalah …", "options": ["Gaya gravitasi", "Gaya magnet", "Gaya otot", "Gaya gesek"], "answer": 3 },
            { "q": "Alat indera manusia yang berfungsi untuk mendengar adalah …", "options": ["Mata", "Hidung", "Telinga", "Kulit"], "answer": 2 },
            { "q": "Organ yang berfungsi memompa darah adalah …", "options": ["Paru-paru", "Ginjal", "Jantung", "Hati"], "answer": 2 },
          
            { "q": "Proses pembuatan makanan pada tumbuhan hijau disebut …", "options": ["Respirasi", "Fotosintesis", "Transpirasi", "Fermentasi"], "answer": 1 },
            { "q": "Hewan pemakan daging disebut …", "options": ["Herbivora", "Karnivora", "Omnivora", "Detritivora"], "answer": 1 },
            { "q": "Benda yang tidak dapat menghantarkan listrik disebut …", "options": ["Konduktor", "Isolator", "Resistor", "Generator"], "answer": 1 },
            { "q": "Planet tempat manusia hidup adalah …", "options": ["Mars", "Venus", "Bumi", "Jupiter"], "answer": 2 },
            { "q": "Air membeku pada suhu … derajat Celsius", "options": ["0", "10", "50", "100"], "answer": 0 },
          
            { "q": "Bagian rangka yang melindungi otak adalah …", "options": ["Tulang rusuk", "Tulang punggung", "Tulang tengkorak", "Tulang kaki"], "answer": 2 },
            { "q": "Energi yang dimiliki benda karena ketinggiannya disebut …", "options": ["Energi kinetik", "Energi panas", "Energi potensial", "Energi listrik"], "answer": 2 },
            { "q": "Contoh sumber energi yang dapat diperbarui adalah …", "options": ["Minyak bumi", "Gas alam", "Batu bara", "Angin"], "answer": 3 },
            { "q": "Bagian telinga yang berfungsi menangkap bunyi adalah …", "options": ["Daun telinga", "Gendang telinga", "Rumah siput", "Saraf pendengaran"], "answer": 0 },
            { "q": "Hewan yang hidup di dua alam disebut …", "options": ["Mamalia", "Reptil", "Amfibi", "Aves"], "answer": 2 },
          
            { "q": "Perpindahan penduduk dari desa ke kota disebut …", "options": ["Urbanisasi", "Transmigrasi", "Imigrasi", "Emigrasi"], "answer": 0 },
            { "q": "Pemerintah desa dipimpin oleh …", "options": ["Camat", "Lurah", "Kepala desa", "Bupati"], "answer": 2 },
            { "q": "Kegiatan ekonomi yang memanfaatkan sumber daya alam secara langsung adalah …", "options": ["Industri", "Pertanian", "Perdagangan", "Jasa"], "answer": 1 },
            { "q": "Barang yang digunakan untuk memenuhi kebutuhan disebut …", "options": ["Modal", "Jasa", "Barang", "Produksi"], "answer": 2 },
            { "q": "Kebutuhan sandang berarti kebutuhan akan …", "options": ["Makanan", "Pakaian", "Tempat tinggal", "Pendidikan"], "answer": 1 },

            { "q": "Kebutuhan primer adalah kebutuhan …", "options": ["Tambahan", "Mewah", "Pokok", "Sekunder"], "answer": 2 },
            { "q": "Contoh kebutuhan sekunder adalah …", "options": ["Makanan", "Pakaian", "Televisi", "Air"], "answer": 2 },
            { "q": "Contoh kebutuhan tersier adalah …", "options": ["Rumah", "Sepatu", "Mobil mewah", "Beras"], "answer": 2 },
            { "q": "Pasar adalah tempat terjadinya …", "options": ["Produksi", "Distribusi", "Konsumsi", "Jual beli"], "answer": 3 },
            { "q": "Uang berfungsi sebagai alat …", "options": ["Produksi", "Pertukaran", "Distribusi", "Konsumsi"], "answer": 1 },

            { "q": "Kegiatan ekspor adalah kegiatan …", "options": ["Membeli barang dari luar negeri", "Menjual barang ke luar negeri", "Mengirim barang antar kota", "Menjual barang di dalam negeri"], "answer": 1 },
            { "q": "Kegiatan impor adalah kegiatan …", "options": ["Menjual barang ke luar negeri", "Membeli barang dari luar negeri", "Menjual barang lokal", "Distribusi dalam negeri"], "answer": 1 },
            { "q": "Letak Indonesia yang strategis berada di antara dua …", "options": ["Samudra", "Benua", "Negara", "Pulau"], "answer": 0 },
            { "q": "Indonesia terletak di antara Benua Asia dan …", "options": ["Afrika", "Amerika", "Australia", "Eropa"], "answer": 2 },
            { "q": "Keragaman budaya Indonesia disebabkan oleh …", "options": ["Satu suku", "Satu bahasa", "Perbedaan suku dan daerah", "Satu adat"], "answer": 2 },

            { "q": "Alat transportasi air contohnya adalah …", "options": ["Pesawat", "Kereta api", "Kapal", "Bus"], "answer": 2 },
            { "q": "Tujuan utama kegiatan ekonomi adalah …", "options": ["Mencari keuntungan", "Memenuhi kebutuhan", "Menguasai pasar", "Menyimpan barang"], "answer": 1 },
            { "q": "Kegiatan ekonomi yang menghasilkan jasa contohnya adalah …", "options": ["Petani", "Nelayan", "Guru", "Peternak"], "answer": 2 },
            { "q": "Salah satu contoh kerja sama di lingkungan sekolah adalah …", "options": ["Belajar sendiri", "Gotong royong", "Bersaing", "Bertengkar"], "answer": 1 }
          ]
          
    },

    // === PAKET C (SMA) ===
    "Paket C (Setara SMA)": {
        'matematika': [
            { q: "Hasil dari 2x + 5 = 15 adalah …", options: ["3", "5", "7", "10"], answer: 1 },
            { q: "Nilai dari 3² + 4² adalah …", options: ["7", "12", "25", "49"], answer: 2 },
            { q: "Bentuk sederhana dari 6x² : 3x adalah …", options: ["2x", "2x²", "3x", "3x²"], answer: 0 },
            { q: "Akar dari 144 adalah …", options: ["10", "11", "12", "13"], answer: 2 },
            { q: "Jika f(x) = 2x + 3, maka f(4) = …", options: ["8", "10", "11", "14"], answer: 2 },
            { q: "Hasil dari 5! adalah …", options: ["20", "60", "100", "120"], answer: 3 },
            { q: "Persamaan garis dengan gradien 2 dan melalui titik (0,3) adalah …", options: ["y = 2x + 3", "y = 3x + 2", "y = 2x - 3", "y = x + 3"], answer: 0 },
            { q: "Nilai dari log 100 adalah …", options: ["1", "2", "10", "100"], answer: 1 },
            { q: "Jika a = 3 dan b = 5, maka nilai 2a + b adalah …", options: ["8", "9", "10", "11"], answer: 3 },
            { q: "Rata-rata dari data 2, 4, 6, 8 adalah …", options: ["4", "5", "6", "7"], answer: 1 },
          
            { q: "Luas persegi dengan sisi 10 cm adalah …", options: ["40", "80", "100", "200"], answer: 2 },
            { q: "Keliling lingkaran berjari-jari 7 cm adalah … (π = 22/7)", options: ["22", "44", "88", "154"], answer: 2 },
            { q: "Volume kubus dengan rusuk 4 cm adalah …", options: ["16", "48", "64", "256"], answer: 2 },
            { q: "Besar sudut segitiga sama sisi adalah …", options: ["45°", "60°", "90°", "120°"], answer: 1 },
            { q: "Luas segitiga dengan alas 10 cm dan tinggi 8 cm adalah …", options: ["40", "60", "80", "100"], answer: 0 },
          
            { q: "Himpunan bilangan prima antara 1 dan 10 berjumlah …", options: ["2", "3", "4", "5"], answer: 2 },
            { q: "Nilai median dari data 3, 5, 7, 9, 11 adalah …", options: ["5", "7", "9", "11"], answer: 1 },
            { q: "Peluang muncul angka pada pelemparan sebuah koin adalah …", options: ["0", "1/4", "1/2", "1"], answer: 2 },
            { q: "Modus dari data 2, 3, 3, 4, 5 adalah …", options: ["2", "3", "4", "5"], answer: 1 },
            { q: "Jika peluang suatu kejadian 0,25 maka peluang komplemennya adalah …", options: ["0,25", "0,5", "0,75", "1"], answer: 2 },
          
            { q: "Bentuk faktorisasi dari x² − 9 adalah …", options: ["(x − 3)(x − 3)", "(x + 3)(x + 3)", "(x − 3)(x + 3)", "(x − 9)(x + 1)"], answer: 2 },
            { q: "Hasil dari (x + 2)(x + 3) adalah …", options: ["x² + 5x + 6", "x² + 6x + 5", "x² + 5x", "x² + 6"], answer: 0 },
            { q: "Nilai x dari 2x − 4 = 10 adalah …", options: ["5", "6", "7", "8"], answer: 1 },
            { q: "Jika 3x = 27, maka x = …", options: ["6", "7", "8", "9"], answer: 3 },
            { q: "Hasil dari 4⁻¹ adalah …", options: ["-4", "1/4", "4", "-1/4"], answer: 1 },
          
            { q: "Jarak pada garis bilangan antara −3 dan 5 adalah …", options: ["2", "5", "8", "10"], answer: 2 },
            { q: "Hasil dari |−7| adalah …", options: ["−7", "0", "7", "14"], answer: 2 },
            { q: "Bentuk desimal dari 1/8 adalah …", options: ["0,125", "0,25", "0,5", "1,25"], answer: 0 },
            { q: "Jika x : y = 2 : 3 dan x = 10, maka y = …", options: ["12", "15", "18", "20"], answer: 1 },
            { q: "Nilai dari 20% × 150 adalah …", options: ["20", "25", "30", "35"], answer: 2 },
          
            { q: "Barisan aritmetika dengan suku pertama 2 dan beda 3, suku ke-4 adalah …", options: ["8", "9", "11", "14"], answer: 1 },
            { q: "Jumlah sudut dalam segi lima adalah …", options: ["360°", "450°", "540°", "720°"], answer: 2 },
            { q: "Jika sin θ = 1/2, maka θ = …", options: ["30°", "45°", "60°", "90°"], answer: 0 },
            { q: "Hasil dari cos 60° adalah …", options: ["0", "1/2", "√2/2", "1"], answer: 1 },
            { q: "Nilai dari tan 45° adalah …", options: ["0", "1/2", "1", "√3"], answer: 2 }
          ],
        'bahasa': [
            { q: "Gagasan utama dalam suatu paragraf disebut juga …", options: ["Kalimat penjelas", "Kalimat utama", "Kalimat penutup", "Kalimat pembuka"], answer: 1 },
            { q: "Kalimat yang berfungsi menjelaskan kalimat utama disebut …", options: ["Kalimat utama", "Kalimat simpulan", "Kalimat penjelas", "Kalimat efektif"], answer: 2 },
            { q: "Paragraf yang ide pokoknya terletak di awal paragraf disebut paragraf …", options: ["Deduktif", "Induktif", "Campuran", "Naratif"], answer: 0 },
            { q: "Paragraf yang ide pokoknya terletak di akhir paragraf disebut paragraf …", options: ["Deduktif", "Induktif", "Campuran", "Deskriptif"], answer: 1 },
            { q: "Tujuan utama teks eksposisi adalah …", options: ["Menghibur pembaca", "Menceritakan peristiwa", "Memberikan informasi", "Mempengaruhi pembaca"], answer: 2 },
          
            { q: "Struktur teks eksposisi yang tepat adalah …", options: ["Orientasi – komplikasi – resolusi", "Tesis – argumentasi – penegasan ulang", "Abstrak – orientasi – krisis", "Pendahuluan – konflik – amanat"], answer: 1 },
            { q: "Teks yang berisi langkah-langkah melakukan sesuatu disebut teks …", options: ["Narasi", "Deskripsi", "Prosedur", "Eksposisi"], answer: 2 },
            { q: "Ciri utama teks prosedur adalah penggunaan …", options: ["Kalimat persuasif", "Kalimat imperatif", "Kalimat majas", "Kalimat retoris"], answer: 1 },
            { q: "Teks yang menceritakan kejadian atau peristiwa secara runtut disebut teks …", options: ["Eksposisi", "Argumentasi", "Narasi", "Persuasi"], answer: 2 },
            { q: "Tokoh, latar, dan alur merupakan unsur …", options: ["Kebahasaan", "Ekstrinsik", "Struktur", "Intrinsik"], answer: 3 },
          
            { q: "Pesan moral yang ingin disampaikan pengarang dalam cerita disebut …", options: ["Tema", "Amanat", "Sudut pandang", "Latar"], answer: 1 },
            { q: "Sudut pandang orang pertama ditandai dengan penggunaan kata ganti …", options: ["Dia", "Mereka", "Ia", "Aku"], answer: 3 },
            { q: "Cerita yang isinya tidak benar-benar terjadi disebut cerita …", options: ["Nonfiksi", "Biografi", "Fiksi", "Laporan"], answer: 2 },
            { q: "Teks biografi berisi tentang …", options: ["Pendapat penulis", "Riwayat hidup seseorang", "Kisah rekaan", "Laporan penelitian"], answer: 1 },
            { q: "Ciri kebahasaan teks biografi adalah penggunaan …", options: ["Kalimat imperatif", "Kata kiasan", "Kata kerja tindakan", "Kalimat perintah"], answer: 2 },
          
            { q: "Teks yang bertujuan memengaruhi pembaca agar melakukan sesuatu disebut teks …", options: ["Narasi", "Persuasi", "Eksposisi", "Deskripsi"], answer: 1 },
            { q: "Kalimat yang mengandung ajakan disebut kalimat …", options: ["Deklaratif", "Interogatif", "Imperatif", "Persuasif"], answer: 3 },
            { q: "Berikut yang termasuk kata baku adalah …", options: ["Aktip", "Ijin", "Praktik", "Resiko"], answer: 2 },
            { q: "Penulisan kata depan yang benar adalah …", options: ["Dirumah", "Kepasar", "Disekolah", "Di rumah"], answer: 3 },
            { q: "Kata serapan yang penulisannya benar adalah …", options: ["Aktifitas", "Qualitas", "Organisasi", "Apotik"], answer: 2 },
          
            { q: "Kalimat efektif adalah kalimat yang …", options: ["Panjang dan rinci", "Singkat dan jelas", "Mengandung majas", "Menggunakan bahasa daerah"], answer: 1 },
            { q: "Kesalahan dalam kalimat \"Para siswa-siswa sedang belajar\" adalah …", options: ["Kata tidak baku", "Pleonasme", "Salah ejaan", "Salah tanda baca"], answer: 1 },
            { q: "Penggunaan tanda koma yang tepat terdapat pada kalimat …", options: ["Saya membeli buku pensil dan penghapus", "Ayah ibu dan adik pergi", "Kami belajar, membaca dan menulis", "Saya membeli buku, pensil, dan penghapus"], answer: 3 },
            { q: "Tanda petik (\" \") digunakan untuk …", options: ["Memberi jeda", "Mengapit judul", "Mengapit kalimat langsung", "Menunjukkan singkatan"], answer: 2 },
            { q: "Kata yang memiliki makna sama disebut …", options: ["Antonim", "Sinonim", "Homofon", "Hiponim"], answer: 1 },
          
            { q: "Lawan kata dari \"optimis\" adalah …", options: ["Aktif", "Pesimis", "Realistis", "Dinamis"], answer: 1 },
            { q: "Makna kias dalam kalimat \"Ia menjadi kambing hitam\" adalah …", options: ["Orang yang jahat", "Orang yang dihukum", "Orang yang disalahkan", "Orang yang licik"], answer: 2 },
            { q: "Majas yang membandingkan dua hal secara langsung disebut …", options: ["Metafora", "Personifikasi", "Hiperbola", "Ironi"], answer: 0 },
            { q: "Majas yang melebih-lebihkan sesuatu disebut …", options: ["Metonimia", "Hiperbola", "Simile", "Litotes"], answer: 1 },
            { q: "Kalimat \"Apakah kamu sudah belajar?\" termasuk kalimat …", options: ["Imperatif", "Deklaratif", "Interogatif", "Eksklamatif"], answer: 2 },
          
            { q: "Ringkasan dibuat dengan cara …", options: ["Menyalin seluruh teks", "Mengambil ide pokok saja", "Menambah pendapat penulis", "Mengubah isi teks"], answer: 1 },
            { q: "Teks laporan hasil observasi bersifat …", options: ["Subjektif", "Imajinatif", "Fiktif", "Objektif"], answer: 3 },
            { q: "Kata hubung yang menyatakan sebab-akibat adalah …", options: ["Dan", "Atau", "Karena", "Tetapi"], answer: 2 },
            { q: "Kata hubung yang menyatakan pertentangan adalah …", options: ["Dan", "Karena", "Sehingga", "Namun"], answer: 3 },
            { q: "Bagian penutup dalam teks pidato berisi …", options: ["Salam pembuka", "Isi pidato", "Kesimpulan dan salam penutup", "Argumentasi"], answer: 2 }
          ],
        'sains': [
            { q: "Satuan internasional (SI) untuk massa adalah …", options: ["Gram", "Kilogram", "Newton", "Liter"], answer: 1 },
            { q: "Perubahan wujud dari padat menjadi gas disebut …", options: ["Mencair", "Menguap", "Menyublim", "Mengembun"], answer: 2 },
            { q: "Alat yang digunakan untuk mengukur kuat arus listrik adalah …", options: ["Voltmeter", "Amperemeter", "Ohmmeter", "Termometer"], answer: 1 },
            { q: "Hukum Newton I menyatakan bahwa …", options: ["Gaya sebanding dengan percepatan", "Setiap aksi memiliki reaksi", "Benda akan diam atau bergerak lurus beraturan jika resultan gaya nol", "Gaya berbanding terbalik dengan massa"], answer: 2 },
            { q: "Bagian sel yang berfungsi sebagai pusat pengendali aktivitas sel adalah …", options: ["Mitokondria", "Ribosom", "Nukleus", "Lisosom"], answer: 2 },
          
            { q: "Proses fotosintesis membutuhkan bahan utama berupa …", options: ["Oksigen dan air", "Karbon dioksida dan air", "Nitrogen dan air", "Karbon dioksida dan oksigen"], answer: 1 },
            { q: "Organ pernapasan utama pada manusia adalah …", options: ["Hidung", "Trakea", "Paru-paru", "Diafragma"], answer: 2 },
            { q: "Peredaran darah kecil dimulai dari jantung menuju …", options: ["Seluruh tubuh", "Paru-paru", "Otak", "Ginjal"], answer: 1 },
            { q: "Zat yang berfungsi mempercepat reaksi kimia dalam tubuh disebut …", options: ["Hormon", "Vitamin", "Enzim", "Mineral"], answer: 2 },
            { q: "Penyakit yang disebabkan oleh kekurangan vitamin C adalah …", options: ["Anemia", "Rakitis", "Skorbut", "Beri-beri"], answer: 2 },
          
            { q: "Lapisan atmosfer yang berfungsi melindungi bumi dari sinar ultraviolet adalah …", options: ["Troposfer", "Stratosfer", "Mesosfer", "Termosfer"], answer: 1 },
            { q: "Gempa bumi yang disebabkan oleh pergeseran lempeng disebut gempa …", options: ["Vulkanik", "Tektonik", "Runtuhan", "Buatan"], answer: 1 },
            { q: "Sumber energi yang tidak dapat diperbarui adalah …", options: ["Air", "Angin", "Matahari", "Batu bara"], answer: 3 },
            { q: "Alat optik yang digunakan untuk melihat benda sangat kecil adalah …", options: ["Teleskop", "Periskop", "Mikroskop", "Kamera"], answer: 2 },
            { q: "Sistem tata surya memiliki pusat berupa …", options: ["Bulan", "Bumi", "Matahari", "Planet Mars"], answer: 2 },
          
            { q: "Ilmu yang mempelajari tentang hubungan manusia dengan lingkungannya disebut …", options: ["Ekonomi", "Geografi", "Sosiologi", "Antropologi"], answer: 1 },
            { q: "Kegiatan ekonomi yang bertujuan menghasilkan barang disebut …", options: ["Distribusi", "Konsumsi", "Produksi", "Investasi"], answer: 2 },
            { q: "Pelaku ekonomi yang berperan sebagai pengatur kegiatan ekonomi adalah …", options: ["Rumah tangga", "Perusahaan", "Pemerintah", "Masyarakat"], answer: 2 },
            { q: "Permintaan suatu barang akan naik jika …", options: ["Harga naik", "Harga turun", "Pendapatan turun", "Biaya produksi naik"], answer: 1 },
            { q: "Pasar yang mempertemukan penjual dan pembeli tanpa tatap muka disebut …", options: ["Pasar tradisional", "Pasar modern", "Pasar konkret", "Pasar abstrak"], answer: 3 },
          
            { q: "Ilmu yang mempelajari interaksi sosial dalam masyarakat adalah …", options: ["Ekonomi", "Sejarah", "Sosiologi", "Geografi"], answer: 2 },
            { q: "Proses masuknya budaya asing ke suatu daerah disebut …", options: ["Asimilasi", "Akulturasi", "Difusi", "Modernisasi"], answer: 2 },
            { q: "Contoh interaksi sosial asosiatif adalah …", options: ["Persaingan", "Konflik", "Kerja sama", "Pertentangan"], answer: 2 },
            { q: "Lembaga sosial yang berfungsi mengatur hubungan kekerabatan adalah …", options: ["Pendidikan", "Ekonomi", "Keluarga", "Politik"], answer: 2 },
            { q: "Norma yang sanksinya paling tegas adalah norma …", options: ["Kesopanan", "Kebiasaan", "Kesusilaan", "Hukum"], answer: 3 },
          
            { q: "Peristiwa sejarah disusun berdasarkan urutan waktu disebut …", options: ["Periodisasi", "Kronologi", "Interpretasi", "Rekonstruksi"], answer: 1 },
            { q: "Tujuan utama mempelajari sejarah adalah …", options: ["Menghafal tahun", "Mengetahui masa depan", "Mengambil pelajaran dari masa lalu", "Mengetahui tokoh terkenal"], answer: 2 },
            { q: "Proklamasi Kemerdekaan Indonesia terjadi pada tanggal …", options: ["17 Juli 1945", "17 Agustus 1945", "18 Agustus 1945", "20 Agustus 1945"], answer: 1 },
            { q: "Tokoh yang membacakan teks Proklamasi adalah …", options: ["Moh. Hatta", "Sutan Sjahrir", "Soekarno", "Ahmad Soebardjo"], answer: 2 },
            { q: "BPUPKI dibentuk dengan tujuan …", options: ["Melawan penjajah", "Menyusun dasar negara", "Mengatur pemerintahan", "Membentuk kabinet"], answer: 1 },
          
            { q: "Kegiatan ekspor bertujuan untuk …", options: ["Memasukkan barang dari luar negeri", "Mengirim barang ke luar negeri", "Menyimpan barang", "Mengolah bahan baku"], answer: 1 },
            { q: "Globalisasi di bidang ekonomi ditandai dengan …", options: ["Pembatasan perdagangan", "Perdagangan bebas", "Penutupan pasar", "Produksi lokal saja"], answer: 1 },
            { q: "Contoh dampak negatif globalisasi adalah …", options: ["Kemajuan teknologi", "Akses informasi cepat", "Lunturnya budaya lokal", "Kerja sama internasional"], answer: 2 },
            { q: "Mobilitas sosial vertikal naik contohnya adalah …", options: ["Petani menjadi buruh", "Guru menjadi kepala sekolah", "Pindah rumah", "Berganti pakaian"], answer: 1 },
            { q: "Stratifikasi sosial didasarkan pada …", options: ["Perbedaan status dan peran", "Perbedaan cuaca", "Perbedaan usia saja", "Perbedaan hobi"], answer: 0 }
          ]          
          
    }
};

// --- 3. AMBIL SOAL BERDASARKAN PAKET & MAPEL ---
let soalList = [];

// Coba ambil soal dari struktur bertingkat
// Logikanya: Buka Lemari (Paket) -> Buka Laci (Mapel)
if (databaseSoal[paketAktif] && databaseSoal[paketAktif][mapelAktif]) {
    soalList = databaseSoal[paketAktif][mapelAktif];
} else {
    soalList = []; // Kosongkan jika tidak ketemu
}

// Cek apakah soal ada isinya
if (soalList.length === 0) {
    const container = document.getElementById('soalContainer');
    container.innerHTML = `<h3 style='text-align:center; color:red; margin-top:50px;'>Maaf, soal untuk ${paketAktif} - ${mapelAktif} belum tersedia.</h3>`;
    // Sembunyikan tombol submit
    document.querySelector('.btn-submit').style.display = 'none';
} else {
    // --- 4. RENDER SOAL KE HTML ---
    const container = document.getElementById('soalContainer');
    container.innerHTML = ""; // Bersihkan container

    soalList.forEach((item, index) => {
        let html = `
        <div class="soal-card">
            <span class="nomor-soal">Soal No. ${index + 1}</span>
            <p class="pertanyaan">${item.q}</p>
            <div class="pilihan-container">
        `;
        
        // Render Pilihan Ganda
        item.options.forEach((opt, i) => {
            html += `
            <label class="pilihan-label">
                <input type="radio" name="soal${index}" value="${i}">
                ${opt}
            </label>`;
        });

        html += `</div></div>`;
        container.innerHTML += html;
    });
}

// --- 5. LOGIKA HITUNG NILAI (TETAP SAMA) ---
function selesaiUjian() {
    if(!confirm("Yakin ingin mengumpulkan jawaban?")) return;

    let jawabanBenar = 0;
    const totalSoal = soalList.length;

    // Cek Jawaban
    soalList.forEach((item, index) => {
        const opsiTerpilih = document.querySelector(`input[name="soal${index}"]:checked`);
        // Pastikan ada yang dipilih, lalu cek jawabannya
        if (opsiTerpilih && parseInt(opsiTerpilih.value) === item.answer) {
            jawabanBenar++;
        }
    });

    // Konversi Nilai ke Skala 40 Poin
    // Rumus: (Benar / TotalSoal) * 40
    const skorAkhir = Math.round((jawabanBenar / totalSoal) * 40);

    // Simpan ke LocalStorage
    // Ambil data lama dulu
    let progresUser = JSON.parse(localStorage.getItem('user_progres')) || {};
    
    // Update mapel yang sedang dikerjakan
    progresUser[mapelAktif] = skorAkhir;
    
    // Simpan balik ke browser
    localStorage.setItem('user_progres', JSON.stringify(progresUser));

    alert(`Ujian Selesai! Anda benar ${jawabanBenar} dari ${totalSoal} soal.\nSkor tersimpan: ${skorAkhir}`);
    
    // Kembali ke Dashboard
    window.location.href = 'dashboard.html';
}