// Main JavaScript for AccessTech website

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initLoadingScreen();
    initNavigation();
    initAccessibility();
    initThemeToggle();
    initHeroAnimations();
    initTechFilter();
    initTestimonialsSlider();
    initContactForm();
    initNewsletterForm();
    initBackToTop();
    initModals();
    initCounters();
    
    // Load dynamic content
    loadTechCards();
    loadNewsCards();
    loadResources();
    loadTestimonials();
});

// Loading Screen
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    
    // Simulate loading time
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        
        // Remove from DOM after animation completes
        setTimeout(() => {
            loadingScreen.remove();
        }, 500);
    }, 1500);
}

// Navigation
function initNavigation() {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    // Toggle mobile navigation
    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        nav.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            nav.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav') && nav.classList.contains('active')) {
            burger.classList.remove('active');
            nav.classList.remove('active');
            document.body.classList.remove('no-scroll');
        }
    });
}

// Accessibility Features
function initAccessibility() {
    const accessibilityToggle = document.getElementById('accessibilityToggle');
    const accessibilityPanel = document.getElementById('accessibilityPanel');
    const increaseFont = document.getElementById('increaseFont');
    const decreaseFont = document.getElementById('decreaseFont');
    const highContrast = document.getElementById('highContrast');
    const readPage = document.getElementById('readPage');
    
    // Toggle accessibility panel
    accessibilityToggle.addEventListener('click', () => {
        accessibilityPanel.classList.toggle('active');
    });
    
    // Increase font size
    increaseFont.addEventListener('click', () => {
        if (document.body.classList.contains('larger-text')) {
            return; // Already at maximum
        } else if (document.body.classList.contains('large-text')) {
            document.body.classList.remove('large-text');
            document.body.classList.add('larger-text');
        } else {
            document.body.classList.add('large-text');
        }
    });
    
    // Decrease font size
    decreaseFont.addEventListener('click', () => {
        if (document.body.classList.contains('larger-text')) {
            document.body.classList.remove('larger-text');
            document.body.classList.add('large-text');
        } else if (document.body.classList.contains('large-text')) {
            document.body.classList.remove('large-text');
        }
    });
    
    // Toggle high contrast
    highContrast.addEventListener('click', () => {
        document.documentElement.toggleAttribute('data-contrast');
        localStorage.setItem('highContrast', document.documentElement.hasAttribute('data-contrast'));
    });
    
    // Check for saved high contrast preference
    if (localStorage.getItem('highContrast') === 'true') {
        document.documentElement.setAttribute('data-contrast', 'high');
    }
    
    // Read page content (simplified version)
    readPage.addEventListener('click', () => {
        if ('speechSynthesis' in window) {
            // Stop any ongoing speech
            window.speechSynthesis.cancel();
            
            // Get main content
            const mainContent = document.getElementById('main-content');
            const text = mainContent ? mainContent.textContent : document.body.textContent;
            
            // Create speech utterance
            const utterance = new SpeechSynthesisUtterance(text.substring(0, 500)); // Limit to first 500 chars for demo
            utterance.lang = 'uk-UA';
            utterance.rate = 0.9;
            
            // Speak the text
            window.speechSynthesis.speak(utterance);
        } else {
            alert('Ваш браузер не підтримує функцію озвучення тексту.');
        }
    });
    
    // Close accessibility panel when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.accessibility-panel') && 
            !e.target.closest('#accessibilityToggle') && 
            accessibilityPanel.classList.contains('active')) {
            accessibilityPanel.classList.remove('active');
        }
    });
}

// Theme Toggle
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('i');
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }
    
    // Toggle theme
    themeToggle.addEventListener('click', () => {
        if (document.documentElement.getAttribute('data-theme') === 'dark') {
            document.documentElement.removeAttribute('data-theme');
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
            localStorage.setItem('theme', 'dark');
        }
    });
}

