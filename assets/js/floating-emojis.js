// ===== FLOATING ELEMENTS =====
// Subtle animated floating elements for web development theme

class FloatingElements {
  constructor() {
    this.container = document.querySelector('.floating-elements');
    this.elements = [];
    this.animationFrameId = null;
    this.isVisible = true;
    
    this.init();
  }

  init() {
    if (!this.container) return;
    
    this.createFloatingElements();
    this.startAnimation();
    this.setupVisibilityToggle();
    this.setupResponsiveHandling();
  }

  createFloatingElements() {
    if (!window.CONFIG || !window.CONFIG.floatingElements) return;
    
    const elements = window.CONFIG.floatingElements;
    
    elements.forEach((elementConfig, index) => {
      const element = this.createElement(elementConfig, index);
      this.container.appendChild(element);
      this.elements.push({
        element: element,
        x: Math.random() * (window.innerWidth - 100),
        y: Math.random() * (window.innerHeight - 100),
        vx: (Math.random() - 0.5) * 0.5, // Velocity X
        vy: (Math.random() - 0.5) * 0.5, // Velocity Y
        rotation: 0,
        rotationSpeed: (Math.random() - 0.5) * 2,
        scale: 1,
        scaleDirection: 1,
        opacity: 0.6 + Math.random() * 0.4
      });
    });
  }

  createElement(config, index) {
    const element = document.createElement('div');
    element.className = 'floating-element';
    element.style.cssText = `
      position: absolute;
      font-size: ${config.size};
      pointer-events: none;
      user-select: none;
      z-index: 1;
      opacity: 0;
      transition: opacity 0.5s ease-in-out;
      animation-delay: ${config.delay}ms;
    `;
    
    element.textContent = config.emoji;
    element.setAttribute('data-index', index);
    
    // Add entrance animation
    setTimeout(() => {
      element.style.opacity = '0.7';
    }, config.delay);
    
    return element;
  }

  startAnimation() {
    const animate = () => {
      if (!this.isVisible) {
        this.animationFrameId = requestAnimationFrame(animate);
        return;
      }
      
      this.elements.forEach(item => {
        // Update position
        item.x += item.vx;
        item.y += item.vy;
        
        // Bounce off edges
        if (item.x <= 0 || item.x >= window.innerWidth - 50) {
          item.vx *= -1;
          item.x = Math.max(0, Math.min(window.innerWidth - 50, item.x));
        }
        
        if (item.y <= 0 || item.y >= window.innerHeight - 50) {
          item.vy *= -1;
          item.y = Math.max(0, Math.min(window.innerHeight - 50, item.y));
        }
        
        // Update rotation
        item.rotation += item.rotationSpeed;
        
        // Update scale (breathing effect)
        item.scale += item.scaleDirection * 0.002;
        if (item.scale >= 1.1 || item.scale <= 0.9) {
          item.scaleDirection *= -1;
        }
        
        // Apply transformations
        item.element.style.transform = `
          translate(${item.x}px, ${item.y}px) 
          rotate(${item.rotation}deg) 
          scale(${item.scale})
        `;
        
        // Update opacity for subtle pulsing
        const pulseOpacity = 0.4 + 0.3 * Math.sin(Date.now() * 0.001 + item.x * 0.01);
        item.element.style.opacity = pulseOpacity;
      });
      
      this.animationFrameId = requestAnimationFrame(animate);
    };
    
    animate();
  }

  setupVisibilityToggle() {
    // Pause animation when page is not visible
    document.addEventListener('visibilitychange', () => {
      this.isVisible = !document.hidden;
      
      if (this.isVisible) {
        this.elements.forEach(item => {
          item.element.style.animationPlayState = 'running';
        });
      } else {
        this.elements.forEach(item => {
          item.element.style.animationPlayState = 'paused';
        });
      }
    });
  }

  setupResponsiveHandling() {
    let resizeTimeout;
    
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        this.handleResize();
      }, 250);
    });
  }

  handleResize() {
    // Adjust element positions on resize
    this.elements.forEach(item => {
      // Keep elements within new viewport bounds
      item.x = Math.min(item.x, window.innerWidth - 50);
      item.y = Math.min(item.y, window.innerHeight - 50);
    });
  }

  // Method to add new floating element
  addElement(config) {
    const element = this.createElement(config, this.elements.length);
    this.container.appendChild(element);
    
    this.elements.push({
      element: element,
      x: Math.random() * (window.innerWidth - 100),
      y: Math.random() * (window.innerHeight - 100),
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      rotation: 0,
      rotationSpeed: (Math.random() - 0.5) * 2,
      scale: 1,
      scaleDirection: 1,
      opacity: 0.6 + Math.random() * 0.4
    });
  }

  // Method to remove floating element
  removeElement(index) {
    if (index >= 0 && index < this.elements.length) {
      const item = this.elements[index];
      item.element.remove();
      this.elements.splice(index, 1);
    }
  }

  // Method to pause/resume animation
  toggleAnimation() {
    this.isVisible = !this.isVisible;
  }

  // Method to update element speed
  setSpeed(multiplier = 1) {
    this.elements.forEach(item => {
      item.vx *= multiplier;
      item.vy *= multiplier;
      item.rotationSpeed *= multiplier;
    });
  }

  // Method to change opacity of all elements
  setOpacity(opacity) {
    this.elements.forEach(item => {
      item.element.style.opacity = opacity;
    });
  }

  // Method to hide elements on mobile for performance
  handleMobileOptimization() {
    const isMobile = window.innerWidth < 768;
    
    if (isMobile) {
      this.setOpacity(0.3);
      this.setSpeed(0.5);
    } else {
      this.setOpacity(0.7);
      this.setSpeed(1);
    }
  }

  // Cleanup method
  destroy() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
    
    this.elements.forEach(item => {
      item.element.remove();
    });
    
    this.elements = [];
  }
}

// Intersection Observer for performance optimization
class FloatingElementsObserver {
  constructor(floatingElements) {
    this.floatingElements = floatingElements;
    this.observer = null;
    this.init();
  }

  init() {
    if (!('IntersectionObserver' in window)) return;
    
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.floatingElements.isVisible = true;
        } else {
          this.floatingElements.isVisible = false;
        }
      });
    }, {
      threshold: 0.1
    });
    
    if (this.floatingElements.container) {
      this.observer.observe(this.floatingElements.container.parentElement);
    }
  }

  destroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}

// Initialize floating elements when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  const floatingElements = new FloatingElements();
  const observer = new FloatingElementsObserver(floatingElements);
  
  // Handle mobile optimization
  floatingElements.handleMobileOptimization();
  
  window.addEventListener('resize', () => {
    floatingElements.handleMobileOptimization();
  });
  
  // Store references globally for potential external control
  window.floatingElements = floatingElements;
  window.floatingElementsObserver = observer;
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { FloatingElements, FloatingElementsObserver };
} else {
  window.FloatingElements = FloatingElements;
  window.FloatingElementsObserver = FloatingElementsObserver;
}
