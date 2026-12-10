/* ============================================================
   SHARED APPS DATA
   One list drives the 3D journey pills, the GTC hologram,
   and the gallery below. Edit here only.
   ============================================================ */
const shot = u => `https://image.thum.io/get/width/600/crop/800/${u}`;

// station: 0 KICC · 1 Times · 2 Britam · 3 UAP · 4 GTC · 5 Westlands
window.APPS = [
    { name: 'Ember', url: 'https://emberlimited.vercel.app/', station: 1, anchorY: 72,
      blurb: 'Lifestyle store in Eldoret: aquariums, tech accessories, botanical beauty and fashion.' },
    { name: 'Tuzo Fund', url: 'https://tuzofund.co.ke/', station: 2, anchorY: 80,
      blurb: 'Fundraising platform with payment and authentication flows.' },
    { name: 'Tujitume', url: 'https://tujitume.com/', station: 3, anchorY: 68,
      blurb: 'Web app with dynamic features, payment gateways and an optimised database.' },
    { name: 'Avenza Stays', url: 'https://avenza.co.ke/', station: 4, anchorY: 84,
      blurb: 'Hotel and lodge booking across Kenya: search, book and pay online.' }
].map(a => ({ ...a, preview: shot(a.url) }));

/* ============================================================
   LIVE APPLICATIONS GALLERY
   Runs before journey.js, so it works even if WebGL fails.
   ============================================================ */
(() => {
    const grid = document.getElementById('appsGrid');
    if (!grid) return;
    grid.innerHTML = window.APPS.map(a => {
        const domain = new URL(a.url).hostname.replace('www.', '');
        return `
        <a class="project-preview app-card" href="${a.url}" target="_blank" rel="noopener noreferrer" aria-label="Open ${a.name} live site">
            <div class="project-preview__hud"><span class="project-preview__dot"></span><span class="project-preview__title">LIVE VIEW // ${a.name}</span></div>
            <div class="project-preview__body">
                <img class="project-preview__img" src="${a.preview}" alt="Screenshot of ${domain}" loading="lazy" referrerpolicy="no-referrer">
                <div class="project-preview__scanlines"></div>
            </div>
            <div class="app-card__info"><h4>${a.name}</h4><p>${a.blurb}</p></div>
            <div class="project-preview__footer"><span>${domain}</span><span>OPEN ↗</span></div>
        </a>`;
    }).join('');
})();

/* ============================================================
   FALLBACK TIMER
   If Three.js / WebGL never makes it, collapse the 3D journey
   to the 2D hero. journey.js sets window.THREE very early, so
   this only fires on genuine failure.
   ============================================================ */
setTimeout(() => {
    if (!window.THREE) {
        document.body.classList.add('no-gl');
        console.warn('[Nairobi254] Three.js did not load in time. Falling back to 2D hero.');
    }
}, 6000);

/* ============================================================
   PORTFOLIO INTERACTIONS
   Navbar scroll, mobile menu, reveal-on-scroll, copy email,
   contact form → mailto.
   ============================================================ */
(function () {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY > 50;
        navbar.style.background = scrolled ? 'rgba(28, 30, 33, 0.95)' : 'rgba(28, 30, 33, 0.82)';
        backToTop.classList.toggle('visible', scrolled);
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });

    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    hamburger.addEventListener('click', () => {
        const isActive = navLinks.classList.toggle('active');
        hamburger.classList.toggle('active', isActive);
        hamburger.setAttribute('aria-expanded', isActive);
    });
    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });

    const revealEls = document.querySelectorAll('.reveal');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        revealEls.forEach((el) => el.classList.add('visible'));
    } else {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
        revealEls.forEach((el) => revealObserver.observe(el));
    }

    const copyBtn = document.getElementById('copyEmailBtn');
    if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
            const email = 'nassimahmed305@gmail.com';
            const label = copyBtn.querySelector('.copy-label');
            const iconCopy = copyBtn.querySelector('.icon-copy');
            const iconCheck = copyBtn.querySelector('.icon-check');
            try {
                await navigator.clipboard.writeText(email);
                copyBtn.classList.add('copied');
                if (label) label.textContent = 'copied';
                if (iconCopy) iconCopy.style.display = 'none';
                if (iconCheck) iconCheck.style.display = 'inline-block';
                setTimeout(() => {
                    copyBtn.classList.remove('copied');
                    if (label) label.textContent = 'copy';
                    if (iconCopy) iconCopy.style.display = 'inline-block';
                    if (iconCheck) iconCheck.style.display = 'none';
                }, 2000);
            } catch (err) {}
        });
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('cf-name').value.trim();
            const email = document.getElementById('cf-email').value.trim();
            const message = document.getElementById('cf-message').value.trim();
            const subject = `Portfolio inquiry from ${name || 'a visitor'}`;
            const body = `${message}\n\n— ${name}${email ? ' (' + email + ')' : ''}`;
            window.location.href = `mailto:nassimahmed305@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        });
    }
})();