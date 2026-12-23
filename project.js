/* =========================================================
   HALAMAN GALERI PROYEK (project.html?p=<id>)
   1. Pengaturan umum (bahasa, tema)
   2. Membuat isi halaman dari projects-data.js
   3. Foto yang belum tersedia
   4. Lightbox (memperbesar foto)
   5. Tombol kembali
========================================================= */

const root = document.documentElement;
const pageRoot = document.getElementById("project-root");

const params = new URLSearchParams(window.location.search);
const projectId = params.get("p");
const project = projectsData[projectId];


/* =========================================================
   1. PENGATURAN UMUM
========================================================= */

function saveSetting(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (error) {
        // localStorage tidak tersedia: abaikan
    }
}

function currentLang() {
    return root.getAttribute("lang") === "en" ? "en" : "id";
}

function ui(key) {
    return uiText[currentLang()][key];
}

function twoDigits(number) {
    return number < 10 ? "0" + number : String(number);
}


// --- Bahasa ---
const langButtons = document.querySelectorAll(".lang-btn");

function setLanguage(lang) {
    root.setAttribute("lang", lang);
    saveSetting("lang", lang);

    langButtons.forEach(function (button) {
        const isActive = button.dataset.lang === lang;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    renderStaticText();
    renderPage();
}

langButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        setLanguage(button.dataset.lang);
    });
});


// --- Tema ---
const themeToggle = document.getElementById("theme-toggle");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

function updateThemeUI() {
    const isDark = root.getAttribute("data-theme") === "dark";
    themeToggle.setAttribute("aria-checked", isDark ? "true" : "false");
    themeToggle.setAttribute("aria-label", ui("darkModeLabel"));
    themeToggle.setAttribute("title", isDark ? ui("toLight") : ui("toDark"));
    themeColorMeta.setAttribute("content", isDark ? "#1F1D1D" : "#FBFAF9");
}

themeToggle.addEventListener("click", function () {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";

    root.classList.add("theme-transition");
    root.setAttribute("data-theme", next);
    saveSetting("theme", next);
    updateThemeUI();

    window.setTimeout(function () {
        root.classList.remove("theme-transition");
    }, 500);
});


// --- Teks tetap di header, footer, dan lightbox ---
function renderStaticText() {
    document.getElementById("back-label").textContent = ui("back");
    document.getElementById("footer-rights").textContent = ui("rights");
    document.getElementById("footer-top").textContent = ui("toTop");
    document.getElementById("lb-close").setAttribute("aria-label", ui("close"));
    document.getElementById("lb-prev").setAttribute("aria-label", ui("prevPhoto"));
    document.getElementById("lb-next").setAttribute("aria-label", ui("nextPhoto"));
    document.querySelector(".lang-switch").setAttribute("aria-label", ui("langGroup"));
    updateThemeUI();
}


/* =========================================================
   2. MEMBUAT ISI HALAMAN
========================================================= */

