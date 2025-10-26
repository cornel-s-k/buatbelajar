// Data obat
const dataObat = [
    { nama: "Paracetamol", harga: 5000, kategori: "demam", deskripsi: "Pereda demam dan sakit kepala" },
    { nama: "Amoxicillin", harga: 12000, kategori: "antibiotik", deskripsi: "Antibiotik untuk infeksi bakteri" },
    { nama: "Vitamin C 500mg", harga: 8000, kategori: "vitamin", deskripsi: "Menjaga daya tahan tubuh" },
    { nama: "Promag", harga: 7000, kategori: "demam", deskripsi: "Mengatasi maag dan perut mulas" },
    { nama: "OBH Combi", harga: 10000, kategori: "demam", deskripsi: "Obat batuk dan pilek" },
    { nama: "Antangin", harga: 4000, kategori: "tradisional", deskripsi: "Meredakan masuk angin" },
    { nama: "Tolak Angin Cair", harga: 5000, kategori: "tradisional", deskripsi: "Obat herbal untuk menjaga stamina" },
];

let keranjang = [];

const daftarObatEl = document.getElementById("daftar-obat");
const tabelKeranjang = document.querySelector("#tabel-keranjang tbody");
const totalHargaEl = document.getElementById("total-harga");

// Tampilkan obat
function tampilkanObat(data) {
    daftarObatEl.innerHTML = "";
    data.forEach((obat) => {
        const div = document.createElement("div");
        div.classList.add("obat-card");
        div.innerHTML = `
            <h3>${obat.nama}</h3>
            <p>${obat.deskripsi}</p>
            <p><strong>Rp ${obat.harga.toLocaleString()}</strong></p>
            <button onclick="tambahKeKeranjang('${obat.nama}')">Tambah ke Keranjang</button>
        `;
        daftarObatEl.appendChild(div);
    });
}
tampilkanObat(dataObat);

// Cari obat
function searchObat() {
    const keyword = document.getElementById("search").value.toLowerCase();
    const filter = document.getElementById("filter").value;
    const hasil = dataObat.filter((o) => {
        const cocokNama = o.nama.toLowerCase().includes(keyword);
        const cocokKategori = filter === "semua" || o.kategori === filter;
        return cocokNama && cocokKategori;
    });
    tampilkanObat(hasil);
}

// Filter kategori
function filterObat() {
    searchObat(); // biar filter dan search bisa jalan bareng
}

// Tambah ke keranjang
function tambahKeKeranjang(namaObat) {
    const obat = dataObat.find((o) => o.nama === namaObat);
    const item = keranjang.find((k) => k.nama === namaObat);

    if (item) {
        item.jumlah++;
    } else {
        keranjang.push({ ...obat, jumlah: 1 });
    }

    tampilkanKeranjang();
}

// Tampilkan isi keranjang
function tampilkanKeranjang() {
    tabelKeranjang.innerHTML = "";
    let total = 0;

    keranjang.forEach((item, index) => {
        const subtotal = item.harga * item.jumlah;
        total += subtotal;

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${item.nama}</td>
            <td>Rp ${item.harga.toLocaleString()}</td>
            <td>${item.jumlah}</td>
            <td>Rp ${subtotal.toLocaleString()}</td>
            <td><button class="hapus" onclick="hapusItem(${index})">Hapus</button></td>
        `;
        tabelKeranjang.appendChild(tr);
    });

    totalHargaEl.textContent = `Total Harga: Rp ${total.toLocaleString()}`;
}

// Hapus item dari keranjang
function hapusItem(index) {
    keranjang.splice(index, 1);
    tampilkanKeranjang();
}

// Scroll ke section
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Form pesan
function kirimPesan(e) {
    e.preventDefault();
    const nama = document.getElementById("nama").value;
    const email = document.getElementById("email").value;
    const pesan = document.getElementById("pesan").value;
    const status = document.getElementById("status");

    if (nama && email && pesan) {
        status.textContent = `Terima kasih ${nama}, pesan kamu sudah dikirim!`;
        status.style.color = "green";
        e.target.reset();
    } else {
        status.textContent = "Harap isi semua kolom!";
        status.style.color = "red";
    }
}
