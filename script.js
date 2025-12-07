// Language translations
const translations = {
    ar: {
        direction: 'rtl',
        lang: 'ar'
    },
    fr: {
        direction: 'ltr',
        lang: 'fr'
    }
};

// Current language
let currentLang = 'ar';

// Switch language function
function switchLanguage(lang) {
    currentLang = lang;
    const html = document.documentElement;

    // Update direction and lang attribute
    html.setAttribute('dir', translations[lang].direction);
    html.setAttribute('lang', translations[lang].lang);

    // Update body direction
    document.body.setAttribute('dir', translations[lang].direction);

    // Update all translatable elements
    const translatableElements = document.querySelectorAll('[data-ar][data-fr]');
    translatableElements.forEach(el => {
        el.textContent = el.getAttribute(`data-${lang}`);
    });

    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById(`btn-${lang}`).classList.add('active');

    // Save preference
    localStorage.setItem('savex-lang', lang);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Check for saved language preference
    const savedLang = localStorage.getItem('savex-lang');
    if (savedLang && (savedLang === 'ar' || savedLang === 'fr')) {
        switchLanguage(savedLang);
    }

    // Add smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe feature cards and screenshot cards
    document.querySelectorAll('.feature-card, .screenshot-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
});

// Add parallax effect to hero background
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero-bg');
    if (hero) {
        const scrolled = window.pageYOffset;
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});