// supaya tanda kutip di keterangan foto tidak merusak halaman
function escapeText(value) {
    return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function photoStackHTML(photos) {
    let html = "";

    for (let i = 0; i < 3; i++) {
        const src = photos[i] && photos[i].file;
        html += '<span class="pj-stack-photo sp-' + (i + 1) + (src ? "" : " is-empty") + '">' +
            (src ? '<img src="' + src + '" alt="" loading="lazy">' : "") +
            "</span>";
    }

    return html;
}

function renderPage() {
    // proyek tidak ditemukan
    if (!project) {
        document.title = ui("notFoundTitle") + " | Mazaya Rully Fitriafasya";
        pageRoot.innerHTML =
            '<section class="pj-empty">' +
                '<div class="container">' +
                    '<p class="eyebrow">404</p>' +
                    '<h1 class="section-title">' + ui("notFoundTitle") + "</h1>" +
                    '<p class="section-intro">' + ui("notFoundText") + "</p>" +
                    '<a href="index.html#projects" class="btn btn-primary">' + ui("backToProjects") + "</a>" +
                "</div>" +
            "</section>";
        return;
    }

    const lang = currentLang();
    const data = project[lang];

    // proyek berikutnya
    const position = projectOrder.indexOf(projectId);
    const nextId = projectOrder[(position + 1) % projectOrder.length];
    const next = projectsData[nextId];

    document.title = data.title + " | Mazaya Rully Fitriafasya";

    // daftar kontribusi (disembunyikan jika kosong)
    let contributionHTML = "";
    if (data.contributions.length > 0) {
        contributionHTML =
            "<div>" +
                "<dt>" + ui("contrib") + "</dt>" +
                '<dd><ul class="chip-list">' +
                    data.contributions.map(function (item) { return "<li>" + item + "</li>"; }).join("") +
                "</ul></dd>" +
            "</div>";
    }

    // galeri dokumentasi: foto + keterangan dari projects-data.js
    const galleryHTML = project.photos.map(function (photo, index) {
        const number = index + 1;
        const caption = photo[lang] || photo.id || "";

        return '<figure class="pj-doc">' +
            '<button type="button" class="pj-photo" data-index="' + index + '" data-file="' + photo.file + '" data-caption="' + escapeText(caption) + '" data-empty-label="' + ui("emptyPhoto") + '">' +
                '<img src="' + photo.file + '" alt="' + escapeText(caption || data.title + ", " + ui("photoWord") + " " + number) + '" loading="lazy">' +
            "</button>" +
            '<figcaption class="' + (caption ? "" : "is-blank") + '">' +
                '<span class="pj-doc-number">' + number + "</span>" +
                "<span>" + (caption ? escapeText(caption) : ui("captionWord") + " " + number + " (" + ui("captionHint") + ")") + "</span>" +
            "</figcaption>" +
        "</figure>";
    }).join("");

    pageRoot.innerHTML =
        // --- Hero berwarna sesuai folder ---
        '<section class="pj-hero folder--' + project.color + '">' +
            '<div class="pj-map">' +
            '<span class="map-sheet sheet-1"></span><span class="map-sheet sheet-2"></span><span class="map-tab"></span>' +
            '<div class="container pj-hero-grid">' +
                '<div class="pj-hero-text">' +
                    '<p class="pj-crumb"><a href="index.html#projects">' + ui("projectsCrumb") + "</a> / " + data.title + "</p>" +
                    '<div class="pj-top">' +
                        '<span class="pj-number">' + project.number + "</span>" +
                        '<span class="pj-cat">' + data.category + "</span>" +
                    "</div>" +
                    '<h1 class="pj-title">' + data.title + "</h1>" +
                    '<p class="pj-desc">' + data.description + "</p>" +
                    '<dl class="pj-info">' +
                        "<div>" +
                            "<dt>" + ui("role") + "</dt>" +
                            "<dd>" + data.role + "</dd>" +
                        "</div>" +
                        contributionHTML +
                    "</dl>" +
                "</div>" +
                '<div class="pj-page" aria-hidden="true"><div class="pj-stack">' + photoStackHTML(project.photos) + "</div></div>" +
            "</div>" +
            '<span class="map-clip" aria-hidden="true"></span><span class="map-binder" aria-hidden="true"></span>' +
            "</div>" +
        "</section>" +

        // --- Galeri ---
        '<section class="section pj-gallery">' +
            '<div class="container">' +
                '<div class="pj-gallery-head">' +
                    '<h2 class="section-title">' + ui("gallery") + "</h2>" +
                    '<p class="section-intro">' + ui("galleryHint") + "</p>" +
                "</div>" +
                '<div class="pj-grid">' + galleryHTML + "</div>" +
            "</div>" +
        "</section>" +

        // --- Proyek berikutnya ---
        '<section class="pj-next-wrap">' +
            '<div class="container">' +
                '<a class="pj-next folder--' + next.color + '" href="project.html?p=' + nextId + '">' +
                    "<span>" +
                        '<small>' + ui("nextProject") + " · " + next.number + "</small>" +
                        "<strong>" + next[lang].title + "</strong>" +
                    "</span>" +
                    '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i>' +
                "</a>" +
            "</div>" +
        "</section>";

    setupPhotos();
}


/* =========================================================
   3. FOTO YANG BELUM TERSEDIA
========================================================= */

function watchImage(image, onMissing) {
    if (image.complete && image.naturalWidth === 0) {
        onMissing();
    }
    image.addEventListener("error", onMissing);
}

function setupPhotos() {
    // tumpukan foto di hero
    document.querySelectorAll(".pj-stack-photo img").forEach(function (image) {
        watchImage(image, function () {
            image.parentElement.classList.add("is-empty");
        });
    });

    // foto galeri
    document.querySelectorAll(".pj-photo").forEach(function (button) {
        const image = button.querySelector("img");

        watchImage(image, function () {
            button.classList.add("is-empty");
            button.disabled = true;
        });

        button.addEventListener("click", function () {
            openLightbox(button);
        });
    });
}


/* =========================================================
   4. LIGHTBOX
========================================================= */

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lb-image");
const lightboxCaption = document.getElementById("lb-caption");
let availablePhotos = [];
let currentPhoto = 0;

function showPhoto(position) {
    if (availablePhotos.length === 0) return;

    if (position >= availablePhotos.length) position = 0;
    if (position < 0) position = availablePhotos.length - 1;
    currentPhoto = position;

    const image = availablePhotos[currentPhoto].querySelector("img");
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    const caption = availablePhotos[currentPhoto].dataset.caption;
    lightboxCaption.textContent = (currentPhoto + 1) + " / " + availablePhotos.length + (caption ? "  " + caption : "");
}

function openLightbox(button) {
    // hanya foto yang berhasil dimuat
    availablePhotos = Array.from(document.querySelectorAll(".pj-photo:not(.is-empty)"));
    showPhoto(availablePhotos.indexOf(button));

    if (typeof lightbox.showModal === "function") {
        lightbox.showModal();
    }
}

document.getElementById("lb-close").addEventListener("click", function () {
    lightbox.close();
});

document.getElementById("lb-prev").addEventListener("click", function () {
    showPhoto(currentPhoto - 1);
});

document.getElementById("lb-next").addEventListener("click", function () {
    showPhoto(currentPhoto + 1);
});

// klik area gelap di luar foto untuk menutup
lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
        lightbox.close();
    }
});

document.addEventListener("keydown", function (event) {
    if (!lightbox.open) return;

    if (event.key === "ArrowRight") showPhoto(currentPhoto + 1);
    if (event.key === "ArrowLeft") showPhoto(currentPhoto - 1);
});


/* =========================================================
   5. TOMBOL KEMBALI & KE ATAS
========================================================= */

document.getElementById("back-btn").addEventListener("click", function (event) {
    // jika datang dari halaman utama, kembali ke posisi sebelumnya
    let fromHome = false;

    try {
        fromHome = document.referrer !== "" &&
            new URL(document.referrer).origin === window.location.origin &&
            window.history.length > 1;
    } catch (error) {
        fromHome = false;
    }

    if (fromHome) {
        event.preventDefault();
        window.history.back();
    }
    // jika tidak, link biasa membuka index.html#projects
});

document.getElementById("to-top").addEventListener("click", function (event) {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
});

document.getElementById("year").textContent = new Date().getFullYear();


/* ---------------------------------------------------------
   Jalankan
--------------------------------------------------------- */
setLanguage(currentLang());
root.classList.remove("i18n-pending");
