// Wait for GSAP to load then initialize
document.addEventListener('DOMContentLoaded', function() {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');

    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', function() {
            nav.classList.toggle('active');
            const spans = mobileMenuBtn.querySelectorAll('span');
            spans.forEach((span, index) => {
                if (nav.classList.contains('active')) {
                    if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
                    else if (index === 1) span.style.opacity = '0';
                    else span.style.transform = 'rotate(-45deg) translate(5px, -5px)';
                } else {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                }
            });
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                if (nav && nav.classList.contains('active')) {
                    nav.classList.remove('active');
                    mobileMenuBtn.querySelectorAll('span').forEach(span => {
                        span.style.transform = 'none';
                        span.style.opacity = '1';
                    });
                }
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Header scroll effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
        header.style.boxShadow = window.scrollY > 100 ? '0 2px 10px rgba(0, 0, 0, 0.1)' : 'none';
    });

    // Split text into words for animation
    function splitTextIntoWords(element) {
        const text = element.textContent;
        const words = text.split(' ').filter(w => w.length > 0);
        element.innerHTML = '';
        words.forEach((word, i) => {
            const span = document.createElement('span');
            span.className = 'word';
            span.textContent = word;
            span.style.display = 'inline-block';
            span.style.marginRight = '0.3em';
            span.style.opacity = '0';
            span.style.transform = 'translateY(30px)';
            element.appendChild(span);
        });
        return element.querySelectorAll('.word');
    }

    // Hero title animation - word by word
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const words = splitTextIntoWords(heroTitle);
        gsap.to(words, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power3.out',
            delay: 0.3
        });
    }

    // Hero subtitle fade in
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        gsap.from(heroSubtitle, {
            opacity: 0,
            y: 20,
            duration: 0.8,
            delay: 1.2,
            ease: 'power3.out'
        });
    }

    // Section titles - word by word on scroll
    document.querySelectorAll('.section-title').forEach(title => {
        const words = splitTextIntoWords(title);
        gsap.to(words, {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.06,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: title,
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });
    });

    // Section subtitles fade in
    document.querySelectorAll('.section-subtitle').forEach(subtitle => {
        gsap.from(subtitle, {
            opacity: 0,
            y: 20,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: subtitle,
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });
    });

    // Characteristics grid - staggered fade in
    const characteristicItems = document.querySelectorAll('.characteristic-item');
    gsap.set(characteristicItems, { opacity: 0, y: 40 });
    ScrollTrigger.create({
        trigger: '.characteristics-grid',
        start: 'top 80%',
        onEnter: () => {
            gsap.to(characteristicItems, {
                opacity: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.1,
                ease: 'power3.out'
            });
        }
    });

    // Growth items - slide in from sides
    const growthItems = document.querySelectorAll('.growth-item');
    growthItems.forEach((item, i) => {
        gsap.from(item, {
            opacity: 0,
            x: i % 2 === 0 ? -50 : 50,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: item,
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });
    });

    // Quote section - word by word reveal
    const quoteText = document.querySelector('.quote-text');
    if (quoteText) {
        const words = splitTextIntoWords(quoteText);
        gsap.to(words, {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.03,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '.quote',
                start: 'top 60%',
                toggleActions: 'play none none none'
            }
        });
    }

    // Quote author fade in
    const quoteAuthor = document.querySelector('.quote-author');
    if (quoteAuthor) {
        gsap.from(quoteAuthor, {
            opacity: 0,
            y: 20,
            duration: 0.6,
            delay: 0.5,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.quote',
                start: 'top 60%',
                toggleActions: 'play none none none'
            }
        });
    }

    // Sector items - staggered scale in
    const sectorItems = document.querySelectorAll('.sector-item');
    gsap.set(sectorItems, { opacity: 0, scale: 0.9, y: 30 });
    ScrollTrigger.create({
        trigger: '.sectors-grid',
        start: 'top 80%',
        onEnter: () => {
            gsap.to(sectorItems, {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.12,
                ease: 'power3.out'
            });
        }
    });

    // Firm stats - count up animation
    const statValues = document.querySelectorAll('.stat-value');
    statValues.forEach(stat => {
        gsap.from(stat, {
            opacity: 0,
            y: 30,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: stat,
                start: 'top 85%',
                toggleActions: 'play none none none'
            }
        });
    });

    // Firm advantages - slide in
    const firmAdvantages = document.querySelector('.firm-advantages');
    if (firmAdvantages) {
        gsap.from(firmAdvantages, {
            opacity: 0,
            y: 40,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: firmAdvantages,
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });

        // Stagger list items
        const listItems = firmAdvantages.querySelectorAll('li');
        gsap.from(listItems, {
            opacity: 0,
            x: -20,
            duration: 0.5,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: firmAdvantages,
                start: 'top 75%',
                toggleActions: 'play none none none'
            }
        });
    }

    // Contact items - staggered fade
    const contactItems = document.querySelectorAll('.contact-item');
    gsap.from(contactItems, {
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.contact-info',
            start: 'top 80%',
            toggleActions: 'play none none none'
        }
    });

    // Footer fade in
    const footer = document.querySelector('.footer');
    if (footer) {
        gsap.from(footer.children, {
            opacity: 0,
            y: 20,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: footer,
                start: 'top 90%',
                toggleActions: 'play none none none'
            }
        });
    }
});
