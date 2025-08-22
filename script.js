/**
 * @fileoverview Portfolio JavaScript - Modern Interactive Features
 * @description Comprehensive contact form validation system with custom country code dropdown
 * @author Eriberto Sanchez
 * @version 1.0.0
 * 
 * FORM VALIDATION SYSTEM:
 * 
 * Field Requirements:
 * - Name: 2-50 characters, letters and spaces only
 * - Email: Valid email format (user@domain.extension)
 * - Country Code: Must select from dropdown list
 * - Phone: 7-15 digits (without country code)
 * - Subject: 5-100 characters
 * - Message: 10-1000 characters
 * 
 * Validation Features:
 * - Real-time validation on input/blur events
 * - Visual feedback with Bootstrap validation classes
 * - Custom dropdown with flag emojis for country codes
 * - Phone number auto-formatting
 * - Form submission prevention until all fields are valid
 * - Custom notification system for user feedback
 * 
 * @requires Bootstrap 5
 * @requires Bootstrap Icons
 */

// Portfolio JavaScript - Modern Interactive Features

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initNavigation();
    initScrollAnimations();
    initTypingEffect();
    loadSkills(); // Load skills before initializing skill bars
    initContactForm();
    initCustomCountrySelect(); // Initialize custom country select
    initVantaBackground();
    initSmoothScrolling();
    loadProjects(); // Add this line
    hideLoader();
});

// Navigation functionality
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Handle navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Update active nav link based on scroll position
        updateActiveNavLink();
    });
    
    // Mobile menu close on link click
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        });
    });
}

// Update active navigation link based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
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
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const targetPosition = target.offsetTop - 70;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Typing effect for hero section
function initTypingEffect() {
    const typedElement = document.querySelector('.hero-content h2');
    if (typedElement) {
        const roles = [
            'Full Stack Developer',
            'Problem Solver',
            'Creative Thinker'
        ];
        
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let currentRole = '';
        
        function typeRole() {
            if (roleIndex >= roles.length) roleIndex = 0;
            
            if (isDeleting) {
                currentRole = roles[roleIndex].substring(0, charIndex - 1);
                charIndex--;
            } else {
                currentRole = roles[roleIndex].substring(0, charIndex + 1);
                charIndex++;
            }
            
            typedElement.innerHTML = `<span class="text-muted">${currentRole}</span><span class="typing-cursor">|</span>`;
            
            let typeSpeed = isDeleting ? 50 : 100;
            
            if (!isDeleting && charIndex === roles[roleIndex].length) {
                typeSpeed = 2000; // Pause at end
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex++;
                typeSpeed = 500; // Pause before next role
            }
            
            setTimeout(typeRole, typeSpeed);
        }
        
        // Start typing effect after a delay
        setTimeout(typeRole, 1000);
    }
}

// Animated skill bars
function initSkillBars() {
    const skillBars = document.querySelectorAll('.progress-bar');
    const skillItems = document.querySelectorAll('.skill-item');
    
    // Store original widths
    const originalWidths = [];
    skillBars.forEach((bar, index) => {
        // Get width from style attribute or compute it
        const width = bar.style.width || window.getComputedStyle(bar).width;
        originalWidths[index] = width;
        // Set initial width to 0
        bar.style.width = '0%';
        bar.style.transition = 'width 1.5s ease-in-out';
    });
    
    // Use Intersection Observer for better performance
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Animate skill items first
                skillItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('animate');
                    }, index * 150);
                });
                
                // Then animate progress bars
                skillBars.forEach((bar, index) => {
                    setTimeout(() => {
                        bar.style.width = originalWidths[index];
                        // Add shine effect
                        bar.style.position = 'relative';
                    }, 500 + (index * 200)); // Start after skill items animation
                });
                
                observer.disconnect(); // Stop observing after animation
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
    });
    
    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        observer.observe(skillsSection);
    }
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                
                // Special animations for different elements
                if (entry.target.classList.contains('about-card')) {
                    setTimeout(() => {
                        entry.target.style.transform = 'translateY(0)';
                        entry.target.style.opacity = '1';
                    }, Math.random() * 300);
                }
                
                if (entry.target.classList.contains('project-card')) {
                    setTimeout(() => {
                        entry.target.style.transform = 'translateY(0)';
                        entry.target.style.opacity = '1';
                    }, Math.random() * 400);
                }
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const elementsToAnimate = document.querySelectorAll('.about-card, .project-card, .skill-item');
    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

