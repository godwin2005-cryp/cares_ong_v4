// ========================================
// CARES ONG - Notifications & Feedback Premium
// ========================================

class NotificationSystem {
    constructor() {
        this.container = null;
        this.notifications = [];
        this.init();
    }
    
    init() {
        // Créer le conteneur de notifications
        this.container = document.createElement('div');
        this.container.className = 'notification-container';
        this.container.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 100000;
            display: flex;
            flex-direction: column;
            gap: 12px;
            pointer-events: none;
        `;
        document.body.appendChild(this.container);
        
        // Injecter les styles
        this.injectStyles();
    }
    
    injectStyles() {
        const styles = document.createElement('style');
        styles.textContent = `
            .notification-container {
                font-family: 'Montserrat', sans-serif;
            }
            
            .notification {
                background: rgba(255, 255, 255, 0.95);
                backdrop-filter: blur(20px);
                border-radius: 16px;
                padding: 16px 24px;
                min-width: 320px;
                max-width: 400px;
                box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
                border: 1px solid rgba(255, 255, 255, 0.2);
                display: flex;
                align-items: center;
                gap: 16px;
                transform: translateX(120%);
                opacity: 0;
                transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                pointer-events: auto;
                position: relative;
                overflow: hidden;
            }
            
            .notification.show {
                transform: translateX(0);
                opacity: 1;
            }
            
            .notification::before {
                content: '';
                position: absolute;
                left: 0;
                top: 0;
                bottom: 0;
                width: 4px;
                background: #2E7D32;
            }
            
            .notification.success::before { background: #4CAF50; }
            .notification.error::before { background: #f44336; }
            .notification.warning::before { background: #ff9800; }
            .notification.info::before { background: #2196F3; }
            
            .notification-icon {
                width: 44px;
                height: 44px;
                border-radius: 12px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 1.3rem;
                flex-shrink: 0;
            }
            
            .notification.success .notification-icon {
                background: rgba(76, 175, 80, 0.15);
                color: #4CAF50;
            }
            
            .notification.error .notification-icon {
                background: rgba(244, 67, 54, 0.15);
                color: #f44336;
            }
            
            .notification.warning .notification-icon {
                background: rgba(255, 152, 0, 0.15);
                color: #ff9800;
            }
            
            .notification.info .notification-icon {
                background: rgba(33, 150, 243, 0.15);
                color: #2196F3;
            }
            
            .notification-content {
                flex: 1;
            }
            
            .notification-title {
                font-weight: 600;
                font-size: 1rem;
                color: #1a1a1a;
                margin-bottom: 4px;
            }
            
            .notification-message {
                font-size: 0.9rem;
                color: #666;
                line-height: 1.4;
            }
            
            .notification-close {
                width: 32px;
                height: 32px;
                border: none;
                background: rgba(0, 0, 0, 0.05);
                border-radius: 8px;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                color: #666;
                transition: all 0.2s ease;
                flex-shrink: 0;
            }
            
            .notification-close:hover {
                background: rgba(0, 0, 0, 0.1);
                color: #333;
                transform: rotate(90deg);
            }
            
            .notification-progress {
                position: absolute;
                bottom: 0;
                left: 4px;
                right: 0;
                height: 3px;
                background: rgba(0, 0, 0, 0.05);
            }
            
            .notification-progress-bar {
                height: 100%;
                background: linear-gradient(90deg, #2E7D32, #4CAF50);
                width: 100%;
                transform-origin: left;
                animation: progress-shrink linear forwards;
            }
            
            .notification.success .notification-progress-bar {
                background: linear-gradient(90deg, #4CAF50, #81C784);
            }
            
            .notification.error .notification-progress-bar {
                background: linear-gradient(90deg, #f44336, #ef5350);
            }
            
            .notification.warning .notification-progress-bar {
                background: linear-gradient(90deg, #ff9800, #ffb74d);
            }
            
            .notification.info .notification-progress-bar {
                background: linear-gradient(90deg, #2196F3, #64B5F6);
            }
            
            @keyframes progress-shrink {
                to { transform: scaleX(0); }
            }
            
            /* Mode sombre */
            body.dark-mode .notification {
                background: rgba(30, 30, 30, 0.95);
                border-color: rgba(255, 255, 255, 0.1);
            }
            
            body.dark-mode .notification-title {
                color: #fff;
            }
            
            body.dark-mode .notification-message {
                color: #aaa;
            }
            
            body.dark-mode .notification-close {
                background: rgba(255, 255, 255, 0.1);
                color: #aaa;
            }
            
            body.dark-mode .notification-close:hover {
                background: rgba(255, 255, 255, 0.15);
                color: #fff;
            }
            
            /* Responsive */
            @media (max-width: 480px) {
                .notification-container {
                    left: 16px;
                    right: 16px;
                    top: 16px;
                }
                
                .notification {
                    min-width: auto;
                    max-width: none;
                    width: 100%;
                }
            }
            
            /* Toast position variants */
            .notification-container.top-left {
                right: auto;
                left: 20px;
                top: 20px;
            }
            
            .notification-container.bottom-right {
                top: auto;
                bottom: 20px;
                right: 20px;
            }
            
            .notification-container.bottom-left {
                top: auto;
                left: 20px;
                bottom: 20px;
                right: auto;
            }
            
            .notification-container.center {
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                right: auto;
            }
        `;
        document.head.appendChild(styles);
    }
    
    show(message, options = {}) {
        const {
            title = '',
            type = 'info',
            duration = 5000,
            position = 'top-right',
            showProgress = true,
            closable = true
        } = options;
        
        // Créer la notification
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        
        // Icône selon le type
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-times-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };
        
        notification.innerHTML = `
            <div class="notification-icon">
                <i class="fas ${icons[type]}"></i>
            </div>
            <div class="notification-content">
                ${title ? `<div class="notification-title">${title}</div>` : ''}
                <div class="notification-message">${message}</div>
            </div>
            ${closable ? `
                <button class="notification-close">
                    <i class="fas fa-times"></i>
                </button>
            ` : ''}
            ${showProgress ? `
                <div class="notification-progress">
                    <div class="notification-progress-bar" style="animation-duration: ${duration}ms"></div>
                </div>
            ` : ''}
        `;
        
        // Ajouter au conteneur
        this.container.appendChild(notification);
        
        // Animation d'entrée
        requestAnimationFrame(() => {
            notification.classList.add('show');
        });
        
        // Fermeture automatique
        let timeoutId;
        if (duration > 0) {
            timeoutId = setTimeout(() => {
                this.close(notification);
            }, duration);
        }
        
        // Fermeture manuelle
        if (closable) {
            const closeBtn = notification.querySelector('.notification-close');
            closeBtn.addEventListener('click', () => {
                clearTimeout(timeoutId);
                this.close(notification);
            });
        }
        
        // Pause au survol
        const progressBar = notification.querySelector('.notification-progress-bar');
        if (progressBar) {
            notification.addEventListener('mouseenter', () => {
                progressBar.style.animationPlayState = 'paused';
            });
            notification.addEventListener('mouseleave', () => {
                progressBar.style.animationPlayState = 'running';
            });
        }
        
        return notification;
    }
    
    close(notification) {
        notification.classList.remove('show');
        
        setTimeout(() => {
            notification.remove();
        }, 400);
    }
    
    // Méthodes pratiques
    success(message, options = {}) {
        return this.show(message, { ...options, type: 'success' });
    }
    
    error(message, options = {}) {
        return this.show(message, { ...options, type: 'error' });
    }
    
    warning(message, options = {}) {
        return this.show(message, { ...options, type: 'warning' });
    }
    
    info(message, options = {}) {
        return this.show(message, { ...options, type: 'info' });
    }
}

// Créer l'instance globale
window.notifications = new NotificationSystem();

// ========================================
// CONFETTI EFFECT
// ========================================

function createConfetti(options = {}) {
    const {
        particleCount = 100,
        spread = 70,
        origin = { x: 0.5, y: 0.5 },
        colors = ['#2E7D32', '#4CAF50', '#81C784', '#A5D6A7', '#C8E6C9'],
        duration = 3000
    } = options;
    
    const container = document.createElement('div');
    container.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 100001;
        overflow: hidden;
    `;
    document.body.appendChild(container);
    
    const particles = [];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = Math.random() * 10 + 5;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
            left: ${origin.x * 100}%;
            top: ${origin.y * 100}%;
            pointer-events: none;
        `;
        
        container.appendChild(particle);
        
        const angle = (Math.random() * spread - spread / 2) * (Math.PI / 180);
        const velocity = Math.random() * 15 + 5;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity - 10;
        const gravity = 0.5;
        const drag = 0.96;
        const rotation = Math.random() * 360;
        const rotationSpeed = (Math.random() - 0.5) * 20;
        
        particles.push({
            element: particle,
            x: origin.x * window.innerWidth,
            y: origin.y * window.innerHeight,
            vx,
            vy,
            gravity,
            drag,
            rotation,
            rotationSpeed,
            opacity: 1
        });
    }
    
    let animationId;
    
    function animate() {
        let activeParticles = 0;
        
        particles.forEach(p => {
            if (p.opacity > 0) {
                p.vx *= p.drag;
                p.vy *= p.drag;
                p.vy += p.gravity;
                p.x += p.vx;
                p.y += p.vy;
                p.rotation += p.rotationSpeed;
                p.opacity -= 0.01;
                
                p.element.style.transform = `translate(${p.x - origin.x * window.innerWidth}px, ${p.y - origin.y * window.innerHeight}px) rotate(${p.rotation}deg)`;
                p.element.style.opacity = p.opacity;
                
                if (p.opacity > 0 && p.y < window.innerHeight + 100) {
                    activeParticles++;
                }
            }
        });
        
        if (activeParticles > 0) {
            animationId = requestAnimationFrame(animate);
        } else {
            container.remove();
        }
    }
    
    animate();
    
    setTimeout(() => {
        cancelAnimationFrame(animationId);
        container.remove();
    }, duration);
}

// ========================================
// FEEDBACK VISUEL POUR FORMULAIRES
// ========================================

function enhanceForms() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            // Effet de focus
            input.addEventListener('focus', function() {
                this.parentElement.classList.add('input-focused');
            });
            
            input.addEventListener('blur', function() {
                this.parentElement.classList.remove('input-focused');
                
                // Validation visuelle
                if (this.value.trim()) {
                    this.parentElement.classList.add('input-filled');
                } else {
                    this.parentElement.classList.remove('input-filled');
                }
            });
            
            // Animation au typing
            input.addEventListener('input', function() {
                this.parentElement.classList.add('input-typing');
                
                clearTimeout(this.typingTimeout);
                this.typingTimeout = setTimeout(() => {
                    this.parentElement.classList.remove('input-typing');
                }, 300);
            });
        });
        
        // Soumission du formulaire
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const btn = form.querySelector('button[type="submit"]');
            if (btn) {
                btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
                btn.disabled = true;
            }
            
            // Simuler l'envoi
            setTimeout(() => {
                if (btn) {
                    btn.innerHTML = '<i class="fas fa-check"></i> Envoyé!';
                    btn.style.background = '#4CAF50';
                }
                
                window.notifications.success('Formulaire envoyé avec succès!', {
                    title: 'Succès',
                    duration: 4000
                });
                
                createConfetti({
                    particleCount: 50,
                    origin: { x: 0.5, y: 0.5 }
                });
                
                setTimeout(() => {
                    if (btn) {
                        btn.innerHTML = 'Envoyer';
                        btn.style.background = '';
                        btn.disabled = false;
                    }
                    form.reset();
                }, 2000);
            }, 1500);
        });
    });
}

// Injecter les styles pour les formulaires
const formStyles = document.createElement('style');
formStyles.textContent = `
    .form-group {
        position: relative;
        margin-bottom: 24px;
    }
    
    .form-group.input-focused label {
        color: #2E7D32;
        transform: translateY(-24px) scale(0.85);
    }
    
    .form-group.input-filled label {
        transform: translateY(-24px) scale(0.85);
    }
    
    .form-group label {
        position: absolute;
        left: 16px;
        top: 16px;
        color: #666;
        transition: all 0.3s ease;
        pointer-events: none;
        transform-origin: left;
    }
    
    .form-group input,
    .form-group textarea {
        width: 100%;
        padding: 16px;
        border: 2px solid #e0e0e0;
        border-radius: 12px;
        font-size: 1rem;
        transition: all 0.3s ease;
        background: white;
    }
    
    .form-group input:focus,
    .form-group textarea:focus {
        border-color: #2E7D32;
        box-shadow: 0 0 0 4px rgba(46, 125, 50, 0.1);
        outline: none;
    }
    
    .form-group.input-typing::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 2px;
        background: linear-gradient(90deg, #2E7D32, #4CAF50);
        animation: typing-line 0.3s ease;
    }
    
    @keyframes typing-line {
        from { transform: scaleX(0); }
        to { transform: scaleX(1); }
    }
    
    /* Mode sombre */
    body.dark-mode .form-group input,
    body.dark-mode .form-group textarea {
        background: rgba(255, 255, 255, 0.05);
        border-color: rgba(255, 255, 255, 0.1);
        color: white;
    }
    
    body.dark-mode .form-group label {
        color: #aaa;
    }
`;
document.head.appendChild(formStyles);

// Initialiser
document.addEventListener('DOMContentLoaded', () => {
    enhanceForms();
    console.log('🔔 CARES ONG Notifications & Feedback System Loaded');
});

// Exposer les fonctions globalement
window.createConfetti = createConfetti;
