import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initTeam() {
  const teamMembers = document.querySelectorAll('.team-member');

  if (!teamMembers.length) return;

  teamMembers.forEach((member, index) => {
    const photo = member.querySelector('.team-member__photo');
    const content = member.querySelector('.team-member__content');
    const isEven = index % 2 === 1;

    // Determine slide direction based on position
    const slideDirection = isEven ? 120 : -120;

    // Main member entrance - dramatic horizontal slide
    gsap.to(member, {
      opacity: 1,
      x: 0,
      duration: 1.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: member,
        start: 'top 80%',
        end: 'top 40%',
        toggleActions: 'play none none reverse'
      }
    });

    // Photo gets extra treatment - slight rotation and scale
    if (photo) {
      gsap.from(photo, {
        scale: 0.85,
        rotation: isEven ? 5 : -5,
        duration: 1.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: member,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      });

      // Color reveal on scroll into view
      ScrollTrigger.create({
        trigger: photo,
        start: 'top 60%',
        onEnter: () => photo.classList.add('reveal-color'),
        onLeaveBack: () => photo.classList.remove('reveal-color')
      });

      // Parallax on photo
      gsap.to(photo, {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: member,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    }

    // Content slides in with delay
    if (content) {
      gsap.from(content, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        delay: 0.3,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: member,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      });

      // Stagger the bio paragraphs
      const bios = content.querySelectorAll('.team-member__bio');
      if (bios.length) {
        gsap.from(bios, {
          opacity: 0,
          y: 20,
          stagger: 0.1,
          duration: 0.6,
          delay: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: member,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        });
      }
    }
  });

  // Hover effects for team member links
  const teamLinks = document.querySelectorAll('.team-member__link');

  teamLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
      gsap.to(link, {
        x: 8,
        duration: 0.3,
        ease: 'power2.out'
      });
    });

    link.addEventListener('mouseleave', () => {
      gsap.to(link, {
        x: 0,
        duration: 0.3,
        ease: 'power2.out'
      });
    });
  });
}

