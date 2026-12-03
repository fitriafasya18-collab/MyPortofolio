/* =========================================================
   DATA PROYEK
   Dipakai oleh halaman utama (folder) dan halaman galeri.

   CARA MENAMBAH / MENGGANTI FOTO:
   1. Simpan foto di folder assets/projects/<nama-folder>/
   2. Tulis path-nya di daftar "photos" proyek yang sesuai.
      Foto pertama sampai ketiga tampil di folder halaman utama.
   3. Jumlah foto di folder akan menyesuaikan otomatis.

   Warna folder: "sun", "coral", "ocean", atau "periwinkle".
========================================================= */

/* Urutan proyek di halaman utama */
const projectOrder = ["tabaico", "culinary", "organization", "academic"];

const projectsData = {

    /* ---------- 01. TABAICO MENTAI ---------- */
    tabaico: {
        number: "01",
        color: "sun",
        photos: [
            "assets/projects/tabaico/foto-1.jpg",
            "assets/projects/tabaico/foto-2.jpg",
            "assets/projects/tabaico/foto-3.jpg"
        ],
        id: {
            category: "Bisnis Saya",
            title: "Tabaico Mentai",
            role: "Owner (2021 – sekarang)",
            description: "Brand kuliner yang saya dirikan pada 2021 dengan produk mentai rice, mentai cake, dan dimsum. Saya mengelola pengembangan produk, branding, pemasaran, operasional, perencanaan keuangan, hingga quality control.",
            contributions: ["Branding", "Strategi Pemasaran", "Pengembangan Produk", "Operasional", "Perencanaan Keuangan", "Quality Control"]
        },
        en: {
            category: "My Business",
            title: "Tabaico Mentai",
            role: "Owner (2021 – present)",
            description: "A food brand I founded in 2021, offering mentai rice, mentai cake, and dim sum. I manage product development, branding, marketing, operations, financial planning, and quality control.",
            contributions: ["Branding", "Marketing Strategy", "Product Development", "Operations", "Financial Planning", "Quality Control"]
        }
    },

    /* ---------- 02. CULINARY SEMARANG (FOOD BLOGGER) ---------- */
    culinary: {
        number: "02",
        color: "coral",
        photos: [
            "assets/projects/culinary-semarang/foto-1.jpg",
            "assets/projects/culinary-semarang/foto-2.jpg",
            "assets/projects/culinary-semarang/foto-3.jpg"
        ],
        id: {
            category: "Food Blogger",
            title: "Culinary Semarang",
            role: "Co-Owner & Food Blogger (2024 – sekarang)",
            description: "Culinary Semarang mempromosikan bisnis F&B lokal di Semarang melalui konten yang menarik, strategi media sosial, dan kolaborasi dengan berbagai brand dan bisnis untuk memperluas jangkauan dan visibilitas brand. Saya juga memproduksi foto dan video untuk dokumentasi, iklan, dan company profile.",
            contributions: ["Food Content", "Strategi Media Sosial", "Kolaborasi Brand", "Fotografi & Videografi"]
        },
        en: {
            category: "Food Blogger",
            title: "Culinary Semarang",
            role: "Co-Owner & Food Blogger (2024 – present)",
            description: "Culinary Semarang promotes local F&B businesses in Semarang through engaging content, social media strategy, and collaborations with various brands and businesses to grow reach and brand visibility. I also produce photos and videos for documentation, ads, and company profiles.",
            contributions: ["Food Content", "Social Media Strategy", "Brand Collaboration", "Photography & Videography"]
        }
    },

    /* ---------- 03. BUSINESS & ORGANIZATION ---------- */
    organization: {
        number: "03",
        color: "ocean",
        photos: [
            "assets/projects/organisasi/foto-1.jpg",
            "assets/projects/organisasi/foto-2.jpg",
            "assets/projects/organisasi/foto-3.jpg"
        ],
        id: {
            category: "Proyek Organisasi",
            title: "Bisnis & Organisasi",
            role: "Staff Business & Development, Ekonomi Kreatif BEM FISIP UNDIP",
            description: "Program kewirausahaan dan pengembangan bisnis bersama Ekonomi Kreatif BEM FISIP UNDIP, mulai dari FISIP Shark Tank dan FISIP Fashion Week hingga FISIP Business Investment.",
            contributions: ["Sponsorship & Fundraising", "Project Officer", "Event Management", "Business Development"]
        },
        en: {
            category: "Organization Project",
            title: "Business & Organization",
            role: "Business & Development Staff, Economic Creative, BEM FISIP UNDIP",
            description: "Entrepreneurship and business development programs with the Economic Creative department of BEM FISIP UNDIP, from FISIP Shark Tank and FISIP Fashion Week to FISIP Business Investment.",
            contributions: ["Sponsorship & Fundraising", "Project Officer", "Event Management", "Business Development"]
        }
    },

    /* ---------- 04. PROYEK AKADEMIK ---------- */
    academic: {
        number: "04",
        color: "periwinkle",
        photos: [
            "assets/projects/akademik/foto-1.jpg",
            "assets/projects/akademik/foto-2.jpg",
            "assets/projects/akademik/foto-3.jpg"
        ],
        id: {
            category: "Akademik",
            title: "Proyek Akademik",
            role: "Mahasiswa Administrasi Bisnis, FISIP UNDIP",
            /* LENGKAPI: ganti dengan nama mata kuliah/proyek dan hasilnya */
            description: "Kumpulan tugas dan proyek perkuliahan selama menempuh studi Administrasi Bisnis di FISIP Universitas Diponegoro.",
            /* LENGKAPI: isi kontribusi, contoh: ["Riset Pasar", "Business Plan"] */
            contributions: []
        },
        en: {
            category: "Academic",
            title: "Academic Projects",
            role: "Business Administration Student, FISIP UNDIP",
            description: "A collection of coursework and class projects from my Business Administration studies at FISIP Universitas Diponegoro.",
            contributions: []
        }
    }
};