// Hero Animations
function initHeroAnimations() {
    // Create floating particles in hero section
    const heroParticles = document.getElementById('heroParticles');
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random properties
        const size = Math.random() * 5 + 2;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const animationDuration = Math.random() * 20 + 10;
        const animationDelay = Math.random() * 5;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}%`;
        particle.style.top = `${posY}%`;
        particle.style.animationDuration = `${animationDuration}s`;
        particle.style.animationDelay = `${animationDelay}s`;
        
        heroParticles.appendChild(particle);
    }
    
    // Add CSS for particles
    const style = document.createElement('style');
    style.textContent = `
        .particle {
            position: absolute;
            background-color: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            animation: floatParticle linear infinite;
        }
        
        @keyframes floatParticle {
            0% {
                transform: translateY(0) translateX(0);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100px) translateX(20px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Technology Filter
function initTechFilter() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    
    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Filter tech cards
            const category = button.getAttribute('data-category');
            filterTechCards(category);
        });
    });
}

function filterTechCards(category) {
    const techCards = document.querySelectorAll('.tech-card');
    
    techCards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
}

// Testimonials Slider
function initTestimonialsSlider() {
    const track = document.getElementById('testimonialTrack');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    let currentSlide = 0;
    
    if (!track) return;
    
    const slides = track.children;
    const slideCount = slides.length;
    
    // Set initial position
    updateSliderPosition();
    
    // Previous button
    prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + slideCount) % slideCount;
        updateSliderPosition();
    });
    
    // Next button
    nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % slideCount;
        updateSliderPosition();
    });
    
    function updateSliderPosition() {
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
    
    // Auto-advance slides
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slideCount;
        updateSliderPosition();
    }, 5000);
}

// Contact Form
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Simple validation
            if (!name || !email || !message) {
                showModal('Будь ласка, заповніть всі обов\'язкові поля.', 'error');
                return;
            }
            
            // In a real application, you would send the data to a server here
            // For this example, we'll just show a success message
            showModal('Дякуємо за ваше повідомлення! Ми зв\'яжемося з вами найближчим часом.');
            this.reset();
        });
    }
}

// Newsletter Form
function initNewsletterForm() {
    const newsletterForm = document.getElementById('newsletterForm');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            const agree = document.getElementById('newsletterAgree').checked;
            
            if (!email) {
                showModal('Будь ласка, введіть вашу email адресу.', 'error');
                return;
            }
            
            if (!agree) {
                showModal('Будь ласка, погодьтеся отримувати інформаційні матеріали.', 'error');
                return;
            }
            
            // In a real application, you would send the data to a server here
            showModal('Дякуємо за підписку на нашу розсилку!');
            this.reset();
        });
    }
}

// Back to Top Button
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Modals
function initModals() {
    const modal = document.getElementById('successModal');
    const modalClose = document.getElementById('modalClose');
    
    if (modalClose) {
        modalClose.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
}

function showModal(message, type = 'success') {
    const modal = document.getElementById('successModal');
    const modalMessage = document.getElementById('modalMessage');
    const modalIcon = modal.querySelector('.modal-icon i');
    
    modalMessage.textContent = message;
    
    if (type === 'error') {
        modalIcon.classList.remove('fa-check-circle');
        modalIcon.classList.add('fa-exclamation-circle');
        modalIcon.style.color = '#e74c3c';
    } else {
        modalIcon.classList.remove('fa-exclamation-circle');
        modalIcon.classList.add('fa-check-circle');
        modalIcon.style.color = '';
    }
    
    modal.classList.add('active');
}

// Animated Counters
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000; // 2 seconds
        const step = target / (duration / 16); // 60fps
        
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };
        
        // Start counter when element is in viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });
}

// Load Technology Cards
function loadTechCards() {
    const techGrid = document.querySelector('.tech-grid');
    
    if (!techGrid || !window.techData) return;
    
    techGrid.innerHTML = '';
    
    window.techData.forEach(tech => {
        const techCard = document.createElement('div');
        techCard.className = 'tech-card';
        techCard.setAttribute('data-category', tech.category);
        
        techCard.innerHTML = `
            <div class="tech-image">
                <img src="${tech.image}" alt="${tech.title}">
            </div>
            <div class="tech-content">
                <div class="tech-meta">
                    <span class="tech-category">${tech.categoryLabel}</span>
                    <span class="tech-price">${tech.price}</span>
                </div>
                <h3>${tech.title}</h3>
                <p>${tech.description}</p>
                <a href="#" class="read-more">Детальніше <i class="fas fa-arrow-right"></i></a>
            </div>
        `;
        
        techGrid.appendChild(techCard);
    });
}

