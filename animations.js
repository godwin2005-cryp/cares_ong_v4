/**
 * IRES ONG - ANIMATIONS JAVASCRIPT AVANCÉES
 * Animations avancées inspirées du site envidevconsult.com
 */

class IRESAnimations {
    constructor() {
        this.isMobile = window.matchMedia('(max-width: 768px)').matches;
        this.init();
    }

    init() {
        // Désactiver animations lourdes sur mobile
        if (this.isMobile) {
            this.makeElementsVisible();
            return;
        }

        this.initScrollAnimations();
        this.initParallax();
        this.initMouseEffects();
        this.initCounterAnimations();
        this.initTextAnimations();
        this.initParticles();
        this.initMagneticButtons();
        this.initTiltEffect();
        this.initRevealAnimations();
        this.initSmoothScroll();
        this.initHeroAnimations();
        this.initCardAnimations();
        this.initNavigationAnimations();
        this.initHoverAnimations();
        this.initWaveAnimations();
        this.initFloatingElements();
    }

    // Rendre tous les éléments visibles sur mobile
    makeElementsVisible() {
        const selectors = [
            '.pillar-card, .action-card, .value-card, .vm-card',
            '.service-row, .service-small-card, .info-card',
            '.section-title, .about-content, .about-image',
            '.contact-form-wrapper, .contact-info, .animate-on-scroll'
        ];

        selectors.forEach(selector => {
            document.querySelectorAll(selector).forEach(el => {
                el.style.opacity = '1';
                el.style.transform = 'none';
                el.style.animation = 'none';
            });
        });

        // Cacher les particules sur mobile
        document.querySelectorAll('.particles-container').forEach(el => {
            el.style.display = 'none';
        });
    }

