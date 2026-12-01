// Datos de los DJs para el Modal
const djData = {
    'elgrande': {
        name: "DJ EL GRANDE",
        realname: "Jesús Alberto Acosta",
        desc: `
            <p>Originario de Chihuahua, México. Jesús Alberto Acosta Camacho, conocido artísticamente como DJ El Grande, lleva su carrera en el mundo de la música electrónica aportando experiencia, conocimientos, profesionalismo, imaginación, creatividad y mucha energía.</p>
            <p>Se especializa en Dark Techno, Techno House y Techno Melodic, logrando crear atmósferas inmersivas en la pista de baile. Junto a su hermano gemelo An'Gelo, ha llevado el proyecto 'Los Grandes' a ganar concursos nacionales como "@FM El After" y presentarse en los mejores recintos y festivales del estado.</p>
        `,
        images: [
            "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1772747078/IMG_3624_glxldc.jpg",
            "https://res.cloudinary.com/dws4nvuln/image/upload/v1756692695/IMG_1721_ktmjih.jpg",
            "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773152805/WhatsApp_Image_2026-03-10_at_8.24.30_AM_mswdhu.jpg",
            "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773152807/WhatsApp_Image_2026-03-10_at_8.24.29_AM_1_q4uts3.jpg",
            "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773152909/WhatsApp_Image_2026-03-10_at_8.24.30_AM_3_tbvozn.jpg",
            "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773153077/WhatsApp_Image_2026-03-10_at_8.24.30_AM_1_z23rru.jpg"
        ]
    },
    'angelo': {
        name: "DJ AN'GELO",
        realname: "Ángel Acosta",
        desc: `
            <p>Ángel Acosta, originario de Chihuahua, México. Inició su carrera a finales del 2021 junto a su hermano gemelo conformando el dúo dinámico "Los Grandes".</p>
            <p>Se especializa en Tech House, House, Deep House, Dark Techno, Techno y Acid. Su talento lo ha llevado a tocar en prestigiosos clubes de la ciudad como Studio Bar, Epicentro y fuera del estado en lugares como Mazatlán y Sonora.</p>
            <p>Con una fuerte presencia escénica y selecciones musicales envolventes, genera verdaderas experiencias auditivas y catárticas en la multitud en cada uno de sus sets y presentaciones B2B.</p>
        `,
        images: [
            "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1772747156/IMG_3646_zeguce.jpg",
            "https://res.cloudinary.com/dws4nvuln/image/upload/v1756695038/IMG_1976_hojkuh.jpg",
            "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1772747532/cace2ff7-3e1a-4010-a40f-b064f0f10eba.png",
            "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1772747642/72a9f602-69b9-4ab1-a135-cf43800fe820.png"
        ]
    },
    'daxiklez': {
        name: "DAXIKLEZ (DXZ)",
        realname: "Orvil Ibarra",
        desc: `
            <p>Daxiklez, también conocido como “El Chicles”, es un DJ, VJ y productor musical originario de Cuauhtémoc, Chihuahua. Su conexión con la música electrónica comenzó en la adolescencia, despertando su ambición de convertirse en productor mediante la exploración de géneros como Synthwave, Tech House y Psytrance.</p>
            <p>Con el tiempo, su enfoque evolucionó hacia el <strong>Techno Melódico</strong>, influenciado por artistas como Massano, Kevin de Vries y Argy. Paralelamente, mantiene una fuerte conexión con la energía cruda del <strong>Makina</strong> y el <strong>Hardcore gabber de los 90</strong>, inspirado por referentes españoles como Pastis & Buenri.</p>
            <p>Actualmente, Daxiklez trabaja en consolidar un sonido propio que combine profundidad emocional, intensidad rítmica y narrativa atmosférica, utilizando la música como vehículo de expresión, catarsis y trascendencia.</p>
        `,
        images: [
            "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773103179/WhatsApp_Image_2026-03-09_at_6.35.34_PM_vxubbc.jpg",
            "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773103224/IMG_4958-Mejorado-NR_agckra.jpg",
            "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773103280/IMG_4036-Mejorado-NR_syw5mp.jpg",
            "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773103453/WhatsApp_Image_2026-03-09_at_6.43.49_PM_fu1kzw.jpg"
        ]
    }
};

// --- LÓGICA DE GALERÍA DE IMÁGENES ---

