// ===================================
// JavaScript for NOHS Website
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // Mobile Navigation Toggle
    // ===================================
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a nav link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
    
    // ===================================
    // Sticky Header on Scroll
    // ===================================
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // ===================================
    // Carousel / Hero Banner
    // ===================================
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (slides.length > 0) {
        let currentSlide = 0;
        let slideInterval;
        let isTransitioning = false;
        
        // Function to show a specific slide
        function showSlide(index) {
            // Prevent multiple transitions at once
            if (isTransitioning) return;
            
            // Remove active class from all slides and indicators
            slides.forEach(slide => slide.classList.remove('active'));
            indicators.forEach(indicator => indicator.classList.remove('active'));
            
            // Handle wrap-around
            if (index >= slides.length) {
                currentSlide = 0;
            } else if (index < 0) {
                currentSlide = slides.length - 1;
            } else {
                currentSlide = index;
            }
            
            // Mark as transitioning
            isTransitioning = true;
            
            // Add active class to current slide and indicator
            slides[currentSlide].classList.add('active');
            indicators[currentSlide].classList.add('active');
            
            // Reset transition lock after animation completes (800ms = CSS transition)
            setTimeout(() => {
                isTransitioning = false;
            }, 800);
        }
        
        // Function to go to next slide
        function nextSlide() {
            showSlide(currentSlide + 1);
        }
        
        // Function to go to previous slide
        function prevSlide() {
            showSlide(currentSlide - 1);
        }
        
        // Auto-play carousel
        function startCarousel() {
            stopCarousel(); // Clear any existing interval
            slideInterval = setInterval(nextSlide, 4000); // Change slide every 4 seconds
        }
        
        function stopCarousel() {
            if (slideInterval) {
                clearInterval(slideInterval);
                slideInterval = null;
            }
        }
        
        // Event listeners for navigation buttons
        if (prevBtn && nextBtn) {
            prevBtn.addEventListener('click', function() {
                prevSlide();
                stopCarousel();
                startCarousel(); // Restart auto-play after manual navigation
            });
            
            nextBtn.addEventListener('click', function() {
                nextSlide();
                stopCarousel();
                startCarousel();
            });
        }
        
        // Event listeners for indicators
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', function() {
                showSlide(index);
                stopCarousel();
                startCarousel();
            });
        });
        
        // Carousel no longer pauses on hover - keeps consistent 4-second timing
        
        // Add keyboard navigation for carousel
        document.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowLeft') {
                prevSlide();
                stopCarousel();
                startCarousel();
            } else if (e.key === 'ArrowRight') {
                nextSlide();
                stopCarousel();
                startCarousel();
            }
        });
        
        // Initialize first slide immediately
        setTimeout(() => {
            slides[0].classList.add('active');
            indicators[0].classList.add('active');
        }, 0);
        
        // Start the carousel after a brief delay to ensure DOM is ready
        setTimeout(() => {
            startCarousel();
        }, 100);
    }
    
    // ===================================
    // Scroll Animations (Simple AOS Alternative)
    // ===================================
    const animatedElements = document.querySelectorAll('[data-aos]');
    
    function checkScroll() {
        animatedElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;
            const windowHeight = window.innerHeight;
            
            // Trigger animation when element is in viewport
            if (elementTop < windowHeight * 0.85 && elementBottom > 0) {
                element.classList.add('aos-animate');
            }
        });
    }
    
    // Initial check
    checkScroll();
    
    // Check on scroll with throttle for performance
    let ticking = false;
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                checkScroll();
                ticking = false;
            });
            ticking = true;
        }
    });
    
    // ===================================
    // Scroll to Top Button
    // ===================================
    const scrollTopBtn = document.getElementById('scrollTop');
    
    if (scrollTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 500) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });
        
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ===================================
    // Add Entrance Animation Delays
    // ===================================
    const highlightCards = document.querySelectorAll('.highlight-card');
    highlightCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });
    
    const newsCards = document.querySelectorAll('.news-card');
    newsCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });
    
    const developerCards = document.querySelectorAll('.developer-card');
    developerCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });
    
    // ===================================
    // Image Placeholder Gradient Variation
    // ===================================
    const imagePlaceholders = document.querySelectorAll('.image-placeholder');
    const gradients = [
        'linear-gradient(135deg, #7D1E1E, #5A0F0F)',
        'linear-gradient(135deg, #9B2C2C, #7D1E1E)',
        'linear-gradient(45deg, #7D1E1E, #B8941F)',
        'linear-gradient(135deg, #5A0F0F, #D4AF37)',
        'linear-gradient(90deg, #8B1E1E, #C41E1E)'
    ];
    
    imagePlaceholders.forEach((placeholder, index) => {
        const gradientIndex = index % gradients.length;
        // Only apply if it doesn't have a background image
        if (!placeholder.style.backgroundImage) {
            placeholder.style.background = gradients[gradientIndex];
        }
    });
    
    // ===================================
    // Smooth Page Load
    // ===================================
    document.body.style.opacity = '0';
    window.addEventListener('load', function() {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    });
    
    // ===================================
    // Active Page Navigation Highlighting
    // ===================================
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinksAll = document.querySelectorAll('.nav-link');
    
    navLinksAll.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // ===================================
    // Lazy Load Images (for future use)
    // ===================================
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
    
    // ===================================
    // Add Parallax Effect to Hero
    // ===================================
    const hero = document.querySelector('.hero');
    
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const parallax = scrolled * 0.3;
            hero.style.transform = `translateY(${parallax}px)`;
        });
    }
    
    // ===================================
    // Console Welcome Message
    // ===================================
    console.log('%c🎓 Welcome to Negros Occidental High School Website', 
        'color: #7D1E1E; font-size: 20px; font-weight: bold; text-shadow: 2px 2px 4px rgba(212, 175, 55, 0.3);');
    console.log('%c✨ Excellence Since 1902 ✨', 
        'color: #D4AF37; font-size: 16px; font-weight: bold;');
    console.log('%cDeveloped with ❤️ by the NOHS Web Team', 
        'color: #5A0F0F; font-size: 14px;');
    
    // ===================================
    // Performance Monitoring
    // ===================================
    window.addEventListener('load', function() {
        if (performance.timing) {
            const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
            console.log(`%c⚡ Page loaded in ${loadTime}ms`, 'color: #D4AF37; font-weight: bold;');
        }
    });
    
    // ===================================
    // Add Interactive Logo Animation
    // ===================================
    const logoIcon = document.querySelector('.logo-icon');
    if (logoIcon) {
        let rotationDegree = 0;
        logoIcon.addEventListener('click', function() {
            rotationDegree += 360;
            this.style.transform = `rotate(${rotationDegree}deg)`;
            this.style.transition = 'transform 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        });
    }
    
    // ===================================
    // Card Hover Sound Effect (Optional)
    // ===================================
    const cards = document.querySelectorAll('.highlight-card, .news-card, .developer-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
        });
    });
    
    // ===================================
    // Announcement Card Click Handler
    // ===================================
    const announcementCards = document.querySelectorAll('.announcement-card');
    
    announcementCards.forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', function() {
            // Add your click behavior here
            console.log('Announcement clicked');
        });
    });
    
});

// ===================================
// Additional Utility Functions
// ===================================

// Format date utility
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', options);
}

// Truncate text utility
function truncateText(text, maxLength) {
    if (text.length > maxLength) {
        return text.substring(0, maxLength) + '...';
    }
    return text;
}

// Email validation utility
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

// Share on social media
function shareOnSocialMedia(platform, url, title) {
    let shareUrl;
    
    switch(platform) {
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
            break;
        case 'linkedin':
            shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
            break;
        default:
            return;
    }
    
    window.open(shareUrl, '_blank', 'width=600,height=400');
}

// Print page function
function printPage() {
    window.print();
}

// Scroll to element
function scrollToElement(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        const headerHeight = document.getElementById('header').offsetHeight;
        const elementPosition = element.offsetTop - headerHeight;
        
        window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
        });
    }
}