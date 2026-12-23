/* =========================================================
   PORTFOLIO — SCRIPT
   1. Bahasa (ID / EN)
   2. Tema (Light / Dark)
   3. Navbar berubah saat scroll
   4. Menu mobile (hamburger)
   5. Navigasi aktif sesuai posisi scroll
   6. Animasi muncul saat scroll (reveal)
   7. Filter & kartu detail Learning by Doing
   8. Buku partitur proyek (membuka halaman galeri)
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
        themeColorMeta.setAttribute("content", isDark ? "#1F1D1D" : "#FBFAF9");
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
   7. LEARNING BY DOING: PEMBATAS MAP & KARTU DETAIL
========================================================= */

// --- Pembatas map: satu kategori terbuka, yang lain menutup ---
const dividerHeads = document.querySelectorAll(".divider-head");
const DIVIDER_MS = 750;
let glide = 0;

function setDivider(head, open) {
    head.setAttribute("aria-expanded", open ? "true" : "false");
    head.parentElement.classList.toggle("is-open", open);
    document.getElementById(head.getAttribute("aria-controls")).inert = !open;
}

// selama animasi, layar ikut bergeser halus supaya map yang dipilih tidak meloncat
function glideTo(head) {
    const from = head.getBoundingClientRect().top;
    const goal = Math.min(from, 170);
    const started = performance.now();
    const turn = ++glide;

    function stop() { if (glide === turn) glide++; }
    window.addEventListener("wheel", stop, { once: true, passive: true });
    window.addEventListener("touchmove", stop, { once: true, passive: true });

    function step(now) {
        if (glide !== turn) return;
        const t = Math.min(1, Math.max(0, now - started) / (DIVIDER_MS + 60));
        const ease = 1 - Math.pow(1 - t, 3);
        const wanted = from + (goal - from) * ease;
        window.scrollBy({ top: head.getBoundingClientRect().top - wanted, behavior: "instant" });
        if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}

dividerHeads.forEach(function (head) {
    head.addEventListener("click", function () {
        const open = head.getAttribute("aria-expanded") !== "true";

        dividerHeads.forEach(function (other) { setDivider(other, other === head && open); });
        if (open) glideTo(head);
        else glide++;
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
   8. BUKU PARTITUR PROYEK
   Dibuat dari projects-data.js. Klik buku membuka project.html.
========================================================= */

const folderGrid = document.getElementById("folder-grid");

// hiasan sampul: garis paranada yang mengalun, bentuknya beda tiap map
function coverArt(index) {
    const wave = [[16, 1.0, 0.2], [22, 0.7, 2.4], [12, 1.5, 1.1], [20, 0.9, 4.0]][index % 4];
    const y = function (x, line) {
        return 62 + line * 9 + Math.sin(x / 240 * Math.PI * 2 * wave[1] + wave[2]) * wave[0];
    };
    let art = "";

    for (let line = 0; line < 5; line++) {
        let path = "";
        for (let x = 0; x <= 240; x += 8) path += (x ? "L" : "M") + x + " " + y(x, line).toFixed(1);
        art += '<path d="' + path + '"/>';
    }

    [[42, 3], [78, 1.5], [112, 2.5], [150, 0.5], [186, 2]].forEach(function (note, i) {
        const line = (note[1] + index * 1.5 + (i % 2) * index * 0.5) % 4.5;
        const top = y(note[0], line);
        art += '<g class="cover-note"><ellipse cx="' + note[0] + '" cy="' + top.toFixed(1) + '" rx="6.4" ry="4.7" transform="rotate(-20 ' + note[0] + " " + top.toFixed(1) + ')"/>' +
            '<path d="M' + (note[0] + 5.8) + " " + (top - 1.5).toFixed(1) + "v-30" + '"/></g>';
    });

    return '<svg class="cover-art" viewBox="0 0 240 150" preserveAspectRatio="none">' + art + "</svg>";
}

function folderHTML(id, index) {
    const project = projectsData[id];
    const data = project[currentLang()];
    const photo = project.photos[0] && project.photos[0].file;

    return '<div class="book-slot"><a class="book folder--' + project.color + '" href="project.html?p=' + id + '" aria-label="' + ui("openGallery") + ": " + data.title + '">' +
        // kertas dan pembatas yang menyembul dari map
        '<span class="map-sheet sheet-1"></span><span class="map-sheet sheet-2"></span>' +
        '<span class="map-tab"></span><span class="map-sheet sheet-3"></span>' +
        '<span class="map-back"></span>' +
        '<span class="book-page" aria-hidden="true">' +
            (photo ? '<span class="folder-photo"><img src="' + photo + '" alt="" loading="lazy"></span>' : "") +
        "</span>" +
        // sampul plastik buram
        '<span class="book-cover">' +
            '<span class="book-front">' +
                '<span class="map-text">' +
                    '<span class="book-title">' + data.title + "</span>" +
                    '<span class="book-cat">' + data.category + "</span>" +
                    '<span class="book-role">' + data.role + "</span>" +
                "</span>" +
                '<span class="map-foot">' +
                    '<span class="book-number">No. ' + Number(project.number) + "</span>" +
                    coverArt(index) +
                "</span>" +
            "</span>" +
            '<span class="book-inside" aria-hidden="true"></span>' +
            '<span class="map-clip" aria-hidden="true"></span>' +
        "</span>" +
        '<span class="map-binder" aria-hidden="true"></span>' +
    "</a></div>";
}

// sampul terbuka dulu, baru pindah ke halaman galeri
if (folderGrid) {
    folderGrid.addEventListener("click", function (event) {
        const book = event.target.closest(".book");
        const plainClick = event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
        if (!book || !plainClick || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        event.preventDefault();
        book.classList.add("is-opening");
        window.setTimeout(function () { window.location.href = book.href; }, 720);
    });

    // kembali lewat tombol Back: bukunya tertutup lagi
    window.addEventListener("pageshow", function () {
        folderGrid.querySelectorAll(".is-opening").forEach(function (book) { book.classList.remove("is-opening"); });
    });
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
