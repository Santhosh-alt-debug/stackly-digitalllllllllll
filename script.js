// DOM Elements
const navLinks = document.querySelectorAll('.nav-link, .footer-link');
const mobileToggle = document.querySelector('.mobile-toggle');
const navMenu = document.querySelector('.nav-links');
const contactForm = document.getElementById('contactForm');
const newsletterForm = document.getElementById('newsletterForm');
const navbar = document.querySelector('.navbar');
const mainLogo = document.getElementById('main-logo');
const footerLogo = document.querySelector('.footer-logo');
const loadingOverlay = document.getElementById('loading-overlay');

// Variables
let lastScrollY = window.scrollY;
let scrollTimeout;
let refreshTimer;

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    console.log('Page loaded - initializing...');
    
    // Initialize AOS Animation Library
    initAOS();
    
    initLogoRefresh();
    initNavbarScroll();
    setupStatsAnimation();
    initMobileMenu();
    initForms();
    initSmoothScrolling();
    updateActiveNav();
    initLazyLoading();
});

// Initialize AOS
function initAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            offset: 100,
            delay: 100,
            easing: 'ease-in-out',
            disable: function() {
                return window.innerWidth < 768;
            }
        });
    }
    
    window.addEventListener('resize', function() {
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
    });
}

// Lazy Loading for images
function initLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    } else {
        images.forEach(img => img.classList.add('loaded'));
    }
}

// ===== MOBILE MENU - COMPLETELY FIXED =====
function initMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-links');
    
    if (!mobileToggle || !navMenu) return;
    
    // Toggle menu on hamburger click
    mobileToggle.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        // Toggle menu
        navMenu.classList.toggle('active');
        
        // Toggle icon
        const icon = this.querySelector('i');
        if (icon.classList.contains('fa-bars')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
    
    // Close menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                navMenu.classList.remove('active');
                const icon = document.querySelector('.mobile-toggle i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            if (!e.target.closest('.nav-links') && !e.target.closest('.mobile-toggle')) {
                navMenu.classList.remove('active');
                const icon = document.querySelector('.mobile-toggle i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        }
    });
    
    // Close menu on resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            navMenu.classList.remove('active');
            const icon = document.querySelector('.mobile-toggle i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    });
}

// ===== LOGO REFRESH SIMULATION =====
function initLogoRefresh() {
    if (mainLogo) {
        mainLogo.addEventListener('click', function(e) {
            e.preventDefault();
            simulatePageRefresh();
            
            setTimeout(() => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#home' || link.getAttribute('href') === 'index.html#home') {
                        link.classList.add('active');
                    }
                });
            }, 1500);
        });
    }
    
    if (footerLogo) {
        footerLogo.addEventListener('click', function(e) {
            e.preventDefault();
            simulatePageRefresh();
            
            setTimeout(() => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#home' || link.getAttribute('href') === 'index.html#home') {
                        link.classList.add('active');
                    }
                });
            }, 1500);
        });
    }
}

function simulatePageRefresh() {
    loadingOverlay.classList.add('active');
    
    if (refreshTimer) {
        clearTimeout(refreshTimer);
    }
    
    refreshTimer = setTimeout(() => {
        loadingOverlay.classList.remove('active');
    }, 1500);
}

// Navbar scroll behavior
function initNavbarScroll() {
    handleNavbarScroll();
    
    window.addEventListener('scroll', function() {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(handleNavbarScroll, 10);
    });
}

function handleNavbarScroll() {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScrollY = currentScrollY;
}

// Update active navigation link
function updateActiveNav() {
    const sections = document.querySelectorAll('section');
    
    function updateActive() {
        let current = '';
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href && href.includes('#')) {
                link.classList.remove('active');
                const hash = href.split('#')[1];
                if (hash === current) {
                    link.classList.add('active');
                }
            }
        });
    }
    
    updateActive();
    
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(updateActive, 100);
    });
}

// Statistics animation
function setupStatsAnimation() {
    const statsContainer = document.querySelector('.stats-container');
    if (!statsContainer) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    observer.observe(statsContainer);
}

function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const originalText = stat.textContent;
        const isPercentage = originalText.includes('%');
        const isPlus = originalText.includes('+');
        const targetValue = parseInt(originalText.replace(/[^0-9]/g, ''));
        let currentValue = 0;
        const duration = 2000;
        const startTime = Date.now();
        
        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            currentValue = Math.floor(targetValue * easeOutQuart);
            
            if (progress < 1) {
                stat.textContent = currentValue + (isPercentage ? '%' : isPlus ? '+' : '');
                requestAnimationFrame(animate);
            } else {
                stat.textContent = originalText;
            }
        };
        
        animate();
    });
}

// Form handling
function initForms() {
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = this.querySelector('#contact-name')?.value;
            const email = this.querySelector('#contact-email')?.value;
            const subject = this.querySelector('#contact-subject')?.value;
            const message = this.querySelector('#contact-message')?.value;
            
            if (!name || !email || !subject || !message) {
                alert('Please fill in all fields.');
                return;
            }
            
            alert(`Thank you, ${name}! Your message has been received. We'll get back to you at ${email} soon.`);
            this.reset();
        });
    }
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('#newsletter-email').value;
            
            if (!email) {
                alert('Please enter your email address.');
                return;
            }
            
            window.location.href = '404.html';
        });
    }
}

// Smooth scrolling
function initSmoothScrolling() {
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href && href.includes('#') && !href.includes('404.html')) {
                e.preventDefault();
                
                const hash = href.split('#')[1];
                const targetElement = document.getElementById(hash);
                
                if (targetElement) {
                    const navbarHeight = navbar.offsetHeight;
                    const targetPosition = targetElement.offsetTop - navbarHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// Handle window resize
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        if (window.innerWidth > 768 && mobileToggle) {
            navMenu.classList.remove('active');
            const icon = mobileToggle.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
        
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
    }, 250);
});

// Handle page visibility change
document.addEventListener('visibilitychange', function() {
    if (!document.hidden) {
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
    }
});