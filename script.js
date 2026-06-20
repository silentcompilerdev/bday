// ═══════════════════════════════════════════════════════════
// 🎂 MUMMA'S 24TH BIRTHDAY — Premium JavaScript
// ═══════════════════════════════════════════════════════════

/* ═════════════════════════════════════════════════════
   1. ENTRANCE OVERLAY
   ═════════════════════════════════════════════════════ */

const entrance = document.getElementById('entrance');
if (entrance) {
    entrance.addEventListener('click', () => {
        entrance.classList.add('hidden');
        document.body.style.overflow = '';
        triggerConfetti();
    });
    // Prevent scrolling while entrance is visible
    document.body.style.overflow = 'hidden';
}

/* ═════════════════════════════════════════════════════
   2. CONFETTI BURST ON ENTRANCE
   ═════════════════════════════════════════════════════ */

function triggerConfetti() {
    const colors = ['#ff6b8a', '#ffd700', '#c4b5fd', '#7dd3fc', '#6ee7b7', '#ff8a6b'];
    const confettiCount = 150;

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: ${Math.random() * 10 + 5}px;
            height: ${Math.random() * 10 + 5}px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            left: ${Math.random() * 100}vw;
            top: -10px;
            z-index: 99998;
            pointer-events: none;
            border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
            opacity: ${Math.random() * 0.7 + 0.3};
        `;

        document.body.appendChild(confetti);

        const duration = Math.random() * 3000 + 2000;
        const rotation = Math.random() * 720 - 360;
        const drift = Math.random() * 200 - 100;

        confetti.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(100vh) translateX(${drift}px) rotate(${rotation}deg)`, opacity: 0 }
        ], {
            duration: duration,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            fill: 'forwards'
        });

        setTimeout(() => confetti.remove(), duration);
    }
}

/* ═════════════════════════════════════════════════════
   3. SCROLL PROGRESS BAR
   ═════════════════════════════════════════════════════ */

window.addEventListener('scroll', () => {
    const scrollProgress = document.getElementById('scroll-progress');
    if (!scrollProgress) return;
    const totalHeight = document.body.scrollHeight - window.innerHeight;
    if (totalHeight <= 0) return;
    const progress = (window.scrollY / totalHeight) * 100;
    scrollProgress.style.width = progress + '%';
});

/* ═════════════════════════════════════════════════════
   4. SCROLL REVEAL ANIMATIONS
   ═════════════════════════════════════════════════════ */

const revealSelectors = '.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children';
const allRevealElements = document.querySelectorAll(revealSelectors);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
});

allRevealElements.forEach(el => revealObserver.observe(el));

/* ═════════════════════════════════════════════════════
   5. ANIMATED STAT COUNTERS
   ═════════════════════════════════════════════════════ */

function animateCounter(element, target, duration = 2000, suffix = '') {
    const isNumber = !isNaN(target);
    if (!isNumber) {
        element.textContent = target;
        return;
    }

    const start = 0;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(start + (target - start) * eased);

        element.textContent = current.toLocaleString() + suffix;

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// Observe stat cards for counter animation
const statCards = document.querySelectorAll('.stat-number');
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            entry.target.dataset.animated = 'true';
            const text = entry.target.textContent.replace(/,/g, '');
            const num = parseInt(text, 10);
            if (!isNaN(num)) {
                animateCounter(entry.target, num, 2500);
            }
        }
    });
}, { threshold: 0.5 });

statCards.forEach(card => statObserver.observe(card));

/* ═════════════════════════════════════════════════════
   6. AUTOMATED MEDIA GALLERY
   ═════════════════════════════════════════════════════ */

// ─── INSTRUCTIONS ───
// Place all your photos and videos in a "gallery/" folder inside this project.
// Then add the filenames to this array. The script does the rest!
// Supported: .jpg, .jpeg, .png, .gif, .webp, .mp4, .mov, .webm, .ogg
//
// Example:
//   const myMediaFiles = [
//       "gallery/us_together.jpg",
//       "gallery/funny_video.mp4",
//       "gallery/college_days.png"
//   ];

const myMediaFiles = [
    // ═══════════════════════════════════════════════════
    // ADD YOUR FILE PATHS HERE!
    // Example: "gallery/photo1.jpg", "gallery/video1.mp4"
    // ═══════════════════════════════════════════════════
    "gallery/1.jpg",
    "gallery/2.jpg",
    "gallery/3.jpg",
    "gallery/4.jpg",
    "gallery/5.jpg",
    "gallery/6.jpg",
    "gallery/7.jpg",
    "gallery/8.jpg",
    "gallery/9.jpg",
    "gallery/10.jpg",
    "gallery/11.jpg",
    "gallery/12.jpg",
    "gallery/v1.mp4",
    "gallery/v2.mp4",
    "gallery/v3.mp4"
];

