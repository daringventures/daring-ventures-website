import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initPortfolio() {
  const items = document.querySelectorAll('.portfolio-item');

  if (!items.length) return;

  // Aggressive staggered entrance for each portfolio item
  items.forEach((item, index) => {
    const name = item.querySelector('.portfolio-item__name');
    const desc = item.querySelector('.portfolio-item__desc');

    // Main item entrance - slides in from left with rotation
    gsap.to(item, {
      opacity: 1,
      x: 0,
      rotation: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: item,
        start: 'top 85%',
        end: 'top 50%',
        toggleActions: 'play none none reverse'
      }
    });

    // Name gets extra punch - scale up slightly
    if (name) {
      gsap.from(name, {
        scale: 0.9,
        duration: 0.8,
        delay: 0.1,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: item,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      });
    }

    // Description fades in after
    if (desc) {
      gsap.from(desc, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        delay: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      });
    }
  });

  // Magnetic hover effect on portfolio names
  const portfolioLinks = document.querySelectorAll('.portfolio-item__name a');

  portfolioLinks.forEach(link => {
    link.addEventListener('mousemove', (e) => {
      const rect = link.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      gsap.to(link, {
        x: x * 0.3,
        y: y * 0.3,
        duration: 0.3,
        ease: 'power2.out'
      });
    });

    link.addEventListener('mouseleave', () => {
      gsap.to(link, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.5)'
      });
    });
  });
}
