// js/script.js

// Jalankan fungsi saat halaman selesai dimuat
document.addEventListener("DOMContentLoaded", function() {

    // --- Halaman Beranda ---
    const sambutan = localStorage.getItem("sambutan");
    if (sambutan && document.getElementById("teks-sambutan")) {
        document.getElementById("teks-sambutan").innerHTML = sambutan;
    }

    // --- Halaman Tentang Kami ---
    const profil = localStorage.getItem("profil");
    if (profil && document.getElementById("teks-profil")) {
        document.getElementById("teks-profil").innerHTML = profil;
    }

    // --- Halaman Struktur Pengurus ---
    const struktur = localStorage.getItem("struktur");
    if (struktur && document.getElementById("tabel-struktur")) {
        document.getElementById("tabel-struktur").innerHTML = struktur;
    }

    // --- Halaman Kegiatan & Berita ---
    const kegiatan = localStorage.getItem("kegiatan");
    if (kegiatan && document.getElementById("daftar-kegiatan")) {
        document.getElementById("daftar-kegiatan").innerHTML = kegiatan;
    }

    // --- Halaman Galeri Foto ---
    const galeri = localStorage.getItem("galeri");
    if (galeri && document.getElementById("daftar-galeri")) {
        let daftar = "";
        const baris = galeri.split("\n"); // Pisah per baris
        baris.forEach(item => {
            if (item.includes("|")) {
                const [namaFile, keterangan] = item.split("|").map(teks => teks.trim());
                daftar += `
                <div class="foto-item">
                    <img src="gambar/${namaFile}" alt="${keterangan}">
                    <p>${keterangan}</p>
                </div>`;
            }
        });
        document.getElementById("daftar-galeri").innerHTML = daftar;
    }

    // --- Halaman Kontak ---
    const kontak = localStorage.getItem("kontak");
    if (kontak && document.getElementById("info-kontak")) {
        document.getElementById("info-kontak").innerHTML = kontak;
    }

});