// 1. Agrega aquí todas las URLs de tus fotos (pueden ser 30+)
// Arreglo de objetos. Usa 'positionClass' para ajustes personalizados si lo necesitas en el futuro.
const galleryItems = [
    { url: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773105485/532809240_122164545854470044_7672833906699744853_n_xaxjlt.jpg", positionClass: "object-[center_30%]" },
    { url: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773105025/470811688_122129024432470044_5509237602758758775_n_kwxprm.jpg", positionClass: "" },
    { url: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773105019/535394923_122164546580470044_4383645454554300008_n_go55ab.jpg", positionClass: "" },
    { url: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773105018/473778578_122132763146470044_2693884629212887899_n_lva6h1.jpg", positionClass: "" },
    { url: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773105019/502663335_122153856656470044_1296633725264560023_n_kgl6im.jpg", positionClass: "object-[center_15%]" },
    { url: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773105019/472730128_122131346810470044_6620131259901745652_n_ltmtpl.jpg", positionClass: "" },
    { url: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773105019/527982729_122162862404470044_465539165676667187_n_kkv68a.jpg", positionClass: "" },
    { url: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773105018/472615717_122131346822470044_1019909214540954135_n_uk4vhz.jpg", positionClass: "" },
    { url: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773105018/491966239_122147838116470044_5249376444744907261_n_mtfudi.jpg", positionClass: "" },
    { url: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773105017/480595185_122137794056470044_7028256843347547617_n_qzjhig.jpg", positionClass: "object-[center_15%]" },
    { url: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773105015/471583308_122130099476470044_8819244736407497509_n_lk5itx.jpg", positionClass: "" },
    { url: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773105015/469881278_122127912284470044_4180221927050199851_n_zclngo.jpg", positionClass: "object-[center_45%]" },
    { url: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773105014/467705801_122124973994470044_4127114491848095831_n_klimbl.jpg", positionClass: "object-[center_15%]" },
    { url: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773105014/467583533_122124717380470044_6716965640282206729_n_fncypw.jpg", positionClass: "" },
    { url: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773105014/455728541_122104450754470044_3595936200157044103_n_e5sd7a.jpg", positionClass: "" },
    { url: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773163283/IMG_3598_hq3vlm.jpg", positionClass: "" },
    { url: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773163355/IMG_4996_har3tr.jpg", positionClass: "" },
    { url: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773163427/IMG_5020-Mejorado-NR_jj8k2x.jpg", positionClass: "" },
    { url: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773163764/WhatsApp_Image_2026-03-10_at_11.28.58_AM_ook3rh.jpg", positionClass: "" },
    { url: "https://res.cloudinary.com/dn4m0kr7j/image/upload/v1773163765/WhatsApp_Image_2026-03-10_at_11.24.59_AM_nn0zhc.jpg", positionClass: "" }
    // Puedes seguir agregando más objetos aquí copiando el formato { url: "...", positionClass: "" }
];

function renderMainGallery() {
    const container = document.getElementById('main-gallery');
    if(!container) return;

    let html = '';
    
    // Ahora iteramos sobre el array de objetos 'galleryItems'
    galleryItems.forEach((item, index) => {
        // Este algoritmo crea automáticamente el patrón asimétrico cada 5 fotos
        const positionInPattern = index % 5;
        let spanClass = "col-span-1";
        let heightClass = "h-64 md:h-80";
        let delayClass = `delay-${((index % 3) + 1) * 100}`; // Asigna 100, 200 o 300 aleatoriamente

        if (positionInPattern === 0) {
            spanClass = "md:col-span-2"; // Imagen ancha
            heightClass = "h-64 md:h-96";
        } else if (positionInPattern === 1) {
            heightClass = "h-64 md:h-96"; // Imagen alta
        }

        // Se inyecta item.url y la clase item.positionClass en la etiqueta img
        // El wrapper .parallax-img es más alto que la tarjeta para que GSAP lo desplace sin dejar huecos
        html += `
            <div class="${spanClass} group relative overflow-hidden ${heightClass} reveal ${delayClass}">
                <div class="parallax-img absolute inset-x-0 -top-[12%] -bottom-[12%]">
                    <img src="${item.url}" alt="Galería Los Grandes" loading="lazy" class="absolute inset-0 w-full h-full object-cover ${item.positionClass} group-hover:scale-110 transition-transform duration-700">
                </div>
                <div class="absolute inset-0 bg-brand-red mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
        `;
    });

    container.innerHTML = html;
}
// --- LÓGICA DE ANIMACIÓN "SCROLL HINT" ---
function initScrollHints() {
    const ytc = document.getElementById('youtube-carousel');
    const audioList = document.getElementById('audio-list');

    function applyHint(el, isHorizontal) {
        if (!el) return;
        let playCount = 0;
        const maxPlays = 3; // Se repetirá máximo 3 veces
        let interacted = false;

        // Si el usuario toca la caja o escrollea, cancelamos futuras animaciones
        const stopHint = () => { interacted = true; };
        el.addEventListener('mousedown', stopHint, { once: true });
        el.addEventListener('touchstart', stopHint, { once: true });
        el.addEventListener('wheel', stopHint, { once: true });

        const playAnimation = () => {
            if (interacted || playCount >= maxPlays) return;
            
            // Desactivar el "snap" temporalmente para que no pelee con nuestro micro-scroll
            const originalSnap = el.style.scrollSnapType;
            if (isHorizontal) el.style.scrollSnapType = 'none';

            // Empujar 70px (sutil)
            const amount = 70;
            if (isHorizontal) el.scrollBy({ left: amount, behavior: 'smooth' });
            else el.scrollBy({ top: amount, behavior: 'smooth' });

            // Regresar a la posición original después de medio segundo
            setTimeout(() => {
                if (!interacted) {
                    if (isHorizontal) el.scrollBy({ left: -amount, behavior: 'smooth' });
                    else el.scrollBy({ top: -amount, behavior: 'smooth' });
                }
                
                // Restaurar el snap para que siga funcionando normal al usuario
                setTimeout(() => {
                    if (isHorizontal) el.style.scrollSnapType = originalSnap;
                }, 500);

            }, 500);

            playCount++;
            
            // Programar el siguiente ciclo si aún no llega al máximo
            if (playCount < maxPlays) {
                setTimeout(playAnimation, 2000); // 2 segundos de pausa entre animaciones
            }
        };

        // Esperar 1 segundo una vez que el elemento aparece en pantalla para arrancar
        setTimeout(playAnimation, 1000);
    }

    // Usamos Intersection Observer para que la animación empiece SOLO cuando el usuario baje a esa sección
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                applyHint(entry.target, entry.target.id === 'youtube-carousel');
                observer.unobserve(entry.target); // Dejar de observar para que no se repita
            }
        });
    }, { threshold: 0.5 }); // Se activa cuando al menos el 50% de la caja es visible

    if (ytc) observer.observe(ytc);
    if (audioList) observer.observe(audioList);
}
// Lógica del Modal
function openModal(djId) {
    const data = djData[djId];
    if(!data) return;

    document.getElementById('modal-title').innerText = data.name;
    document.getElementById('modal-subtitle').innerText = data.realname;
    document.getElementById('modal-desc').innerHTML = data.desc;
    
    const galleryHtml = data.images.map(img => `
        <div class="group relative overflow-hidden aspect-square border border-brand-red/20">
            <img src="${img}" alt="[Imagen de Galería]" class="w-full h-full object-cover bw-filter group-hover:scale-110 transition-transform duration-500">
            <div class="absolute inset-0 bg-brand-red mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
    `).join('');
    document.getElementById('modal-gallery').innerHTML = galleryHtml;

    const modal = document.getElementById('dj-modal');
    const content = document.getElementById('modal-content');
    
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    
    // Animación de entrada
    setTimeout(() => {
        content.classList.remove('opacity-0', 'scale-95');
        content.classList.add('opacity-100', 'scale-100');
    }, 10);
    
    document.body.style.overflow = 'hidden'; // Evitar scroll de fondo
    if (lenis) lenis.stop();
}

function closeModal() {
    const modal = document.getElementById('dj-modal');
    const content = document.getElementById('modal-content');
    
    // Animación de salida
    content.classList.remove('opacity-100', 'scale-100');
    content.classList.add('opacity-0', 'scale-95');
    
    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = 'auto'; // Restaurar scroll
        if (lenis) lenis.start();
    }, 300);
}

// --- REELS (clips en loop + lightbox con audio) ---
// 'aspect' define la forma de la tarjeta.
// Móvil (2 col): verticales en pares a 3:4 y horizontales a todo lo ancho.
// Desktop (4 col): vertical = 2 filas, big = 2x2. El orden cierra la cuadrícula sin huecos.
const reelItems = [
    { id: "vld-1",        caption: "VIVA LA DANCE · CINEMEX · 02.10.26", aspect: "vertical" },
    { id: "zulu-dxz",     caption: "ZULU · DAXIKLEZ · 24.10.26",         aspect: "wide" },
    { id: "zulu-lasers",  caption: "ZULU · UNA NOCHE EN FAMILIA",        aspect: "wide" },
    { id: "vld-2",        caption: "VIVA LA DANCE · CINEMEX · 02.10.26", aspect: "vertical" },
    { id: "zulu-crowd",   caption: "ZULU · 24.10.26",                    aspect: "wide" },
    { id: "live-cuu",     caption: "PROYECTO LOS GRANDES · EN VIVO",     aspect: "wide" },
    { id: "vld-3",        caption: "VIVA LA DANCE · CINEMEX · 02.10.26", aspect: "vertical" },
    { id: "zulu-v-stage", caption: "ZULU · ESCENARIO EN V · 24.10.26",   aspect: "big" },
    { id: "vld-4",        caption: "VIVA LA DANCE · CINEMEX · 02.10.26", aspect: "vertical" }
];

function renderReels() {
    const container = document.getElementById('reels-grid');
    if (!container) return;

    const shapes = {
        vertical: 'aspect-[3/4] md:aspect-auto md:row-span-2',
        wide: 'col-span-2 md:col-span-1 aspect-video',
        big: 'col-span-2 md:row-span-2 aspect-video'
    };
    container.innerHTML = reelItems.map((item, index) => {
        const shape = shapes[item.aspect];
        return `
            <button type="button" onclick="openLightbox('${item.id}')" class="reel group relative overflow-hidden bg-brand-gray border border-white/10 hover:border-brand-red transition-colors text-left ${shape} reveal delay-${((index % 3) + 1) * 100}">
                <video class="lazy-loop absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                       data-src="assets/video/${item.id}-preview.mp4" poster="assets/video/${item.id}.jpg"
                       muted loop playsinline preload="none"></video>
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <span class="absolute top-2 right-2 md:top-3 md:right-3 w-8 h-8 md:w-9 md:h-9 rounded-full bg-brand-red/90 flex items-center justify-center md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                    <svg class="w-4 h-4 ml-0.5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                </span>
                <p class="absolute bottom-0 left-0 right-0 p-2 md:p-3 text-[9px] md:text-xs font-bold tracking-wider md:tracking-widest uppercase leading-snug text-white">${item.caption}</p>
            </button>
        `;
    }).join('');
}

// Los clips solo se descargan y reproducen mientras están en pantalla
function initLazyLoops() {
    const videos = document.querySelectorAll('video.lazy-loop');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => {
            if (isIntersecting) {
                if (!target.src) target.src = target.dataset.src;
                target.play().catch(() => {});
            } else if (!target.paused) {
                target.pause();
            }
        });
    }, { rootMargin: '200px 0px' });
    videos.forEach(v => observer.observe(v));
}

function openLightbox(id) {
    const item = reelItems.find(r => r.id === id);
    if (!item) return;
    const box = document.getElementById('video-lightbox');
    const video = document.getElementById('lightbox-video');
    video.src = `assets/video/${item.id}.mp4`;
    video.poster = `assets/video/${item.id}.jpg`;
    document.getElementById('lightbox-caption').innerText = item.caption;
    box.classList.remove('hidden');
    box.classList.add('flex');
    video.play().catch(() => {});
    document.body.style.overflow = 'hidden';
    if (lenis) lenis.stop();
}

function closeLightbox() {
    const box = document.getElementById('video-lightbox');
    const video = document.getElementById('lightbox-video');
    video.pause();
    video.removeAttribute('src');
    video.load();
    box.classList.add('hidden');
    box.classList.remove('flex');
    document.body.style.overflow = 'auto';
    if (lenis) lenis.start();
}

document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!document.getElementById('video-lightbox').classList.contains('hidden')) closeLightbox();
    else if (!document.getElementById('dj-modal').classList.contains('hidden')) closeModal();
});

// --- YOUTUBE: miniatura primero, el iframe se carga al dar click ---
function loadYouTube(facade, start = 0) {
    const id = facade.dataset.yt;
    facade.innerHTML = `<iframe class="absolute inset-0 w-full h-full" src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0${start ? `&start=${start}` : ''}" title="${facade.dataset.title}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
    facade.classList.remove('cursor-pointer');
}

function initYouTubeFacades() {
    document.querySelectorAll('.yt-facade').forEach(facade => {
        facade.addEventListener('click', () => {
            if (!facade.querySelector('iframe')) loadYouTube(facade);
        });
    });
    document.querySelectorAll('.yt-jump').forEach(btn => {
        btn.addEventListener('click', () => {
            const facade = document.querySelector(`.yt-facade[data-yt="${btn.dataset.target}"]`);
            if (facade) loadYouTube(facade, parseInt(btn.dataset.start, 10));
        });
    });
}

// --- ANIMACIONES (GSAP + ScrollTrigger + Lenis) ---
let lenis = null;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Respaldo sin GSAP: el comportamiento original de .reveal
function initBasicReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        reveals.forEach((reveal) => {
            if (reveal.getBoundingClientRect().top < windowHeight - 100) reveal.classList.add('active');
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();
}

function splitHeroTitle(el) {
    // Cada palabra en su propia línea con overflow oculto; cada letra animable
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map(word =>
        `<span class="split-line">${[...word].map(c => `<span class="split-char">${c}</span>`).join('')}</span>`
    ).join(' ');
    return el.querySelectorAll('.split-char');
}

function initGsap() {
    gsap.registerPlugin(ScrollTrigger);

    // Smooth scroll
    if (window.Lenis) {
        lenis = new Lenis({ lerp: 0.1 });
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((time) => lenis.raf(time * 1000));
        gsap.ticker.lagSmoothing(0);

        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                const hash = link.getAttribute('href');
                const target = hash === '#' ? 0 : document.querySelector(hash);
                if (target === null) return;
                e.preventDefault();
                lenis.scrollTo(target, { offset: 0, duration: 1.4 });
            });
        });
    }

    // Reveals: se activa la clase .active en lotes (respeta las transiciones CSS existentes)
    ScrollTrigger.batch('.reveal', {
        start: 'top 88%',
        once: true,
        onEnter: batch => batch.forEach((el, i) => setTimeout(() => el.classList.add('active'), i * 90))
    });

    // Barra de progreso global
    gsap.to('#scroll-progress', {
        scaleX: 1, ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.3 }
    });

    // HERO: entrada
    const heroVideo = document.getElementById('hero-video');
    if (heroVideo) {
        heroVideo.play().catch(() => {});
    }
    const chars = splitHeroTitle(document.getElementById('hero-title'));
    gsap.timeline({ defaults: { ease: 'expo.out' } })
        .from('.hero-kicker', { y: 30, opacity: 0, duration: 1 })
        .from(chars, { yPercent: 115, rotate: 8, duration: 1.2, stagger: 0.035 }, '-=0.7')
        .from('.hero-tag', { scaleX: 0, transformOrigin: 'left center', duration: 0.9 }, '-=0.6')
        .from('.hero-release', { y: 20, opacity: 0, duration: 0.8 }, '-=0.4')
        .from('.hero-bottom', { opacity: 0, duration: 1 }, '-=0.6');

    // HERO: parallax al salir
    gsap.to('#hero-media', {
        yPercent: 18, scale: 1.08, ease: 'none',
        scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
    });
    gsap.to('#hero-content', {
        yPercent: -35, opacity: 0, ease: 'none',
        scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
    });

    // Parallax genérico: data-speed (negativo sube, positivo baja)
    gsap.utils.toArray('[data-speed]').forEach(el => {
        const speed = parseFloat(el.dataset.speed);
        gsap.to(el, {
            y: () => speed * 200, ease: 'none',
            scrollTrigger: { trigger: el.closest('section') || el, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true }
        });
    });

    // Galería: imágenes desplazándose dentro de su marco
    gsap.utils.toArray('.parallax-img').forEach(el => {
        gsap.fromTo(el, { yPercent: -8 }, {
            yPercent: 8, ease: 'none',
            scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true }
        });
    });

    // Ticker: corre solo y acelera / invierte según el scroll
    const marquee = gsap.to('#marquee', { xPercent: -50, ease: 'none', duration: 30, repeat: -1 });
    ScrollTrigger.create({
        onUpdate: self => {
            const boost = gsap.utils.clamp(1, 6, Math.abs(self.getVelocity()) / 300);
            gsap.to(marquee, { timeScale: self.direction * boost, duration: 0.3, overwrite: true });
            gsap.to(marquee, { timeScale: self.direction, duration: 1.2, delay: 0.3 });
        }
    });

    // Contadores
    gsap.utils.toArray('[data-count]').forEach(el => {
        const end = parseInt(el.dataset.count, 10);
        const from = end > 1000 ? end - 25 : 0;
        const obj = { v: from };
        el.textContent = from;
        gsap.to(obj, {
            v: end, duration: 1.8, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            onUpdate: () => { el.textContent = Math.round(obj.v); }
        });
    });

    // Releases: los vinilos salen de la funda y giran con el scroll
    gsap.utils.toArray('.release').forEach(release => {
        const wrap = release.querySelector('.vinyl-wrap');
        const vinyl = release.querySelector('.vinyl');
        gsap.fromTo(wrap, { xPercent: -30 }, {
            xPercent: 0, ease: 'power2.out',
            scrollTrigger: { trigger: release, start: 'top 85%', end: 'top 35%', scrub: 1 }
        });
        gsap.to(vinyl, {
            rotation: 540, ease: 'none',
            scrollTrigger: { trigger: release, start: 'top bottom', end: 'bottom top', scrub: 0.5 }
        });
    });

    // Temporada 2026: scroll horizontal fijado (solo desktop)
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
        const section = document.getElementById('temporada');
        const track = document.getElementById('season-track');
        const distance = () => track.scrollWidth - window.innerWidth;

        // Dentro del scroll horizontal los paneles se muestran por el propio movimiento
        track.querySelectorAll('.reveal').forEach(el => el.classList.add('active'));

        const scrollTween = gsap.to(track, {
            x: () => -distance(), ease: 'none',
            scrollTrigger: {
                trigger: section, start: 'top top', end: () => '+=' + distance(),
                pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1
            }
        });
        gsap.to('#season-progress', {
            scaleX: 1, ease: 'none',
            scrollTrigger: { trigger: section, start: 'top top', end: () => '+=' + distance(), scrub: true }
        });
        gsap.to('.season-year', {
            xPercent: -25, ease: 'none',
            scrollTrigger: { trigger: section, start: 'top top', end: () => '+=' + distance(), scrub: true }
        });
        // Imágenes con parallax interno mientras el carril avanza
        track.querySelectorAll('.season-img').forEach(img => {
            gsap.fromTo(img, { xPercent: -8 }, {
                xPercent: 8, ease: 'none',
                scrollTrigger: { trigger: img.parentElement, containerAnimation: scrollTween, start: 'left right', end: 'right left', scrub: true }
            });
        });
    });

    // Tarjetas de DJs: inclinación 3D siguiendo el cursor
    if (window.matchMedia('(hover: hover)').matches) {
        document.querySelectorAll('#djs .group').forEach(card => {
            const img = card.querySelector('img');
            card.addEventListener('mousemove', (e) => {
                const r = card.getBoundingClientRect();
                const x = (e.clientX - r.left) / r.width - 0.5;
                const y = (e.clientY - r.top) / r.height - 0.5;
                gsap.to(img, { xPercent: -x * 6, yPercent: -y * 6, duration: 0.6, ease: 'power2.out' });
            });
            card.addEventListener('mouseleave', () => gsap.to(img, { xPercent: 0, yPercent: 0, duration: 0.8 }));
        });
    }

    // Recalcular posiciones cuando terminan de cargar imágenes y fuentes
    window.addEventListener('load', () => ScrollTrigger.refresh());
}

// Inicialización (scripts con defer: GSAP ya está cargado cuando corre esto)
document.addEventListener('DOMContentLoaded', () => {
    renderMainGallery();
    renderReels();
    initScrollHints();
    initLazyLoops();
    initYouTubeFacades();

    if (window.gsap && window.ScrollTrigger && !prefersReducedMotion) {
        initGsap();
    } else {
        initBasicReveal();
        const heroVideo = document.getElementById('hero-video');
        if (heroVideo && !prefersReducedMotion) {
            heroVideo.play().catch(() => {});
        }
    }
});