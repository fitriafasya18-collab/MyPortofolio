/* =========================================================
   THEME & LANGUAGE INIT
   Dijalankan di <head> sebelum halaman tampil, supaya tema
   dan bahasa yang tersimpan langsung dipakai tanpa "kedipan".
========================================================= */

(function () {
    var root = document.documentElement;
    var theme = "light";
    var lang = "id";

    try {
        var savedTheme = localStorage.getItem("theme");
        var savedLang = localStorage.getItem("lang");

        if (savedTheme === "light" || savedTheme === "dark") {
            theme = savedTheme;
        } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
            // belum pernah memilih: ikuti pengaturan perangkat
            theme = "dark";
        }

        if (savedLang === "en") {
            lang = "en";
        }
    } catch (error) {
        // localStorage tidak tersedia: pakai bawaan (terang & Indonesia)
    }

    root.setAttribute("data-theme", theme);
    root.setAttribute("lang", lang);

    // Layar pembuka piano: dilewati jika membuka tautan langsung ke satu bagian
    // atau baru kembali dari halaman galeri proyek
    var skipIntro = Boolean(location.hash);
    try {
        if (sessionStorage.getItem("skipIntro")) {
            skipIntro = true;
            sessionStorage.removeItem("skipIntro");
        }
    } catch (error) {
        // sessionStorage tidak tersedia: pakai bawaan
    }
    if (!skipIntro) {
        root.classList.add("intro-on");
    }

    // Jika bahasa Inggris, sembunyikan sebentar sampai teks selesai diganti
    if (lang === "en") {
        root.classList.add("i18n-pending");

        // pengaman: tetap tampilkan halaman walau script.js gagal dimuat
        setTimeout(function () {
            root.classList.remove("i18n-pending");
        }, 1500);
    }
})();
