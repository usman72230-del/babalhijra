document.addEventListener('DOMContentLoaded', () => {

    /* ==================================
       CUSTOM CURSOR
       ================================== */
    const cursorDot = document.querySelector('[data-cursor-dot]');
    const cursorOutline = document.querySelector('[data-cursor-outline]');
    const hoverTargets = document.querySelectorAll('.hover-target, a, button');

    // Mouse follow logic
    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        // Instant follow for dot
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Slight delay/smooth follow for outline using animate
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // Hover effect logic
    hoverTargets.forEach(target => {
        target.addEventListener('mouseenter', () => {
            document.body.classList.add('cursor-hover');
        });
        target.addEventListener('mouseleave', () => {
            document.body.classList.remove('cursor-hover');
        });
    });

    /* ==================================
       HEADER SCROLL EFFECT
       ================================== */
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* ==================================
       INITIAL HERO ANIMATIONS
       ================================== */
    // Trigger hero animations shortly after load
    setTimeout(() => {
        const fadeUpElements = document.querySelectorAll('.hero .fade-up');
        fadeUpElements.forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('active');
            }, index * 200); // Staggered delay
        });
    }, 100);

    /* ==================================
       SCROLL REVEAL ANIMATIONS (Intersection Observer)
       ================================== */
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Reveal only once
                
                // If it's the stats section, trigger counter animation
                if (entry.target.classList.contains('banner-content')) {
                    animateCounters();
                }
            }
        });
    }, {
        root: null,
        threshold: 0.15, // Trigger when 15% visible
        rootMargin: "0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    /* ==================================
       NUMBER COUNTER ANIMATION
       ================================== */
    let countersAnimated = false;
    
    function animateCounters() {
        if (countersAnimated) return;
        countersAnimated = true;
        
        const counters = document.querySelectorAll('.counter');
        
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // roughly 60fps
            
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                
                if (current < target) {
                    counter.innerText = Math.ceil(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target;
                    // Format large numbers
                    if(target >= 1000) {
                        counter.innerText = (target / 1000).toFixed(0) + 'K';
                    }
                }
            };
            
            updateCounter();
        });
    }

    /* ==================================
       GLASS CARD HOVER LIGHT EFFECT 
       (Dynamically moves gradient based on mouse position within card)
       ================================== */
    const cards = document.querySelectorAll('.glass-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
});
