document.addEventListener('DOMContentLoaded', () => {

    /* ══════════════════════════════════════
       1. NETFLIX PARTICLE CANVAS BACKGROUND
    ══════════════════════════════════════ */
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');

    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;

    const PARTICLE_COUNT = 60;
    const particles = [];

    class Particle {
        constructor() { this.reset(true); }
        reset(init = false) {
            this.x = Math.random() * W;
            this.y = init ? Math.random() * H : H + 10;
            this.r = Math.random() * 1.5 + 0.3;
            this.speed = Math.random() * 0.4 + 0.1;
            this.alpha = Math.random() * 0.35 + 0.05;
            this.red = Math.random() < 0.25; // 25% are red-tinted
        }
        update() {
            this.y -= this.speed;
            if (this.y < -10) this.reset();
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            ctx.fillStyle = this.red
                ? `rgba(229, 9, 20, ${this.alpha})`
                : `rgba(255, 255, 255, ${this.alpha * 0.5})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

    function animateParticles() {
        ctx.clearRect(0, 0, W, H);
        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    window.addEventListener('resize', () => {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    });


    /* ══════════════════════════════════════
       2. MOBILE MENU TOGGLE
    ══════════════════════════════════════ */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksLi = document.querySelectorAll('.nav-links li a');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    navLinksLi.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = hamburger.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        });
    });


    /* ══════════════════════════════════════
       3. TYPING EFFECT
    ══════════════════════════════════════ */
    const typedTextSpan = document.getElementById('typed-text');
    const textArray = ['Cybersecurity Enthusiast', 'Frontend Developer', 'Problem Solver'];
    const typingDelay = 100;
    const erasingDelay = 50;
    const newTextDelay = 2000;
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }
    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        } else {
            textArrayIndex = (textArrayIndex + 1) % textArray.length;
            setTimeout(type, typingDelay + 1100);
        }
    }
    if (textArray.length) setTimeout(type, newTextDelay + 250);


    /* ══════════════════════════════════════
       4. SCROLL REVEAL (Intersection Observer)
    ══════════════════════════════════════ */
    const fadeElements = document.querySelectorAll('.fade-in-up');
    const appearOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    fadeElements.forEach(el => appearOnScroll.observe(el));


    /* ══════════════════════════════════════
       5. NAVBAR: scroll shadow + active link
    ══════════════════════════════════════ */
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll('.section');

    window.addEventListener('scroll', () => {
        // Elevate navbar on scroll
        if (window.scrollY > 60) {
            navbar.style.boxShadow = '0 4px 30px rgba(229,9,20,0.12)';
            navbar.style.borderBottomColor = 'rgba(229,9,20,0.2)';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.borderBottomColor = 'rgba(229,9,20,0.12)';
        }

        // Active section detection
        let current = '';
        sections.forEach(section => {
            if (window.scrollY >= section.offsetTop - section.clientHeight / 3) {
                current = section.getAttribute('id');
            }
        });
        navLinksLi.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });


    /* ══════════════════════════════════════
       6. NETFLIX RED CURSOR SPOTLIGHT
          Subtle red glow follows the mouse
    ══════════════════════════════════════ */
    const spotlight = document.createElement('div');
    spotlight.style.cssText = `
        position: fixed;
        width: 300px; height: 300px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(229,9,20,0.07) 0%, transparent 70%);
        pointer-events: none;
        z-index: 0;
        transform: translate(-50%, -50%);
        transition: left 0.12s ease, top 0.12s ease;
        mix-blend-mode: screen;
    `;
    document.body.appendChild(spotlight);

    document.addEventListener('mousemove', e => {
        spotlight.style.left = e.clientX + 'px';
        spotlight.style.top = e.clientY + 'px';
    });


    /* ══════════════════════════════════════
       7. RESUME SIDE DRAWER LOGIC
    ══════════════════════════════════════ */
    const viewResumeBtn  = document.getElementById('viewResumeBtn');
    const closeResumeBtn = document.getElementById('closeResumeDrawer');
    const resumeOverlay  = document.getElementById('resumeOverlay');
    const resumeDrawer   = document.getElementById('resumeDrawer');
    const resumeContent  = document.getElementById('resumeContent');
    const drawerFallback = document.getElementById('drawerFallback');

    function openResumeDrawer() {
        resumeOverlay.classList.add('active');
        resumeDrawer.classList.add('active');
        document.body.style.overflow = 'hidden';

        if (resumeContent) {
            resumeContent.style.display = 'block';
            if (drawerFallback) drawerFallback.classList.remove('active');
        }
    }

    function closeResumeDrawer() {
        resumeOverlay.classList.remove('active');
        resumeDrawer.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (viewResumeBtn)  viewResumeBtn.addEventListener('click', openResumeDrawer);
    if (closeResumeBtn) closeResumeBtn.addEventListener('click', closeResumeDrawer);
    if (resumeOverlay)  resumeOverlay.addEventListener('click', closeResumeDrawer);


    /* ══════════════════════════════════════
       8. CERTIFICATE / EXPERIENCE SIDE PANEL
          Slides in from the RIGHT side
    ══════════════════════════════════════ */
    const certCards        = document.querySelectorAll('.cert-card');
    const certPanelOverlay = document.getElementById('certPanelOverlay');
    const certSidePanel    = document.getElementById('certSidePanel');
    const closeCertPanel   = document.getElementById('closeCertPanel');
    const certPanelIcon    = document.getElementById('certPanelIcon');
    const certPanelTitle   = document.getElementById('certPanelTitleText');
    const certPanelDl      = document.getElementById('certPanelDownload');
    const certPanelLoading = document.getElementById('certPanelLoading');
    const certPanelViewer  = document.getElementById('certPanelViewer');

    function openCertPanel(e) {
        const card  = e.currentTarget;
        const src   = card.getAttribute('data-cert-src');
        const title = card.getAttribute('data-cert-title');
        const icon  = card.getAttribute('data-cert-icon') || 'fas fa-certificate';

        if (!src) return;

        // Update panel header
        certPanelIcon.className = icon;
        certPanelTitle.textContent = title || 'Certificate';
        certPanelDl.href = src;
        certPanelDl.setAttribute('download', src.split('/').pop());

        // Clear previous content & show loading spinner
        certPanelViewer.innerHTML = '';
        certPanelLoading.style.display = 'flex';

        // Open the panel
        certPanelOverlay.classList.add('active');
        certSidePanel.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Create iframe (PDF) or img element
        const isPdf = src.toLowerCase().endsWith('.pdf');
        const el    = document.createElement(isPdf ? 'iframe' : 'img');
        el.src      = src;
        if (isPdf) el.type = 'application/pdf';

        el.onload = () => { certPanelLoading.style.display = 'none'; };

        // Fallback: hide spinner after timeout (PDFs may not fire onload reliably)
        if (isPdf) {
            setTimeout(() => { certPanelLoading.style.display = 'none'; }, 1800);
        }

        certPanelViewer.appendChild(el);
    }

    function closeCertSidePanel() {
        certPanelOverlay.classList.remove('active');
        certSidePanel.classList.remove('active');
        document.body.style.overflow = '';
        // Clear content after slide-out animation
        setTimeout(() => { certPanelViewer.innerHTML = ''; }, 500);
    }

    certCards.forEach(card => card.addEventListener('click', openCertPanel));
    if (closeCertPanel)   closeCertPanel.addEventListener('click', closeCertSidePanel);
    if (certPanelOverlay) certPanelOverlay.addEventListener('click', closeCertSidePanel);


    /* ══════════════════════════════════════
       9. GLOBAL ESCAPE KEY HANDLER
    ══════════════════════════════════════ */
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCertSidePanel();
            closeResumeDrawer();
        }
    });

});
