/* ===================================
   MEL & MTP Website JavaScript
   Learn Today. Lead Tomorrow.
   =================================== */

// Configuration
const CONFIG = {
    whatsappNumber: '27765202005', // Primary WhatsApp number
    whatsappSecondary: '27764501868', // Secondary WhatsApp number
    whatsappDefaultMessage: 'Hello MEL & MTP, I would like to enquire about your intervention classes and educational programmes.'
};

/* ===================================
   1. PAGE LOAD & INITIALIZATION
   =================================== */
document.addEventListener('DOMContentLoaded', function() {
    // Hide loading screen
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.style.display = 'none';
        }
    }, 1000);
    
    // Initialize all features
    initNavigation();
    initScrollEffects();
    initSubjectTabs();
    initGallery();
    initLightbox();
    initFAQ();
    initForms();
    updateCurrentYear();
    initScrollReveal();
});

/* ===================================
   2. NAVIGATION
   =================================== */
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    // Hamburger menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger && navMenu) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (hamburger && navMenu) {
            if (!e.target.closest('.nav-wrapper')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        }
    });
}

/* ===================================
   3. SCROLL EFFECTS
   =================================== */
function initScrollEffects() {
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        // Navbar scroll effect
        if (navbar) {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
        
        // Back to top button
        if (backToTop) {
            if (window.scrollY > 300) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }
    });
    
    // Back to top button click
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Smooth scrolling for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

/* ===================================
   4. SUBJECT TABS
   =================================== */
function initSubjectTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            btn.classList.add('active');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

/* ===================================
   5. GALLERY FILTERS
   =================================== */
function initGallery() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filter gallery items
            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    item.classList.remove('hidden');
                    item.style.display = 'block';
                } else {
                    item.classList.add('hidden');
                    item.style.display = 'none';
                }
            });
        });
    });
}

/* ===================================
   6. LIGHTBOX
   =================================== */
let currentImageIndex = 0;
let galleryImages = [];

function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;
    
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.querySelector('.lightbox-caption');
    const closeBtn = document.querySelector('.lightbox-close');
    const prevBtn = document.querySelector('.lightbox-prev');
    const nextBtn = document.querySelector('.lightbox-next');
    
    // Collect all gallery images
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryImages = Array.from(galleryItems).map(item => {
        const img = item.querySelector('img');
        const overlay = item.querySelector('.gallery-overlay');
        return {
            src: img.src,
            alt: img.alt,
            title: overlay ? overlay.querySelector('h4')?.textContent : '',
            description: overlay ? overlay.querySelector('p')?.textContent : ''
        };
    });
    
    // Close lightbox
    if (closeBtn) {
        closeBtn.addEventListener('click', closeLightbox);
    }
    
    // Close on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
    
    // Navigation
    if (prevBtn) {
        prevBtn.addEventListener('click', showPrevImage);
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', showNextImage);
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (lightbox.classList.contains('active')) {
            if (e.key === 'ArrowLeft') {
                showPrevImage();
            } else if (e.key === 'ArrowRight') {
                showNextImage();
            }
        }
    });
}

function openLightbox(index) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.querySelector('.lightbox-caption');
    
    if (!lightbox || !lightboxImg || !galleryImages[index]) return;
    
    currentImageIndex = index;
    const image = galleryImages[index];
    
    lightboxImg.src = image.src;
    lightboxImg.alt = image.alt;
    
    if (lightboxCaption) {
        lightboxCaption.innerHTML = `<strong>${image.title}</strong><br>${image.description}`;
    }
    
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    openLightbox(currentImageIndex);
}

function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    openLightbox(currentImageIndex);
}

/* ===================================
   7. FAQ ACCORDION
   =================================== */
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        if (question) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Close all FAQ items
                faqItems.forEach(faq => faq.classList.remove('active'));
                
                // Open clicked item if it wasn't active
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        }
    });
}

/* ===================================
   8. FORM HANDLING
   =================================== */
function initForms() {
    // Registration Form
    const registrationForm = document.getElementById('registrationForm');
    if (registrationForm) {
        registrationForm.addEventListener('submit', handleRegistrationSubmit);
    }
    
    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
}

