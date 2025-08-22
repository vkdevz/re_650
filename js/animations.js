// GSAP Registration
gsap.registerPlugin(ScrollTrigger);

class AnimationEngine {
  constructor() {
    this.init();
  }

  init() {
    this.setupScrollTriggers();
    this.setupHoverEffects();
    this.setup3DEffects();
    this.setupParallax();
    this.setupCounters();
  }

  setupScrollTriggers() {
    // Hero Section Animations
    gsap.timeline()
      .from('.title-line', {
        duration: 1.5,
        y: 100,
        rotationX: -90,
        transformOrigin: '50% bottom',
        opacity: 0,
        stagger: 0.3,
        ease: "power3.out"
      })
      .from('.hero-subtitle', {
        duration: 1,
        y: 30,
        opacity: 0,
        ease: "power2.out"
      }, "-=0.5")
      .from('.scroll-indicator', {
        duration: 1,
        y: 20,
        opacity: 0,
        ease: "power2.out"
      }, "-=0.5");

    // Intro Section
    ScrollTrigger.create({
      trigger: '.intro-section',
      start: 'top 80%',
      animation: gsap.timeline()
        .from('.intro-badge', {
          duration: 0.8,
          y: 50,
          opacity: 0,
          ease: "back.out(1.7)"
        })
        .from('.intro-title', {
          duration: 1.2,
          y: 30,
          opacity: 0,
          ease: "power3.out"
        }, "-=0.4")
        .from('.intro-description', {
          duration: 1,
          y: 30,
          opacity: 0,
          ease: "power2.out"
        }, "-=0.6")
        .from('.floating-logo', {
          duration: 1.5,
          scale: 0,
          rotation: 180,
          opacity: 0,
          ease: "elastic.out(1, 0.5)"
        }, "-=0.5")
    });

    // Showcase Section
    ScrollTrigger.create({
      trigger: '.showcase-section',
      start: 'top 70%',
      animation: gsap.timeline()
        .from('#main-product-image', {
          duration: 1.5,
          scale: 0.8,
          rotationY: 45,
          opacity: 0,
          ease: "power3.out"
        })
        .from('.hotspot', {
          duration: 0.8,
          scale: 0,
          opacity: 0,
          stagger: 0.2,
          ease: "back.out(1.7)"
        }, "-=0.8")
        .from('.zoom-controls', {
          duration: 0.6,
          x: 50,
          opacity: 0,
          ease: "power2.out"
        }, "-=0.4")
    });

    // Features Section
    ScrollTrigger.create({
      trigger: '.features-section',
      start: 'top 70%',
      animation: gsap.from('.feature-card', {
        duration: 1,
        y: 80,
        rotationX: -15,
        opacity: 0,
        stagger: 0.2,
        ease: "power3.out"
      })
    });

    // Specifications Section
    ScrollTrigger.create({
      trigger: '.specs-section',
      start: 'top 70%',
      animation: gsap.timeline()
        .from('.accordion-item', {
          duration: 0.8,
          x: -50,
          opacity: 0,
          stagger: 0.1,
          ease: "power2.out"
        })
        .from('.specs-visualization', {
          duration: 1.2,
          scale: 0.8,
          rotationY: 30,
          opacity: 0,
          ease: "power3.out"
        }, "-=0.4")
    });

    // Gallery Section
    ScrollTrigger.create({
      trigger: '.gallery-section',
      start: 'top 70%',
      animation: gsap.from('.gallery-carousel', {
        duration: 1.2,
        scale: 0.9,
        y: 50,
        opacity: 0,
        ease: "power3.out"
      })
    });

    // CTA Section
    ScrollTrigger.create({
      trigger: '.cta-section',
      start: 'top 80%',
      animation: gsap.timeline()
        .from('.cta-title', {
          duration: 1,
          y: 30,
          opacity: 0,
          ease: "power2.out"
        })
        .from('.cta-description', {
          duration: 0.8,
          y: 20,
          opacity: 0,
          ease: "power2.out"
        }, "-=0.5")
        .from('.cta-btn', {
          duration: 0.6,
          scale: 0.8,
          opacity: 0,
          stagger: 0.1,
          ease: "back.out(1.7)"
        }, "-=0.3")
        .from('.proof-item', {
          duration: 0.8,
          y: 30,
          opacity: 0,
          stagger: 0.1,
          ease: "power2.out"
        }, "-=0.2")
    });
  }