    // ========================================
    // SCROLL ANIMATIONS AVEC INTERSECTION OBSERVER
    // ========================================
    initScrollAnimations() {
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -10% 0px',
            threshold: [0, 0.1, 0.25, 0.5, 0.75, 1]
        };

        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                const delay = index * 100;

                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('is-visible');
                        this.animateElement(entry.target);
                    }, delay);
                }
            });
        }, observerOptions);

        // Observer tous les éléments animables
        const animatableElements = document.querySelectorAll(
            '.pillar-card, .action-card, .value-card, .vm-card, ' +
            '.service-row, .service-small-card, .info-card, .section-title, ' +
            '.about-content, .about-image, .contact-form-wrapper, .contact-info'
        );

        animatableElements.forEach(el => {
            el.classList.add('animate-on-scroll');
            scrollObserver.observe(el);
        });
    }

    animateElement(element) {
        const animationType = element.dataset.animation || 'fadeInUp';
        element.style.animation = `${animationType} 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards`;
        element.style.opacity = '1';
    }

    // ========================================
    // PARALLAX EFFECTS
    // ========================================
    initParallax() {
        const parallaxElements = document.querySelectorAll('.parallax');

        let ticking = false;

        const handleParallax = () => {
            const scrolled = window.pageYOffset;

            parallaxElements.forEach(el => {
                const speed = el.dataset.speed || 0.5;
                const yPos = -(scrolled * speed);
                el.style.transform = `translateY(${yPos}px)`;
            });

            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(handleParallax);
                ticking = true;
            }
        }, { passive: true });
    }

    // ========================================
    // MOUSE EFFECTS (Parallax souris)
    // ========================================
    initMouseEffects() {
        const mouseParallaxElements = document.querySelectorAll('.mouse-parallax');

        document.addEventListener('mousemove', (e) => {
            const mouseX = e.clientX / window.innerWidth - 0.5;
            const mouseY = e.clientY / window.innerHeight - 0.5;

            mouseParallaxElements.forEach(el => {
                const depth = el.dataset.depth || 20;
                const moveX = mouseX * depth;
                const moveY = mouseY * depth;

                el.style.transform = `translate(${moveX}px, ${moveY}px)`;
            });
        });
    }

    // ========================================
    // COUNTER ANIMATIONS
    // ========================================
    initCounterAnimations() {
        const counters = document.querySelectorAll('.counter');

        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }

    animateCounter(element) {
        const target = parseInt(element.dataset.target) || 0;
        const duration = parseInt(element.dataset.duration) || 2000;
        const step = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                element.textContent = target.toLocaleString();
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current).toLocaleString();
            }
        }, 16);
    }

    // ========================================
    // TEXT ANIMATIONS (Typing, Reveal)
    // ========================================
    initTextAnimations() {
        // Text reveal animation
        const textElements = document.querySelectorAll('.text-reveal');

        const textObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    this.revealText(entry.target);
                }
            });
        }, { threshold: 0.5 });

        textElements.forEach(el => textObserver.observe(el));

        // Typing effect
        const typingElements = document.querySelectorAll('.typing-text');
        typingElements.forEach(el => this.typeWriter(el));
    }

    revealText(element) {
        const text = element.textContent;
        element.innerHTML = '';

        text.split('').forEach((char, index) => {
            const span = document.createElement('span');
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.style.animationDelay = `${index * 0.03}s`;
            span.classList.add('char-reveal');
            element.appendChild(span);
        });
    }

    typeWriter(element) {
        const text = element.dataset.text || element.textContent;
        const speed = parseInt(element.dataset.speed) || 50;
        element.textContent = '';

        let i = 0;
        const type = () => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        };

        // Start typing when element is in view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(type, 500);
                    observer.unobserve(entry.target);
                }
            });
        });

        observer.observe(element);
    }

    // ========================================
    // PARTICLES SYSTEM
    // ========================================
    initParticles() {
        const particleContainers = document.querySelectorAll('.particles-container');

        particleContainers.forEach(container => {
            this.createParticles(container);
        });
    }

    createParticles(container) {
        const particleCount = parseInt(container.dataset.count) || 25;
        const colors = container.dataset.colors?.split(',') || ['#2E7D32', '#4CAF50', '#66BB6A'];

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');

            const size = Math.random() * 8 + 4;
            const color = colors[Math.floor(Math.random() * colors.length)];
            const left = Math.random() * 100;
            const duration = Math.random() * 20 + 10;
            const delay = Math.random() * 10;

            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: ${color};
                border-radius: 50%;
                left: ${left}%;
                opacity: ${Math.random() * 0.5 + 0.2};
                animation: float ${duration}s ease-in-out ${delay}s infinite;
                pointer-events: none;
            `;

            container.appendChild(particle);
        }
    }

    // ========================================
    // MAGNETIC BUTTONS
    // ========================================
    initMagneticButtons() {
        const magneticButtons = document.querySelectorAll('.magnetic');

        magneticButtons.forEach(button => {
            button.addEventListener('mousemove', (e) => {
                const rect = button.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                const strength = button.dataset.magnetic || 0.3;

                button.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
            });

            button.addEventListener('mouseleave', () => {
                button.style.transform = 'translate(0, 0)';
            });
        });
    }

    // ========================================
    // 3D TILT EFFECT
    // ========================================
    initTiltEffect() {
        const tiltElements = document.querySelectorAll('.tilt-3d');

        tiltElements.forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;

                el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
            });

            el.addEventListener('mouseleave', () => {
                el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
            });
        });
    }

    // ========================================
    // REVEAL ANIMATIONS
    // ========================================
    initRevealAnimations() {
        // Stagger children animations
        const staggerContainers = document.querySelectorAll('.stagger-container');

        staggerContainers.forEach(container => {
            const children = container.children;

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        Array.from(children).forEach((child, index) => {
                            setTimeout(() => {
                                child.style.opacity = '1';
                                child.style.transform = 'translateY(0)';
                            }, index * 100);
                        });
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.2 });

            Array.from(children).forEach(child => {
                child.style.opacity = '0';
                child.style.transform = 'translateY(30px)';
                child.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            });

            observer.observe(container);
        });
    }

    // ========================================
    // SMOOTH SCROLL
    // ========================================
    initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const offset = 80;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ========================================
    // HERO ANIMATIONS
    // ========================================
    initHeroAnimations() {
        const hero = document.querySelector('.hero');
        if (!hero) return;

        // Background parallax
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            hero.style.backgroundPositionY = `${scrolled * 0.5}px`;
        }, { passive: true });

        // Hero text animations
        const heroElements = hero.querySelectorAll('.hero-title, .hero-subtitle, .hero-buttons');
        heroElements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';

            setTimeout(() => {
                el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, 300 + (index * 200));
        });

        // Mouse parallax for hero
        hero.addEventListener('mousemove', (e) => {
            const mouseX = (e.clientX / window.innerWidth - 0.5) * 20;
            const mouseY = (e.clientY / window.innerHeight - 0.5) * 20;

            heroElements.forEach(el => {
                el.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
            });
        });
    }

    // ========================================
    // CARD ANIMATIONS
    // ========================================
    initCardAnimations() {
        const cards = document.querySelectorAll('.pillar-card, .action-card, .value-card, .vm-card, .service-small-card');

        cards.forEach(card => {
            // Shine effect on hover
            card.addEventListener('mouseenter', (e) => {
                const shine = document.createElement('div');
                shine.classList.add('card-shine');
                shine.style.cssText = `
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(
                        90deg,
                        transparent,
                        rgba(255, 255, 255, 0.3),
                        transparent
                    );
                    transition: left 0.6s ease;
                    pointer-events: none;
                `;

                card.style.position = 'relative';
                card.style.overflow = 'hidden';
                card.appendChild(shine);

                setTimeout(() => shine.style.left = '100%', 10);
                setTimeout(() => shine.remove(), 600);
            });

            // Scale effect
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-10px) scale(1.02)';
                card.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    // ========================================
    // NAVIGATION ANIMATIONS
    // ========================================
    initNavigationAnimations() {
        const header = document.querySelector('.header');
        const nav = document.querySelector('.nav');
        let lastScroll = 0;

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            // Header show/hide
            if (currentScroll > 100) {
                header.classList.add('nav-scrolled');

                if (currentScroll > lastScroll) {
                    // Scrolling down
                    header.style.transform = 'translateY(-100%)';
                } else {
                    // Scrolling up
                    header.style.transform = 'translateY(0)';
                }
            } else {
                header.classList.remove('nav-scrolled');
                header.style.transform = 'translateY(0)';
            }

            header.style.transition = 'transform 0.3s ease';
            lastScroll = currentScroll;
        }, { passive: true });

        // Nav link hover effect
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('mouseenter', () => {
                navLinks.forEach(l => {
                    if (l !== link) l.style.opacity = '0.5';
                });
            });

            link.addEventListener('mouseleave', () => {
                navLinks.forEach(l => {
                    l.style.opacity = '1';
                });
            });
        });
    }

    // ========================================
    // HOVER ANIMATIONS
    // ========================================
    initHoverAnimations() {
        // Button ripple effect
        const buttons = document.querySelectorAll('.btn');

        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                const rect = button.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const ripple = document.createElement('span');
                ripple.style.cssText = `
                    position: absolute;
                    background: rgba(255, 255, 255, 0.4);
                    border-radius: 50%;
                    transform: scale(0);
                    animation: ripple 0.6s linear;
                    pointer-events: none;
                    left: ${x}px;
                    top: ${y}px;
                    width: 20px;
                    height: 20px;
                    margin-left: -10px;
                    margin-top: -10px;
                `;

                button.style.position = 'relative';
                button.style.overflow = 'hidden';
                button.appendChild(ripple);

                setTimeout(() => ripple.remove(), 600);
            });
        });

        // Image zoom on hover
        const images = document.querySelectorAll('.hover-zoom');
        images.forEach(img => {
            img.addEventListener('mouseenter', () => {
                img.style.transform = 'scale(1.1)';
                img.style.transition = 'transform 0.5s ease';
            });

            img.addEventListener('mouseleave', () => {
                img.style.transform = 'scale(1)';
            });
        });
    }

    // ========================================
    // WAVE ANIMATIONS
    // ========================================
    initWaveAnimations() {
        const waveElements = document.querySelectorAll('.wave-animation');

        waveElements.forEach((el, index) => {
            el.style.animationDelay = `${index * 0.2}s`;
            el.classList.add('wave');
        });
    }

    // ========================================
    // FLOATING ELEMENTS
    // ========================================
    initFloatingElements() {
        const floaters = document.querySelectorAll('.float-animation');

        floaters.forEach((el, index) => {
            const duration = 3 + Math.random() * 2;
            const delay = index * 0.5;

            el.style.animation = `float ${duration}s ease-in-out ${delay}s infinite`;
        });
    }
}

// ========================================
// UTILITAIRES SUPPLÉMENTAIRES
// ========================================

// Spring animation function
function springAnimation(start, end, stiffness = 0.1, damping = 0.8) {
    let velocity = 0;
    let position = start;

    return function update() {
        const force = (end - position) * stiffness;
        velocity += force;
        velocity *= damping;
        position += velocity;

        return position;
    };
}

// Easing functions
const easing = {
    linear: t => t,
    easeInQuad: t => t * t,
    easeOutQuad: t => t * (2 - t),
    easeInOutQuad: t => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
    easeInCubic: t => t * t * t,
    easeOutCubic: t => (--t) * t * t + 1,
    easeInOutCubic: t => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1,
    easeOutBounce: t => {
        const n1 = 7.5625;
        const d1 = 2.75;
        if (t < 1 / d1) {
            return n1 * t * t;
        } else if (t < 2 / d1) {
            return n1 * (t -= 1.5 / d1) * t + 0.75;
        } else if (t < 2.5 / d1) {
            return n1 * (t -= 2.25 / d1) * t + 0.9375;
        } else {
            return n1 * (t -= 2.625 / d1) * t + 0.984375;
        }
    }
};

// Initialize animations when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new IRESAnimations();
});

// Form validation with animation
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const inputs = form.querySelectorAll('input[required], textarea[required]');
            let isValid = true;

            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.classList.add('shake');
                    input.style.borderColor = '#e74c3c';

                    setTimeout(() => {
                        input.classList.remove('shake');
                    }, 500);
                } else {
                    input.style.borderColor = '#e0e0e0';
                }
            });

            if (isValid) {
                // Success animation
                form.style.animation = 'fadeOutUp 0.5s ease forwards';

                setTimeout(() => {
                    showNotification('Message envoyé avec succès !', 'success');
                    form.reset();
                    form.style.animation = 'fadeInUp 0.5s ease forwards';
                }, 500);
            }
        });
    }
});

// Notification system
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;

    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #4CAF50, #2E7D32)' : 'linear-gradient(135deg, #e74c3c, #c0392b)'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 9999;
        animation: slideInRight 0.3s ease;
        display: flex;
        align-items: center;
        gap: 15px;
    `;

    document.body.appendChild(notification);

    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    });

    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease forwards';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Add shake animation keyframes
const shakeKeyframes = document.createElement('style');
shakeKeyframes.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
    
    @keyframes fadeOutUp {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes ripple {
        to {
            transform: scale(30);
            opacity: 0;
        }
    }
    
    @keyframes charReveal {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .char-reveal {
        display: inline-block;
        opacity: 0;
        animation: charReveal 0.5s ease forwards;
    }
    
    .shake {
        animation: shake 0.5s ease;
    }
    
    .animate-on-scroll {
        opacity: 0;
        transform: translateY(50px);
        transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .animate-on-scroll.is-visible {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(shakeKeyframes);

// Preloader
document.addEventListener('DOMContentLoaded', () => {
    const preloader = document.querySelector('.preloader');

    if (preloader) {
        window.addEventListener('load', () => {
            preloader.style.animation = 'fadeOut 0.5s ease forwards';
            setTimeout(() => {
                preloader.remove();
                document.body.classList.add('loaded');
            }, 500);
        });
    }
});

// Scroll to top button
document.addEventListener('DOMContentLoaded', () => {
    const scrollTopBtn = document.querySelector('.scroll-top');

    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 500) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        }, { passive: true });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
