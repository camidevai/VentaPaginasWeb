// ===== MAIN JAVASCRIPT =====
// Core functionality and initialization for CAMIDEVAI website

class CamiDevAI {
  constructor() {
    this.languageManager = null;
    this.isLoading = false;
    this.scrollPosition = 0;
    this.observers = new Map();

    this.init();
  }

  init() {
    // Wait for DOM to be fully loaded
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.initializeApp());
    } else {
      this.initializeApp();
    }
  }

  initializeApp() {
    // Initialize EmailJS
    this.initEmailJS();

    // Initialize language management
    this.languageManager = new LanguageManager();

    // Setup navigation
    this.setupNavigation();

    // Setup scroll animations
    this.setupScrollAnimations();

    // Setup statistics counter
    this.setupStatisticsCounter();

    // Setup contact form
    this.setupContactForm();

    // Setup smooth scrolling
    this.setupSmoothScrolling();

    // Setup loading states
    this.setupLoadingStates();

    // Setup responsive navigation
    this.setupResponsiveNavigation();

    // Setup hero background video (play once and freeze last frame)
    this.setupHeroVideo();

    // Initialize intersection observers
    this.setupIntersectionObservers();

    console.log('CAMIDEVAI website initialized successfully');
  }

  initEmailJS() {
    if (window.emailjs && window.CONFIG && window.CONFIG.emailJS) {
      emailjs.init(window.CONFIG.emailJS.publicKey);
    }
  }

  setupNavigation() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    // Add scroll effect to navbar
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY > 50;
      navbar.classList.toggle('scrolled', scrolled);
    });

    // Highlight active navigation link
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute('id');
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
    });
  }

  setupScrollAnimations() {
    // Fade in animation for elements
    const animateElements = document.querySelectorAll('.section-header, .about-content, .stat-item, .package-card, .contact-form');

    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const animationObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);

    animateElements.forEach(element => {
      element.style.opacity = '0';
      element.style.transform = 'translateY(30px)';
      element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
      animationObserver.observe(element);
    });

    this.observers.set('animation', animationObserver);
  }

  setupStatisticsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length === 0) return;

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => {
      counterObserver.observe(stat);
    });

    this.observers.set('counter', counterObserver);
  }

  animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const duration = window.CONFIG?.animations?.counterSpeed || 2000;
    const increment = target / (duration / 16); // 60fps
    let current = 0;

    const updateCounter = () => {
      current += increment;
      if (current < target) {
        element.textContent = Math.floor(current);
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target;
      }
    };

    updateCounter();
  }

  setupContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      await this.handleFormSubmission(contactForm);
    });

    // Add real-time validation
    const inputs = contactForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      input.addEventListener('blur', () => this.validateField(input));
      input.addEventListener('input', () => this.clearFieldError(input));
    });
  }

  async handleFormSubmission(form) {
    if (this.isLoading) return;

    this.showLoading(true);

    try {
      // Validate form
      if (!this.validateForm(form)) {
        this.showLoading(false);
        return;
      }

      // Prepare form data
      const formData = new FormData(form);
      const templateParams = {
        from_name: formData.get('from_name'),
        brand_name: formData.get('brand_name'),
        reply_to: formData.get('reply_to'),
        message: formData.get('message')
      };

      // Send email using EmailJS
      if (window.emailjs && window.CONFIG?.emailJS) {
        await emailjs.send(
          window.CONFIG.emailJS.serviceID,
          window.CONFIG.emailJS.templateID,
          templateParams
        );
      }

      // Show success message
      this.showMessage('success');
      form.reset();

    } catch (error) {
      console.error('Form submission error:', error);
      this.showMessage('error');
    } finally {
      this.showLoading(false);
    }
  }

  validateForm(form) {
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
      if (!this.validateField(field)) {
        isValid = false;
      }
    });

    return isValid;
  }

  validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';

    // Remove existing error
    this.clearFieldError(field);

    // Check if required field is empty
    if (field.hasAttribute('required') && !value) {
      errorMessage = 'This field is required';
      isValid = false;
    }

    // Email validation
    if (field.type === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        errorMessage = 'Please enter a valid email address';
        isValid = false;
      }
    }

    // Show error if validation failed
    if (!isValid) {
      this.showFieldError(field, errorMessage);
    }

    return isValid;
  }

  showFieldError(field, message) {
    field.classList.add('error');

    let errorElement = field.parentNode.querySelector('.field-error');
    if (!errorElement) {
      errorElement = document.createElement('div');
      errorElement.className = 'field-error';
      field.parentNode.appendChild(errorElement);
    }

    errorElement.textContent = message;
  }

  clearFieldError(field) {
    field.classList.remove('error');
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
      errorElement.remove();
    }
  }

  showMessage(type) {
    const messageKey = type === 'success' ? 'contact.success' : 'contact.error';
    const message = this.languageManager?.getTranslation(messageKey) ||
                   (type === 'success' ? '¡Mensaje enviado exitosamente! Te contactaré pronto.' : 'Error al enviar el mensaje. Por favor, inténtalo de nuevo.');

    // Get message container
    const messageContainer = document.getElementById('form-message');
    if (messageContainer) {
      messageContainer.className = `form-message message-${type}`;
      messageContainer.textContent = message;
      messageContainer.style.display = 'block';

      // Remove after 5 seconds
      setTimeout(() => {
        messageContainer.style.display = 'none';
        messageContainer.textContent = '';
        messageContainer.className = 'form-message';
      }, 5000);
    }
  }

  setupSmoothScrolling() {
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          const offsetTop = target.offsetTop - 80; // Account for fixed navbar
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  setupLoadingStates() {
    const loadingOverlay = document.getElementById('loadingOverlay');
    if (loadingOverlay) {
      // Hide loading overlay after page load
      window.addEventListener('load', () => {
        setTimeout(() => {
          loadingOverlay.classList.remove('active');
        }, 500);
      });
    }
  }

  showLoading(show) {
    this.isLoading = show;
    const loadingOverlay = document.getElementById('loadingOverlay');
    if (loadingOverlay) {
      loadingOverlay.classList.toggle('active', show);
    }
  }

  setupResponsiveNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.querySelector('.nav-menu');

    if (navToggle && navMenu) {
      navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
      });

      // Close menu when clicking on a link
      document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
          navMenu.classList.remove('active');
          navToggle.classList.remove('active');
        });
      });

      // Close menu when clicking outside
      document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
          navMenu.classList.remove('active');
          navToggle.classList.remove('active');
        }
      });
    }
  }

  setupIntersectionObservers() {
    // Performance optimization: pause animations when not visible
    const sections = document.querySelectorAll('section');

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const section = entry.target;
        if (entry.isIntersecting) {
          section.classList.add('in-view');
        } else {
          section.classList.remove('in-view');
        }
      });
    }, { threshold: 0.1 });

    sections.forEach(section => {
      sectionObserver.observe(section);
    });

    this.observers.set('section', sectionObserver);
  }

  setupHeroVideo() {
    const video = document.querySelector('.hero-bg-video');
    if (!video) return;

    // Ensure it does not loop
    video.removeAttribute('loop');

    const attachFreeze = () => {
      const freeze = () => {
        try {
          const dur = isFinite(video.duration) ? video.duration : 0;
          if (dur > 0) {
            // Small delta to avoid rounding issues on some browsers
            video.currentTime = Math.max(0, dur - 0.05);
          }
        } catch (_) {}
        video.pause();
      };
      // Only once
      video.addEventListener('ended', freeze, { once: true });
    };

    if (video.readyState >= 1) {
      // metadata is available
      attachFreeze();
    } else {
      video.addEventListener('loadedmetadata', attachFreeze, { once: true });
    }
  }

  // Cleanup method
  destroy() {
    // Disconnect all observers
    this.observers.forEach(observer => {
      observer.disconnect();
    });
    this.observers.clear();
  }
}

// Initialize the application
const camiDevAI = new CamiDevAI();

// Export for external access
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CamiDevAI;
} else {
  window.CamiDevAI = CamiDevAI;
  window.camiDevAI = camiDevAI;
}
