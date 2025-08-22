// ===== MAIN APPLICATION CLASS =====
class ContinentalGT650Showcase {
  constructor() {
    this.isInitialized = false;
    this.currentZoom = 1;
    this.activeTab = 'overview';
    this.activeSpecTab = 'engine';
    this.scrollProgress = 0;
    this.init();
  }

  // ===== INITIALIZATION =====
  async init() {
    try {
      // Initialize core functionality first
      this.setupEventListeners();
      this.setupNavigation();
      this.setupScrollProgress();
      this.setupModals();
      this.setupTabs();
      this.setupHotspots();
      this.setupImageControls();
      this.setupForms();
      this.setupMobileMenu();
      
      // Initialize animations if GSAP is available
      if (typeof gsap !== 'undefined') {
        this.initializeAnimations();
      } else {
        console.log('GSAP not available, using fallback animations');
        this.initializeFallbackAnimations();
      }
      
      // Hide loading screen
      this.hideLoadingScreen();
      
      this.isInitialized = true;
      console.log('Continental GT 650 Showcase initialized successfully');
      
    } catch (error) {
      console.error('Initialization error:', error);
      this.fallbackInit();
    }
  }

  // ===== LOADING SCREEN =====
  hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
      setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
          loadingScreen.style.display = 'none';
        }, 500);
      }, 1000);
    }
  }

  // ===== EVENT LISTENERS =====
  setupEventListeners() {
    // Window events
    window.addEventListener('scroll', this.handleScroll.bind(this), { passive: true });
    window.addEventListener('resize', this.handleResize.bind(this));
    window.addEventListener('load', this.handleWindowLoad.bind(this));
    
    // Intersection Observer for animations
    this.setupIntersectionObserver();
    
    // Keyboard navigation
    document.addEventListener('keydown', this.handleKeydown.bind(this));
  }

  handleScroll() {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    this.scrollProgress = (scrollTop / docHeight) * 100;
    
    // Update progress bar
    this.updateScrollProgress();
    
    // Update navbar
    this.updateNavbar(scrollTop);
    
    // Parallax effects
    this.updateParallax(scrollTop);
    
    // Update active nav link
    this.updateActiveNavLink();
  }

  handleResize() {
    // Update any size-dependent calculations
    this.updateLayout();
  }

  handleWindowLoad() {
    // Additional setup after all resources are loaded
    this.optimizeImages();
  }

  handleKeydown(e) {
    // ESC key closes modals
    if (e.key === 'Escape') {
      this.closeAllModals();
    }
    
    // Space bar pauses/resumes animations
    if (e.key === ' ' && e.target === document.body) {
      e.preventDefault();
      this.toggleAnimations();
    }
  }

  // ===== SCROLL PROGRESS =====
  updateScrollProgress() {
    const progressFill = document.querySelector('.progress-fill');
    if (progressFill) {
      progressFill.style.width = `${this.scrollProgress}%`;
    }
  }

  // ===== NAVIGATION =====
  setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        
        if (href.startsWith('#')) {
          e.preventDefault();
          const targetId = href.substring(1);
          this.scrollToSection(targetId);
          
          // Update active link
          navLinks.forEach(l => l.classList.remove('active'));
          link.classList.add('active');
          
          // Close mobile menu
          this.closeMobileMenu();
        }
      });
    });

    // Hero CTA buttons
    const heroCTA = document.getElementById('hero-cta');
    const heroSpecs = document.getElementById('hero-specs');
    
    if (heroCTA) {
      heroCTA.addEventListener('click', () => {
        this.scrollToSection('showcase');
      });
    }
    
    if (heroSpecs) {
      heroSpecs.addEventListener('click', () => {
        this.scrollToSection('specs');
      });
    }
  }

  updateNavbar(scrollTop) {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      if (scrollTop > 100) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  }

  updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  scrollToSection(targetId) {
    const target = document.getElementById(targetId);
    if (target) {
      const navbarHeight = document.querySelector('.navbar').offsetHeight;
      const targetPosition = target.offsetTop - navbarHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  }

  // ===== MOBILE MENU =====
  setupMobileMenu() {
    const hamburger = document.getElementById('nav-hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburger && navMenu) {
      hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.classList.toggle('menu-open');
      });
      
      // Close menu when clicking on a link
      const navLinks = navMenu.querySelectorAll('.nav-link');
      navLinks.forEach(link => {
        link.addEventListener('click', () => {
          this.closeMobileMenu();
        });
      });
      
      // Close menu when clicking outside
      document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
          this.closeMobileMenu();
        }
      });
    }
  }

  closeMobileMenu() {
    const hamburger = document.getElementById('nav-hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburger && navMenu) {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.classList.remove('menu-open');
    }
  }

  // ===== TABS FUNCTIONALITY =====
  setupTabs() {
    // Showcase tabs
    const showcaseTabs = document.querySelectorAll('.tab-btn');
    showcaseTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const tabName = tab.dataset.tab;
        this.switchShowcaseTab(tabName);
      });
    });

    // Specs tabs
    const specsTabs = document.querySelectorAll('.specs-tab');
    specsTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const tabName = tab.dataset.specs;
        this.switchSpecsTab(tabName);
      });
    });
  }

  switchShowcaseTab(tabName) {
    // Update active tab button
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

    // Update active panel
    document.querySelectorAll('.tab-panel').forEach(panel => {
      panel.classList.remove('active');
    });
    document.getElementById(`${tabName}-panel`).classList.add('active');

    this.activeTab = tabName;
  }

  switchSpecsTab(tabName) {
    // Update active tab button
    document.querySelectorAll('.specs-tab').forEach(btn => {
      btn.classList.remove('active');
    });
    document.querySelector(`[data-specs="${tabName}"]`).classList.add('active');

    // Update active panel
    document.querySelectorAll('.specs-panel').forEach(panel => {
      panel.classList.remove('active');
    });
    document.getElementById(`${tabName}-specs`).classList.add('active');

    this.activeSpecTab = tabName;
  }

  // ===== HOTSPOTS =====
  setupHotspots() {
    const hotspots = document.querySelectorAll('.hotspot');
    
    hotspots.forEach(hotspot => {
      hotspot.addEventListener('mouseenter', () => {
        hotspot.classList.add('active');
      });
      
      hotspot.addEventListener('mouseleave', () => {
        hotspot.classList.remove('active');
      });
      
      hotspot.addEventListener('click', (e) => {
        e.stopPropagation();
        this.showHotspotInfo(hotspot);
      });
    });

    // Close hotspot info when clicking elsewhere
    document.addEventListener('click', () => {
      this.hideAllHotspots();
    });
  }

  showHotspotInfo(hotspot) {
    // Hide all other hotspots
    this.hideAllHotspots();
    
    // Show clicked hotspot
    hotspot.classList.add('active');
    
    // You can add more interactive behavior here
    const hotspotType = hotspot.dataset.hotspot;
    this.trackHotspotInteraction(hotspotType);
  }

  hideAllHotspots() {
    document.querySelectorAll('.hotspot').forEach(hotspot => {
      hotspot.classList.remove('active');
    });
  }

  trackHotspotInteraction(type) {
    // Analytics tracking
    console.log(`Hotspot interaction: ${type}`);
  }

  // ===== IMAGE CONTROLS =====
  setupImageControls() {
    const zoomIn = document.getElementById('zoom-in');
    const zoomOut = document.getElementById('zoom-out');
    const resetView = document.getElementById('reset-view');
    const showcaseImage = document.getElementById('showcase-image');

    if (zoomIn && zoomOut && resetView && showcaseImage) {
      zoomIn.addEventListener('click', () => {
        this.zoomImage(1.2);
      });

      zoomOut.addEventListener('click', () => {
        this.zoomImage(0.8);
      });

      resetView.addEventListener('click', () => {
        this.resetImage();
      });

      // Mouse wheel zoom
      showcaseImage.addEventListener('wheel', (e) => {
        e.preventDefault();
        const delta = e.deltaY > 0 ? 0.9 : 1.1;
        this.zoomImage(delta);
      });

      // Touch gestures for mobile
      this.setupTouchGestures(showcaseImage);
    }
  }

  zoomImage(factor) {
    this.currentZoom = Math.max(0.5, Math.min(3, this.currentZoom * factor));
    const showcaseImage = document.getElementById('showcase-image');
    
    if (showcaseImage) {
      showcaseImage.style.transform = `scale(${this.currentZoom})`;
      showcaseImage.style.transition = 'transform 0.3s ease';
    }
  }

  resetImage() {
    this.currentZoom = 1;
    const showcaseImage = document.getElementById('showcase-image');
    
    if (showcaseImage) {
      showcaseImage.style.transform = 'scale(1)';
      showcaseImage.style.transition = 'transform 0.3s ease';
    }
  }

  setupTouchGestures(element) {
    let initialDistance = 0;
    let initialScale = 1;

    element.addEventListener('touchstart', (e) => {
      if (e.touches.length === 2) {
        initialDistance = this.getTouchDistance(e.touches[0], e.touches[1]);
        initialScale = this.currentZoom;
      }
    });

    element.addEventListener('touchmove', (e) => {
      if (e.touches.length === 2) {
        e.preventDefault();
        const currentDistance = this.getTouchDistance(e.touches[0], e.touches[1]);
        const scale = (currentDistance / initialDistance) * initialScale;
        this.currentZoom = Math.max(0.5, Math.min(3, scale));
        element.style.transform = `scale(${this.currentZoom})`;
      }
    });
  }

  getTouchDistance(touch1, touch2) {
    const dx = touch1.clientX - touch2.clientX;
    const dy = touch1.clientY - touch2.clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }

  // ===== MODALS =====
  setupModals() {
    const bookTestRide = document.getElementById('book-test-ride');
    const downloadBrochure = document.getElementById('download-brochure');
    const contactModal = document.getElementById('contact-modal');
    const modalClose = document.querySelector('.modal-close');
    const modalBackdrop = document.querySelector('.modal-backdrop');

    if (bookTestRide) {
      bookTestRide.addEventListener('click', () => {
        this.showModal(contactModal);
      });
    }

    if (downloadBrochure) {
      downloadBrochure.addEventListener('click', () => {
        this.downloadBrochure();
      });
    }

    if (modalClose) {
      modalClose.addEventListener('click', () => {
        this.hideModal(contactModal);
      });
    }

    if (modalBackdrop) {
      modalBackdrop.addEventListener('click', () => {
        this.hideModal(contactModal);
      });
    }
  }

  showModal(modal) {
    if (modal) {
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
      
      // Animate in
      setTimeout(() => {
        modal.classList.add('active');
      }, 10);
    }
  }

  hideModal(modal) {
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
      
      setTimeout(() => {
        modal.style.display = 'none';
      }, 300);
    }
  }

  closeAllModals() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
      this.hideModal(modal);
    });
  }

  downloadBrochure() {
    // Create download data
    const brochureData = {
      product: "Continental GT 650",
      brand: "Royal Enfield",
      engine: "649cc Parallel Twin",
      power: "47 bhp @ 7250 rpm",
      torque: "52 Nm @ 5250 rpm",
      weight: "198 kg",
      fuelTank: "12.5 Liters",
      downloadDate: new Date().toISOString()
    };

    // Create and trigger download
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(brochureData, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "continental-gt-650-brochure.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();

    this.showNotification('Brochure downloaded successfully!', 'success');
  }

  // ===== FORMS =====
  setupForms() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
      contactForm.addEventListener('submit', this.handleFormSubmit.bind(this));
      
      // Setup floating labels
      this.setupFloatingLabels(contactForm);
    }
  }

  setupFloatingLabels(form) {
    const formGroups = form.querySelectorAll('.form-group');
    
    formGroups.forEach(group => {
      const input = group.querySelector('input, select');
      const label = group.querySelector('label');

      if (input && label) {
        input.addEventListener('focus', () => {
          group.classList.add('focused');
        });

        input.addEventListener('blur', () => {
          if (!input.value) {
            group.classList.remove('focused');
          }
        });

        input.addEventListener('input', () => {
          if (input.value) {
            group.classList.add('focused');
          } else {
            group.classList.remove('focused');
          }
        });
      }
    });
  }

  async handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const submitBtn = form.querySelector('button[type="submit"]');
    const btnText = submitBtn.querySelector('span');
    
    // Show loading state
    submitBtn.disabled = true;
    submitBtn.classList.add('loading');
    const originalText = btnText.textContent;
    btnText.textContent = 'Submitting...';

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Success
      this.showNotification('Test ride booked successfully! We will contact you soon.', 'success');
      form.reset();
      this.hideModal(document.getElementById('contact-modal'));
      
    } catch (error) {
      // Error
      this.showNotification('Something went wrong. Please try again.', 'error');
      console.error('Form submission error:', error);
    } finally {
      // Reset button
      submitBtn.disabled = false;
      submitBtn.classList.remove('loading');
      btnText.textContent = originalText;
    }
  }

  // ===== NOTIFICATIONS =====
  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <div class="notification-content">
        <span class="notification-message">${message}</span>
        <button class="notification-close">&times;</button>
      </div>
    `;
    
    // Styles
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 8px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.1);
      z-index: 3000;
      max-width: 350px;
      opacity: 0;
      transform: translateX(100%);
      transition: all 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    requestAnimationFrame(() => {
      notification.style.opacity = '1';
      notification.style.transform = 'translateX(0)';
    });
    
    // Close button
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
      this.hideNotification(notification);
    });
    
    // Auto close
    setTimeout(() => {
      this.hideNotification(notification);
    }, 5000);
  }

  hideNotification(notification) {
    if (notification && notification.parentNode) {
      notification.style.opacity = '0';
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        notification.remove();
      }, 300);
    }
  }

  // ===== PARALLAX EFFECTS =====
  updateParallax(scrollTop) {
    const heroImage = document.getElementById('hero-image');
    const showcaseImage = document.getElementById('showcase-image');
    
    // Hero image parallax
    if (heroImage && scrollTop < window.innerHeight) {
      const parallaxSpeed = 0.5;
      heroImage.style.transform = `translateY(${scrollTop * parallaxSpeed}px) scale(${1 + scrollTop * 0.0001})`;
    }
    
    // Showcase image rotation
    if (showcaseImage) {
      const showcaseSection = document.querySelector('.showcase-section');
      const rect = showcaseSection.getBoundingClientRect();
      
      if (rect.top <= window.innerHeight && rect.bottom >= 0) {
        const scrollPercent = Math.max(0, Math.min(1, -rect.top / rect.height));
        const rotationY = scrollPercent * 10;
        showcaseImage.style.transform = `scale(${this.currentZoom}) rotateY(${rotationY}deg)`;
      }
    }
  }

  // ===== INTERSECTION OBSERVER =====
  setupIntersectionObserver() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          
          // Trigger specific animations
          this.triggerSectionAnimation(entry.target);
        }
      });
    }, observerOptions);

    // Observe sections and key elements
    document.querySelectorAll('section, .feature-card, .gallery-item').forEach(el => {
      observer.observe(el);
    });
  }

  triggerSectionAnimation(element) {
    const sectionId = element.id;
    
    switch (sectionId) {
      case 'features':
        this.animateFeatureCards();
        break;
      case 'specs':
        this.animateSpecs();
        break;
      case 'gallery':
        this.animateGallery();
        break;
    }
  }

  // ===== ANIMATIONS =====
  initializeAnimations() {
    if (typeof gsap === 'undefined') return;

    // Register ScrollTrigger if available
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
      this.setupScrollTriggerAnimations();
    }

    // Hero animations
    this.animateHero();
    
    // Continuous animations
    this.startContinuousAnimations();
  }

  initializeFallbackAnimations() {
    // CSS-only animations for when GSAP is not available
    document.body.classList.add('fallback-animations');
    
    // Simple fade-in animations
    const animateElements = document.querySelectorAll('.feature-card, .gallery-item, .spec-item');
    animateElements.forEach((el, index) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      el.style.transitionDelay = `${index * 0.1}s`;
      
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 500 + index * 100);
    });
  }

  animateHero() {
    if (typeof gsap === 'undefined') return;

    const tl = gsap.timeline();
    
    tl.from('.hero-badge', {
      duration: 0.8,
      y: 30,
      opacity: 0,
      ease: 'power2.out'
    })
    .from('.title-word', {
      duration: 1,
      y: 50,
      opacity: 0,
      stagger: 0.2,
      ease: 'power3.out'
    }, '-=0.4')
    .from('.hero-subtitle', {
      duration: 0.8,
      y: 20,
      opacity: 0,
      ease: 'power2.out'
    }, '-=0.6')
    .from('.hero-description', {
      duration: 0.8,
      y: 20,
      opacity: 0,
      ease: 'power2.out'
    }, '-=0.4')
    .from('.hero-actions .btn', {
      duration: 0.6,
      y: 20,
      opacity: 0,
      stagger: 0.1,
      ease: 'back.out(1.7)'
    }, '-=0.4')
    .from('.stat', {
      duration: 0.6,
      y: 20,
      opacity: 0,
      stagger: 0.1,
      ease: 'power2.out'
    }, '-=0.3')
    .from('.hero-image', {
      duration: 1.2,
      scale: 0.8,
      opacity: 0,
      ease: 'power3.out'
    }, '-=1');
  }

  setupScrollTriggerAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    // Feature cards animation
    gsap.from('.feature-card', {
      scrollTrigger: {
        trigger: '.features-section',
        start: 'top 80%'
      },
      duration: 0.8,
      y: 50,
      opacity: 0,
      stagger: 0.2,
      ease: 'power2.out'
    });

    // Gallery items animation
    gsap.from('.gallery-item', {
      scrollTrigger: {
        trigger: '.gallery-section',
        start: 'top 80%'
      },
      duration: 1,
      scale: 0.8,
      opacity: 0,
      stagger: 0.15,
      ease: 'power3.out'
    });

    // Specs animation
    gsap.from('.spec-item', {
      scrollTrigger: {
        trigger: '.specs-section',
        start: 'top 80%'
      },
      duration: 0.6,
      x: -30,
      opacity: 0,
      stagger: 0.1,
      ease: 'power2.out'
    });
  }

  animateFeatureCards() {
    const cards = document.querySelectorAll('.feature-card');
    cards.forEach((card, index) => {
      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, index * 100);
    });
  }

  animateSpecs() {
    const specs = document.querySelectorAll('.spec-item');
    specs.forEach((spec, index) => {
      setTimeout(() => {
        spec.style.opacity = '1';
        spec.style.transform = 'translateX(0)';
      }, index * 50);
    });
  }

  animateGallery() {
    const items = document.querySelectorAll('.gallery-item');
    items.forEach((item, index) => {
      setTimeout(() => {
        item.style.opacity = '1';
        item.style.transform = 'scale(1)';
      }, index * 150);
    });
  }

  startContinuousAnimations() {
    if (typeof gsap === 'undefined') return;

    // Floating elements
    gsap.to('.float-element', {
      duration: 4,
      y: '+=20',
      ease: 'power1.inOut',
      yoyo: true,
      repeat: -1,
      stagger: 0.5
    });

    // Hotspot pulse
    gsap.to('.hotspot-pulse', {
      duration: 2,
      scale: 2,
      opacity: 0,
      ease: 'power2.out',
      repeat: -1,
      stagger: 0.3
    });

    // Background glow pulse
    gsap.to('.image-bg-glow, .showcase-background-glow', {
      duration: 3,
      scale: 1.1,
      opacity: 0.5,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1
    });
  }

  toggleAnimations() {
    if (typeof gsap !== 'undefined') {
      if (gsap.globalTimeline.paused()) {
        gsap.globalTimeline.resume();
        console.log('Animations resumed');
      } else {
        gsap.globalTimeline.pause();
        console.log('Animations paused');
      }
    }
  }

  // ===== UTILITY METHODS =====
  updateLayout() {
    // Handle responsive updates
    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.refresh();
    }
  }

  optimizeImages() {
    // Lazy load images and optimize performance
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
          }
        });
      });

      images.forEach(img => imageObserver.observe(img));
    } else {
      // Fallback for older browsers
      images.forEach(img => {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
      });
    }
  }

  // ===== FALLBACK INITIALIZATION =====
  fallbackInit() {
    console.log('Running in fallback mode');
    
    // Basic functionality without external libraries
    this.setupEventListeners();
    this.setupNavigation();
    this.setupTabs();
    this.setupModals();
    this.setupForms();
    this.setupMobileMenu();
    
    // Hide loading screen
    this.hideLoadingScreen();
    
    // Simple animations
    this.initializeFallbackAnimations();
    
    console.log('Fallback initialization complete');
  }

  // ===== CLEANUP =====
  destroy() {
    // Remove event listeners
    window.removeEventListener('scroll', this.handleScroll);
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('load', this.handleWindowLoad);
    document.removeEventListener('keydown', this.handleKeydown);
    
    // Kill GSAP animations
    if (typeof gsap !== 'undefined') {
      gsap.killTweensOf('*');
    }
    
    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.killAll();
    }
    
    console.log('Continental GT 650 Showcase destroyed');
  }
}

// ===== PERFORMANCE MONITORING =====
class PerformanceMonitor {
  constructor() {
    this.fps = 0;
    this.lastTime = performance.now();
    this.frameCount = 0;
    this.monitoring = false;
  }

  start() {
    this.monitoring = true;
    this.monitor();
  }

  stop() {
    this.monitoring = false;
  }

  monitor() {
    if (!this.monitoring) return;

    const currentTime = performance.now();
    this.frameCount++;

    if (currentTime - this.lastTime >= 1000) {
      this.fps = Math.round((this.frameCount * 1000) / (currentTime - this.lastTime));
      
      // Adjust performance if FPS is low
      if (this.fps < 30) {
        this.optimizePerformance();
      }
      
      this.frameCount = 0;
      this.lastTime = currentTime;
    }

    requestAnimationFrame(() => this.monitor());
  }

  optimizePerformance() {
    console.log('Low FPS detected, optimizing performance...');
    
    // Reduce animation complexity
    document.body.classList.add('performance-mode');
    
    // Pause non-essential animations
    if (typeof gsap !== 'undefined') {
      gsap.to('.float-element, .hotspot-pulse', { duration: 0 });
    }
  }
}

// ===== INITIALIZATION =====
let showcase;
let performanceMonitor;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  showcase = new ContinentalGT650Showcase();
  
  // Start performance monitoring
  if ('performance' in window) {
    performanceMonitor = new PerformanceMonitor();
    performanceMonitor.start();
  }
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    // Pause animations when tab is not visible
    if (typeof gsap !== 'undefined') {
      gsap.globalTimeline.pause();
    }
    if (performanceMonitor) {
      performanceMonitor.stop();
    }
  } else {
    // Resume animations when tab becomes visible
    if (typeof gsap !== 'undefined') {
      gsap.globalTimeline.resume();
    }
    if (performanceMonitor) {
      performanceMonitor.start();
    }
  }
});

// Service Worker registration for PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('SW registered: ', registration);
      })
      .catch(registrationError => {
        console.log('SW registration failed: ', registrationError);
      });
  });
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ContinentalGT650Showcase, PerformanceMonitor };
}

// Global error handler
window.addEventListener('error', (e) => {
  console.error('Global error:', e.error);
  
  // Try to continue with fallback
  if (showcase && !showcase.isInitialized) {
    showcase.fallbackInit();
  }
});

// Unhandled promise rejection handler
window.addEventListener('unhandledrejection', (e) => {
  console.error('Unhandled promise rejection:', e.reason);
  e.preventDefault();
});

console.log('Continental GT 650 Showcase - JavaScript loaded successfully');
