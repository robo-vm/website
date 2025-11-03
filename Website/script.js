// Typewriter Effect for Hero Subtitle
const typewriterElement = document.getElementById('typewriter');
const subtitles = [
    'Decentralized Autonomous Robot Network',
    'Blockchain-Powered Robotics',
    'No Central Server',
    'Transparent & Immutable',
    'VM-Secured AI Testing',
    'Smart Contract Coordination'
];

let currentSubtitleIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeWriter() {
    const currentSubtitle = subtitles[currentSubtitleIndex];
    
    if (isDeleting) {
        typewriterElement.textContent = currentSubtitle.substring(0, currentCharIndex - 1);
        currentCharIndex--;
        typingSpeed = 50;
    } else {
        typewriterElement.textContent = currentSubtitle.substring(0, currentCharIndex + 1);
        currentCharIndex++;
        typingSpeed = 100;
    }

    if (!isDeleting && currentCharIndex === currentSubtitle.length) {
        typingSpeed = 2000; // Pause at end
        isDeleting = true;
    } else if (isDeleting && currentCharIndex === 0) {
        isDeleting = false;
        currentSubtitleIndex = (currentSubtitleIndex + 1) % subtitles.length;
        typingSpeed = 500;
    }

    setTimeout(typeWriter, typingSpeed);
}

// Start typewriter effect
typeWriter();

// Mouse Parallax Effect
const parallaxElements = document.querySelectorAll('[data-mouse-parallax]');

// Mouse Tilt Effect
const tiltElements = document.querySelectorAll('[data-mouse-tilt]');

tiltElements.forEach(element => {
    element.addEventListener('mousemove', (e) => {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    });

    element.addEventListener('mouseleave', () => {
        element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
});

// Smooth Scrolling for Navigation Links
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

// Navbar Background on Scroll
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.background = 'rgba(11, 30, 62, 0.95)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(11, 30, 62, 0.5)';
        navbar.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// Intersection Observer for Fade-in Animations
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

// Observe all glass cards
document.querySelectorAll('.glass').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Chain Animation
const chainBlocks = document.querySelectorAll('.chain-block');
if (chainBlocks.length > 0) {
    let delay = 0;
    chainBlocks.forEach((block, index) => {
        block.style.animation = `chainPulse 2s ease-in-out infinite`;
        block.style.animationDelay = `${delay}s`;
        delay += 0.3;
    });
}

// Add chain pulse animation via CSS injection
const style = document.createElement('style');
style.textContent = `
    @keyframes chainPulse {
        0%, 100% {
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(210, 97, 143, 0.7);
        }
        50% {
            transform: scale(1.05);
            box-shadow: 0 0 0 10px rgba(210, 97, 143, 0);
        }
    }
`;
document.head.appendChild(style);

// Particle System Enhancement
const heroSection = document.querySelector('.hero-section');
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// Create floating particles on mouse move
function createFloatingParticle() {
    if (Math.random() > 0.95) { // Reduce frequency
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.background = 'rgba(210, 97, 143, 0.6)';
        particle.style.borderRadius = '50%';
        particle.style.left = mouseX + 'px';
        particle.style.top = mouseY + 'px';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '1';
        heroSection.appendChild(particle);

        const moveX = (Math.random() - 0.5) * 200;
        const moveY = (Math.random() - 0.5) * 200;

        particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${moveX}px, ${moveY}px) scale(0)`, opacity: 0 }
        ], {
            duration: 2000,
            easing: 'ease-out'
        }).onfinish = () => particle.remove();
    }
}

setInterval(createFloatingParticle, 100);

// Button Ripple Effect (works for both buttons and links styled as buttons)
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
    button.addEventListener('click', function(e) {
        // Don't prevent default navigation for links
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.5)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s ease-out';
        ripple.style.pointerEvents = 'none';

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Scroll to Top Button (optional enhancement)
let scrollTopBtn = null;

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        if (!scrollTopBtn) {
            scrollTopBtn = document.createElement('button');
            scrollTopBtn.innerHTML = '↑';
            scrollTopBtn.className = 'scroll-top-btn';
            scrollTopBtn.style.cssText = `
                position: fixed;
                bottom: 2rem;
                right: 2rem;
                width: 50px;
                height: 50px;
                border-radius: 50%;
                background: var(--accent);
                color: white;
                border: none;
                font-size: 1.5rem;
                cursor: pointer;
                z-index: 1000;
                opacity: 0;
                transition: opacity 0.3s ease;
                box-shadow: 0 4px 20px rgba(210, 97, 143, 0.4);
            `;
            scrollTopBtn.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
            document.body.appendChild(scrollTopBtn);
        }
        scrollTopBtn.style.opacity = '1';
    } else if (scrollTopBtn) {
        scrollTopBtn.style.opacity = '0';
    }
});

// Performance optimization: Throttle mouse events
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

// Apply throttling to mouse move events
const throttledMouseMove = throttle((e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;

    parallaxElements.forEach(element => {
        const speed = 0.5;
        const x = (mouseX - 0.5) * speed * 20;
        const y = (mouseY - 0.5) * speed * 20;
        element.style.transform = `translate(${x}px, ${y}px)`;
    });
}, 16); // ~60fps

// Use throttled version for parallax effect
document.addEventListener('mousemove', throttledMouseMove);

console.log('RoboVM Website Loaded Successfully! 🚀');

