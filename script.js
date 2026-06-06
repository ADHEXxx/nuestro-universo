/* ═══════════════════════════════════════════════════════════
   El Día Que Floreció Nuestro Universo — script.js
   ═══════════════════════════════════════════════════════════ */

(function () {
    'use strict';

    /* ──────────────────────────────────────────────────────
       CONSTANTES — modifica aquí
    ────────────────────────────────────────────────────── */
    const NOMBRE_PROYECTO = "El Día Que Floreció Nuestro Universo";
    const FECHA_INICIO    = "2023-10-07";
    const NASA_API_KEY    = "DEMO_KEY";
    const STORAGE_KEY     = "eldia_universe_v1";

    /* ──────────────────────────────────────────────────────
       DATOS DE LAS FLORES
    ────────────────────────────────────────────────────── */
    const FLORES = [
        {
            id: 1,
            name:        "Nuestro comienzo",
            color:       "#FFB7C5",
            colorDark:   "#E8899A",
            centerColor: "#FF6B8A",
            title:       "Nuestro comienzo",
            message:     "No necesitaba tener una foto de cada mes para recordar lo importante. Hay momentos que se quedan guardados de otra forma, y el inicio de lo nuestro es uno de ellos. El 7 de octubre de 2023 no fue solo una fecha; fue el comienzo de algo que, con el tiempo, aprendimos a construir.",
            visual:      crearVisualFecha(),
            extra:       ""
        },
        {
            id: 2,
            name:        "Tu lado K-drama",
            color:       "#D4BBFF",
            colorDark:   "#9B72CF",
            centerColor: "#7B4FC4",
            title:       "Tu lado K-drama",
            message:     "Si lo nuestro fuera un K-drama, no necesitaría escenas perfectas ni diálogos exagerados. Me bastaría con esos momentos simples que se sienten sinceros, esos que parecen pequeños pero se quedan. A veces lo bonito no está en lo dramático, sino en lo real.",
            visual:      crearVisualKdrama(),
            extra:       '<span class="kdrama-tag">📺 Capítulo especial: 2 años y 8 meses</span>'
        },
        {
            id: 3,
            name:        "Tu ternura",
            color:       "#FFD0A6",
            colorDark:   "#E8956D",
            centerColor: "#D46F3A",
            title:       "Tu ternura",
            message:     "Hay una parte de ti que me da calma. Esa forma tuya de tener detalles, de poner cariño en cosas pequeñas y hacer que algo simple se sienta especial. Esa ternura tuya no necesita hacer ruido para notarse.",
            visual:      crearVisualPerrito(),
            extra:       ""
        },
        {
            id: 4,
            name:        "Tu disciplina",
            color:       "#FFE08A",
            colorDark:   "#D4A843",
            centerColor: "#B8860B",
            title:       "Tu disciplina",
            message:     "Admiro tu fuerza. No solo por la pre-militar, sino por esa parte de ti que sigue, que aguanta, que intenta y que demuestra carácter. Hay algo bonito en verte esforzarte, incluso cuando no es fácil.",
            visual:      crearVisualMedalla(),
            extra:       '<span class="modal-badge">✦ Misión cumplida: 2 años y 8 meses ✦</span>'
        },
        {
            id: 5,
            name:        "Tu mente brillante",
            color:       "#A8E6CF",
            colorDark:   "#5B9E6E",
            centerColor: "#2E7D52",
            title:       "Tu mente brillante",
            message:     "Me gusta verte construir tu camino en algo tan complejo como Bioquímica. No entiendo todo lo que estudias, pero sí entiendo que hay inteligencia, esfuerzo y futuro en ti. Y eso también es algo que admiro.",
            visual:      crearVisualMolecula(),
            extra:       '<p class="modal-tagline">Entre tantas fórmulas, tú terminaste siendo mi combinación favorita.</p><div class="molecule-bubbles"><div class="molecule-bubble" style="background:#5B9E6E;">C</div><div class="molecule-bubble" style="background:#4A90E2;">H</div><div class="molecule-bubble" style="background:#E84393;">O</div><div class="molecule-bubble" style="background:#D4A843;">N</div></div>'
        },
        {
            id: 6,
            name:        "Lo que admiro",
            color:       "#FF9EAF",
            colorDark:   "#E07090",
            centerColor: "#C85070",
            title:       "Lo que admiro de ti",
            message:     "Admiro tus detalles, tu forma de querer, tu paciencia en muchas cosas y esa mezcla rara entre ternura y carácter que te hace ser tú. No eres perfecta, yo tampoco, pero hay cosas tuyas que aprendí a valorar de verdad.",
            visual:      crearVisualEstrellas(),
            extra:       ""
        },
        {
            id: 7,
            name:        "Lo que hemos construido",
            color:       "#FFC2D4",
            colorDark:   "#E8899A",
            centerColor: "#D44B75",
            title:       "Lo que hemos construido",
            message:     "2 años y 8 meses no son solo una fecha. Son conversaciones, días buenos, días difíciles, aprendizajes, errores, paciencia y momentos que de alguna forma nos trajeron hasta aquí. Lo nuestro no ha sido perfecto, pero ha sido real.",
            visual:      crearVisualArbol(),
            extra:       ""
        },
        {
            id: 8,
            name:        "Carta final",
            color:       "#FFE5A0",
            colorDark:   "#D4A843",
            centerColor: "#A07820",
            title:       "Carta final",
            message:     "Este detalle no está hecho a mano como los tuyos, pero está hecho con tiempo, intención y cariño. Quise juntar un poco de lo que te gusta y un poco de lo que eres para decirte gracias por estos 2 años y 8 meses. Gracias por lo vivido, por lo aprendido y por seguir siendo parte de esta historia. No quería darte algo genérico. Quería darte algo que tuviera un poco de ti, un poco de mí y un poco de nosotros.",
            visual:      crearVisualCarta(),
            extra:       '<div class="modal-celebration"><h4>Felices 2 años y 8 meses 🌸</h4><p>Desde el 7 de octubre de 2023, algo en mi universo empezó a florecer.</p></div>'
        }
    ];

    /* ──────────────────────────────────────────────────────
       ESTADO
    ────────────────────────────────────────────────────── */
    let openedFlowers = new Set();
    let musicPlaying  = false;
    let musicReady    = false;
    let nasaFetched   = false;
    let currentScreen = 'screen-universe';
    let petalsAnimId  = null;

    /* ──────────────────────────────────────────────────────
       INIT
    ────────────────────────────────────────────────────── */
    document.addEventListener('DOMContentLoaded', function () {
        loadProgress();
        initStars();
        initAmbientPetals();
        initTransitionFlower();
        initFlowers();
        initEventListeners();
        initMusic();
    });

    /* ──────────────────────────────────────────────────────
       NAVEGACIÓN ENTRE PANTALLAS
    ────────────────────────────────────────────────────── */
    function showScreen(id, onShown) {
        var current = document.querySelector('.screen.active');
        var next    = document.getElementById(id);
        if (!next || next === current) {
            if (onShown) onShown();
            return;
        }

        if (current) {
            current.classList.add('exit');
            setTimeout(function () {
                current.classList.remove('active', 'exit');
            }, 700);
        }

        var delay = current ? 320 : 0;
        setTimeout(function () {
            next.scrollTop = 0;
            next.classList.add('active');
            currentScreen = id;
            if (onShown) onShown();
        }, delay);
    }

    /* ──────────────────────────────────────────────────────
       CANVAS DE ESTRELLAS (Pantalla 1 & 5)
    ────────────────────────────────────────────────────── */
    function initStars() {
        var canvas = document.getElementById('canvas-stars');
        if (!canvas) return;
        var ctx = canvas.getContext('2d');
        var stars = [];

        function resize() {
            canvas.width  = window.innerWidth;
            canvas.height = window.innerHeight;
            stars = buildStars(canvas.width, canvas.height, 160);
        }

        function buildStars(w, h, n) {
            var arr = [];
            for (var i = 0; i < n; i++) {
                arr.push({
                    x: Math.random() * w,
                    y: Math.random() * h,
                    r: Math.random() * 1.4 + 0.2,
                    a: Math.random(),
                    sp: Math.random() * 0.018 + 0.004,
                    dir: Math.random() > 0.5 ? 1 : -1
                });
            }
            return arr;
        }

        function draw() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (var i = 0; i < stars.length; i++) {
                var s = stars[i];
                s.a += s.sp * s.dir;
                if (s.a > 1)   { s.a = 1;   s.dir = -1; }
                if (s.a < 0.1) { s.a = 0.1; s.dir =  1; }
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(255, 230, 210, ' + s.a + ')';
                ctx.fill();
            }
            requestAnimationFrame(draw);
        }

        window.addEventListener('resize', resize);
        resize();
        draw();
    }

    /* ──────────────────────────────────────────────────────
       PÉTALOS AMBIENTALES (Pantalla 1)
    ────────────────────────────────────────────────────── */
    function initAmbientPetals() {
        var container = document.getElementById('petals-ambient');
        if (!container) return;
        var colors = ['#FFB7C5', '#FFD0E8', '#FFCCE0', '#FFE4EC', '#E8CFFF'];

        function makePetal() {
            var p = document.createElement('div');
            p.className = 'ambient-petal';
            var dur  = (Math.random() * 9 + 9).toFixed(1);
            var del  = (Math.random() * 4).toFixed(1);
            var size = Math.round(Math.random() * 8 + 6);
            p.style.cssText =
                'left:' + (Math.random() * 100).toFixed(1) + '%;' +
                'animation-duration:' + dur + 's;' +
                'animation-delay:' + del + 's;' +
                'background:' + colors[Math.floor(Math.random() * colors.length)] + ';' +
                'width:' + size + 'px;' +
                'height:' + Math.round(size * 1.35) + 'px;' +
                'opacity:' + (Math.random() * 0.35 + 0.15).toFixed(2) + ';';
            container.appendChild(p);
            p.addEventListener('animationend', function () {
                p.remove();
                makePetal();
            });
        }

        for (var i = 0; i < 14; i++) {
            setTimeout(makePetal, i * 480);
        }
    }

    /* ──────────────────────────────────────────────────────
       FLOR DECORATIVA EN TRANSICIÓN (Pantalla 3)
    ────────────────────────────────────────────────────── */
    function initTransitionFlower() {
        var el = document.getElementById('transition-bloom');
        if (!el) return;
        el.innerHTML = buildFlowerSVG('#FFB7C5', '#FF6B8A', '#E8899A', 110);
    }

    /* ──────────────────────────────────────────────────────
       API NASA APOD
    ────────────────────────────────────────────────────── */
    function fetchNASA() {
        if (nasaFetched) return;
        nasaFetched = true;

        var box     = document.getElementById('nasa-box');
        var loading = document.getElementById('nasa-loading');
        var url     = 'https://api.nasa.gov/planetary/apod?api_key=' + NASA_API_KEY + '&date=' + FECHA_INICIO;

        fetch(url)
            .then(function (res) {
                if (!res.ok) throw new Error('API error ' + res.status);
                return res.json();
            })
            .then(function (data) {
                if (loading) loading.style.display = 'none';
                if (data.media_type === 'image') {
                    renderNASAImage(box, data);
                } else {
                    renderNASAFallback(box);
                }
            })
            .catch(function () {
                if (loading) loading.style.display = 'none';
                renderNASAFallback(box);
            });
    }

    function renderNASAImage(box, data) {
        var src   = data.hdurl || data.url;
        var title = data.title || '';
        box.innerHTML =
            '<div class="nasa-content">' +
            '<img class="nasa-img" src="' + escHtml(src) + '" alt="' + escHtml(title) + '" loading="lazy">' +
            '<div class="nasa-info">' +
            (title ? '<p class="nasa-img-title">' + escHtml(title) + '</p>' : '') +
            '<p class="nasa-caption">Así estaba el universo el día que empezó lo nuestro.</p>' +
            '</div></div>';

        var img = box.querySelector('.nasa-img');
        if (img) {
            img.addEventListener('error', function () {
                renderNASAFallback(box);
            });
        }
    }

    function renderNASAFallback(box) {
        /* Intenta imagen local primero, si falla usa el diseño CSS */
        box.innerHTML =
            '<div class="nasa-content">' +
            '<img class="nasa-img" src="assets/images/nasa-fallback.jpg" ' +
            'alt="El universo" id="nasa-fb-img" loading="lazy">' +
            '<div class="nasa-info">' +
            '<p class="nasa-caption">Aunque la imagen no cargó, ese día sigue siendo especial.</p>' +
            '</div></div>';

        var fbImg = document.getElementById('nasa-fb-img');
        if (fbImg) {
            fbImg.addEventListener('error', function () {
                renderNASACSS(box);
            });
        }
    }

    function renderNASACSS(box) {
        box.innerHTML =
            '<div class="nasa-content">' +
            '<div class="nasa-placeholder">' +
            '<span style="font-size:2.5rem;opacity:.4;">✦</span>' +
            '<p style="font-family:Georgia,serif;font-style:italic;color:rgba(255,240,245,.55);font-size:.9rem;">7 · 10 · 2023</p>' +
            '<span style="font-size:1.2rem;opacity:.4;">✧</span>' +
            '</div>' +
            '<div class="nasa-info">' +
            '<p class="nasa-caption">Aunque la imagen no cargó, ese día sigue siendo especial.</p>' +
            '</div></div>';
    }

    /* ──────────────────────────────────────────────────────
       CREAR SVG DE FLOR
    ────────────────────────────────────────────────────── */
    function buildFlowerSVG(petalColor, centerColor, petalDark, size) {
        size = size || 68;
        var petals = '';
        for (var i = 0; i < 6; i++) {
            petals += '<ellipse cx="0" cy="-21" rx="9.5" ry="17" fill="' + petalColor + '" ' +
                      'stroke="' + petalDark + '" stroke-width="0.5" ' +
                      'transform="rotate(' + (i * 60) + ',0,0)" opacity="0.92"/>';
        }
        return (
            '<svg viewBox="-38 -38 76 76" width="' + size + '" height="' + size + '" ' +
            'class="flower-svg" aria-hidden="true">' +
            petals +
            '<circle cx="0" cy="0" r="13" fill="' + centerColor + '" opacity="0.95"/>' +
            '<circle cx="0" cy="0" r="8" fill="' + petalColor + '" opacity="0.45"/>' +
            '<circle cx="-2.5" cy="-2.5" r="2.5" fill="rgba(255,255,255,0.55)"/>' +
            '</svg>'
        );
    }

    /* ──────────────────────────────────────────────────────
       CREAR FLORES EN EL JARDÍN
    ────────────────────────────────────────────────────── */
    function initFlowers() {
        var grid = document.getElementById('garden-grid');
        if (!grid) return;
        grid.innerHTML = '';

        FLORES.forEach(function (flower) {
            var isOpen = openedFlowers.has(flower.id);
            var card   = document.createElement('div');
            card.className     = 'flower-card' + (isOpen ? ' opened' : '');
            card.setAttribute('role', 'listitem');
            card.setAttribute('tabindex', '0');
            card.setAttribute('aria-label', 'Flor: ' + flower.name + (isOpen ? ' (ya abierta)' : ''));
            card.dataset.id    = flower.id;
            card.innerHTML     =
                buildFlowerSVG(flower.color, flower.centerColor, flower.colorDark) +
                '<div class="flower-stem"></div>' +
                '<p class="flower-label">' + escHtml(flower.name) + '</p>';

            card.addEventListener('click', function () { openFlower(flower.id); });
            card.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openFlower(flower.id);
                }
            });
            grid.appendChild(card);
        });
    }

    /* ──────────────────────────────────────────────────────
       ABRIR FLOR → MODAL
    ────────────────────────────────────────────────────── */
    function openFlower(id) {
        var flower = FLORES.find(function (f) { return f.id === id; });
        if (!flower) return;

        /* Animación de la tarjeta */
        var card = document.querySelector('.flower-card[data-id="' + id + '"]');
        if (card) {
            card.classList.add('bloom-anim');
            setTimeout(function () { card.classList.remove('bloom-anim'); }, 600);
        }

        /* Marcar como abierta y guardar */
        var wasNew = !openedFlowers.has(id);
        if (wasNew) {
            openedFlowers.add(id);
            saveProgress();
            updateProgress();
            if (card) {
                card.classList.add('opened');
                card.setAttribute('aria-label', 'Flor: ' + flower.name + ' (ya abierta)');
            }
        }

        /* Poblar modal */
        document.getElementById('modal-visual').innerHTML  = flower.visual  || '';
        document.getElementById('modal-title').textContent = flower.title;
        document.getElementById('modal-message').innerHTML = '<p>' + escHtml(flower.message) + '</p>';
        document.getElementById('modal-extra').innerHTML   = flower.extra   || '';

        /* Si todas las flores están abiertas, mostrar panel de finalización */
        if (openedFlowers.size === 8 && wasNew) {
            var extraEl = document.getElementById('modal-extra');
            if (!extraEl.querySelector('.modal-btn-final')) {
                var btnFinal = document.createElement('button');
                btnFinal.className   = 'btn btn--primary btn--sm modal-btn-final';
                btnFinal.style.marginTop = '1.25rem';
                btnFinal.textContent = '✨ Ver celebración final';
                btnFinal.addEventListener('click', function () {
                    closeModal();
                    setTimeout(function () { showFinalScreen(); }, 350);
                });
                extraEl.appendChild(btnFinal);
            }
        }

        showModal();
    }

    /* ──────────────────────────────────────────────────────
       MODAL
    ────────────────────────────────────────────────────── */
    function showModal() {
        var overlay = document.getElementById('modal-overlay');
        overlay.setAttribute('aria-hidden', 'false');
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
        /* Scroll al inicio del modal */
        var card = overlay.querySelector('.modal-card');
        if (card) card.scrollTop = 0;
        /* Focus al botón de cierre */
        setTimeout(function () {
            var closeBtn = document.getElementById('modal-close');
            if (closeBtn) closeBtn.focus();
        }, 100);
    }

    function closeModal() {
        var overlay = document.getElementById('modal-overlay');
        overlay.classList.remove('open');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    /* ──────────────────────────────────────────────────────
       PROGRESO
    ────────────────────────────────────────────────────── */
    function loadProgress() {
        try {
            var raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                var parsed = JSON.parse(raw);
                openedFlowers = new Set(parsed.opened || []);
            }
        } catch (e) {
            openedFlowers = new Set();
        }
    }

    function saveProgress() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify({
                opened: Array.from(openedFlowers)
            }));
        } catch (e) { /* storage no disponible */ }
    }

    function updateProgress() {
        var count  = openedFlowers.size;
        var fill   = document.getElementById('progress-fill');
        var label  = document.getElementById('progress-label');
        var track  = document.querySelector('.progress-track');

        if (fill)  fill.style.width = ((count / 8) * 100).toFixed(1) + '%';
        if (label) label.textContent = 'Flores abiertas: ' + count + '/8';
        if (track) track.setAttribute('aria-valuenow', count);
    }

    function resetGarden() {
        if (!confirm('¿Reiniciar el jardín? Se borrará el progreso guardado.')) return;
        openedFlowers.clear();
        saveProgress();
        initFlowers();
        updateProgress();
    }

    /* ──────────────────────────────────────────────────────
       PANTALLA FINAL
    ────────────────────────────────────────────────────── */
    function showFinalScreen() {
        showScreen('screen-final', function () {
            initPetalsCanvas();
        });
    }

    /* ──────────────────────────────────────────────────────
       CANVAS DE PÉTALOS (Pantalla 5)
    ────────────────────────────────────────────────────── */
    function initPetalsCanvas() {
        var canvas = document.getElementById('canvas-petals');
        if (!canvas) return;

        if (petalsAnimId) {
            cancelAnimationFrame(petalsAnimId);
            petalsAnimId = null;
        }

        var ctx = canvas.getContext('2d');
        canvas.width  = window.innerWidth;
        canvas.height = window.innerHeight;

        var colors = ['#FFB7C5', '#E8CFFF', '#FFD0A6', '#FFC2D4', '#FFE4EC', '#FFE08A'];
        var particles = [];

        for (var i = 0; i < 65; i++) {
            particles.push(makePetalParticle(canvas, colors));
        }

        function makePetalParticle(cvs, cls) {
            return {
                x:        Math.random() * cvs.width,
                y:        -Math.random() * cvs.height,
                vx:       (Math.random() - 0.5) * 1.8,
                vy:       Math.random() * 1.8 + 0.8,
                rot:      Math.random() * Math.PI * 2,
                rotSpd:   (Math.random() - 0.5) * 0.07,
                w:        Math.random() * 7 + 5,
                h:        Math.random() * 10 + 9,
                color:    cls[Math.floor(Math.random() * cls.length)],
                opacity:  Math.random() * 0.55 + 0.3
            };
        }

        function drawPetal(p) {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.globalAlpha = p.opacity;
            ctx.fillStyle   = p.color;
            ctx.beginPath();
            ctx.ellipse(0, 0, p.w * 0.45, p.h * 0.5, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (var j = 0; j < particles.length; j++) {
                var p = particles[j];
                p.x  += p.vx + Math.sin(p.y * 0.018) * 0.4;
                p.y  += p.vy;
                p.rot += p.rotSpd;
                if (p.y > canvas.height + 20) {
                    particles[j] = makePetalParticle(canvas, colors);
                    particles[j].y = -20;
                }
                drawPetal(p);
            }
            petalsAnimId = requestAnimationFrame(animate);
        }
        animate();
    }

    /* ──────────────────────────────────────────────────────
       MÚSICA
    ────────────────────────────────────────────────────── */
    function initMusic() {
        var audio = document.getElementById('bg-audio');
        var btn   = document.getElementById('btn-music');
        if (!audio || !btn) return;

        audio.addEventListener('canplaythrough', function handler() {
            musicReady = true;
            btn.style.display = 'flex';
            audio.removeEventListener('canplaythrough', handler);
        });

        audio.addEventListener('error', function () {
            musicReady = false;
            btn.style.display = 'none';
        });

        btn.addEventListener('click', toggleMusic);
        audio.load();
    }

    function startMusic() {
        var audio = document.getElementById('bg-audio');
        if (!audio || !musicReady || musicPlaying) return;
        audio.play()
            .then(function () {
                musicPlaying = true;
                updateMusicBtn(true);
            })
            .catch(function () { /* autoplay bloqueado */ });
    }

    function toggleMusic() {
        var audio = document.getElementById('bg-audio');
        if (!audio) return;

        if (!musicReady) return;

        if (musicPlaying) {
            audio.pause();
            musicPlaying = false;
            updateMusicBtn(false);
        } else {
            audio.play()
                .then(function () {
                    musicPlaying = true;
                    updateMusicBtn(true);
                })
                .catch(function () { });
        }
    }

    function updateMusicBtn(playing) {
        var icon = document.getElementById('music-icon');
        var text = document.getElementById('music-text');
        if (icon) icon.textContent = playing ? '⏸' : '♪';
        if (text) text.textContent = playing ? 'Pausar' : 'Música';
    }

    /* ──────────────────────────────────────────────────────
       EVENT LISTENERS
    ────────────────────────────────────────────────────── */
    function initEventListeners() {
        /* P1 → P2 */
        on('btn-open', 'click', function () {
            showScreen('screen-nasa', function () {
                fetchNASA();
                setTimeout(startMusic, 600);
            });
        });

        /* P2 → P3 */
        on('btn-to-transition', 'click', function () {
            showScreen('screen-transition');
        });

        /* P3 → P4 */
        on('btn-enter-garden', 'click', function () {
            showScreen('screen-garden', function () {
                updateProgress();
            });
        });

        /* P5 → P4 */
        on('btn-back-garden', 'click', function () {
            if (petalsAnimId) {
                cancelAnimationFrame(petalsAnimId);
                petalsAnimId = null;
            }
            showScreen('screen-garden');
        });

        /* P5 → releer carta (flor 8) */
        on('btn-read-letter', 'click', function () {
            openFlower(8);
        });

        /* Modal cerrar */
        on('modal-close', 'click', closeModal);

        on('modal-overlay', 'click', function (e) {
            if (e.target.id === 'modal-overlay') closeModal();
        });

        /* Teclado */
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') closeModal();
        });

        /* Reiniciar jardín */
        on('btn-reset', 'click', resetGarden);
    }

    /* ──────────────────────────────────────────────────────
       VISUALES DE CADA FLOR (SVG / HTML inline)
    ────────────────────────────────────────────────────── */
    function crearVisualFecha() {
        return (
            '<svg viewBox="0 0 160 100" width="140" height="88" aria-hidden="true">' +
            '<rect x="10" y="10" width="140" height="80" rx="12" fill="rgba(255,183,197,0.08)" stroke="rgba(255,183,197,0.25)" stroke-width="1.5"/>' +
            '<rect x="10" y="10" width="140" height="22" rx="12" fill="rgba(255,107,138,0.18)"/>' +
            '<rect x="10" y="24" width="140" height="10" fill="rgba(255,107,138,0.18)"/>' +
            '<text x="80" y="28" text-anchor="middle" font-size="9" fill="#FF6B8A" font-family="Georgia,serif" letter-spacing="2">OCTUBRE 2023</text>' +
            '<text x="80" y="62" text-anchor="middle" font-size="28" fill="rgba(255,240,245,0.9)" font-family="Georgia,serif" font-weight="normal">7</text>' +
            '<text x="80" y="84" text-anchor="middle" font-size="8.5" fill="rgba(255,183,197,0.65)" font-family="Georgia,serif" font-style="italic">El día que todo comenzó</text>' +
            '</svg>'
        );
    }

    function crearVisualKdrama() {
        return (
            '<svg viewBox="0 0 160 110" width="140" height="97" aria-hidden="true">' +
            '<rect x="15" y="20" width="130" height="75" rx="8" fill="rgba(212,187,255,0.08)" stroke="rgba(212,187,255,0.22)" stroke-width="1.5"/>' +
            '<rect x="15" y="20" width="130" height="12" rx="8" fill="rgba(123,79,196,0.3)"/>' +
            '<rect x="15" y="28" width="130" height="4" fill="rgba(123,79,196,0.3)"/>' +
            '<circle cx="22" cy="26" r="3.5" fill="#ff5f57"/>' +
            '<circle cx="33" cy="26" r="3.5" fill="#febc2e"/>' +
            '<circle cx="44" cy="26" r="3.5" fill="#28c840"/>' +
            '<rect x="30" y="42" width="100" height="6" rx="3" fill="rgba(212,187,255,0.25)"/>' +
            '<rect x="30" y="54" width="80" height="6" rx="3" fill="rgba(212,187,255,0.18)"/>' +
            '<rect x="30" y="66" width="90" height="6" rx="3" fill="rgba(212,187,255,0.18)"/>' +
            '<circle cx="135" cy="80" r="10" fill="rgba(255,107,138,0.4)" stroke="rgba(255,183,197,0.4)" stroke-width="1"/>' +
            '<text x="135" y="84" text-anchor="middle" font-size="10" fill="white">♥</text>' +
            '</svg>'
        );
    }

    function crearVisualPerrito() {
        /* Perrito tierno original — estilo beagle, no Snoopy */
        return (
            '<svg viewBox="0 0 120 140" width="110" height="128" aria-hidden="true">' +
            /* Cuerpo */
            '<ellipse cx="60" cy="96" rx="28" ry="26" fill="#F8F0E0"/>' +
            /* Cabeza */
            '<circle cx="60" cy="55" r="25" fill="#F8F0E0"/>' +
            /* Orejas floppy */
            '<ellipse cx="37" cy="58" rx="12" ry="18" fill="#C4956A" transform="rotate(-18,37,58)"/>' +
            '<ellipse cx="83" cy="58" rx="12" ry="18" fill="#C4956A" transform="rotate(18,83,58)"/>' +
            /* Mancha corporal */
            '<ellipse cx="68" cy="98" rx="15" ry="13" fill="#C4956A" opacity="0.38"/>' +
            /* Ojos */
            '<circle cx="51" cy="50" r="5" fill="#1a1a1a"/>' +
            '<circle cx="52.5" cy="48.5" r="2" fill="white"/>' +
            '<circle cx="69" cy="50" r="5" fill="#1a1a1a"/>' +
            '<circle cx="70.5" cy="48.5" r="2" fill="white"/>' +
            /* Nariz */
            '<ellipse cx="60" cy="62" rx="6.5" ry="4.5" fill="#1a1a1a"/>' +
            /* Boca feliz */
            '<path d="M53,69 Q60,76 67,69" stroke="#1a1a1a" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
            /* Cachetes rubor */
            '<ellipse cx="42" cy="61" rx="7" ry="5" fill="#FFB7C5" opacity="0.48"/>' +
            '<ellipse cx="78" cy="61" rx="7" ry="5" fill="#FFB7C5" opacity="0.48"/>' +
            /* Collar */
            '<rect x="45" y="74" width="30" height="7" rx="3.5" fill="#FF6B8A"/>' +
            '<circle cx="60" cy="77.5" r="3" fill="#FFD700"/>' +
            /* Patitas */
            '<rect x="42" y="113" width="13" height="20" rx="6.5" fill="#F8F0E0"/>' +
            '<rect x="65" y="113" width="13" height="20" rx="6.5" fill="#F8F0E0"/>' +
            /* Cola */
            '<path d="M88,84 Q106,70 102,54 Q98,42 91,48" stroke="#F8F0E0" stroke-width="7" fill="none" stroke-linecap="round"/>' +
            '</svg>'
        );
    }

    function crearVisualMedalla() {
        return (
            '<svg viewBox="0 0 110 155" width="90" height="127" aria-hidden="true">' +
            /* Cinta izquierda */
            '<polygon points="38,2 55,22 38,52" fill="#D4A843"/>' +
            /* Cinta derecha */
            '<polygon points="72,2 55,22 72,52" fill="#B8860B"/>' +
            /* Círculo exterior */
            '<circle cx="55" cy="105" r="46" fill="#D4A843"/>' +
            '<circle cx="55" cy="105" r="40" fill="#FFD700"/>' +
            '<circle cx="55" cy="105" r="34" fill="#D4A843"/>' +
            /* Estrella */
            '<polygon points="55,79 60,95 77,95 63,104 68,120 55,111 42,120 47,104 33,95 50,95" fill="rgba(255,255,255,0.88)"/>' +
            /* Laureles decorativos */
            '<path d="M22,120 Q18,108 22,97" stroke="rgba(255,255,255,0.4)" stroke-width="2" fill="none"/>' +
            '<path d="M88,120 Q92,108 88,97" stroke="rgba(255,255,255,0.4)" stroke-width="2" fill="none"/>' +
            /* Texto */
            '<text x="55" y="146" text-anchor="middle" font-size="8.5" fill="#6b3d00" font-family="Georgia,serif" font-style="italic">Fuerza y carácter</text>' +
            '</svg>'
        );
    }

    function crearVisualMolecula() {
        return (
            '<svg viewBox="0 0 190 180" width="155" height="147" aria-hidden="true">' +
            /* Hexágono (anillo bencénico) */
            '<polygon points="95,30 132,52 132,96 95,118 58,96 58,52" fill="rgba(168,230,207,0.1)" stroke="#A8E6CF" stroke-width="2"/>' +
            /* Doble enlace (hexágono interior) */
            '<polygon points="95,45 117,57 117,82 95,94 73,82 73,57" fill="none" stroke="#A8E6CF" stroke-width="1.2" stroke-dasharray="6,4"/>' +
            /* Átomos en vértices */
            atomoSVG(95, 30, '#5B9E6E', 'C') +
            atomoSVG(132, 52, '#5B9E6E', 'C') +
            atomoSVG(132, 96, '#5B9E6E', 'C') +
            atomoSVG(95, 118, '#5B9E6E', 'C') +
            atomoSVG(58, 96, '#5B9E6E', 'C') +
            atomoSVG(58, 52, '#5B9E6E', 'C') +
            /* Enlace H */
            '<line x1="95" y1="20" x2="95" y2="5" stroke="#A8E6CF" stroke-width="1.8"/>' +
            atomoSVG(95, 3, '#4A90E2', 'H', 8) +
            /* Enlace OH */
            '<line x1="142" y1="47" x2="155" y2="38" stroke="#A8E6CF" stroke-width="1.8"/>' +
            atomoSVG(158, 35, '#E84393', 'O', 8) +
            /* Enlace N */
            '<line x1="142" y1="101" x2="155" y2="110" stroke="#A8E6CF" stroke-width="1.8"/>' +
            atomoSVG(158, 113, '#D4A843', 'N', 8) +
            /* Átomos flotantes decorativos */
            '<circle cx="18" cy="35" r="6" fill="rgba(168,230,207,0.35)"/>' +
            '<text x="18" y="39" text-anchor="middle" font-size="7" fill="rgba(255,255,255,0.7)" font-weight="bold">P</text>' +
            '<circle cx="172" cy="155" r="6" fill="rgba(255,183,197,0.35)"/>' +
            '<text x="172" y="159" text-anchor="middle" font-size="7" fill="rgba(255,255,255,0.7)" font-weight="bold">O</text>' +
            '</svg>'
        );
    }

    function atomoSVG(cx, cy, fill, label, r) {
        r = r || 9;
        return (
            '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"/>' +
            '<text x="' + cx + '" y="' + (cy + 3.5) + '" text-anchor="middle" font-size="8" fill="white" font-weight="bold">' + label + '</text>'
        );
    }

    function crearVisualEstrellas() {
        var html = '<div style="display:flex;gap:0.6rem;justify-content:center;flex-wrap:wrap;padding:0.5rem 0;">';
        var stars = ['✦', '✧', '✦', '✧', '✦', '✧'];
        var colors = ['#FFB7C5','#D4BBFF','#FFD0A6','#A8E6CF','#FFE08A','#FF9EAF'];
        stars.forEach(function (s, i) {
            html += '<span style="font-size:1.6rem;color:' + colors[i] + ';' +
                    'animation:pulse ' + (2 + i * 0.35) + 's ease-in-out infinite;' +
                    'display:inline-block;">' + s + '</span>';
        });
        html += '</div>';
        return html;
    }

    function crearVisualArbol() {
        return (
            '<svg viewBox="0 0 160 130" width="140" height="114" aria-hidden="true">' +
            /* Árbol izquierdo */
            '<rect x="46" y="95" width="8" height="28" rx="4" fill="#5B9E6E"/>' +
            '<polygon points="50,20 22,95 78,95" fill="#A8E6CF" opacity="0.7"/>' +
            '<polygon points="50,40 28,88 72,88" fill="#5B9E6E" opacity="0.8"/>' +
            /* Árbol derecho */
            '<rect x="106" y="95" width="8" height="28" rx="4" fill="#5B9E6E"/>' +
            '<polygon points="110,30 82,95 138,95" fill="#FFB7C5" opacity="0.7"/>' +
            '<polygon points="110,50 88,88 132,88" fill="#E8899A" opacity="0.75"/>' +
            /* Raíces unidas */
            '<path d="M54,115 Q80,125 106,115" stroke="#5B9E6E" stroke-width="2.5" fill="none" stroke-dasharray="4,3"/>' +
            /* Estrellitas */
            '<text x="50" y="16" text-anchor="middle" font-size="9" fill="#FFD700" opacity="0.8">✦</text>' +
            '<text x="110" y="26" text-anchor="middle" font-size="9" fill="#FFD700" opacity="0.8">✦</text>' +
            '<text x="80" y="8" text-anchor="middle" font-size="7" fill="rgba(255,240,245,0.5)">✧</text>' +
            '</svg>'
        );
    }

    function crearVisualCarta() {
        return (
            '<svg viewBox="0 0 160 120" width="145" height="109" aria-hidden="true">' +
            /* Sobre */
            '<rect x="8" y="38" width="144" height="82" rx="9" fill="#FFF5E4"/>' +
            '<rect x="8" y="38" width="144" height="82" rx="9" fill="none" stroke="#D4A843" stroke-width="1.8"/>' +
            /* Solapa abierta */
            '<path d="M8,38 L80,82 L152,38 Z" fill="#FFE8A0" opacity="0.75"/>' +
            '<path d="M8,38 L80,82 L152,38" fill="none" stroke="#D4A843" stroke-width="1.5"/>' +
            /* Carta dentro */
            '<rect x="32" y="62" width="96" height="50" rx="5" fill="white" opacity="0.88"/>' +
            /* Líneas de texto */
            '<line x1="42" y1="76" x2="118" y2="76" stroke="#FFB7C5" stroke-width="1.5"/>' +
            '<line x1="42" y1="85" x2="118" y2="85" stroke="#FFB7C5" stroke-width="1.5"/>' +
            '<line x1="42" y1="94" x2="96" y2="94" stroke="#FFB7C5" stroke-width="1.5"/>' +
            /* Sello corazón */
            '<path d="M80,16 C80,16 65,4 65,15 C65,21 80,32 80,32 C80,32 95,21 95,15 C95,4 80,16 80,16Z" fill="#FF6B8A"/>' +
            /* Destellos */
            '<text x="20" y="54" font-size="10" fill="#D4A843" opacity="0.7">✦</text>' +
            '<text x="134" y="54" font-size="10" fill="#D4A843" opacity="0.7">✦</text>' +
            '<text x="80" y="10" text-anchor="middle" font-size="8" fill="rgba(255,183,197,0.5)">✧</text>' +
            '</svg>'
        );
    }

    /* ──────────────────────────────────────────────────────
       UTILIDADES
    ────────────────────────────────────────────────────── */
    function on(id, event, handler) {
        var el = document.getElementById(id);
        if (el) el.addEventListener(event, handler);
    }

    function escHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

})();
