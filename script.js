/* ========================================
   ETAH MORNING CLUB - JavaScript
   ======================================== */

// ========================================
// CLOUDINARY CONFIGURATION
// ========================================
// Replace these with your actual Cloudinary details
const CLOUDINARY_CONFIG = {
    cloudName: 'dca4lfbko', // Etah Morning Club Cloudinary
    // Add your image public IDs here
    images: {
        logo: 'WhatsApp_Image_2026-01-03_at_19.41.18_evb9wn', // EMC Logo
        hero: 'emc/hero-image', // Replace with your hero image public ID
        joinClub: 'emc/join-club', // Replace with your join club image public ID
        virtualSessions: 'emc/virtual-sessions', // Replace with your virtual sessions image public ID
        mission: 'emc/mission-image' // Replace with your mission image public ID
    }
};

// Function to generate Cloudinary URL
function getCloudinaryUrl(publicId, options = {}) {
    const { width = 'auto', height = 'auto', crop = 'fill', quality = 'auto', format = 'auto' } = options;

    let transformations = [];
    if (width !== 'auto') transformations.push(`w_${width}`);
    if (height !== 'auto') transformations.push(`h_${height}`);
    if (crop) transformations.push(`c_${crop}`);
    transformations.push(`q_${quality}`, `f_${format}`);

    const transformString = transformations.join(',');

    return `https://res.cloudinary.com/${CLOUDINARY_CONFIG.cloudName}/image/upload/${transformString}/${publicId}`;
}

// ========================================
// SOCIAL MEDIA LINKS
// ========================================
const SOCIAL_LINKS = {
    facebook: 'https://www.facebook.com/EtahMorningClub', // Etah Morning Club Facebook page
    instagram: '', // Add your Instagram URL here
    youtube: '', // Add your YouTube channel URL here
    whatsapp: '', // Add your WhatsApp link here
    linkedin: '' // Add your LinkedIn URL here
};

// ========================================
// INITIALIZE IMAGES FROM CLOUDINARY
// ========================================
function initializeCloudinaryImages() {
    // Only update images if Cloudinary is configured
    if (CLOUDINARY_CONFIG.cloudName === 'YOUR_CLOUD_NAME') {
        console.log('Cloudinary not configured. Using placeholder images.');
        return;
    }

    // Hero image
    const heroImage = document.getElementById('hero-image');
    if (heroImage) {
        heroImage.src = getCloudinaryUrl(CLOUDINARY_CONFIG.images.hero, { width: 1920, height: 1080 });
    }

    // Feature card images
    const featureImages = document.querySelectorAll('.feature-image img');
    if (featureImages[0]) {
        featureImages[0].src = getCloudinaryUrl(CLOUDINARY_CONFIG.images.joinClub, { width: 400, height: 300 });
    }
    if (featureImages[1]) {
        featureImages[1].src = getCloudinaryUrl(CLOUDINARY_CONFIG.images.virtualSessions, { width: 400, height: 300 });
    }

    // Mission image
    const missionImage = document.querySelector('.mission-image img');
    if (missionImage) {
        missionImage.src = getCloudinaryUrl(CLOUDINARY_CONFIG.images.mission, { width: 800, height: 600 });
    }
}

// ========================================
// INITIALIZE SOCIAL LINKS
// ========================================
function initializeSocialLinks() {
    const facebookLink = document.getElementById('facebook-link');
    const instagramLink = document.getElementById('instagram-link');

    if (facebookLink && SOCIAL_LINKS.facebook) {
        facebookLink.href = SOCIAL_LINKS.facebook;
        facebookLink.target = '_blank';
        facebookLink.rel = 'noopener noreferrer';
    }

    if (instagramLink && SOCIAL_LINKS.instagram) {
        instagramLink.href = SOCIAL_LINKS.instagram;
        instagramLink.target = '_blank';
        instagramLink.rel = 'noopener noreferrer';
    }
}

// ========================================
// MOBILE MENU TOGGLE
// ========================================
function initializeMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mainNav = document.querySelector('.main-nav');

    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }
}

// ========================================
// SMOOTH SCROLLING
// ========================================
function initializeSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ========================================
// HEADER SCROLL EFFECT
// ========================================
function initializeHeaderScroll() {
    const header = document.querySelector('.main-header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        }

        lastScroll = currentScroll;
    });
}

// ========================================
// ANIMATION ON SCROLL
// ========================================
function initializeScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe feature cards
    document.querySelectorAll('.feature-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Observe stats
    document.querySelectorAll('.stat').forEach(stat => {
        stat.style.opacity = '0';
        stat.style.transform = 'translateY(30px)';
        stat.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(stat);
    });
}

// Add CSS class for animation
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
    
    .main-nav.active {
        display: block;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: white;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        padding: 20px;
    }
    
    .main-nav.active ul {
        flex-direction: column;
        gap: 15px;
    }
`;
document.head.appendChild(style);

// ========================================
// IMAGE SLIDER FUNCTIONALITY
// ========================================
let currentSlide = 0;
let slideInterval;
const autoSlideDelay = 5000; // 5 seconds

function initializeSlider() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');

    if (slides.length === 0) return;

    // Start auto-sliding
    startAutoSlide();

    // Pause on hover
    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', stopAutoSlide);
        sliderContainer.addEventListener('mouseleave', startAutoSlide);
    }
}

function changeSlide(direction) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');

    if (slides.length === 0) return;

    // Remove active class from current slide
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');

    // Calculate new slide index
    currentSlide += direction;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    } else if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    // Add active class to new slide
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');

    // Reset auto-slide timer
    stopAutoSlide();
    startAutoSlide();
}

function goToSlide(index) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');

    if (slides.length === 0 || index === currentSlide) return;

    // Remove active class from current slide
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');

    // Set new slide
    currentSlide = index;

    // Add active class to new slide
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');

    // Reset auto-slide timer
    stopAutoSlide();
    startAutoSlide();
}

function startAutoSlide() {
    stopAutoSlide();
    slideInterval = setInterval(() => changeSlide(1), autoSlideDelay);
}

function stopAutoSlide() {
    if (slideInterval) {
        clearInterval(slideInterval);
    }
}

// ========================================
// INITIALIZE ALL
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    initializeCloudinaryImages();
    initializeSocialLinks();
    initializeMobileMenu();
    initializeSmoothScrolling();
    initializeHeaderScroll();
    initializeScrollAnimations();
    initializeSlider();

    console.log('Etah Morning Club website initialized!');
});