// Load News Cards
function loadNewsCards() {
    const newsGrid = document.querySelector('.news-grid');
    
    if (!newsGrid || !window.newsData) return;
    
    newsGrid.innerHTML = '';
    
    window.newsData.forEach(news => {
        const newsCard = document.createElement('article');
        newsCard.className = 'news-card';
        
        newsCard.innerHTML = `
            <div class="news-image">
                <img src="${news.image}" alt="${news.title}">
            </div>
            <div class="news-content">
                <div class="news-date">${news.date}</div>
                <h3>${news.title}</h3>
                <p class="news-excerpt">${news.excerpt}</p>
                <a href="#" class="read-more">Читати далі <i class="fas fa-arrow-right"></i></a>
            </div>
        `;
        
        newsGrid.appendChild(newsCard);
    });
}

// Load Resources
function loadResources() {
    if (!window.resourcesData) return;
    
    // Load organizations
    const orgGrid = document.querySelector('#organizations .resources-grid');
    if (orgGrid) {
        orgGrid.innerHTML = '';
        window.resourcesData.organizations.forEach(org => {
            orgGrid.innerHTML += `
                <div class="resource-item">
                    <h4>${org.name}</h4>
                    <p>${org.description}</p>
                    <a href="${org.link}" class="resource-link" target="_blank">Відвідати сайт <i class="fas fa-external-link-alt"></i></a>
                </div>
            `;
        });
    }
    
    // Load tools
    const toolsGrid = document.querySelector('#tools .resources-grid');
    if (toolsGrid) {
        toolsGrid.innerHTML = '';
        window.resourcesData.tools.forEach(tool => {
            toolsGrid.innerHTML += `
                <div class="resource-item">
                    <h4>${tool.name}</h4>
                    <p>${tool.description}</p>
                    <a href="${tool.link}" class="resource-link" target="_blank">Завантажити <i class="fas fa-download"></i></a>
                </div>
            `;
        });
    }
    
    // Load grants
    const grantsGrid = document.querySelector('#grants .resources-grid');
    if (grantsGrid) {
        grantsGrid.innerHTML = '';
        window.resourcesData.grants.forEach(grant => {
            grantsGrid.innerHTML += `
                <div class="resource-item">
                    <h4>${grant.name}</h4>
                    <p>${grant.description}</p>
                    <a href="${grant.link}" class="resource-link" target="_blank">Детальніше <i class="fas fa-arrow-right"></i></a>
                </div>
            `;
        });
    }
    
    // Load education
    const educationGrid = document.querySelector('#education .resources-grid');
    if (educationGrid) {
        educationGrid.innerHTML = '';
        window.resourcesData.education.forEach(edu => {
            educationGrid.innerHTML += `
                <div class="resource-item">
                    <h4>${edu.name}</h4>
                    <p>${edu.description}</p>
                    <a href="${edu.link}" class="resource-link" target="_blank">Почати навчання <i class="fas fa-play-circle"></i></a>
                </div>
            `;
        });
    }
    
    // Initialize tab functionality
    initResourceTabs();
}

function initResourceTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab');
            
            // Remove active class from all buttons and panes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // Add active class to clicked button and corresponding pane
            button.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });
}

// Load Testimonials
function loadTestimonials() {
    const testimonialTrack = document.getElementById('testimonialTrack');
    
    if (!testimonialTrack || !window.testimonialsData) return;
    
    testimonialTrack.innerHTML = '';
    
    window.testimonialsData.forEach(testimonial => {
        const slide = document.createElement('div');
        slide.className = 'testimonial-slide';
        
        slide.innerHTML = `
            <div class="testimonial-card">
                <div class="testimonial-avatar">
                    <img src="${testimonial.avatar}" alt="${testimonial.author}">
                </div>
                <p class="testimonial-text">"${testimonial.text}"</p>
                <div class="testimonial-author">${testimonial.author}</div>
                <div class="testimonial-role">${testimonial.role}</div>
            </div>
        `;
        
        testimonialTrack.appendChild(slide);
    });
}
