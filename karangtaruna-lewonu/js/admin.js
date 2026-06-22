// Data Login
const userBenar = "admin";
const passBenar = "admin123";

// Jalankan saat halaman siap
document.addEventListener("DOMContentLoaded", function() {

    // Proses Login
    const form = document.getElementById("formLogin");
    if (form) {
        form.addEventListener("submit", function(e) {
            e.preventDefault();
            const u = document.getElementById("username").value.trim();
            const p = document.getElementById("password").value.trim();

            if (u === userBenar && p === passBenar) {
                localStorage.setItem("adminMasuk", "ya");
                window.location.href = "admin-dashboard.html";
            } else {
                document.getElementById("pesanError").textContent = "❌ Username atau Password salah!";
            }
        });
    }

    // Cek status login
    if (window.location.href.includes("admin-dashboard.html")) {
        if (localStorage.getItem("adminMasuk") !== "ya") {
            window.location.href = "admin-login.html";
        }
    }

});

// Tampilkan halaman edit
function tampilkan(hal) {
    const konten = document.getElementById("konten");
    let html = "";

    switch(hal) {
        case "beranda":
            html = `<h2>Edit Halaman Beranda</h2>
            <textarea id="beranda" rows="8">${localStorage.getItem("beranda") || "Tulis sambutan di sini..."}</textarea>
            <br><button onclick="simpan('beranda')" class="tombol-simpan">💾 Simpan</button>`;
            break;

        case "tentang":
            html = `<h2>Edit Halaman Tentang Kami</h2>
            <textarea id="tentang" rows="10">${localStorage.getItem("tentang") || "Tulis profil organisasi di sini..."}</textarea>
            <br><button onclick="simpan('tentang')" class="tombol-simpan">💾 Simpan</button>`;
            break;

        case "struktur":
            html = `<h2>Edit Struktur Pengurus</h2>
            <p>Format: Jabatan | Nama Lengkap</p>
            <textarea id="struktur" rows="12">${localStorage.getItem("struktur") || "Ketua | \nWakil Ketua | \nSekretaris | \nBendahara |"}</textarea>
            <br><button onclick="simpan('struktur')" class="tombol-simpan">💾 Simpan</button>`;
            break;

        case "program":
            html = `<h2>Edit Program Kerja</h2>
            <textarea id="program" rows="12">${localStorage.getItem("program") || "Tulis daftar program kerja di sini..."}</textarea>
            <br><button onclick="simpan('program')" class="tombol-simpan">💾 Simpan</button>`;
            break;

        case "kegiatan":
            html = `<h2>Edit Kegiatan & Berita</h2>
            <textarea id="kegiatan" rows="12">${localStorage.getItem("kegiatan") || "Tulis berita dan kegiatan di sini..."}</textarea>
            <br><button onclick="simpan('kegiatan')" class="tombol-simpan">💾 Simpan</button>`;
            break;

        case "galeri":
            html = `<h2>Kelola Galeri Foto</h2>
            <p>Format: nama-foto.jpg | Keterangan</p>
            <textarea id="galeri" rows="8">${localStorage.getItem("galeri") || "foto1.jpg | Kerja Bakti\nfoto2.jpg | Bakti Sosial"}</textarea>
            <br><button onclick="simpan('galeri')" class="tombol-simpan">💾 Simpan</button>`;
            break;

        case "kontak":
            html = `<h2>Edit Kontak & Peta</h2>
            <textarea id="kontak" rows="10">${localStorage.getItem("kontak") || "Alamat: Desa Lewonu...\nTelepon: 08xx..."}</textarea>
            <br><button onclick="simpan('kontak')" class="tombol-simpan">💾 Simpan</button>`;
            break;

        default:
            html = `<h2>Selamat Datang</h2><p>Pilih menu di samping.</p>`;
    }

    konten.innerHTML = html;
}

// Fungsi Simpan
function simpan(nama) {
    const nilai = document.getElementById(nama).value;
    localStorage.setItem(nama, nilai);
    alert("✅ Berhasil disimpan!");
}