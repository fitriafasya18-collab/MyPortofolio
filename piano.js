/* =========================================================
   TEMA PIANO
   1. Papan tuts (dibuat otomatis, bisa dimainkan)
   2. Suara tuts
   3. Lagu latar + tuts yang bergerak mengikuti lagu
   4. Tombol metronom (putar / jeda)
   5. Layar pembuka

   MENGGANTI LAGU: ganti file di SONG_FILE. Kalau lagunya bukan
   Gymnopédie bawaan, ubah SONG_HAS_NOTES menjadi false supaya
   tuts tidak bergerak mengikuti nada lagu lama.
========================================================= */

(function () {
    const SONG_FILE = "assets/audio/gymnopedie-no1.mp3";
    const SONG_HAS_NOTES = true;
    const SONG_VOLUME = 0.75;

    const html = document.documentElement;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const TEXT = {
        id: { play: "Putar musik", pause: "Jeda musik", keys: "Piano yang bisa dimainkan. Ketuk atau geser di atas tuts." },
        en: { play: "Play music", pause: "Pause music", keys: "A playable piano. Tap or drag across the keys." }
    };

    function text(key) {
        return TEXT[html.getAttribute("lang") === "en" ? "en" : "id"][key];
    }

    // sessionStorage: berlaku selama tab masih terbuka
    function remember(key, value) {
        try { sessionStorage.setItem(key, value); } catch (error) { /* abaikan */ }
    }

    function recall(key) {
        try { return sessionStorage.getItem(key); } catch (error) { return null; }
    }


    /* =====================================================
       1. PAPAN TUTS
       <div class="keyboard" data-keys="hero"></div>
    ====================================================== */

    const BLACK = [1, 3, 6, 8, 10];
    const isBlack = function (note) { return BLACK.indexOf(note % 12) > -1; };
    const boards = [];

    // jangkauan nada menyesuaikan lebar layar supaya tuts tetap nyaman disentuh
    function rangeFor(width, name) {
        // layar pembuka: tuts besar, mulai dari C tengah
        if (name === "intro") return width < 560 ? [60, 72] : width < 1000 ? [60, 79] : [60, 88];
        if (width < 560) return [57, 81];
        if (width < 1000) return [41, 88];
        return [21, 108];
    }

    function drawBoard(board) {
        const range = rangeFor(board.el.clientWidth || window.innerWidth, board.el.dataset.keys);
        if (board.from === range[0] && board.to === range[1]) return;

        board.from = range[0];
        board.to = range[1];
        board.keys = {};
        board.el.textContent = "";

        let whites = 0;
        for (let n = board.from; n <= board.to; n++) if (!isBlack(n)) whites++;

        const unit = 100 / whites;
        let index = 0;

        for (let n = board.from; n <= board.to; n++) {
            const key = document.createElement("span");
            key.dataset.note = n;

            if (isBlack(n)) {
                key.className = "key key-black";
                key.style.left = (index * unit - unit * 0.29) + "%";
                key.style.width = (unit * 0.58) + "%";
            } else {
                key.className = "key key-white";
                key.style.left = (index * unit) + "%";
                key.style.width = unit + "%";
                index++;
            }

            board.keys[n] = key;
            board.el.appendChild(key);
        }
    }

    function press(board, note, seconds, source) {
        const key = board.keys[note];
        if (!key) return;

        key.classList.add("is-down");
        clearTimeout(key.release);
        key.release = setTimeout(function () { key.classList.remove("is-down"); }, seconds * 1000);

        // garis cahaya yang naik dari tuts, seperti rol piano otomatis
        if (calm || !board.rays || source === "gliss") return;
        const ray = document.createElement("i");
        ray.className = "ray";
        ray.style.left = (parseFloat(key.style.left) + parseFloat(key.style.width) / 2) + "%";
        ray.style.height = Math.min(90, 22 + seconds * 26) + "px";
        board.rays.appendChild(ray);
        ray.addEventListener("animationend", function () { ray.remove(); });
    }

    function enablePlaying(board) {
        let last = null;
        if (board.el.dataset.keys === "intro") return;

        function hit(event) {
            const under = document.elementFromPoint(event.clientX, event.clientY);
            const note = under && under.dataset ? Number(under.dataset.note) : 0;
            if (!note || note === last || !board.el.contains(under)) return;
            last = note;
            press(board, note, 0.35, "hand");
            playNote(note, 0.8);
        }

        board.el.addEventListener("pointerdown", function (event) {
            if (event.pointerType === "touch") {
                // layar sentuh: ketuk = bunyi, geser tetap untuk scroll
                last = null;
                hit(event);
                last = null;
                return;
            }
            event.preventDefault();
            last = null;
            hit(event);
        });
        board.el.addEventListener("pointermove", function (event) {
            if (event.pointerType !== "touch" && event.buttons === 1) hit(event);
        });
        window.addEventListener("pointerup", function () { last = null; });
    }

    document.querySelectorAll(".keyboard").forEach(function (el) {
        const board = { el: el, keys: {}, visible: true, rays: null };

        if (el.dataset.keys === "hero") {
            board.rays = document.createElement("div");
            board.rays.className = "rays";
            board.rays.setAttribute("aria-hidden", "true");
            el.parentElement.appendChild(board.rays);
        }

        drawBoard(board);
        enablePlaying(board);
        boards.push(board);

        if ("IntersectionObserver" in window) {
            new IntersectionObserver(function (entries) {
                board.visible = entries[entries.length - 1].isIntersecting;
            }).observe(el);
        }
    });

    let resizeTimer;
    window.addEventListener("resize", function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () { boards.forEach(drawBoard); }, 150);
    });


    /* =====================================================
       2. SUARA TUTS (rekaman piano, digeser ke nada terdekat)
    ====================================================== */

    let context = null;
    let samplesReady = null;
    const buffers = {};

    function wakeContext() {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!context && AudioCtx) context = new AudioCtx();
        if (context && context.state === "suspended") context.resume();
        return context;
    }

    // rekaman bisa disiapkan sebelum ada klik, jadi nada pertama langsung berbunyi
    function loadSamples() {
        if (samplesReady) return samplesReady;

        const Offline = window.OfflineAudioContext || window.webkitOfflineAudioContext;
        if (!Offline) return (samplesReady = Promise.reject(new Error("no audio")));
        const decoder = new Offline(1, 1, 44100);

        samplesReady = new Promise(function (resolve, reject) {
            const script = document.createElement("script");
            script.src = "piano-samples.js";
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        }).then(function () {
            return Promise.all(Object.keys(window.pianoSamples).map(function (note) {
                const raw = atob(window.pianoSamples[note]);
                const bytes = new Uint8Array(raw.length);
                for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
                return new Promise(function (resolve, reject) {
                    decoder.decodeAudioData(bytes.buffer, resolve, reject);
                }).then(function (buffer) { buffers[note] = buffer; });
            }));
        });

        return samplesReady;
    }

    function playNote(note, volume, delay) {
        const asked = performance.now();
        if (!wakeContext()) return;

        loadSamples().then(function () {
            // jangan bunyikan nada yang sudah terlambat karena file baru dimuat
            const late = (performance.now() - asked) / 1000;
            if (late > 1.5 + (delay || 0)) return;

            let root = null;
            Object.keys(buffers).forEach(function (key) {
                if (root === null || Math.abs(key - note) < Math.abs(root - note)) root = Number(key);
            });

            const source = context.createBufferSource();
            const gain = context.createGain();
            source.buffer = buffers[root];
            source.playbackRate.value = Math.pow(2, (note - root) / 12);
            gain.gain.value = volume * 0.6;
            source.connect(gain).connect(context.destination);
            source.start(context.currentTime + Math.max(0, (delay || 0) - late));
        }).catch(function () { /* browser tanpa Web Audio: tuts tetap bergerak */ });
    }


    /* =====================================================
       3. LAGU LATAR
    ====================================================== */

    const song = new Audio();
    song.src = SONG_FILE;
    song.loop = true;
    song.preload = "none";
    song.volume = 0;

    let wanted = false;        // pengunjung ingin musik menyala
    let cursor = 0;
    let lastTime = 0;
    let fadeTimer = null;

    function fadeTo(target, after) {
        clearInterval(fadeTimer);
        fadeTimer = setInterval(function () {
            const step = song.volume < target ? 0.03 : -0.06;
            const next = song.volume + step;
            if ((step > 0 && next >= target) || (step < 0 && next <= target)) {
                song.volume = target;
                clearInterval(fadeTimer);
                if (after) after();
            } else {
                song.volume = next;
            }
        }, 40);
    }

    function startSong() {
        wanted = true;
        remember("music", "on");
        const started = song.play();
        fadeTo(SONG_VOLUME);
        updateButton();
        return started || Promise.resolve();
    }

    function stopSong() {
        wanted = false;
        remember("music", "off");
        fadeTo(0, function () { song.pause(); });
        updateButton();
    }

    function follow() {
        if (song.paused) return;
        const now = song.currentTime;

        // lagu mengulang atau meloncat: cari ulang posisi nada
        if (now < lastTime || now - lastTime > 1) {
            cursor = 0;
            while (cursor < songNotes.length && songNotes[cursor][0] < now) cursor++;
        }

        while (cursor < songNotes.length && songNotes[cursor][0] <= now) {
            const event = songNotes[cursor++];
            boards.forEach(function (board) {
                if (board.visible) press(board, event[1], event[2], "song");
            });
        }

        lastTime = now;
        requestAnimationFrame(follow);
    }

    if (SONG_HAS_NOTES && typeof songNotes !== "undefined") {
        song.addEventListener("playing", function () {
            lastTime = Infinity;
            requestAnimationFrame(follow);
        });
    }

    // jeda saat pindah tab, lanjut lagi saat kembali
    document.addEventListener("visibilitychange", function () {
        if (document.hidden) {
            song.pause();
        } else if (wanted) {
            song.play().catch(function () { /* tunggu klik berikutnya */ });
        }
    });

    window.addEventListener("pagehide", function () {
        remember("musicTime", String(song.currentTime || 0));
    });


    /* =====================================================
       4. TOMBOL METRONOM
    ====================================================== */

    const button = document.createElement("button");
    button.type = "button";
    button.className = "metronome";
    button.innerHTML =
        '<span class="metronome-label"></span>' +
        '<svg viewBox="0 0 48 56" aria-hidden="true">' +
            '<path class="m-body" d="M18 4h12l11 46H7z"/>' +
            '<path class="m-face" d="M20.5 9h7l7 29h-21z"/>' +
            '<path class="m-ticks" d="M21 15h6M20 20h8M19 25h10M18 30h12"/>' +
            '<g class="m-arm"><path d="M24 40V8"/><rect x="20.5" y="14" width="7" height="6" rx="1"/></g>' +
            '<path class="m-base" d="M7 50l2.6-11h28.8L41 50z"/>' +
        "</svg>";
    document.body.appendChild(button);

    function updateButton() {
        const label = wanted ? text("pause") : text("play");
        button.classList.toggle("is-playing", wanted);
        button.setAttribute("aria-label", label);
        button.querySelector(".metronome-label").textContent = label;
        boards.forEach(function (board) {
            if (board.el.dataset.keys === "intro") return;
            board.el.setAttribute("role", "img");
            board.el.setAttribute("aria-label", text("keys"));
        });
    }

    button.addEventListener("click", function () {
        if (wanted) stopSong();
        else startSong().catch(function () { stopSong(); });
    });

    // label mengikuti bahasa yang dipilih
    new MutationObserver(updateButton).observe(html, { attributes: true, attributeFilter: ["lang"] });
    updateButton();


    // menu utama: setiap menu adalah satu nada, C sampai C berikutnya
    document.querySelectorAll(".nav-link").forEach(function (link, index) {
        link.addEventListener("click", function () {
            if (wanted) playNote([60, 62, 64, 65, 67, 69, 71, 72][index] || 60, 0.5);
        });
    });


    // pindah halaman: lanjutkan lagu dari posisi terakhir
    function resumeSong() {
        if (recall("music") !== "on") return;
        const position = Number(recall("musicTime")) || 0;

        song.addEventListener("loadedmetadata", function () {
            if (position < song.duration) song.currentTime = position;
        }, { once: true });

        startSong().catch(function () {
            // browser menahan suara sampai ada klik pertama
            document.addEventListener("click", function (event) {
                if (wanted && !button.contains(event.target)) song.play().catch(function () {});
            }, { once: true });
        });
    }


    /* =====================================================
       5. LAYAR PEMBUKA
    ====================================================== */

    const intro = document.getElementById("intro");

    if (!intro || !html.classList.contains("intro-on")) {
        if (intro) intro.remove();
        else remember("skipIntro", "1");   // halaman galeri: kembali tanpa layar pembuka
        resumeSong();
        return;
    }

    const introBoard = boards.find(function (board) { return board.el.dataset.keys === "intro"; });
    const keysEl = introBoard.el;
    const behind = document.querySelectorAll("body > header, body > main, body > footer, body > .metronome, body > .skip-link");
    behind.forEach(function (el) { el.inert = true; });

    song.preload = "auto";
    loadSamples().catch(function () { /* tetap bisa masuk tanpa suara tuts */ });

    const PAUSE_TO_ENTER = 1100;   // masuk setelah pengunjung berhenti menekan (milidetik)
    const LONGEST_PLAY = 8000;     // paling lama bermain di layar pembuka
    let firstPress = 0;
    let enterTimer = null;
    let hintTimer = null;
    let written = 0;
    let entered = false;

    // tuts menyala pelan mengikuti melodi, sebagai ajakan menekan
    if (!calm) {
        const melody = [78, 81, 79, 78, 73, 71, 73, 74, 69];
        let step = 0;
        hintTimer = setInterval(function () {
            let note = melody[step++ % melody.length];
            while (note > introBoard.to) note -= 12;
            const key = introBoard.keys[note];
            if (!key) return;
            key.classList.add("is-hint");
            setTimeout(function () { key.classList.remove("is-hint"); }, 520);
        }, 810);
    }

    // tulis nada di paranada layar pembuka
    const STEPS = { 0: 0, 1: 0, 2: 1, 3: 1, 4: 2, 5: 3, 6: 3, 7: 4, 8: 4, 9: 5, 10: 5, 11: 6 };
    const notesEl = document.getElementById("intro-notes");

    function writeNote(note) {
        if (written >= 14) { notesEl.textContent = ""; written = 0; }
        const x = 84 + written++ * 36;
        const y = 96 - ((Math.floor(note / 12) - 5) * 7 + STEPS[note % 12]) * 6;
        const up = y >= 60;
        let shape = '<ellipse cx="' + x + '" cy="' + y + '" rx="7.6" ry="5.6" transform="rotate(-20 ' + x + " " + y + ')"/>' +
            '<path d="M' + (up ? x + 6.8 : x - 6.8) + " " + y + (up ? "v-34" : "v34") + '"/>';
        // garis bantu untuk nada di luar paranada
        for (let line = 96; line <= y; line += 12) shape += '<path d="M' + (x - 13) + " " + line + 'h26"/>';
        for (let line = 24; line >= y; line -= 12) shape += '<path d="M' + (x - 13) + " " + line + 'h26"/>';
        if (isBlack(note)) shape += '<text x="' + (x - 21) + '" y="' + (y + 6) + '">♯</text>';

        const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
        group.setAttribute("class", "staff-note");
        group.innerHTML = shape;
        notesEl.appendChild(group);
    }

    // cahaya menyebar dari tuts yang pertama ditekan
    function ripple(center) {
        if (calm) return;
        Object.keys(introBoard.keys).forEach(function (note) {
            const far = Math.abs(note - center);
            if (!far) return;
            const key = introBoard.keys[note];
            setTimeout(function () {
                key.classList.add("is-hint");
                setTimeout(function () { key.classList.remove("is-hint"); }, 260);
            }, far * 34);
        });
    }

    function introPress(note) {
        if (entered || !introBoard.keys[note]) return;
        press(introBoard, note, 0.35, "hand");
        playNote(note, 0.8);
        writeNote(note);

        if (!firstPress) {
            firstPress = performance.now();
            clearInterval(hintTimer);
            intro.classList.add("is-playing");
            ripple(note);
        }

        clearTimeout(enterTimer);
        const left = LONGEST_PLAY - (performance.now() - firstPress);
        enterTimer = setTimeout(function () { enter(true); }, Math.max(0, Math.min(PAUSE_TO_ENTER, left)));
    }

    // browser hanya mengizinkan suara dari klik: siapkan lagunya di klik pertama
    let unlocked = false;
    function unlockSong() {
        if (unlocked) return;
        unlocked = true;
        wakeContext();
        song.volume = 0;
        const started = song.play();
        if (started) started.then(function () { if (!entered) song.pause(); }).catch(function () { unlocked = false; });
    }

    let lastIntro = null;
    function introHit(event) {
        const under = document.elementFromPoint(event.clientX, event.clientY);
        const note = under && keysEl.contains(under) ? Number(under.dataset.note) : 0;
        if (!note || note === lastIntro) return;
        lastIntro = note;
        introPress(note);
    }

    keysEl.addEventListener("pointerdown", function (event) {
        event.preventDefault();
        lastIntro = null;
        introHit(event);
    });
    keysEl.addEventListener("pointermove", function (event) { if (event.buttons === 1) introHit(event); });
    window.addEventListener("pointerup", function () { lastIntro = null; });
    keysEl.addEventListener("click", function (event) {
        unlockSong();
        // klik dari pembaca layar tidak punya posisi tuts
        if (!firstPress && event.detail === 0) introPress(60);
    });

    // keyboard komputer: A S D F G H J K = C sampai C, baris atas = tuts hitam
    const TYPED = { a: 60, w: 61, s: 62, e: 63, d: 64, f: 65, t: 66, g: 67, y: 68, h: 69, u: 70, j: 71, k: 72 };

    function introKey(event) {
        if (entered || event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
        const onKeys = document.activeElement === keysEl || document.activeElement === document.body;

        if (event.key === "Escape") {
            enter(false);
        } else if (onKeys && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            introPress(60);
            unlockSong();
        } else if (TYPED[event.key.toLowerCase()]) {
            introPress(TYPED[event.key.toLowerCase()]);
            unlockSong();
        }
    }
    document.addEventListener("keydown", introKey);

    function enter(withMusic) {
        if (entered) return;
        entered = true;
        clearTimeout(enterTimer);
        clearInterval(hintTimer);
        document.removeEventListener("keydown", introKey);

        if (withMusic) {
            song.currentTime = 0;
            startSong().catch(function () { stopSong(); });
        } else {
            song.pause();
            remember("music", "off");
        }

        intro.classList.add("is-gone");
        html.classList.remove("intro-on");
        behind.forEach(function (el) { el.inert = false; });
        setTimeout(function () {
            boards.splice(boards.indexOf(introBoard), 1);
            intro.remove();
        }, calm ? 50 : 1300);
    }

    document.getElementById("intro-silent").addEventListener("click", function () { enter(false); });
})();
