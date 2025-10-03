// ===== PORTFOLIO CAROUSEL =====
// Interactive portfolio carousel with infinite loop and touch support

class PortfolioCarousel {
  constructor() {
    this.carousel = document.getElementById('portfolioCarousel');
    this.track = document.getElementById('carouselTrack');
    this.prevBtn = document.getElementById('prevBtn');
    this.nextBtn = document.getElementById('nextBtn');
    
    this.currentIndex = 0;
    this.itemWidth = 350;
    this.gap = 24; // 1.5rem in pixels
    this.visibleItems = this.getVisibleItems();
    this.totalItems = 0;
    this.isAnimating = false;
    this.autoplayInterval = null;
    this.touchStartX = 0;
    this.touchEndX = 0;
    
    this.init();
  }

  init() {
    if (!this.carousel || !this.track) return;
    
    this.loadPortfolioItems();
    this.setupEventListeners();
    this.setupTouchEvents();
    this.updateCarousel();
    this.startAutoplay();
    
    // Update on window resize
    window.addEventListener('resize', () => {
      this.visibleItems = this.getVisibleItems();
      this.updateCarousel();
    });
  }

  getVisibleItems() {
    const width = window.innerWidth;
    if (width < 768) return 1;
    if (width < 1200) return 2;
    return 3;
  }

  loadPortfolioItems() {
    if (!window.CONFIG || !window.CONFIG.portfolio) return;
    
    const portfolio = window.CONFIG.portfolio;
    this.totalItems = portfolio.length;
    
    // Create portfolio items
    portfolio.forEach((item, index) => {
      const portfolioItem = this.createPortfolioItem(item, index);
      this.track.appendChild(portfolioItem);
    });
    
    // Clone items for infinite loop
    portfolio.forEach((item, index) => {
      const clonedItem = this.createPortfolioItem(item, index + portfolio.length);
      clonedItem.classList.add('cloned');
      this.track.appendChild(clonedItem);
    });
  }

  createPortfolioItem(item, index) {
    const portfolioItem = document.createElement('div');
    portfolioItem.className = 'portfolio-item';
    portfolioItem.setAttribute('data-index', index);
    
    portfolioItem.innerHTML = `
      <img src="${item.image}" alt="${item.title}" class="portfolio-image" loading="lazy" 
           onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzUwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDM1MCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzNTAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjVGNUY1Ii8+CjxwYXRoIGQ9Ik0xNzUgNzBMMTk1IDEwMEgxNTVMMTc1IDcwWiIgZmlsbD0iI0U1RTVFNSIvPgo8Y2lyY2xlIGN4PSIxNzUiIGN5PSIxMzAiIHI9IjIwIiBmaWxsPSIjRTVFNUU1Ii8+Cjx0ZXh0IHg9IjE3NSIgeT0iMTcwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTk5IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiPkltYWdlIE5vdCBGb3VuZDwvdGV4dD4KPC9zdmc+'">
      <div class="portfolio-content">
        <div class="portfolio-type">${item.type}</div>
        <h3 class="portfolio-title">${item.title}</h3>
        <p class="portfolio-description">${item.description}</p>
        <div class="portfolio-tech">
          ${item.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
        </div>
        <a href="${item.link}" class="portfolio-link" target="_blank" rel="noopener noreferrer">
          <span data-translate="portfolio.viewProject">Ver Proyecto</span>
          <span>→</span>
        </a>
      </div>
    `;
    
    return portfolioItem;
  }