/**
 * Initializes the contact form with validation, event listeners, and submission handling
 * Sets up real-time validation, phone number formatting, and form submission logic
 * @function initContactForm
 * @returns {void}
 */
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate form
            if (validateForm()) {
                // Get form data
                const formData = new FormData(contactForm);
                const formObject = Object.fromEntries(formData);
                
                // Show loading state
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="bi bi-hourglass-split me-2"></i>Sending...';
                submitBtn.disabled = true;
                
                // Simulate form submission (replace with actual form handling)
                setTimeout(() => {
                    // Show success message
                    showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
                    contactForm.reset();
                    
                    // Remove validation classes on reset
                    const inputs = contactForm.querySelectorAll('input, textarea, select');
                    inputs.forEach(input => {
                        input.classList.remove('is-invalid', 'is-valid');
                    });
                    
                    // Reset custom country select
                    const customSelect = document.getElementById('countryCodeSelect');
                    const selectedText = customSelect?.querySelector('.selected-text');
                    if (customSelect && selectedText) {
                        customSelect.classList.remove('is-invalid', 'is-valid');
                        selectedText.textContent = 'Select Country';
                        selectedText.style.color = '#6c757d';
                        customSelect.querySelectorAll('.custom-option').forEach(opt => {
                            opt.classList.remove('selected');
                        });
                    }
                    
                    // Reset button
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }, 2000);
            }
        });
        
        // Real-time validation
        const inputs = contactForm.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                // Real-time validation for phone number formatting
                if (this.id === 'phone') {
                    formatPhoneNumber(this);
                }
                
                // Validate field in real-time if it was previously invalid
                if (this.classList.contains('is-invalid') || this.classList.contains('is-valid')) {
                    validateField(this);
                }
            });
            
            // Handle select field changes
            input.addEventListener('change', function() {
                if (this.tagName.toLowerCase() === 'select') {
                    validateField(this);
                }
            });
        });
    }
    
    /**
     * Validates an individual form field based on its type and requirements
     * Applies visual feedback (is-valid/is-invalid classes) to the field
     * Handles special cases like custom country code dropdown
     * @function validateField
     * @param {HTMLElement} field - The form field element to validate
     * @returns {boolean} True if the field is valid, false otherwise
     * @example
     * // Validate a name field
     * const nameField = document.getElementById('name');
     * const isValid = validateField(nameField);
     */
    function validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        
        switch (field.id) {
            case 'name':
                // Name validation: 2-50 characters, letters and spaces only
                isValid = value.length >= 2 && value.length <= 50 && /^[a-zA-Z\s]+$/.test(value);
                break;
            case 'email':
                // Email validation: standard email format (user@domain.extension)
                isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
                break;
            case 'countryCode':
                // Country code validation: must have a value selected
                isValid = value.length > 0;
                // Update custom select visual state
                const customSelect = document.getElementById('countryCodeSelect');
                if (customSelect) {
                    if (isValid) {
                        customSelect.classList.remove('is-invalid');
                        customSelect.classList.add('is-valid');
                    } else {
                        customSelect.classList.remove('is-valid');
                        customSelect.classList.add('is-invalid');
                    }
                }
                break;
            case 'phone':
                // Phone validation: uses separate validatePhoneNumber function
                isValid = validatePhoneNumber(value);
                break;
            case 'subject':
                // Subject validation: 5-100 characters required
                isValid = value.length >= 5 && value.length <= 100;
                break;
            case 'message':
                // Message validation: 10-1000 characters required
                isValid = value.length >= 10 && value.length <= 1000;
                break;
            default:
                // Default validation: field must not be empty
                isValid = value.length > 0;
        }
        
        if (isValid) {
            field.classList.remove('is-invalid');
            field.classList.add('is-valid');
        } else {
            field.classList.remove('is-valid');
            field.classList.add('is-invalid');
        }
        
        return isValid;
    }
    
    /**
     * Validates all form fields and returns overall form validity
     * Iterates through all inputs, textareas, and select elements
     * @function validateForm
     * @returns {boolean} True if all fields are valid, false if any field is invalid
     * @example
     * // Check if the entire form is valid before submission
     * if (validateForm()) {
     *     // Submit the form
     *     submitForm();
     * }
     */
    function validateForm() {
        const inputs = contactForm.querySelectorAll('input, textarea, select');
        let allValid = true;
        
        inputs.forEach(input => {
            if (!validateField(input)) {
                allValid = false;
            }
        });
        
        return allValid;
    }
    
    /**
     * Validates a phone number string according to international standards
     * Accepts phone numbers with 7-15 digits (excluding country code)
     * Removes all non-digit characters before validation
     * @function validatePhoneNumber
     * @param {string} phone - The phone number string to validate
     * @returns {boolean} True if the phone number is valid, false otherwise
     * @example
     * // Validate different phone number formats
     * validatePhoneNumber("123-456-7890");     // true
     * validatePhoneNumber("(123) 456-7890");   // true
     * validatePhoneNumber("1234567890");       // true
     * validatePhoneNumber("123");              // false (too short)
     */
    function validatePhoneNumber(phone) {
        // Remove all non-digit characters for validation
        const digits = phone.replace(/\D/g, '');
        
        // Check if it's a valid phone number (7-15 digits without country code)
        return digits.length >= 7 && digits.length <= 15;
    }
    
    /**
     * Formats a phone number input field as the user types
     * Applies standard formatting: (123) 456-7890 for US/Canada numbers
     * For international numbers, adds spaces for readability
     * Automatically limits input to 15 digits maximum
     * @function formatPhoneNumber
     * @param {HTMLInputElement} input - The phone number input element to format
     * @returns {void}
     * @example
     * // Auto-format phone input as user types
     * const phoneInput = document.getElementById('phone');
     * phoneInput.addEventListener('input', () => formatPhoneNumber(phoneInput));
     */
    function formatPhoneNumber(input) {
        let value = input.value.replace(/\D/g, ''); // Remove non-digits
        
        // Limit to 15 digits
        value = value.slice(0, 15);
        
        // Format based on length for US/Canada numbers
        if (value.length <= 10) {
            if (value.length >= 6) {
                value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6)}`;
            } else if (value.length >= 3) {
                value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
            }
        } else {
            // For longer international numbers, just add spaces for readability
            value = value.replace(/(\d{3})(\d{3})(\d{4})(\d*)/, '$1 $2 $3 $4').trim();
        }
        
        input.value = value;
    }
}

/**
 * Displays a styled notification toast message to the user
 * Creates a Bootstrap alert with auto-dismiss functionality and smooth animations
 * @function showNotification
 * @param {string} message - The message text to display in the notification
 * @param {string} [type='info'] - The notification type (success, info, warning, danger)
 * @returns {void}
 * @example
 * // Show a success notification
 * showNotification('Form submitted successfully!', 'success');
 * 
 * // Show an error notification
 * showNotification('Please fix the errors below.', 'danger');
 * 
 * // Show default info notification
 * showNotification('Processing your request...');
 */
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} notification-toast`;
    notification.innerHTML = `
        <i class="bi bi-check-circle me-2"></i>
        ${message}
        <button type="button" class="btn-close ms-auto" data-bs-dismiss="alert"></button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        z-index: 1050;
        min-width: 300px;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Interactive Vanta.js background effect
function initVantaBackground() {
    // Check if Vanta.js is loaded
    if (typeof VANTA === 'undefined') {
        console.warn('Vanta.js not loaded');
        return;
    }
    
    const vantaElement = document.getElementById('vanta-bg');
    if (!vantaElement) {
        console.warn('Vanta background element not found');
        return;
    }
    
    // Initialize Vanta NET effect with theme-aligned colors
    const vantaEffect = VANTA.NET({
        el: vantaElement,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.00,
        minWidth: 200.00,
        scale: 1.00,
        scaleMobile: 1.00,
        color: 0x17a2b8,        // Teal primary color
        backgroundColor: 0x185a9d, // Deep blue background
        points: 12.00,          // Number of connection points
        maxDistance: 25.00,     // Maximum connection distance
        spacing: 18.00,         // Space between points
        showDots: true          // Show connection dots
    });
    
    // Store reference for cleanup
    window.vantaEffect = vantaEffect;
    
    // Cleanup on page unload
    window.addEventListener('beforeunload', () => {
        if (window.vantaEffect) {
            window.vantaEffect.destroy();
        }
    });
}

// Hide loading screen
function hideLoader() {
    const loader = document.querySelector('.loading');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
            setTimeout(() => {
                loader.remove();
            }, 500);
        }, 1000);
    }
}

// Load and display projects from JSON
async function loadProjects() {
    try {
        const response = await fetch('data/projects.json');
        const projects = await response.json();
        displayProjects(projects);
    } catch (error) {
        console.error('Error loading projects:', error);
        // Fallback to display a message or use default data
        displayProjectsError();
    }
}

// Load and display skills from JSON
async function loadSkills() {
    try {
        const response = await fetch('data/skills.json');
        const skills = await response.json();
        displaySkills(skills);
    } catch (error) {
        console.error('Error loading skills:', error);
        // Fallback to display default skills or error message
        displaySkillsError();
    }
}

// Display skills in their respective containers
function displaySkills(skills) {
    const frontendContainer = document.getElementById('frontendSkills');
    const backendContainer = document.getElementById('backendSkills');
    
    // Clear existing content
    frontendContainer.innerHTML = '';
    backendContainer.innerHTML = '';
    
    // Separate skills by type
    const frontendSkills = skills.filter(skill => skill.type === 'frontend');
    const backendSkills = skills.filter(skill => skill.type === 'backend');
    
    // Create skill items for frontend
    frontendSkills.forEach(skill => {
        const skillElement = createSkillElement(skill);
        frontendContainer.appendChild(skillElement);
    });
    
    // Create skill items for backend
    backendSkills.forEach(skill => {
        const skillElement = createSkillElement(skill);
        backendContainer.appendChild(skillElement);
    });
    
    // Initialize skill bars after skills are loaded
    setTimeout(() => {
        initSkillBars();
    }, 100);
}

// Create a skill element
function createSkillElement(skill) {
    const skillDiv = document.createElement('div');
    skillDiv.className = 'skill-item mb-3';
    
    skillDiv.innerHTML = `
        <div class="d-flex justify-content-between">
            <span>${skill.name}</span>
            <span>${skill.percentage}%</span>
        </div>
        <div class="progress">
            <div class="progress-bar" style="width: ${skill.percentage}%"></div>
        </div>
    `;
    
    return skillDiv;
}

// Display error message for skills
function displaySkillsError() {
    const frontendContainer = document.getElementById('frontendSkills');
    const backendContainer = document.getElementById('backendSkills');
    
    frontendContainer.innerHTML = '<p class="text-muted">Error loading frontend skills.</p>';
    backendContainer.innerHTML = '<p class="text-muted">Error loading backend skills.</p>';
}

// Display projects in the DOM
function displayProjects(projects) {
    const projectsContainer = document.getElementById('projectsContainer');
    
    if (!projectsContainer) {
        console.error('Projects container not found');
        return;
    }
    
    projectsContainer.innerHTML = ''; // Clear existing content
    
    projects.forEach((project, index) => {
        const projectCard = createProjectCard(project, index);
        projectsContainer.appendChild(projectCard);
    });
    
    // Re-initialize scroll animations for new project cards
    initProjectAnimations();
}

// Create individual project card
function createProjectCard(project, index) {
    const col = document.createElement('div');
    col.className = 'col-lg-4 col-md-6';
    
    // Create technology badges HTML
    const techBadges = project.technologyStack.map(tech => 
        `<span class="badge bg-info me-1">${tech}</span>`
    ).join('');
    
    col.innerHTML = `
        <div class="project-card h-100" style="opacity: 0; transform: translateY(20px); transition: all 0.6s ease;">
            <div class="project-image">
                <img src="${project.imageUrl}" alt="${project.projectName}" class="img-fluid" loading="lazy">
            </div>
            <div class="project-content p-4">
                <h5>${project.projectName}</h5>
                <p class="text-muted">${project.projectDescription}</p>
                <div class="project-tech">
                    ${techBadges}
                </div>
            </div>
        </div>
    `;
    
    return col;
}

// Initialize animations for project cards
function initProjectAnimations() {
    const projectCards = document.querySelectorAll('.project-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, Math.random() * 400);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    projectCards.forEach(card => {
        observer.observe(card);
    });
}

// Error handling - display fallback content
function displayProjectsError() {
    const projectsContainer = document.getElementById('projectsContainer');
    if (projectsContainer) {
        projectsContainer.innerHTML = `
            <div class="col-12 text-center">
                <div class="alert alert-warning" role="alert">
                    <i class="bi bi-exclamation-triangle me-2"></i>
                    Unable to load projects at the moment. Please try again later.
                </div>
            </div>
        `;
    }
}

// Optional: Add a function to filter projects by technology
function filterProjectsByTechnology(technology) {
    loadProjects().then(() => {
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach(card => {
            const techBadges = card.querySelectorAll('.badge');
            const hasTechnology = Array.from(techBadges).some(badge => 
                badge.textContent.toLowerCase().includes(technology.toLowerCase())
            );
            
            const parentCol = card.closest('.col-lg-4');
            if (hasTechnology || technology === '') {
                parentCol.style.display = 'block';
            } else {
                parentCol.style.display = 'none';
            }
        });
    });
}

// Optional: Add search functionality for projects
function searchProjects(searchTerm) {
    const projectCards = document.querySelectorAll('.project-card');
    const term = searchTerm.toLowerCase();
    
    projectCards.forEach(card => {
        const title = card.querySelector('h5').textContent.toLowerCase();
        const description = card.querySelector('.text-muted').textContent.toLowerCase();
        const technologies = Array.from(card.querySelectorAll('.badge'))
            .map(badge => badge.textContent.toLowerCase())
            .join(' ');
        
        const matches = title.includes(term) || 
                       description.includes(term) || 
                       technologies.includes(term);
        
        const parentCol = card.closest('.col-lg-4');
        parentCol.style.display = matches ? 'block' : 'none';
    });
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Theme toggle (bonus feature)
function initThemeToggle() {
    const themeToggle = document.createElement('button');
    themeToggle.className = 'btn btn-outline-light btn-sm position-fixed';
    themeToggle.style.cssText = 'top: 20px; right: 20px; z-index: 1000; border-radius: 50%; width: 50px; height: 50px;';
    themeToggle.innerHTML = '<i class="bi bi-moon"></i>';
    themeToggle.title = 'Toggle Theme';
    
    document.body.appendChild(themeToggle);
    
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-theme');
        const icon = this.querySelector('i');
        icon.className = document.body.classList.contains('dark-theme') ? 
            'bi bi-sun' : 'bi bi-moon';
    });
}

// Initialize theme toggle
// initThemeToggle();

// Performance optimization - lazy load images
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Console message for developers
console.log('%c👋 Hello Developer!', 'color: #667eea; font-size: 20px; font-weight: bold;');
console.log('%cThanks for checking out my portfolio code! Feel free to reach out if you have any questions.', 'color: #764ba2; font-size: 14px;');

/**
 * Initializes the custom country code dropdown with flags
 * Creates interactive dropdown functionality with keyboard navigation and validation
 * Handles click events, option selection, and visual feedback
 * @function initCustomCountrySelect
 * @returns {void}
 * @example
 * // Initialize the custom country select on page load
 * document.addEventListener('DOMContentLoaded', () => {
 *     initCustomCountrySelect();
 * });
 */
function initCustomCountrySelect() {
    const customSelect = document.getElementById('countryCodeSelect');
    const hiddenInput = document.getElementById('countryCode');
    const trigger = customSelect.querySelector('.custom-select-trigger');
    const options = customSelect.querySelectorAll('.custom-option');
    const selectedText = customSelect.querySelector('.selected-text');
    
    if (!customSelect) return;
    
    // Toggle dropdown
    trigger.addEventListener('click', function(e) {
        e.stopPropagation();
        customSelect.classList.toggle('open');
        
        // Close other dropdowns if any
        document.querySelectorAll('.custom-select.open').forEach(select => {
            if (select !== customSelect) {
                select.classList.remove('open');
            }
        });
    });
    
    // Handle option selection
    options.forEach(option => {
        option.addEventListener('click', function(e) {
            e.stopPropagation();
            
            const value = this.getAttribute('data-value');
            const text = this.textContent.trim();
            
            // Update display
            selectedText.textContent = text;
            selectedText.style.color = '#495057';
            
            // Update hidden input
            hiddenInput.value = value;
            
            // Remove selected class from all options
            options.forEach(opt => opt.classList.remove('selected'));
            
            // Add selected class to current option
            this.classList.add('selected');
            
            // Close dropdown
            customSelect.classList.remove('open');
            
            // Validate the field
            validateField(hiddenInput);
            
            // Update custom select validation state
            if (value) {
                customSelect.classList.remove('is-invalid');
                customSelect.classList.add('is-valid');
            }
        });
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function() {
        customSelect.classList.remove('open');
    });
    
    // Handle keyboard navigation
    customSelect.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            trigger.click();
        } else if (e.key === 'Escape') {
            customSelect.classList.remove('open');
        }
    });
    
    // Prevent dropdown from closing when scrolling inside
    customSelect.querySelector('.custom-options').addEventListener('click', function(e) {
        e.stopPropagation();
    });
}
