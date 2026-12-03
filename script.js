/* =========================================================
   PORTFOLIO — SCRIPT
   1. Bahasa (ID / EN)
   2. Tema (Light / Dark)
   3. Navbar berubah saat scroll
   4. Menu mobile (hamburger)
   5. Navigasi aktif sesuai posisi scroll
   6. Animasi muncul saat scroll (reveal)
   7. Filter & kartu detail Learning by Doing
   8. Folder proyek (membuka halaman galeri)
   9. Tahun otomatis di footer
========================================================= */

const root = document.documentElement;


/* ---------------------------------------------------------
   Helper: simpan & baca localStorage dengan aman
--------------------------------------------------------- */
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

// ambil teks UI (dibuat oleh JavaScript) sesuai bahasa aktif
function ui(key) {
    return uiText[currentLang()][key];
}


/* =========================================================
   1. BAHASA (ID / EN)
   Teks Indonesia diambil dari HTML saat halaman dibuka,
   teks Inggris diambil dari lang.js.
========================================================= */

const i18nElements = document.querySelectorAll("[data-i18n]");
const i18nAttrElements = document.querySelectorAll("[data-i18n-attr]");
const langButtons = document.querySelectorAll(".lang-btn");

// simpan teks asli (Indonesia) dari HTML
const originalText = new Map();
const originalAttr = new Map();

i18nElements.forEach(function (element) {
    originalText.set(element, element.innerHTML);
});

i18nAttrElements.forEach(function (element) {
    // format: "atribut:kunci|atribut2:kunci2"
    const pairs = element.dataset.i18nAttr.split("|").map(function (pair) {
        const parts = pair.split(":");
        return { attr: parts[0], key: parts[1], original: element.getAttribute(parts[0]) };
    });
    originalAttr.set(element, pairs);
});


function applyLanguage(lang) {
    const dictionary = translations.en;

    // ganti isi teks
    i18nElements.forEach(function (element) {
        const key = element.dataset.i18n;

        if (lang === "en" && dictionary[key] !== undefined) {
            element.innerHTML = dictionary[key];
        } else {
            element.innerHTML = originalText.get(element);
        }
    });

    // ganti atribut (alt, aria-label, content)
    originalAttr.forEach(function (pairs, element) {
        pairs.forEach(function (pair) {
            if (lang === "en" && dictionary[pair.key] !== undefined) {
                element.setAttribute(pair.attr, dictionary[pair.key]);
            } else {
                element.setAttribute(pair.attr, pair.original);
            }
        });
    });

    root.setAttribute("lang", lang);

    // tombol ID | EN
    langButtons.forEach(function (button) {
        const isActive = button.dataset.lang === lang;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    // perbarui teks yang dibuat oleh JavaScript
    updateDynamicText();

    saveSetting("lang", lang);
}

langButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        applyLanguage(button.dataset.lang);
    });
});


/* =========================================================
   2. TEMA (LIGHT / DARK)
========================================================= */

const themeToggle = document.getElementById("theme-toggle");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function updateThemeUI() {
    const isDark = currentTheme() === "dark";

    if (themeToggle) {
        themeToggle.setAttribute("aria-checked", isDark ? "true" : "false");
        themeToggle.setAttribute("title", isDark ? ui("toLight") : ui("toDark"));
    }

    if (themeColorMeta) {
        themeColorMeta.setAttribute("content", isDark ? "#050D2B" : "#FFFFFF");
    }
}

function setTheme(theme) {
    // aktifkan transisi warna yang halus selama pergantian
    root.classList.add("theme-transition");

    root.setAttribute("data-theme", theme);
    saveSetting("theme", theme);
    updateThemeUI();

    window.setTimeout(function () {
        root.classList.remove("theme-transition");
    }, 500);
}

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        setTheme(currentTheme() === "dark" ? "light" : "dark");
    });
}


/* =========================================================
   3. NAVBAR BERUBAH SAAT SCROLL
========================================================= */

const navbar = document.getElementById("navbar");

function updateNavbar() {
    if (!navbar) return;
    navbar.classList.toggle("is-scrolled", window.scrollY > 40);
}

window.addEventListener("scroll", updateNavbar, { passive: true });
updateNavbar();


/* =========================================================
   4. MENU MOBILE (HAMBURGER)
========================================================= */

const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

function isMenuOpen() {
    return navMenu && navMenu.classList.contains("is-open");
}

function updateMenuLabel() {
    if (!navToggle) return;
    navToggle.setAttribute("aria-label", isMenuOpen() ? ui("menuClose") : ui("menuOpen"));
}

function closeMenu() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    updateMenuLabel();
}

function openMenu() {
    navMenu.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
    updateMenuLabel();
}

