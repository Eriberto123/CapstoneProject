# Personal Professional Portfolio

A modern, responsive single-page web application built with Bootstrap 5 and vanilla JavaScript to showcase professional skills, projects, and experience.

## Features

### 🎨 Modern Design
- **Responsive Layout**: Fully responsive design that works on all devices
- **Bootstrap 5**: Latest version of Bootstrap for modern UI components
- **Custom CSS**: Beautiful gradients, animations, and custom styling
- **Dark Theme Ready**: Prepared for dark mode toggle (commented out)

### 🚀 Interactive Elements
- **Smooth Scrolling**: Seamless navigation between sections
- **Typing Effect**: Dynamic role titles in the hero section
- **Scroll Animations**: Elements fade in as you scroll
- **Animated Progress Bars**: Skills visualization with animated progress bars
- **Particle Background**: Interactive particle system in hero section
- **Form Validation**: Real-time form validation with visual feedback

### 📱 Sections Included
1. **Hero/Home**: Introduction with profile image and call-to-action buttons
2. **About**: Personal description with service highlights
3. **Skills**: Technical skills with animated progress bars
4. **Projects**: Portfolio showcase with hover effects and project details
5. **Experience**: Timeline-based work history
6. **Contact**: Contact form with validation and social media links

### 🛠️ Technologies Used
- **HTML5**: Semantic markup structure
- **CSS3**: Custom properties, flexbox, grid, animations
- **JavaScript ES6+**: Modern JavaScript features and APIs
- **Bootstrap 5.3.2**: Latest stable version
- **Bootstrap Icons**: Comprehensive icon library

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, for better development experience)

### Installation
1. Clone or download the repository
2. Open `index.html` in your web browser
3. For development, use a local server:
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js (http-server)
   npx http-server
   
   # Using PHP
   php -S localhost:8000
   ```

## Customization

### Personal Information
Update the following sections in `index.html`:
- **Hero Section**: Change name, title, and description
- **About Section**: Update personal information and services
- **Skills Section**: Modify skills and proficiency levels
- **Projects Section**: Replace with your actual projects
- **Experience Section**: Update work history
- **Contact Section**: Add your social media links

### Styling
Customize colors and design in `styles.css`:
```css
:root {
    --primary-color: #0d6efd;     /* Change primary color */
    --secondary-color: #6c757d;   /* Change secondary color */
    --gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%); /* Custom gradient */
}
```

### Images
Replace placeholder images:
- Profile image: Update the `src` attribute in the hero section
- Project images: Replace placeholder URLs with actual project screenshots

### Content
- Update meta tags in the `<head>` section for SEO
- Modify the page title and description
- Add your actual project links and GitHub repositories

## File Structure
```
CapstoneProject/
├── index.html          # Main HTML file
├── styles.css          # Custom CSS styles
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## JavaScript Features

### Core Functionality
- **Navigation**: Dynamic active link highlighting and smooth scrolling
- **Animations**: Intersection Observer API for scroll-triggered animations
- **Form Handling**: Contact form validation and submission
- **Particle System**: Canvas-based particle background effect
- **Typing Effect**: Dynamic text animation for role titles

### Performance Optimizations
- **Debounced Scroll Events**: Optimized scroll event handling
- **Lazy Loading**: Ready for image lazy loading implementation
- **Efficient Animations**: CSS transforms and opacity for smooth animations

## Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Accessibility Features
- Semantic HTML structure
- Keyboard navigation support
- Screen reader friendly
- High contrast colors
- Focus indicators

## SEO Optimizations
- Meta tags for social media sharing
- Semantic HTML structure
- Fast loading times
- Mobile-friendly design

## Future Enhancements
- [ ] Dark mode toggle
- [ ] Blog integration
- [ ] Multi-language support
- [ ] Advanced animations
- [ ] Performance analytics
- [ ] Contact form backend integration

## Contributing
Feel free to fork this project and customize it for your own use. If you find any bugs or have suggestions for improvements, please open an issue or submit a pull request.

## License
This project is open source and available under the [MIT License](LICENSE).

## Contact
If you have any questions about this portfolio template, feel free to reach out!

---

**Note**: Remember to replace all placeholder content with your actual information before deploying your portfolio.
