document.addEventListener('DOMContentLoaded', function() {
    // Select all internal navigation links (starting with #)
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    // Select all main content sections
    const sections = document.querySelectorAll('main section');
    // Get the dynamic height of the sticky header
    const headerHeight = document.querySelector('header').offsetHeight;

    // 1. SMOOTH SCROLL FUNCTIONALITY
    for (const link of navLinks) {
        link.addEventListener('click', smoothScroll);
    }

    function smoothScroll(event) {
        // Only proceed if the link is an internal anchor
        if (!event.currentTarget.getAttribute('href').startsWith('#')) {
             return;
        }

        event.preventDefault();
        const targetId = event.currentTarget.getAttribute('href');
        const targetPosition = document.querySelector(targetId).offsetTop;

        window.scrollTo({
            // Scroll to the position, compensating for the fixed header height and adding a small buffer (10px)
            top: targetPosition - headerHeight - 10,
            behavior: 'smooth'
        });
    }

    // 2. ACTIVE LINK TRACKER
    window.addEventListener('scroll', function() {
        let current = '';

        sections.forEach(section => {
            // Determine the vertical position of the section
            const sectionTop = section.offsetTop;
            
            // If the user's scroll position is past the top of the section (minus header height and buffer)
            if (scrollY >= sectionTop - headerHeight - 50) {
                current = section.getAttribute('id');
            }
        });

        // Remove 'active' class from all links
        navLinks.forEach(link => {
            link.classList.remove('active');
        });

        // Add 'active' class to the corresponding link
        const activeLink = document.querySelector('nav a[href="#' + current + '"]');
        if (activeLink) {
            activeLink.classList.add('active');
        }
    });

});
// --- NEW: HAMBURGER MENU TOGGLE ---
const menuToggle = document.getElementById('menuToggle');
const mainNavMenu = document.getElementById('main-nav-menu');

menuToggle.addEventListener('click', function() {
    // Toggles the 'open' class on the menu (which shows/hides it via CSS)
    mainNavMenu.classList.toggle('open');
});

// Close the menu when a link inside it is clicked (UX improvement)
mainNavMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function() {
        if (mainNavMenu.classList.contains('open')) {
            mainNavMenu.classList.remove('open');
        }
    });
});
// ------------------------------------

// ... The rest of your existing JS code for smooth scrolling and active link tracking follows here ...
// document.addEventListener('DOMContentLoaded', function() {
// ...
// Add this to your existing script.js or create a new file

// Loading animation
window.addEventListener('load', () => {
    setTimeout(() => {
        const loading = document.createElement('div');
        loading.className = 'loading';
        loading.innerHTML = '<div class="loading-spinner"></div>';
        document.body.appendChild(loading);
        
        setTimeout(() => {
            loading.remove();
        }, 1500);
    }, 300);
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Stagger animations for child elements
            const staggerItems = entry.target.querySelectorAll('.stagger-item');
            staggerItems.forEach((item, index) => {
                item.style.animationDelay = `${index * 0.1}s`;
            });
        }
    });
}, observerOptions);

// Observe sections
document.querySelectorAll('main section').forEach(section => {
    observer.observe(section);
});

// Observe skill categories
document.querySelectorAll('.skill-category').forEach(category => {
    observer.observe(category);
});

// Add hover sound effect (optional)
document.querySelectorAll('.cta-button, .project-card a, .skill-tag').forEach(element => {
    element.addEventListener('mouseenter', () => {
        element.style.transition = 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    });
});

// Mouse move parallax effect
document.addEventListener('mousemove', (e) => {
    const hero = document.querySelector('#hero');
    const x = (window.innerWidth - e.pageX * 2) / 100;
    const y = (window.innerHeight - e.pageY * 2) / 100;
    
    if (hero) {
        hero.style.transform = `translateX(${x}px) translateY(${y}px)`;
    }
});

// Add ripple effect to buttons
document.querySelectorAll('.cta-button, .nav-cta').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple 0.6s linear;
            width: ${size}px;
            height: ${size}px;
            top: ${y}px;
            left: ${x}px;
            pointer-events: none;
        `;
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);