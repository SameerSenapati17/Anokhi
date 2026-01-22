/**
 * ANOKHI Website - Interactive JavaScript
 * Handles smooth scrolling, navbar effects, animations, and mobile menu
 */

(function() {
    'use strict';

    // ============================================
    // Navbar Scroll Effect
    // ============================================
    
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    function handleNavbarScroll() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', handleNavbarScroll);
    handleNavbarScroll(); // Initial check

    // ============================================
    // Smooth Scroll for Navigation Links
    // ============================================
    
    const navLinks = document.querySelectorAll('.nav-link, .footer-nav a, .dropdown-item');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Handle anchor links on same page
            if (href && href.includes('#')) {
                const parts = href.split('#');
                const currentPage = window.location.pathname.split('/').pop() || 'index.html';
                const targetPage = parts[0] || currentPage;
                const targetId = parts[1];
                
                // If it's a different page, let the browser handle navigation
                if (targetPage !== currentPage) {
                    return; // Let browser navigate normally
                }
                
                // If same page, handle smooth scroll
                if (targetId) {
                    e.preventDefault();
                    const targetElement = document.getElementById(targetId);
                    
                    if (targetElement) {
                        const offsetTop = targetElement.offsetTop - 80;
                        
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                        
                        closeMobileMenu();
                    }
                }
            }
        });
    });
    
    // Handle hash links on page load
    window.addEventListener('load', function() {
        const hash = window.location.hash;
        if (hash) {
            const targetId = hash.substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                setTimeout(() => {
                    const offsetTop = targetElement.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }, 100);
            }
        }
    });

    // ============================================
    // Mobile Menu Toggle
    // ============================================
    
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navLinksContainer = document.querySelector('.nav-links');
    
    function toggleMobileMenu() {
        mobileMenuToggle.classList.toggle('active');
        navLinksContainer.classList.toggle('active');
    }
    
    function closeMobileMenu() {
        mobileMenuToggle.classList.remove('active');
        navLinksContainer.classList.remove('active');
    }
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navbar.contains(e.target) && navLinksContainer.classList.contains('active')) {
            closeMobileMenu();
        }
    });

    // ============================================
    // Intersection Observer for Scroll Animations
    // ============================================
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate on scroll
    const animatedElements = document.querySelectorAll('.craft-card, .collection-card, .about-content');
    animatedElements.forEach(el => {
        // Only observe if not already animated by CSS
        if (!el.classList.contains('fade-in')) {
            observer.observe(el);
        }
    });

    // ============================================
    // Image Lazy Loading Enhancement
    // ============================================
    
    const images = document.querySelectorAll('img');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => {
            imageObserver.observe(img);
        });
    }

    // ============================================
    // Parallax Effect for Hero Section (Subtle)
    // ============================================
    
    const heroSection = document.querySelector('.hero-section');
    
    if (heroSection && window.innerWidth > 768) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const heroContent = heroSection.querySelector('.hero-content');
            
            if (heroContent && scrolled < window.innerHeight) {
                const parallaxValue = scrolled * 0.3;
                heroContent.style.transform = `translateY(${parallaxValue}px)`;
                heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
            }
        });
    }

    // ============================================
    // Collection Card Hover Effects
    // ============================================
    
    const collectionCards = document.querySelectorAll('.collection-card');
    
    collectionCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });

    // ============================================
    // Craft Card Interactive Effects
    // ============================================
    
    const craftCards = document.querySelectorAll('.craft-card');
    
    craftCards.forEach(card => {
        const image = card.querySelector('.craft-image');
        
        card.addEventListener('mousemove', function(e) {
            if (window.innerWidth > 768) {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const moveX = (x - centerX) / 20;
                const moveY = (y - centerY) / 20;
                
                if (image) {
                    image.style.transform = `scale(1.05) translate(${moveX}px, ${moveY}px)`;
                }
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (image) {
                image.style.transform = 'scale(1) translate(0, 0)';
            }
        });
    });

    // ============================================
    // Performance Optimization: Throttle Scroll Events
    // ============================================
    
    function throttle(func, wait) {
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
    
    // Apply throttling to scroll-heavy functions
    window.addEventListener('scroll', throttle(handleNavbarScroll, 10));

    // ============================================
    // Shop Switching Functionality
    // ============================================
    
    const shopItems = document.querySelectorAll('.shop-item');
    const shopDetails = document.querySelectorAll('.shop-detail');
    
    shopItems.forEach(item => {
        item.addEventListener('click', function() {
            const shopId = this.getAttribute('data-shop');
            
            // Remove active class from all items
            shopItems.forEach(i => i.classList.remove('active'));
            shopDetails.forEach(d => {
                d.classList.remove('active');
                d.style.opacity = '0';
            });
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Show corresponding shop detail
            const targetShop = document.getElementById(`shop-${shopId}`);
            if (targetShop) {
                setTimeout(() => {
                    targetShop.classList.add('active');
                    targetShop.style.opacity = '1';
                }, 50);
            }
        });
    });

    // ============================================
    // Contact Form Handling
    // ============================================
    
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value
            };
            
            // Simple validation
            if (!formData.name || !formData.email || !formData.message) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // Here you would typically send the data to a server
            // For now, we'll just show a success message
            alert('Thank you for your message! We will get back to you soon.');
            
            // Reset form
            contactForm.reset();
        });
    }

    // ============================================
    // Dropdown Menu Mobile Handling
    // ============================================
    
    const dropdownTriggers = document.querySelectorAll('.dropdown-trigger');
    
    dropdownTriggers.forEach(trigger => {
        trigger.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                e.stopPropagation();
                const dropdown = this.parentElement.querySelector('.dropdown-menu');
                if (dropdown) {
                    // Close all other dropdowns
                    document.querySelectorAll('.dropdown-menu').forEach(menu => {
                        if (menu !== dropdown) {
                            menu.classList.remove('active');
                        }
                    });
                    // Toggle current dropdown
                    dropdown.classList.toggle('active');
                }
            }
        });
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            if (!e.target.closest('.nav-dropdown')) {
                document.querySelectorAll('.dropdown-menu').forEach(menu => {
                    menu.classList.remove('active');
                });
            }
        }
    });

    // ============================================
    // Console Welcome Message
    // ============================================
    
    console.log('%c ANOKHI ', 'background: #8B7355; color: #FAF9F6; padding: 10px; font-size: 16px; font-weight: bold;');
    console.log('%c Contemporary Crafted Textiles ', 'color: #8B7355; font-size: 12px;');
    console.log('Handcrafted with care since 1970');

})();
