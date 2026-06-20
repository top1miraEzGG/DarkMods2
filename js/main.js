// main.js - Все анимации и эффекты

document.addEventListener('DOMContentLoaded', function () {

    const loader = document.createElement('div');
    loader.className = 'loader-line loading';
    document.body.prepend(loader);
    setTimeout(() => loader.remove(), 1600);

    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 50) navbar.classList.add('navbar-scrolled');
            else navbar.classList.remove('navbar-scrolled');
        });
    }

    const observerOptions = { root: null, rootMargin: '0px 0px -30px 0px', threshold: 0.1 };
    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
        });
    };
    const observer = new IntersectionObserver(observerCallback, observerOptions);
    document.querySelectorAll('.hero-content,.hero-visual,.mod-card,.guide-card,.safety-banner,.week-mod,.section-header,.visual-card,.hero-stats .stat-item,.copyright-header,.copyright-section,.fade-in-element,.mod-item,.guide-article').forEach((el, i) => {
        if (!el.classList.contains('fade-in-element')) el.classList.add('fade-in-element');
        el.style.transitionDelay = `${i * 0.04}s`;
        observer.observe(el);
    });

    function animateStats() {
        document.querySelectorAll('.stat-number').forEach(stat => {
            if (stat.dataset.animated === 'true') return;
            const text = stat.textContent.trim();
            let n;
            if (text.includes('+')) n = parseInt(text);
            else if (text.includes('k')) n = parseFloat(text) * 1000;
            else if (text.includes('/')) { stat.dataset.animated = 'true'; return; }
            else n = parseInt(text);
            if (isNaN(n)) { stat.dataset.animated = 'true'; return; }
            const suffix = text.includes('k') ? 'k' : (text.includes('+') ? '+' : '');
            const duration = 1500, start = performance.now(), orig = text;
            function upd(now) {
                const p = Math.min((now - start) / duration, 1);
                const e = 1 - Math.pow(1 - p, 3);
                let v;
                if (suffix === 'k') v = (e * (n / 1000)).toFixed(1) + 'k';
                else if (suffix === '+') v = Math.floor(e * n) + '+';
                else v = Math.floor(e * n);
                stat.textContent = v;
                if (p < 1) requestAnimationFrame(upd);
                else { stat.textContent = orig; stat.dataset.animated = 'true'; }
            }
            requestAnimationFrame(upd);
        });
    }
    setTimeout(animateStats, 400);

    const title = document.querySelector('.hero h1');
    if (title) {
        const t = title.textContent; title.textContent = '';
        title.style.borderRight = '3px solid var(--spotify-green)';
        let i = 0;
        const iv = setInterval(() => { if (i < t.length) { title.textContent += t[i]; i++; } else { clearInterval(iv); title.style.borderRight = 'none'; } }, 35);
    }

    document.body.style.opacity = '0'; document.body.style.transition = 'opacity 0.4s ease-in-out';
    window.addEventListener('load', () => { document.body.style.opacity = '1'; });

    document.addEventListener('mousemove', function (e) {
        document.querySelectorAll('.bg-blur').forEach((b, i) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 20;
            const y = (e.clientY / window.innerHeight - 0.5) * 20;
            b.style.transform = `translate(${x * (i + 1) * 1.5}px, ${y * (i + 1) * 1.5}px)`;
        });
    });

    const backToTop = document.createElement('button');
    backToTop.innerHTML = '<i class="fas fa-chevron-up"></i>';
    backToTop.className = 'back-to-top';
    document.body.appendChild(backToTop);
    window.addEventListener('scroll', () => { backToTop.style.opacity = window.scrollY > 500 ? '1' : '0'; });
    backToTop.addEventListener('click', () => { window.scrollTo({ top: 0, behavior: 'smooth' }); });

    document.addEventListener('click', function (e) {
        const btn = e.target.closest('.btn-solid-green, .login-btn');
        if (!btn) return;
        const ripple = document.createElement('span'); ripple.className = 'ripple';
        const rect = btn.getBoundingClientRect();
        const s = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = s + 'px';
        ripple.style.left = (e.clientX - rect.left - s / 2) + 'px';
        ripple.style.top = (e.clientY - rect.top - s / 2) + 'px';
        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });

});

function createParticles() {
    const c = document.createElement('div'); c.className = 'particles-container'; document.body.prepend(c);
    for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        const s = Math.random() * 3 + 1;
        p.style.cssText = `position:absolute;width:${s}px;height:${s}px;background:rgba(29,185,84,${Math.random() * 0.3 + 0.1});border-radius:50%;left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation:float-up ${Math.random() * 10 + 10}s linear infinite;animation-delay:${Math.random() * 5}s;pointer-events:none`;
        c.appendChild(p);
    }
}
document.addEventListener('DOMContentLoaded', createParticles);