  setupHoverEffects() {
    // Feature Cards 3D Hover
    document.querySelectorAll('.feature-card').forEach(card => {
      card.addEventListener('mouseenter', (e) => {
        if (!performanceConfig.reducedMotion) {
          gsap.to(card, {
            duration: 0.3,
            rotationX: -5,
            rotationY: 5,
            z: 20,
            ease: "power2.out"
          });
        }
      });

      card.addEventListener('mouseleave', (e) => {
        gsap.to(card, {
          duration: 0.3,
          rotationX: 0,
          rotationY: 0,
          z: 0,
          ease: "power2.out"
        });
      });

      // Mouse move effect
      card.addEventListener('mousemove', (e) => {
        if (!performanceConfig.reducedMotion) {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          const rotateX = (y - centerY) / centerY * -10;
          const rotateY = (x - centerX) / centerX * 10;

          gsap.to(card, {
            duration: 0.1,
            rotationX: rotateX,
            rotationY: rotateY,
            ease: "power1.out"
          });
        }
      });
    });

    // CTA Button Effects
    document.querySelectorAll('.cta-btn').forEach(btn => {
      btn.addEventListener('mouseenter', () => {
        gsap.to(btn, {
          duration: 0.3,
          scale: 1.05,
          y: -3,
          ease: "power2.out"
        });
      });

      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
          duration: 0.3,
          scale: 1,
          y: 0,
          ease: "power2.out"
        });
      });
    });

    // Hotspot Hover Effects
    document.querySelectorAll('.hotspot').forEach(hotspot => {
      hotspot.addEventListener('mouseenter', () => {
        gsap.to(hotspot.querySelector('.hotspot-dot'), {
          duration: 0.3,
          scale: 1.5,
          ease: "back.out(1.7)"
        });
      });

      hotspot.addEventListener('mouseleave', () => {
        gsap.to(hotspot.querySelector('.hotspot-dot'), {
          duration: 0.3,
          scale: 1,
          ease: "power2.out"
        });
      });
    });
  }

  setup3DEffects() {
    // Product Image 3D Transform
    const productImage = document.getElementById('main-product-image');
    if (productImage && !performanceConfig.reducedMotion) {
      ScrollTrigger.create({
        trigger: '.showcase-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
        animation: gsap.to(productImage, {
          rotationY: 15,
          rotationX: 5,
          ease: "none"
        })
      });
    }

    // Navbar 3D Effect
    const navbar = document.querySelector('.navbar');
    if (navbar && !performanceConfig.isMobile) {
      window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.1;
        
        gsap.to(navbar, {
          duration: 0.1,
          transform: `translate3d(0, ${rate}px, 0)`,
          ease: "none"
        });
      });
    }
  }

  setupParallax() {
    if (performanceConfig.reducedMotion) return;

    // Background grid parallax
    ScrollTrigger.create({
      trigger: 'body',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      animation: gsap.to('.grid-overlay', {
        y: '20%',
        ease: "none"
      })
    });

    // Floating particles parallax
    document.querySelectorAll('.floating-particles::before, .floating-particles::after').forEach((particle, index) => {
      ScrollTrigger.create({
        trigger: '.hero-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
        animation: gsap.to(particle, {
          y: index % 2 === 0 ? '50%' : '-50%',
          rotation: 180,
          ease: "none"
        })
      });
    });
  }

  setupCounters() {
    // Animated counters for social proof
    ScrollTrigger.create({
      trigger: '.social-proof',
      start: 'top 80%',
      onEnter: () => {
        document.querySelectorAll('.proof-number').forEach(counter => {
          const target = parseInt(counter.dataset.target);
          const duration = 2;
          
          gsap.to({ value: 0 }, {
            duration: duration,
            value: target,
            ease: "power2.out",
            onUpdate: function() {
              const currentValue = Math.round(this.targets()[0].value);
              if (target > 1000) {
                counter.textContent = (currentValue / 1000).toFixed(0) + 'K+';
              } else {
                counter.textContent = currentValue + (counter.dataset.target === '98' ? '%' : '+');
              }
            }
          });
        });
      }
    });
  }

  // Chart animations
  animateCharts() {
    document.querySelectorAll('.chart-fill').forEach(fill => {
      const percentage = fill.dataset.percentage;
      ScrollTrigger.create({
        trigger: fill,
        start: 'top 80%',
        animation: gsap.to(fill, {
          duration: 1.5,
          width: percentage + '%',
          ease: "power2.out"
        })
      });
    });
  }

  // Loading screen animation
  hideLoadingScreen() {
    return new Promise((resolve) => {
      gsap.to('.loading-screen', {
        duration: 0.5,
        opacity: 0,
        ease: "power2.out",
        onComplete: () => {
          document.querySelector('.loading-screen').classList.add('hidden');
          resolve();
        }
      });
    });
  }

  // Smooth scroll to section
  scrollToSection(targetId) {
    const target = document.getElementById(targetId);
    if (target) {
      gsap.to(window, {
        duration: 1.2,
        scrollTo: { y: target, offsetY: 80 },
        ease: "power2.inOut"
      });
    }
  }

  // Modal animations
  showModal(modal) {
    gsap.set(modal, { display: 'flex' });
    gsap.timeline()
      .from(modal, {
        duration: 0.3,
        opacity: 0,
        ease: "power2.out"
      })
      .from(modal.querySelector('.modal-content'), {
        duration: 0.4,
        scale: 0.8,
        y: 50,
        ease: "back.out(1.7)"
      }, "-=0.2");
  }

  hideModal(modal) {
    gsap.timeline()
      .to(modal.querySelector('.modal-content'), {
        duration: 0.3,
        scale: 0.8,
        y: 50,
        ease: "power2.in"
      })
      .to(modal, {
        duration: 0.2,
        opacity: 0,
        ease: "power2.in",
        onComplete: () => {
          modal.style.display = 'none';
        }
      }, "-=0.1");
  }
}

// Initialize animations when DOM is loaded
let animationEngine;
document.addEventListener('DOMContentLoaded', () => {
  animationEngine = new AnimationEngine();
});