  setupEventListeners() {
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.prev());
    }
    
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.next());
    }
    
    // Pause autoplay on hover
    if (this.carousel) {
      this.carousel.addEventListener('mouseenter', () => this.stopAutoplay());
      this.carousel.addEventListener('mouseleave', () => this.startAutoplay());
    }
  }

  setupTouchEvents() {
    if (!this.track) return;
    
    this.track.addEventListener('touchstart', (e) => {
      this.touchStartX = e.touches[0].clientX;
      this.stopAutoplay();
    }, { passive: true });
    
    this.track.addEventListener('touchmove', (e) => {
      e.preventDefault();
    }, { passive: false });
    
    this.track.addEventListener('touchend', (e) => {
      this.touchEndX = e.changedTouches[0].clientX;
      this.handleSwipe();
      this.startAutoplay();
    }, { passive: true });
  }

  handleSwipe() {
    const swipeThreshold = 50;
    const diff = this.touchStartX - this.touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        this.next();
      } else {
        this.prev();
      }
    }
  }

  next() {
    if (this.isAnimating) return;
    
    this.currentIndex++;
    this.updateCarousel();
    
    // Reset to beginning for infinite loop
    if (this.currentIndex >= this.totalItems) {
      setTimeout(() => {
        this.currentIndex = 0;
        this.track.style.transition = 'none';
        this.updateCarouselPosition();
        
        // Re-enable transition after a frame
        requestAnimationFrame(() => {
          this.track.style.transition = 'transform 0.5s ease-in-out';
        });
      }, 500);
    }
  }

  prev() {
    if (this.isAnimating) return;
    
    if (this.currentIndex <= 0) {
      // Jump to end for infinite loop
      this.currentIndex = this.totalItems - 1;
      this.track.style.transition = 'none';
      this.updateCarouselPosition();
      
      // Re-enable transition and move to previous
      requestAnimationFrame(() => {
        this.track.style.transition = 'transform 0.5s ease-in-out';
        this.currentIndex--;
        this.updateCarousel();
      });
    } else {
      this.currentIndex--;
      this.updateCarousel();
    }
  }

  updateCarousel() {
    this.updateCarouselPosition();
    this.updateButtons();
  }

  updateCarouselPosition() {
    if (!this.track) return;
    
    const translateX = -(this.currentIndex * (this.itemWidth + this.gap));
    this.track.style.transform = `translateX(${translateX}px)`;
  }

  updateButtons() {
    // For infinite carousel, buttons are always enabled
    if (this.prevBtn) this.prevBtn.disabled = false;
    if (this.nextBtn) this.nextBtn.disabled = false;
  }

  startAutoplay() {
    if (!window.CONFIG || !window.CONFIG.animations) return;
    
    this.stopAutoplay();
    this.autoplayInterval = setInterval(() => {
      this.next();
    }, window.CONFIG.animations.carouselAutoplay || 5000);
  }

  stopAutoplay() {
    if (this.autoplayInterval) {
      clearInterval(this.autoplayInterval);
      this.autoplayInterval = null;
    }
  }

  // Method to filter portfolio items by category
  filterByCategory(category) {
    const items = this.track.querySelectorAll('.portfolio-item:not(.cloned)');
    
    items.forEach(item => {
      const itemIndex = parseInt(item.getAttribute('data-index'));
      const portfolioItem = window.CONFIG.portfolio[itemIndex];
      
      if (category === 'all' || portfolioItem.category === category) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
    
    // Reset carousel position
    this.currentIndex = 0;
    this.updateCarousel();
  }

  // Method to highlight featured items
  highlightFeatured() {
    const items = this.track.querySelectorAll('.portfolio-item');
    
    items.forEach(item => {
      const itemIndex = parseInt(item.getAttribute('data-index')) % this.totalItems;
      const portfolioItem = window.CONFIG.portfolio[itemIndex];
      
      if (portfolioItem && portfolioItem.featured) {
        item.classList.add('featured');
      }
    });
  }

  // Destroy method for cleanup
  destroy() {
    this.stopAutoplay();
    
    if (this.prevBtn) {
      this.prevBtn.removeEventListener('click', () => this.prev());
    }
    
    if (this.nextBtn) {
      this.nextBtn.removeEventListener('click', () => this.next());
    }
    
    if (this.track) {
      this.track.innerHTML = '';
    }
  }
}

// Initialize carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.portfolioCarousel = new PortfolioCarousel();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PortfolioCarousel;
} else {
  window.PortfolioCarousel = PortfolioCarousel;
}
