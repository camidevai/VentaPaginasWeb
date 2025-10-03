# CAMIDEVAI - Professional Media Kit Website

A modern, responsive media kit website for CAMIDEVAI, showcasing professional web development and design services.

## 🚀 Features

- **Bilingual Support**: Spanish/English content management via JSON
- **Responsive Design**: Mobile-first approach with breakpoints at 768px and 480px
- **Modern Animations**: Smooth scroll animations, floating elements, and interactive components
- **Portfolio Carousel**: Infinite carousel showcasing web development projects
- **Contact Form**: EmailJS integration with validation and error handling
- **Performance Optimized**: Lazy loading, image optimization, and efficient animations
- **Accessibility**: WCAG compliant with proper ARIA labels and semantic HTML

## 🎨 Design System

### Color Palette
- **Primary**: Soft pastels (#E8F4FD, #F0F8FF, #FFF8F0)
- **Accent**: Muted complementary colors (#B8A9C9, #C9B8A9, #A9C9B8)
- **Background**: Clean whites and light grays (#FAFAFA, #F5F5F5)
- **Text**: Soft dark grays (#2D3748, #4A5568)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

## 📁 Project Structure

```
project/
├── index.html                 # Main HTML file
├── assets/
│   ├── css/
│   │   └── styles.css        # Main stylesheet
│   ├── js/
│   │   ├── main.js           # Core functionality
│   │   ├── translations.js   # Bilingual content
│   │   ├── carousel.js       # Portfolio carousel
│   │   ├── floating-emojis.js # Animated elements
│   │   └── config.js         # Configuration
│   └── images/
│       ├── profile.jpg       # Profile image
│       └── portfolio/        # Project screenshots
├── favicon.ico               # Website favicon
└── README.md                 # This file
```

## 🛠️ Setup Instructions

### 1. EmailJS Configuration

1. Create an account at [EmailJS](https://www.emailjs.com/)
2. Create a new service (Gmail, Outlook, etc.)
3. Create an email template with the following variables:
   - `{{client_name}}`
   - `{{company}}`
   - `{{email}}`
   - `{{project_type}}`
   - `{{description}}`
   - `{{budget}}`
4. Update `assets/js/config.js` with your EmailJS credentials:

```javascript
emailJS: {
  serviceID: 'your_service_id',
  templateID: 'your_template_id', 
  publicKey: 'your_public_key'
}
```

### 2. Add Images

1. Add a professional profile image as `assets/images/profile.jpg` (300x300px recommended)
2. Add portfolio project screenshots in `assets/images/portfolio/`
3. Update the portfolio data in `assets/js/config.js`

### 3. Customize Content

1. Update portfolio projects in `assets/js/config.js`
2. Modify statistics in the `statistics` object
3. Update contact information
4. Customize service packages and pricing

### 4. Deploy

The website is built with vanilla HTML, CSS, and JavaScript - no build process required.

**Deployment Options:**
- **Netlify**: Drag and drop the project folder
- **Vercel**: Connect your GitHub repository
- **GitHub Pages**: Enable in repository settings
- **Traditional Hosting**: Upload files via FTP

## 🌐 Browser Support

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## 📱 Responsive Breakpoints

- **Mobile**: < 480px
- **Tablet**: 480px - 768px
- **Desktop**: > 768px

## 🎯 Services Offered

- Media Kits
- Landing Pages
- Web Pages
- Interactive Forms
- Interactive Resumes/CVs

## 📊 Target Audience

- Small Business Owners (40%)
- Entrepreneurs (25%)
- Creative Professionals (20%)
- Startups (15%)

## 🔧 Customization

### Adding New Languages

1. Add new language object to `TRANSLATIONS` in `assets/js/translations.js`
2. Update the `LanguageManager` class to handle the new language
3. Add language toggle option in the navigation

### Modifying Animations

1. Update animation settings in `assets/js/config.js`
2. Modify CSS animations in `assets/css/styles.css`
3. Adjust floating elements configuration

### Adding New Portfolio Items

1. Add new project objects to the `portfolio` array in `assets/js/config.js`
2. Include project images in `assets/images/portfolio/`
3. The carousel will automatically include new items

## 🚀 Performance Features

- **Lazy Loading**: Images load as they come into view
- **Intersection Observer**: Efficient scroll animations
- **CSS Custom Properties**: Consistent theming
- **Modular JavaScript**: Clean, maintainable code structure
- **Optimized Images**: WebP format with fallbacks

## 📞 Support

For questions or customization requests, contact CAMIDEVAI through the website contact form.

## 📄 License

This project is created for CAMIDEVAI. All rights reserved.

---

**Built with ❤️ for professional web development services**
