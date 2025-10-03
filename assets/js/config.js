// ===== CONFIGURATION FILE =====
// Centralized configuration for the CAMIDEVAI website

const CONFIG = {
  // EmailJS Configuration
  emailJS: {
    serviceID: 'service_36njoej',
    templateID: 'template_8cnaynh',
    publicKey: 'ZVGJx9uctE_WXjEPB'
  },

  // Animation Settings
  animations: {
    scrollOffset: 100, // Offset for scroll animations
    counterSpeed: 2000, // Duration for counter animations
    carouselAutoplay: 5000, // Autoplay interval for carousel
    floatingSpeed: 3000 // Speed for floating elements
  },

  // Responsive Breakpoints
  breakpoints: {
    mobile: 480,
    tablet: 768,
    desktop: 1200
  },

  // Portfolio Data
  portfolio: [
    {
      id: 1,
      title: 'E-commerce Platform',
      type: 'Web Page',
      description: 'Modern e-commerce solution with advanced filtering and payment integration.',
      image: 'https://picsum.photos/350/200?random=1',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      category: 'web-page',
      link: '#',
      featured: true
    },
    {
      id: 2,
      title: 'Creative Agency Media Kit',
      type: 'Media Kit',
      description: 'Professional media kit showcasing agency services and portfolio.',
      image: 'https://picsum.photos/350/200?random=2',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'GSAP'],
      category: 'media-kit',
      link: '#',
      featured: true
    },
    {
      id: 3,
      title: 'SaaS Landing Page',
      type: 'Landing Page',
      description: 'High-converting landing page for SaaS product with A/B testing.',
      image: 'https://picsum.photos/350/200?random=3',
      technologies: ['Next.js', 'Tailwind', 'Framer Motion'],
      category: 'landing-page',
      link: '#',
      featured: true
    },
    {
      id: 4,
      title: 'Interactive Resume',
      type: 'Interactive CV',
      description: 'Dynamic resume with interactive elements and smooth animations.',
      image: 'https://picsum.photos/350/200?random=4',
      technologies: ['Vue.js', 'CSS3', 'Three.js'],
      category: 'interactive-cv',
      link: '#',
      featured: false
    },
    {
      id: 5,
      title: 'Contact Form System',
      type: 'Interactive Form',
      description: 'Multi-step form with validation and real-time feedback.',
      image: 'https://picsum.photos/350/200?random=5',
      technologies: ['React', 'Formik', 'Yup', 'EmailJS'],
      category: 'interactive-form',
      link: '#',
      featured: false
    },
    {
      id: 6,
      title: 'Restaurant Website',
      type: 'Web Page',
      description: 'Responsive restaurant website with online reservation system.',
      image: 'https://picsum.photos/350/200?random=6',
      technologies: ['WordPress', 'PHP', 'MySQL', 'jQuery'],
      category: 'web-page',
      link: '#',
      featured: false
    }
  ],

  // Target Audience Data
  targetAudience: {
    demographics: [
      { label: 'Small Business Owners', percentage: 40 },
      { label: 'Entrepreneurs', percentage: 25 },
      { label: 'Creative Professionals', percentage: 20 },
      { label: 'Startups', percentage: 15 }
    ],
    geographic: 'Global with emphasis on Spanish-speaking markets',
    interests: [
      'Modern web design',
      'User experience',
      'Business growth',
      'Digital presence'
    ]
  },

  // Statistics Data
  statistics: {
    projectsCompleted: 150,
    happyClients: 85,
    yearsExperience: 5,
    technologiesMastered: 20,
    clientSatisfaction: 98
  },

  // Floating Elements Configuration
  floatingElements: [
    { emoji: '💻', size: '2rem', delay: 0 },
    { emoji: '🎨', size: '1.5rem', delay: 1000 },
    { emoji: '⚡', size: '1.8rem', delay: 2000 },
    { emoji: '🚀', size: '2.2rem', delay: 3000 },
    { emoji: '📱', size: '1.6rem', delay: 4000 },
    { emoji: '🌟', size: '1.4rem', delay: 5000 }
  ],

  // Social Media Links (if needed in future)
  socialMedia: {
    linkedin: '#',
    github: '#',
    twitter: '#',
    instagram: '#'
  },

  // Contact Information
  contact: {
    email: 'hello@camidevai.com',
    phone: '+1 (555) 123-4567',
    location: 'Available Worldwide'
  },

  // SEO Configuration
  seo: {
    siteName: 'CAMIDEVAI',
    defaultTitle: 'CAMIDEVAI - Professional Web Developer & Designer',
    defaultDescription: 'Creating exceptional digital experiences through innovative web solutions and interactive design.',
    keywords: [
      'web development',
      'web design',
      'media kits',
      'landing pages',
      'interactive forms',
      'responsive design',
      'UI/UX design',
      'frontend development'
    ]
  },

  // Performance Settings
  performance: {
    lazyLoadOffset: 50,
    imageFormats: ['webp', 'jpg', 'png'],
    cacheVersion: '1.0.0'
  }
};

// Export configuration for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
} else {
  window.CONFIG = CONFIG;
}