function handleRegistrationSubmit(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(e.target);
    
    // Get selected subjects
    const subjects = [];
    const subjectCheckboxes = document.querySelectorAll('input[name="subjects"]:checked');
    subjectCheckboxes.forEach(checkbox => {
        subjects.push(checkbox.value);
    });
    
    // Validate that at least one subject is selected
    if (subjects.length === 0) {
        alert('Please select at least one subject.');
        return;
    }
    
    // Check consent
    const consent = document.getElementById('consent');
    if (!consent.checked) {
        alert('Please provide consent to proceed with registration.');
        return;
    }
    
    // Build WhatsApp message
    let message = `*REGISTRATION ENQUIRY - MEL & MTP*\n\n`;
    message += `*Learner's Name:* ${formData.get('learnerName')}\n`;
    message += `*Parent/Guardian:* ${formData.get('guardianName')}\n`;
    message += `*Contact Number:* ${formData.get('contactNumber')}\n`;
    
    const email = formData.get('email');
    if (email) {
        message += `*Email:* ${email}\n`;
    }
    
    message += `*School:* ${formData.get('schoolName')}\n`;
    message += `*Grade:* ${formData.get('grade')}\n`;
    message += `*Subjects:* ${subjects.join(', ')}\n`;
    message += `*Programme:* ${formData.get('programme')}\n`;
    
    const additionalInfo = formData.get('additionalInfo');
    if (additionalInfo) {
        message += `*Additional Information:* ${additionalInfo}\n`;
    }
    
    // Send via WhatsApp
    sendWhatsAppMessage(message);
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(e.target);
    
    // Build WhatsApp message
    let message = `*CONTACT ENQUIRY - MEL & MTP*\n\n`;
    message += `*Name:* ${formData.get('fullName')}\n`;
    message += `*Contact Number:* ${formData.get('contactNumber')}\n`;
    
    const email = formData.get('emailAddress');
    if (email) {
        message += `*Email:* ${email}\n`;
    }
    
    message += `*Subject:* ${formData.get('subject')}\n`;
    message += `*Message:* ${formData.get('message')}\n`;
    
    // Send via WhatsApp
    sendWhatsAppMessage(message);
}

function sendWhatsAppMessage(message) {
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappURL, '_blank');
}

/* ===================================
   9. UPDATE CURRENT YEAR
   =================================== */
function updateCurrentYear() {
    const yearElements = document.querySelectorAll('#currentYear');
    const currentYear = new Date().getFullYear();
    yearElements.forEach(element => {
        element.textContent = currentYear;
    });
}

/* ===================================
   10. SCROLL REVEAL ANIMATIONS
   =================================== */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    
    if (reveals.length === 0) return;
    
    const revealOnScroll = () => {
        reveals.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    };
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check
}

/* ===================================
   11. FORM VALIDATION
   =================================== */
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[0-9\s\-\+\(\)]{10,}$/;
    return re.test(phone);
}

// Add real-time validation
document.addEventListener('DOMContentLoaded', () => {
    // Email validation
    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                this.style.borderColor = '#e74c3c';
                showValidationMessage(this, 'Please enter a valid email address');
            } else {
                this.style.borderColor = '';
                hideValidationMessage(this);
            }
        });
    });
    
    // Phone validation
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value && !validatePhone(this.value)) {
                this.style.borderColor = '#e74c3c';
                showValidationMessage(this, 'Please enter a valid phone number');
            } else {
                this.style.borderColor = '';
                hideValidationMessage(this);
            }
        });
    });
});

function showValidationMessage(input, message) {
    // Remove existing message
    hideValidationMessage(input);
    
    // Create and show new message
    const messageEl = document.createElement('small');
    messageEl.className = 'validation-message';
    messageEl.style.color = '#e74c3c';
    messageEl.style.fontSize = '0.875rem';
    messageEl.style.marginTop = '5px';
    messageEl.style.display = 'block';
    messageEl.textContent = message;
    
    input.parentNode.appendChild(messageEl);
}

function hideValidationMessage(input) {
    const existingMessage = input.parentNode.querySelector('.validation-message');
    if (existingMessage) {
        existingMessage.remove();
    }
}

/* ===================================
   12. LAZY LOADING IMAGES
   =================================== */
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });
    
    document.addEventListener('DOMContentLoaded', () => {
        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => imageObserver.observe(img));
    });
}

/* ===================================
   13. UTILITY FUNCTIONS
   =================================== */

// Debounce function for performance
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

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Apply throttle to scroll events for better performance
window.addEventListener('scroll', throttle(() => {
    // Scroll-based functionality here
}, 100));

/* ===================================
   14. ACCESSIBILITY ENHANCEMENTS
   =================================== */
document.addEventListener('DOMContentLoaded', () => {
    // Add keyboard navigation for hamburger menu
    const hamburger = document.getElementById('hamburger');
    if (hamburger) {
        hamburger.setAttribute('role', 'button');
        hamburger.setAttribute('aria-label', 'Toggle navigation menu');
        hamburger.setAttribute('tabindex', '0');
        
        hamburger.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                hamburger.click();
            }
        });
    }
    
    // Add aria labels to form inputs
    const inputs = document.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        const label = input.previousElementSibling;
        if (label && label.tagName === 'LABEL') {
            const labelText = label.textContent.replace('*', '').trim();
            input.setAttribute('aria-label', labelText);
        }
    });
});

/* ===================================
   15. CONSOLE MESSAGE
   =================================== */
console.log('%c MEL & MTP Website ', 'background: #F5B51B; color: #252525; font-size: 20px; font-weight: bold; padding: 10px;');
console.log('%c Learn Today. Lead Tomorrow. ', 'background: #102440; color: #F5B51B; font-size: 14px; padding: 5px;');
console.log('Website loaded successfully! 🎓');
