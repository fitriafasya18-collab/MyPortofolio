/* =========================================================
   KAMUS TERJEMAHAN
   - Teks BAHASA INDONESIA ditulis langsung di index.html.
   - Teks BAHASA INGGRIS ditulis di objek "en" di bawah ini.
   - Setiap kunci (misal "hero.greeting") cocok dengan
     atribut data-i18n="hero.greeting" di index.html.
   - "ui" berisi teks yang dibuat oleh JavaScript (dua bahasa).
========================================================= */

const translations = {

    en: {
        /* ---------- Meta & umum ---------- */
        "meta.title": "Mazaya Rully Fitriafasya | Portfolio",
        "meta.desc": "Portfolio of Mazaya Rully Fitriafasya — Business Administration student at FISIP Universitas Diponegoro, Owner of Tabaico Mentai, Food Content Creator, and Master of Ceremony.",
        "ui.skip": "Skip to content",
        "ui.langGroup": "Choose language",
        "ui.darkMode": "Dark mode",

        /* ---------- Layar pembuka & musik ---------- */
        "intro.hint": "Press any key to come in",
        "intro.keys": "Piano. Press to enter the portfolio with music.",
        "intro.silent": "Enter without music",
        "about.score": "From the music on this page: Gymnopédie No. 1, Erik Satie.",
        "footer.music": "Music: Gymnopédie No. 1, Erik Satie (public domain)",

        /* ---------- Navbar ---------- */
        "nav.label": "Main navigation",
        "nav.home": "Home",
        "nav.about": "About",
        "nav.experience": "Experience",
        "nav.projects": "Projects",
        "nav.achievements": "Awards",
        "nav.skills": "Skills",
        "nav.contact": "Contact",

        /* ---------- Hero ---------- */
        "hero.role1": "Business Administration Student",
        "hero.desc": "Business Administration student at Universitas Diponegoro who has been running an F&amp;B business since 2021, is active in campus organizations, and has experience as an MC. Interested in business development, marketing, entrepreneurship, and content creation.",
        "hero.cta1": "Explore My Portfolio",
        "hero.cta2": "Get in Touch",
        "hero.meta1.label": "Study",
        "hero.meta1.value": "Business Administration, FISIP UNDIP",
        "hero.meta2.label": "Business",
        "hero.meta2.value": "Owner of Tabaico Mentai since 2021",
        "hero.meta3.label": "Creative",
        "hero.badge1": "Tabaico Mentai · since 2021",
        "hero.photoAlt": "Photo of Mazaya Rully Fitriafasya",

        /* ---------- About ---------- */
        "about.eyebrow": "About Me",
        "about.title": "Turning ideas into <em>meaningful</em> projects.",
        "about.lead": "I'm a Business Administration student at Universitas Diponegoro with administrative experience at the university's Directorate of Academic Affairs and hands-on experience running an F&amp;B business since 2021.",
        "about.p2": "I'm comfortable processing data, preparing documents, and coordinating with a wide range of stakeholders, both at work and during events. I'm detail-oriented, reliable, and quick to adapt to new environments.",
        "about.p3": "To me, an idea is not enough just because it looks interesting. It has to be shaped into something valuable, communicated clearly, and able to make a real impact.",
        "about.edu": "Bachelor's candidate in Business Administration · FISIP · 2024 – present · GPA 3.66",
        "about.f2.label": "Work",
        "about.f2.value": "Intern, Directorate of Academic Affairs UNDIP",
        "about.f3.label": "Business",
        "about.f3.value": "Owner of Tabaico Mentai (since 2021)",
        "about.f4.label": "Creative",
        "about.f5.value": "Speaker, MC for university events &amp; MC handling for a brand event",

        /* ---------- Interests ---------- */
        "interests.eyebrow": "My Interests",
        "interests.title": "Fields that <em>drive</em> me.",
        "interests.intro": "The fields I care about most and keep learning, both in class and in real business practice.",
        "interests.c1": "Designing strategies that help an idea grow into a sustainable business.",
        "interests.c6.title": "Business Administration",
        "interests.c6": "My academic foundation in Business Administration at FISIP Universitas Diponegoro.",

        /* ---------- Learning by Doing ---------- */
        "exp.eyebrow": "Experience",
        "exp.intro": "My skills were shaped in class, at work, in business, in organizations, and on event committees. Pick a category to open its chart.",
        "exp.stat1": "Started my business",
        "exp.stat2": "Committee roles",
        "exp.stat3": "Campus organizations",
        "exp.c.work": "1 role, 2025 – present",
        "exp.c.business": "2 ventures, 2021 – present",
        "exp.c.org": "2 organizations, 2024 – 2025",
        "exp.c.committee": "6 roles, 2025 – 2026",
        "exp.f.all": "All",
        "exp.f.work": "Work",
        "exp.f.business": "Business",
        "exp.f.org": "Organization",
        "exp.f.committee": "Committee",
        "exp.more": "See details",
        "exp.less": "Hide details",
        "exp.h.resp": "Responsibilities",
        "exp.h.contrib": "Other contributions",
        "exp.h.skills": "Skills gained",
        "exp.h.growth": "Role progression",
        "exp.h.programs": "Programs &amp; committees",
        "exp.h.results": "Results &amp; recognition",

        "exp.pimnas.org": "39th PIMNAS (National Student Scientific Week) · Universitas Diponegoro",
        "exp.pimnas.sum": "Coordinated VIP guest relations at the 39th PIMNAS.",
        "exp.pimnas.r1": "Coordinated VIP guest relations and assistance.",
        "exp.pimnas.r2": "Facilitated communication between participants, lecturers, and event organizers.",
        "exp.pimnas.r3": "Ensured smooth guest assistance and event coordination.",

        "exp.fbi.sum": "Part of the sponsorship team securing partner support for the event.",

        "exp.dir.period": "Jun 2025 – Present",
        "exp.dir.org": "Directorate of Academic Affairs · Universitas Diponegoro",
        "exp.dir.sum": "Handling daily administration and official correspondence at the Directorate of Academic Affairs, UNDIP.",
        "exp.dir.r1": "Handle daily administration, official documents, and correspondence.",
        "exp.dir.r2": "Coordinate with internal and external stakeholders.",
        "exp.dir.r3": "Maintain an organized archiving system.",
        "exp.dir.c1": "Served as MC for several events held by the Directorate of Academic Affairs, UNDIP (see the MC section).",

        "exp.ksb.role": "General Secretary",
        "exp.ksb.sum": "Managed the organization's administration, documentation, and budgeting.",
        "exp.ksb.r1": "Managed the organization's administration, documentation, and budgeting.",
        "exp.ksb.r2": "Acted as the liaison between students and lecturers.",

        "exp.shark.role": "Sponsorship &amp; Fundraising Coordinator",
        "exp.shark.sum": "Coordinated the sponsorship and fundraising team for the event.",

        "exp.fw.sum": "Responsible for planning and running the event project.",

        "exp.bum.org": "BEM FISIP UNDIP-Owned Enterprise (Badan Usaha Milik) 2025 · Economic Creative, BEM FISIP UNDIP",
        "exp.bum.sum": "Responsible for planning and running the BEM business unit project.",

        "exp.ek.org": "Economic Creative (Ekonomi Kreatif) · BEM FISIP Universitas Diponegoro",
        "exp.ek.sum": "Supported student entrepreneurship programs and business development projects.",
        "exp.ek.p2": "Sponsorship &amp; Fundraising Coordinator — FISIP Shark Tank 2025",
        "exp.ek.p4": "Project Officer — BEM FISIP UNDIP-Owned Enterprise 2025",
        "exp.ek.p5": "Event Division Coordinator — FISIP Business Bootcamp 2025",

        "exp.cs.period": "2024 – Present",
        "exp.cs.sum": "Promoting local F&amp;B businesses in Semarang through engaging content.",
        "exp.cs.r1": "Create food content that promotes local F&amp;B businesses in Semarang.",
        "exp.cs.r2": "Develop the social media strategy.",
        "exp.cs.r3": "Build partner collaborations to grow reach and brand visibility.",

        "exp.tm.period": "2021 – Present",
        "exp.tm.sum": "Founded and run a mentai rice, mentai cake, and dim sum business.",
        "exp.tm.r1": "Founded and have managed the food business since 2021.",
        "exp.tm.r2": "Oversee product development and quality control.",
        "exp.tm.r3": "Manage branding, marketing, operations, and financial planning.",

        "exp.bb.role": "Event Division Coordinator",
        "exp.bb.sum": "Led the event division in planning and running the program.",

        /* ---------- Skill tags (dipakai di beberapa tempat) ---------- */
        "sk.communication": "Communication",
        "sk.eventCoord": "Event Coordination",
        "sk.admin": "Administration",
        "sk.correspondence": "Correspondence",
        "sk.archiving": "Archiving",
        "sk.stakeholder": "Stakeholder Coordination",
        "sk.documentation": "Documentation",
        "sk.budgeting": "Budgeting",
        "sk.financialPlanning": "Financial Planning",
        "sk.docPrep": "Document Preparation",
        "sk.corrArch": "Correspondence &amp; Archiving",
        "sk.photo": "Photography",
        "sk.video": "Videography",
        "sk.teamwork": "Teamwork",
        "sk.time": "Time Management",
        "sk.adapt": "Adaptability",
        "sk.resp": "Responsibility",
        "sk.leadership": "Leadership",
        "sk.creativity": "Creativity",

        /* ---------- MC & Public Speaking ---------- */
        "mc.title": "Holding the <em>stage</em>, guiding the flow.",
        "mc.intro": "My experience as a speaker, an MC at official university events, and handling the MC and creative materials for a brand event.",
        "mc.stat0": "Speaking session",
        "mc.sp.label": "Speaker",
        "mc.sp.topicLabel": "Topic",
        "mc.sp.role": "Speaker",
        "mc.sp.desc": "Served as a speaker and delivered a session on how to build a brand.",
        "mc.stat1": "Events hosted",
        "mc.stat2": "Period",
        "mc.stat3": "Organizers",
        "mc.organizer": "Organizer",
        "mc.role": "Role",
        "mc.dir": "Directorate of Academic Affairs UNDIP",
        "mc.e1.date": "September 2025",
        "mc.e1.desc": "Handled the event's MC, from booking and briefing to guiding the MC throughout the event like a liaison officer. Also served as creative staff, helping create the event poster, cue cards, and other supporting materials.",
        "mc.t1": "MC Booking",
        "mc.t2": "MC Briefing",
        "mc.t3": "MC Liaison (LO)",
        "mc.t4": "Event Poster",
        "mc.e2.title": "Workshop on Developing RPL Instruments and Assessors for Study Programs, Batch 2, Universitas Diponegoro",
        "mc.e3.title": "Workshop on MKWU English Module and RPS Implementation",
        "mc.e4.title": "Workshop on MKWU Islamic Studies Module and RPS Implementation",
        "mc.workshop.desc": "Hosted the workshop proceedings as MC.",
        "mc.e5.label": "Working Visit",
        "mc.e5.title": "Working Visit of Universitas Tadulako Palu",
        "mc.e5.desc": "Hosted the working visit program.",

        /* ---------- Projects ---------- */
        "projects.eyebrow": "Selected Projects",
        "projects.title": "Work I'm <em>proud</em> of.",
        "projects.intro": "A few projects that represent my experience. Click a folder to open its gallery and full details.",

        /* ---------- Achievements ---------- */
        "ach.eyebrow": "Achievements",
        "ach.title": "Achievements &amp; <em>Awards</em>.",
        "ach.intro": "Recognition for my contributions in organizations, sports, and academic roles.",
        "ach.level.univ": "University level",
        "ach.level.faculty": "Faculty level",
        "ach.level.champ": "2× Champion",
        "ach.level.academic": "Academic role",
        "ach.a1.desc": "Best Economic Creative Division award from BEM UNDIP.",
        "ach.a2.desc": "Named best staff member of the Economic Creative department, BEM FISIP UNDIP.",
        "ach.a3.title": "1st Place, Women's Doubles Badminton",
        "ach.a3.desc": "Won first place two years in a row.",
        "ach.a4.title": "Statistics Tutor for Midterm Examination (Semester 4)",
        "ach.a4.desc": "Tutored statistics to help 4th-semester students prepare for their midterm exam.",

        /* ---------- Skills ---------- */
        "skills.eyebrow": "Skills",
        "skills.title": "Skills &amp; <em>toolkit</em>.",
        "skills.intro": "Abilities I've built through my studies, work, business, organizations, and content creation.",
        "skills.c1": "Business &amp; Administration",
        "skills.c2.note": "Photo &amp; video for documentation, ads, company profiles, and product shots.",
        "skills.c4.note": "Formulas",
        "skills.c5": "Languages &amp; Soft Skills",
        "skills.lang": "Languages",
        "skills.native": "Native",
        "skills.english": "English",
        "exp.fbi.org": "FISIP Business Investment 2026 · Economic Creative, BEM FISIP UNDIP",
        "exp.shark.org": "FISIP Shark Tank 2025 · Economic Creative, BEM FISIP UNDIP",
        "exp.fw.org": "FISIP Fashion Week 2025 · Economic Creative, BEM FISIP UNDIP",
        "exp.bb.org": "FISIP Business Bootcamp 2025 · Economic Creative, BEM FISIP UNDIP",
        "skills.indonesian": "Indonesian",
        "skills.intermediate": "Intermediate",
        "skills.advanced": "Soft skills · Advanced",
        "skills.inter": "Soft skills · Intermediate",

        /* ---------- Contact & footer ---------- */
        "contact.eyebrow": "Let's Connect",
        "contact.title": "Let's create something <em>meaningful</em> together.",
        "contact.intro": "Open to collaborations, projects, internships, business opportunities, and content collaborations.",
        "contact.o1": "Collaboration",
        "contact.o4": "Business Opportunity",
        "contact.o5": "Content Collaboration",
        "footer.rights": "All rights reserved.",
        "footer.top": "Back to top"
    }
};


