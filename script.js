// Smooth scroll behavior for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Navbar background on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.8)';
    }
});

// Feature card click animation
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('click', function() {
        this.style.transform = 'scale(0.98)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    });
});

// CTA Button hover effects
document.querySelectorAll('.btn-cyan, .btn-outline-info').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 15px 30px rgba(0, 180, 204, 0.3)';
    });
    
    btn.addEventListener('mouseleave', function() {
        this.style.boxShadow = '';
    });
});

// Animate elements on scroll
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

// Observe all metric boxes and feature cards
document.querySelectorAll('.metric-box, .feature-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Carousel auto-play pause on hover
const carousel = document.getElementById('featuresCarousel');
if (carousel) {
    carousel.addEventListener('mouseenter', function() {
        const carouselInstance = new bootstrap.Carousel(this, { interval: false });
    });
    
    carousel.addEventListener('mouseleave', function() {
        const carouselInstance = new bootstrap.Carousel(this, { interval: 5000 });
    });
}

console.log('ANA Landing Page Loaded Successfully!');