const galleryContainer = document.getElementById('dynamic-gallery');

function buildGallery() {
    if (!galleryContainer) return;

    if (myMediaFiles.length === 0) {
        galleryContainer.innerHTML = `
            <div class="gallery-empty">
                <div class="empty-icon">📸</div>
                <p>Drop your photos & videos in the <strong>gallery/</strong> folder<br>
                and add filenames to the <code>myMediaFiles</code> array in <strong>script.js</strong></p>
            </div>
        `;
        return;
    }

    myMediaFiles.forEach((file, index) => {
        const wrapper = document.createElement('div');
        wrapper.classList.add('media-wrapper');
        wrapper.style.animationDelay = `${index * 0.1}s`;

        const fileExt = file.split('.').pop().toLowerCase();
        const videoExtensions = ['mp4', 'mov', 'webm', 'ogg'];

        if (videoExtensions.includes(fileExt)) {
            const video = document.createElement('video');
            video.src = file;
            video.controls = true;
            video.muted = true;
            video.loop = true;
            video.playsInline = true;
            video.preload = 'metadata';

            // Play on hover
            video.addEventListener('mouseenter', () => video.play());
            video.addEventListener('mouseleave', () => {
                video.pause();
                video.currentTime = 0;
            });

            // Open lightbox on click
            wrapper.addEventListener('click', (e) => {
                if (e.target.closest('video')) {
                    // Let video controls work normally
                    return;
                }
                openLightbox(file, 'video');
            });

            wrapper.appendChild(video);
        } else {
            const img = document.createElement('img');
            img.src = file;
            img.alt = 'Our memory';
            img.loading = 'lazy';
            img.decoding = 'async';

            // Handle load errors gracefully
            img.addEventListener('error', () => {
                wrapper.style.display = 'none';
            });

            // Open lightbox on click
            wrapper.addEventListener('click', () => openLightbox(file, 'image'));

            wrapper.appendChild(img);
        }

        galleryContainer.appendChild(wrapper);
    });
}

buildGallery();

/* ═════════════════════════════════════════════════════
   7. LIGHTBOX
   ═════════════════════════════════════════════════════ */

const lightbox = document.getElementById('lightbox');
const lightboxClose = document.getElementById('lightbox-close');

function openLightbox(src, type) {
    if (!lightbox) return;

    // Remove previous content (except close button)
    const prev = lightbox.querySelector('img, video');
    if (prev) prev.remove();

    if (type === 'video') {
        const video = document.createElement('video');
        video.src = src;
        video.controls = true;
        video.autoplay = true;
        video.style.maxWidth = '90vw';
        video.style.maxHeight = '85vh';
        lightbox.appendChild(video);
    } else {
        const img = document.createElement('img');
        img.src = src;
        img.alt = 'Memory';
        lightbox.appendChild(img);
    }

    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    document.body.style.overflow = '';

    const media = lightbox.querySelector('img, video');
    if (media) {
        setTimeout(() => media.remove(), 400);
    }
}

if (lightboxClose) {
    lightboxClose.addEventListener('click', (e) => {
        e.stopPropagation();
        closeLightbox();
    });
}

if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
}

// Close on Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
});

/* ═════════════════════════════════════════════════════
   8. PARTICLE SYSTEM — Elegant Floating Hearts & Stars
   ═════════════════════════════════════════════════════ */

const canvas = document.getElementById('particle-canvas');
const ctx = canvas ? canvas.getContext('2d') : null;

let particles = [];
let mousePos = { x: null, y: null };

