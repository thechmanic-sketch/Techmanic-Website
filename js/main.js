/* ============================================
   TECHMANIC — Premium Digital Agency JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {

    // ===== LOADING SCREEN =====
    const loadingScreen = document.querySelector('.loading-screen');
    setTimeout(() => {
        if (loadingScreen) loadingScreen.classList.add('hidden');
    }, 1200);


    // ===== PARALLAX HERO =====
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.4;
            heroBg.style.transform = `translateY(${rate}px)`;
        });
    }

    // ===== NAVBAR SCROLL =====
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.pageYOffset > 50);
    });

    // ===== MOBILE MENU =====
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.querySelector('.mobile-nav');
    if (mobileMenuBtn && mobileNav) {
        mobileMenuBtn.addEventListener('click', () => mobileNav.classList.toggle('active'));
    }

    // ===== SMOOTH SCROLL =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
            }
            if (mobileNav) mobileNav.classList.remove('active');
        });
    });

    // ===== SCROLL REVEAL =====
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // ===== SECTION HEADER ANIMATIONS =====
    const headerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const label = entry.target.querySelector('.section-label');
                const title = entry.target.querySelector('.section-title');
                const desc = entry.target.querySelector('.section-desc');
                if (label) { label.style.opacity = '1'; label.style.transform = 'translateY(0)'; label.style.transition = 'all 0.6s ease'; }
                if (title) setTimeout(() => { title.style.opacity = '1'; title.style.transform = 'translateY(0)'; title.style.transition = 'all 0.6s ease'; }, 150);
                if (desc) setTimeout(() => { desc.style.opacity = '1'; desc.style.transform = 'translateY(0)'; desc.style.transition = 'all 0.6s ease'; }, 300);
                headerObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.section-header').forEach(h => headerObserver.observe(h));

    // ===== PARTICLE SYSTEM (HERO ONLY) =====
    const canvas = document.getElementById('particleCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [], isActive = true;

        function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
        resize(); window.addEventListener('resize', resize);

        class Particle {
            constructor() { this.reset(); }
            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = (Math.random() - 0.5) * 0.4;
                this.speedY = (Math.random() - 0.5) * 0.4;
                this.opacity = Math.random() * 0.4 + 0.1;
            }
            update() {
                this.x += this.speedX; this.y += this.speedY;
                if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
                if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(0, 255, 136, ${this.opacity})`;
                ctx.fill();
            }
        }

        const count = window.innerWidth < 768 ? 25 : 50;
        for (let i = 0; i < count; i++) particles.push(new Particle());

        function drawConnections() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 100) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(0, 255, 136, ${0.08 * (1 - dist / 100)})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }
        }

        function animate() {
            if (!isActive) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => { p.update(); p.draw(); });
            drawConnections();
            requestAnimationFrame(animate);
        }

        document.addEventListener('visibilitychange', () => {
            isActive = !document.hidden;
            if (isActive) animate();
        });
        animate();
    }

    // ===== FORM HANDLING =====
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = this.querySelector('.form-submit');
            const original = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            btn.disabled = true;
            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
                btn.style.background = '#00cc6a';
                setTimeout(() => { btn.innerHTML = original; btn.style.background = ''; btn.disabled = false; this.reset(); }, 2500);
            }, 1500);
        });
    }

    // ===== ACCORDION (FAQ) =====
    document.querySelectorAll('.accordion-header').forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isOpen = item.classList.contains('open');
            document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
            if (!isOpen) item.classList.add('open');
        });
    });

    // ===== CURSOR GLOW (desktop only) =====
    if (!window.matchMedia('(pointer: coarse)').matches) {
        const glow = document.createElement('div');
        glow.style.cssText = 'position:fixed;width:250px;height:250px;background:radial-gradient(circle,rgba(0,255,136,0.06)0%,transparent70%);border-radius:50%;pointer-events:none;z-index:9998;transform:translate(-50%,-50%);transition:opacity 0.3s;';
        document.body.appendChild(glow);
        let mx = 0, my = 0, gx = 0, gy = 0;
        document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
        function anim() { gx += (mx - gx) * 0.08; gy += (my - gy) * 0.08; glow.style.left = gx + 'px'; glow.style.top = gy + 'px'; requestAnimationFrame(anim); }
        anim();
    }


    // ===== PORTFOLIO FILTER =====
    const portfolioFilters = document.querySelectorAll('.portfolio-filter');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (portfolioFilters.length > 0 && portfolioItems.length > 0) {
        portfolioFilters.forEach(filter => {
            filter.addEventListener('click', () => {
                // Update active state
                portfolioFilters.forEach(f => f.classList.remove('active'));
                filter.classList.add('active');

                const category = filter.textContent.trim();

                portfolioItems.forEach(item => {
                    const itemCategory = item.querySelector('.portfolio-category');
                    const itemText = itemCategory ? itemCategory.textContent.trim() : '';

                    if (category === 'All') {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        // Check if category matches (handle combined categories like "Branding + Website")
                        const match = itemText.toLowerCase().includes(category.toLowerCase()) ||
                                     (category === 'Websites' && itemText.toLowerCase().includes('website')) ||
                                     (category === 'E-Commerce' && itemText.toLowerCase().includes('e-commerce')) ||
                                     (category === 'Branding' && itemText.toLowerCase().includes('branding')) ||
                                     (category === 'Software' && itemText.toLowerCase().includes('software')) ||
                                     (category === 'Content' && (itemText.toLowerCase().includes('content') || itemText.toLowerCase().includes('photo') || itemText.toLowerCase().includes('video')));

                        if (match) {
                            item.style.display = 'block';
                            setTimeout(() => {
                                item.style.opacity = '1';
                                item.style.transform = 'scale(1)';
                            }, 50);
                        } else {
                            item.style.opacity = '0';
                            item.style.transform = 'scale(0.9)';
                            setTimeout(() => {
                                item.style.display = 'none';
                            }, 300);
                        }
                    }
                });
            });
        });
    }

    console.log('%c TECHMANIC ', 'background:#0B2E1E;color:#00FF88;font-size:20px;font-weight:bold;padding:8px 16px;border-radius:6px;');
    console.log('%c Premium Digital Agency Loaded ', 'color:#00FF88;font-size:12px;');
});
