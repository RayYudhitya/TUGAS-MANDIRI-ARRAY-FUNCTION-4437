const barangLab = [
  "Keyboard",
  "Mouse",
  "Monitor",
  "Kabel HDMI"
];

// Menampilkan seluruh barang beserta jumlahnya
function tampilkanBarang(daftarBarang) {
  if (daftarBarang.length === 0) {
    console.log("Daftar barang kosong");
  } else {
    for (let i = 0; i < daftarBarang.length; i++) {
      console.log((i + 1) + ". " + daftarBarang[i]);
    }
  }
  console.log("Jumlah Barang: " + daftarBarang.length);
}

// Menambahkan barang jika namanya valid dan belum terdaftar
function tambahBarang(daftarBarang, namaBarang) {
  if (namaBarang === "" || daftarBarang.includes(namaBarang)) {
    return false;
  }
  daftarBarang.push(namaBarang);
  return true;
}

// Mengembalikan indeks barang, atau -1 jika tidak ditemukan
function cariBarang(daftarBarang, namaBarang) {
  return daftarBarang.indexOf(namaBarang);
}

// Menghapus barang jika ditemukan
function hapusBarang(daftarBarang, namaBarang) {
  const indeks = cariBarang(daftarBarang, namaBarang);

  if (indeks === -1) {
    return false;
  }
  daftarBarang.splice(indeks, 1);
  return true;
}

// Memanggil tambahBarang() dan menampilkan hasilnya
function prosesTambah(daftarBarang, namaBarang) {
  console.log("\n[Tambah Barang]");
  if (tambahBarang(daftarBarang, namaBarang)) {
    console.log(namaBarang + " berhasil ditambahkan.");
  } else {
    console.log('Penambahan "' + namaBarang + '" ditolak.');
  }
}

// Memanggil cariBarang() dan menampilkan hasilnya
function prosesCari(daftarBarang, namaBarang) {
  const indeks = cariBarang(daftarBarang, namaBarang);

  console.log("\n[Cari Barang]");
  if (indeks !== -1) {
    console.log(namaBarang + " ditemukan pada indeks " + indeks + ".");
  } else {
    console.log(namaBarang + " tidak ditemukan (indeks " + indeks + ").");
  }
}

// Memanggil hapusBarang() dan menampilkan hasilnya
function prosesHapus(daftarBarang, namaBarang) {
  console.log("\n[Hapus Barang]");
  if (hapusBarang(daftarBarang, namaBarang)) {
    console.log(namaBarang + " berhasil dihapus.");
  } else {
    console.log(namaBarang + " gagal dihapus karena tidak ditemukan.");
  }
}

// ===== PROGRAM UTAMA =====
console.log("=== INVENTARIS LABORATORIUM ===");

console.log("\nDaftar Barang Awal:");
tampilkanBarang(barangLab);

prosesTambah(barangLab, "Webcam");
prosesCari(barangLab, "Monitor");
prosesHapus(barangLab, "Mouse");

console.log("\nDaftar Barang Terbaru:");
tampilkanBarang(barangLab);

// ===== PENGUJIAN =====
console.log("\n=== PENGUJIAN PROGRAM ===");

prosesTambah(barangLab, "Printer");
prosesTambah(barangLab, "Monitor");
prosesTambah(barangLab, "");
prosesCari(barangLab, "Scanner");
prosesHapus(barangLab, "Scanner");

console.log("\nDaftar Barang Setelah Pengujian:");
tampilkanBarang(barangLab);

console.log("\nPengujian Array Kosong:");
tampilkanBarang([]);