if (canvas && ctx) {
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    window.addEventListener('mousemove', (e) => {
        mousePos.x = e.clientX;
        mousePos.y = e.clientY;
    });

    window.addEventListener('mouseout', () => {
        mousePos.x = null;
        mousePos.y = null;
    });

    class FloatingParticle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2.5 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.3;
            this.speedY = (Math.random() - 0.5) * 0.3;
            this.opacity = Math.random() * 0.4 + 0.1;
            this.pulse = Math.random() * Math.PI * 2;

            // Random colors from the palette
            const colors = [
                'rgba(255, 107, 138,',   // rose
                'rgba(196, 181, 253,',   // lavender
                'rgba(125, 211, 252,',   // sky
                'rgba(110, 231, 183,',   // mint
                'rgba(255, 215, 0,',     // gold
            ];
            this.colorBase = colors[Math.floor(Math.random() * colors.length)];
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.pulse += 0.02;

            // Soft mouse interaction
            if (mousePos.x !== null && mousePos.y !== null) {
                const dx = this.x - mousePos.x;
                const dy = this.y - mousePos.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    const force = (120 - dist) / 120;
                    this.x += (dx / dist) * force * 1.5;
                    this.y += (dy / dist) * force * 1.5;
                }
            }

            // Wrap around edges
            if (this.x < -10) this.x = canvas.width + 10;
            if (this.x > canvas.width + 10) this.x = -10;
            if (this.y < -10) this.y = canvas.height + 10;
            if (this.y > canvas.height + 10) this.y = -10;
        }

        draw() {
            const pulseOpacity = this.opacity + Math.sin(this.pulse) * 0.1;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.colorBase + pulseOpacity + ')';
            ctx.fill();
        }
    }

    function initParticles() {
        particles = [];
        const count = Math.min((canvas.width * canvas.height) / 15000, 120);
        for (let i = 0; i < count; i++) {
            particles.push(new FloatingParticle());
        }
    }

    function connectParticles() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 100) {
                    const opacity = (1 - dist / 100) * 0.08;
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(255, 107, 138, ${opacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animateParticles() {
        requestAnimationFrame(animateParticles);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (const p of particles) {
            p.update();
            p.draw();
        }

        connectParticles();
    }

    initParticles();
    animateParticles();

    // Re-init on resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(initParticles, 250);
    });
}

/* ═════════════════════════════════════════════════════
   9. CHAT BUBBLE TYPEWRITER EFFECT
   ═════════════════════════════════════════════════════ */

const chatBubbles = document.querySelectorAll('.chat-bubble');
const chatObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            entry.target.style.animationDelay = `${index * 0.15}s`;
            entry.target.style.animation = 'fadeInBubble 0.6s ease forwards';
            chatObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

chatBubbles.forEach(bubble => {
    bubble.style.opacity = '0';
    chatObserver.observe(bubble);
});

/* ═════════════════════════════════════════════════════
   10. FLOATING EMOJI RAIN (Subtle, Ambient)
   ═════════════════════════════════════════════════════ */

function createFloatingEmoji() {
    const emojis = ['💖', '✨', '🌸', '🎂', '🫂', '🐔', '🧸', '🌙', '💫', '🎀'];
    const emoji = document.createElement('div');
    emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    emoji.style.cssText = `
        position: fixed;
        font-size: ${Math.random() * 16 + 12}px;
        left: ${Math.random() * 100}vw;
        top: 100vh;
        z-index: 0;
        pointer-events: none;
        opacity: ${Math.random() * 0.3 + 0.1};
    `;

    document.body.appendChild(emoji);

    const duration = Math.random() * 8000 + 6000;
    emoji.animate([
        { transform: 'translateY(0) rotate(0deg)', opacity: parseFloat(emoji.style.opacity) },
        { transform: `translateY(-110vh) rotate(${Math.random() * 360}deg)`, opacity: 0 }
    ], {
        duration: duration,
        easing: 'linear',
        fill: 'forwards'
    });

    setTimeout(() => emoji.remove(), duration);
}

// Spawn emojis periodically
setInterval(createFloatingEmoji, 3000);

/* ═════════════════════════════════════════════════════
   11. SMOOTH SCROLL FOR CTA
   ═════════════════════════════════════════════════════ */

const scrollCta = document.querySelector('.scroll-cta');
if (scrollCta) {
    scrollCta.addEventListener('click', () => {
        const statsSection = document.querySelector('.stats-section');
        if (statsSection) {
            statsSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

/* ═════════════════════════════════════════════════════
   12. PARALLAX EFFECT ON HERO
   ═════════════════════════════════════════════════════ */

window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero-content');
    if (!hero) return;
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
        hero.style.opacity = 1 - (scrolled / window.innerHeight) * 0.8;
    }
});

/* ═════════════════════════════════════════════════════
   13. BIRTHDAY COUNTDOWN (if before midnight)
   ═════════════════════════════════════════════════════ */

function updateCountdown() {
    const now = new Date();
    const birthday = new Date(2026, 5, 20); // June 20, 2026 (months are 0-indexed)

    // If it's already the birthday or past
    if (now >= birthday) {
        const badge = document.querySelector('.hero-badge');
        if (badge) badge.textContent = '🎂 TODAY IS THE DAY 🎂';
        return;
    }

    const diff = birthday - now;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    const badge = document.querySelector('.hero-badge');
    if (badge && hours < 24) {
        badge.textContent = `${hours}h ${minutes}m ${seconds}s until your day 🎂`;
    }
}

updateCountdown();
setInterval(updateCountdown, 1000);

console.log('%c🎂 Happy Birthday, Mumma! — With love from Beta ❤️',
    'color: #ff6b8a; font-size: 20px; font-weight: bold; text-shadow: 1px 1px 3px rgba(0,0,0,0.3);');