/* Teks yang dibuat langsung oleh JavaScript (dua bahasa) */
const uiText = {
    id: {
        menuOpen: "Buka menu",
        menuClose: "Tutup menu",
        emptyPhoto: "Foto belum tersedia",
        toLight: "Ganti ke mode terang",
        toDark: "Ganti ke mode gelap",
        darkModeLabel: "Mode gelap",
        langGroup: "Pilih bahasa",
        photos: "Foto",
        photoWord: "foto",
        openGallery: "Buka galeri",
        back: "Kembali",
        projectsCrumb: "Proyek",
        role: "Peran",
        contrib: "Kontribusi",
        gallery: "Galeri dokumentasi",
        captionWord: "Keterangan foto",
        captionHint: "tulis di projects-data.js",
        galleryHint: "Klik foto untuk memperbesar.",
        nextProject: "Proyek berikutnya",
        notFoundTitle: "Proyek tidak ditemukan",
        notFoundText: "Halaman proyek yang Anda cari tidak tersedia.",
        backToProjects: "Kembali ke daftar proyek",
        close: "Tutup",
        prevPhoto: "Foto sebelumnya",
        nextPhoto: "Foto berikutnya",
        rights: "Hak cipta dilindungi.",
        toTop: "Kembali ke atas"
    },
    en: {
        menuOpen: "Open menu",
        menuClose: "Close menu",
        emptyPhoto: "Photo not available yet",
        toLight: "Switch to light mode",
        toDark: "Switch to dark mode",
        darkModeLabel: "Dark mode",
        langGroup: "Choose language",
        photos: "Photos",
        photoWord: "photo",
        openGallery: "Open gallery",
        back: "Back",
        projectsCrumb: "Projects",
        role: "Role",
        contrib: "Contribution",
        gallery: "Documentation",
        captionWord: "Caption for photo",
        captionHint: "write it in projects-data.js",
        galleryHint: "Click a photo to enlarge it.",
        nextProject: "Next project",
        notFoundTitle: "Project not found",
        notFoundText: "The project page you're looking for isn't available.",
        backToProjects: "Back to projects",
        close: "Close",
        prevPhoto: "Previous photo",
        nextPhoto: "Next photo",
        rights: "All rights reserved.",
        toTop: "Back to top"
    }
};
