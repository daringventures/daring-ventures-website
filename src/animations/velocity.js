import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initVelocity() {
  let lastScrollY = window.scrollY;
  let velocity = 0;
  let targetVelocity = 0;

  // Elements that react to scroll velocity
  const portfolioItems = document.querySelectorAll('.portfolio-item');
  const thesisStatements = document.querySelectorAll('.thesis-statement');
  const header = document.querySelector('.header');

  // Track scroll velocity
  function updateVelocity() {
    const currentScrollY = window.scrollY;
    targetVelocity = Math.abs(currentScrollY - lastScrollY);
    lastScrollY = currentScrollY;
  }

  // Smooth velocity for less jitter
  function smoothVelocity() {
    velocity += (targetVelocity - velocity) * 0.1;
    targetVelocity *= 0.95; // Decay when not scrolling

    // Clamp velocity
    const clampedVelocity = Math.min(velocity, 50);
    const normalizedVelocity = clampedVelocity / 50; // 0-1 range

    // Apply velocity-based transforms

    // Portfolio items skew based on scroll direction and speed
    portfolioItems.forEach(item => {
      const skewAmount = normalizedVelocity * 3; // Max 3deg skew
      const direction = window.scrollY > lastScrollY ? 1 : -1;
      item.style.transform = `skewY(${skewAmount * direction}deg)`;
    });

    // Thesis statements compress vertically when scrolling fast
    thesisStatements.forEach(statement => {
      const scaleY = 1 - (normalizedVelocity * 0.05); // Max 5% compression
      statement.style.transform = `scaleY(${scaleY})`;
    });

    // Header blur increases with velocity
    if (header && header.classList.contains('scrolled')) {
      const blurAmount = 8 + (normalizedVelocity * 12); // 8-20px blur
      header.style.backdropFilter = `blur(${blurAmount}px)`;
      header.style.webkitBackdropFilter = `blur(${blurAmount}px)`;
    }

    requestAnimationFrame(smoothVelocity);
  }

  // Listen for scroll
  window.addEventListener('scroll', updateVelocity, { passive: true });

  // Start the velocity tracking loop
  smoothVelocity();

  // Parallax depth on scroll for certain elements
  const heroContainer = document.querySelector('.hero__headline-container');
  const sectionHeaders = document.querySelectorAll('.section-header');

  // Hero parallax - moves slower than scroll
  if (heroContainer) {
    gsap.to(heroContainer, {
      yPercent: 30,
      ease: 'none',
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.5
      }
    });
  }

  // Section headers move faster (creates depth)
  sectionHeaders.forEach(header => {
    gsap.to(header, {
      yPercent: -20,
      ease: 'none',
      scrollTrigger: {
        trigger: header,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.3
      }
    });
  });
}