if (navToggle && navMenu) {

    navToggle.addEventListener("click", function () {
        if (isMenuOpen()) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    navLinks.forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    // klik di luar menu menutup menu
    document.addEventListener("click", function (event) {
        if (isMenuOpen() && !navMenu.contains(event.target) && !navToggle.contains(event.target)) {
            closeMenu();
        }
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 1180) {
            closeMenu();
        }
    });
}


/* =========================================================
   5. NAVIGASI AKTIF SESUAI POSISI SCROLL
========================================================= */

const trackedSections = document.querySelectorAll("main section[id]");

function setActiveLink(id) {
    navLinks.forEach(function (link) {
        const isMatch = link.getAttribute("href") === "#" + id;
        link.classList.toggle("active", isMatch);

        if (isMatch) {
            link.setAttribute("aria-current", "true");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

if ("IntersectionObserver" in window && trackedSections.length > 0) {

    const sectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                setActiveLink(entry.target.id);
            }
        });
    }, {
        rootMargin: "-45% 0px -50% 0px"
    });

    trackedSections.forEach(function (section) {
        sectionObserver.observe(section);
    });
}


/* =========================================================
   6. ANIMASI MUNCUL SAAT SCROLL (REVEAL)
========================================================= */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    });

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });

} else {
    revealElements.forEach(function (element) {
        element.classList.add("is-visible");
    });
}


/* =========================================================
   7. LEARNING BY DOING: FILTER & KARTU DETAIL
========================================================= */

// --- Filter kategori ---
const filterButtons = document.querySelectorAll(".filter-btn");
const experienceItems = document.querySelectorAll(".exp-item");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const filter = button.dataset.filter;

        filterButtons.forEach(function (other) {
            const isActive = other === button;
            other.classList.toggle("is-active", isActive);
            other.setAttribute("aria-pressed", isActive ? "true" : "false");
        });

        experienceItems.forEach(function (item) {
            const show = filter === "all" || item.dataset.category === filter;
            item.classList.toggle("is-hidden", !show);

            // pastikan kartu yang baru tampil tidak tersembunyi oleh animasi reveal
            if (show) {
                item.classList.add("is-visible");
            }
        });
    });
});


// --- Kartu yang bisa dibuka/tutup ---
const expandButtons = document.querySelectorAll(".exp-toggle");

expandButtons.forEach(function (button) {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    if (!panel) return;

    // saat awal, isi panel tertutup tidak bisa difokus
    panel.inert = true;

    button.addEventListener("click", function () {
        const isOpen = button.getAttribute("aria-expanded") === "true";

        button.setAttribute("aria-expanded", isOpen ? "false" : "true");
        panel.classList.toggle("is-open", !isOpen);
        panel.inert = isOpen;
    });
});


/* =========================================================
   8. FOLDER PROYEK
   Dibuat dari projects-data.js. Klik folder membuka project.html.
========================================================= */

const folderGrid = document.getElementById("folder-grid");

function folderHTML(id) {
    const project = projectsData[id];
    const data = project[currentLang()];
    let photos = "";

    // tiga foto pertama yang mengintip dari folder
    for (let i = 0; i < 3; i++) {
        const src = project.photos[i];
        photos += '<span class="folder-photo fp-' + (i + 1) + (src ? "" : " is-empty") + '">' +
            (src ? '<img src="' + src + '" alt="" loading="lazy">' : "") +
            "</span>";
    }

    return '<a class="folder folder--' + project.color + '" href="project.html?p=' + id + '" aria-label="' + ui("openGallery") + ": " + data.title + '">' +
        '<span class="folder-back" aria-hidden="true"></span>' +
        '<span class="folder-photos" aria-hidden="true">' + photos + "</span>" +
        '<span class="folder-front">' +
            '<span class="folder-meta">' + project.number + " · " + project.photos.length + " " + ui("photos") + "</span>" +
            '<span class="folder-title">' + data.title + "</span>" +
            '<span class="folder-cat">' + data.category + "</span>" +
            '<i class="fa-solid fa-arrow-right folder-arrow" aria-hidden="true"></i>' +
        "</span>" +
    "</a>";
}

function renderFolders() {
    if (!folderGrid || typeof projectsData === "undefined") return;

    folderGrid.innerHTML = projectOrder.map(folderHTML).join("");

    // foto yang belum tersedia diganti kotak berwarna
    folderGrid.querySelectorAll(".folder-photo img").forEach(function (image) {
        function markEmpty() {
            image.parentElement.classList.add("is-empty");
        }

        if (image.complete && image.naturalWidth === 0) {
            markEmpty();
        }

        image.addEventListener("error", markEmpty);
    });
}


/* ---------------------------------------------------------
   Teks yang dibuat JavaScript, diperbarui saat bahasa diganti
--------------------------------------------------------- */
function updateDynamicText() {
    // folder proyek mengikuti bahasa aktif
    renderFolders();

    updateMenuLabel();
    updateThemeUI();
}


/* =========================================================
   9. TAHUN OTOMATIS DI FOOTER
========================================================= */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* ---------------------------------------------------------
   Jalankan pengaturan awal
--------------------------------------------------------- */
applyLanguage(currentLang());
root.classList.remove("i18n-pending");
