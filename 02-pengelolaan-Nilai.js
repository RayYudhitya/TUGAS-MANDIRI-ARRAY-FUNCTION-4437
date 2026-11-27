const nilaiPraktik = [80, 70, 90, 65, 75, 85];
const batasTuntas = 75;

// Menampilkan nomor urut siswa dan nilainya
function tampilkanNilai(daftarNilai) {
    for (let i = 0; i < daftarNilai.length; i++) {
        console.log("Siswa " + (i + 1) + ": " + daftarNilai[i]);
    }
}

// Mengembalikan rata-rata nilai (0 jika Array kosong)
function hitungRataRata(daftarNilai) {
    if (daftarNilai.length === 0) {
        return 0;
    }

    let total = 0;
    for (let i = 0; i < daftarNilai.length; i++) {
        total += daftarNilai[i];
    }
    return total / daftarNilai.length;
}

// Mengembalikan jumlah nilai yang mencapai batas ketuntasan
function hitungJumlahTuntas(daftarNilai, batas) {
    let jumlahTuntas = 0;
    for (let i = 0; i < daftarNilai.length; i++) {
        if (daftarNilai[i] >= batas) {
            jumlahTuntas++;
        }
    }
    return jumlahTuntas;
}

// Menampilkan daftar nilai dan rekapitulasinya
function tampilkanRekapitulasi(daftarNilai, batas) {
    console.log("=== NILAI PRAKTIK SISWA ===");
    tampilkanNilai(daftarNilai);

    const rataRata = hitungRataRata(daftarNilai);
    const jumlahTuntas = hitungJumlahTuntas(daftarNilai, batas);
    const jumlahBelumTuntas = daftarNilai.length - jumlahTuntas;

    console.log("\n=== REKAPITULASI ===");
    console.log("Jumlah Siswa: " + daftarNilai.length);
    console.log("Nilai Rata-rata: " + rataRata);
    console.log("Jumlah Tuntas: " + jumlahTuntas);
    console.log("Jumlah Belum Tuntas: " + jumlahBelumTuntas);
}

// ===== PROGRAM UTAMA =====
tampilkanRekapitulasi(nilaiPraktik, batasTuntas);

// ===== PENGUJIAN =====
console.log("\n--- PENGUJIAN DATA KEDUA ---\n");
const nilaiUji = [60, 65, 70, 80, 90];
tampilkanRekapitulasi(nilaiUji, batasTuntas);

console.log("\n--- PENGUJIAN ARRAY KOSONG ---\n");
tampilkanRekapitulasi([], batasTuntas);
