// Анимации появления для страниц

document.addEventListener('DOMContentLoaded', function() {

    // ===== ПАРАЛЛАКС ЗЕЛЕНЫХ ПЯТЕН =====
    document.addEventListener('mousemove', function(e) {
        const blurs = document.querySelectorAll('.bg-blur');
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        
        blurs.forEach((blur, index) => {
            const speed = (index + 1) * 1.5;
            blur.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
        });
    });

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -30px 0px',
        threshold: 0.1
    };

    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in-element');

    animatedElements.forEach((el, index) => {
        el.style.transitionDelay = `${index * 0.06}s`;
        observer.observe(el);
    });

    // ===== ПЛАВНОЕ ПОЯВЛЕНИЕ =====
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.4s ease-in-out';
    window.addEventListener('load', function() {
        document.body.style.opacity = '1';
    });

    // ===== RIPPLE ЭФФЕКТ =====
    document.addEventListener('click', function(e) {
        const btn = e.target.closest('.btn-solid-green, .login-btn');
        if (!btn) return;
        
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
        
        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });

});