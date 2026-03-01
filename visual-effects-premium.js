// ========================================
// CARES ONG - Effets Visuels Premium Additionnels
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== EFFET DE TEXTE CINÉTIQUE =====
    function initKineticText() {
        const kineticElements = document.querySelectorAll('.kinetic-text');
        
        kineticElements.forEach(el => {
            const text = el.textContent;
            el.innerHTML = '';
            
            text.split('').forEach((char, index) => {
                const span = document.createElement('span');
                span.textContent = char === ' ' ? '\u00A0' : char;
                span.style.display = 'inline-block';
                span.style.transition = 'transform 0.3s ease, color 0.3s ease';
                span.style.transitionDelay = `${index * 0.05}s`;
                el.appendChild(span);
            });
            
            el.addEventListener('mouseenter', () => {
                el.querySelectorAll('span').forEach((span, index) => {
                    const randomX = (Math.random() - 0.5) * 20;
                    const randomY = (Math.random() - 0.5) * 20;
                    const randomRotate = (Math.random() - 0.5) * 30;
                    span.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${randomRotate}deg)`;
                    span.style.color = `hsl(${120 + Math.random() * 40}, 70%, 50%)`;
                });
            });
            
            el.addEventListener('mouseleave', () => {
                el.querySelectorAll('span').forEach(span => {
                    span.style.transform = 'translate(0, 0) rotate(0)';
                    span.style.color = '';
                });
            });
        });
    }
    
    initKineticText();
    
    // ===== EFFET DE SURVOL SUR LES IMAGES =====
    const hoverImages = document.querySelectorAll('.hover-image');
    
    hoverImages.forEach(img => {
        const container = img.parentElement;
        container.style.position = 'relative';
        container.style.overflow = 'hidden';
        
        // Créer un overlay avec effet de zoom
        const overlay = document.createElement('div');
        overlay.className = 'image-overlay';
        overlay.style.cssText = `
            position: absolute;
            inset: 0;
            background: linear-gradient(135deg, rgba(46, 125, 50, 0.8), rgba(76, 175, 80, 0.6));
            opacity: 0;
            transition: opacity 0.4s ease;
            display: flex;
            align-items: center;
            justify-content: center;
        `;
        
        const icon = document.createElement('i');
        icon.className = 'fas fa-search-plus';
        icon.style.cssText = `
            color: white;
            font-size: 2rem;
            transform: scale(0);
            transition: transform 0.4s ease;
        `;
        
        overlay.appendChild(icon);
        container.appendChild(overlay);
        
        container.addEventListener('mouseenter', () => {
            img.style.transform = 'scale(1.1)';
            overlay.style.opacity = '1';
            icon.style.transform = 'scale(1)';
        });
        
        container.addEventListener('mouseleave', () => {
            img.style.transform = 'scale(1)';
            overlay.style.opacity = '0';
            icon.style.transform = 'scale(0)';
        });
    });
    
    // ===== ANIMATION DE GRILLE =====
    const gridContainers = document.querySelectorAll('.animated-grid');
    
    gridContainers.forEach(grid => {
        const items = grid.children;
        
        Array.from(items).forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';
            
            setTimeout(() => {
                item.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            }, index * 100);
        });
    });
    
    // ===== EFFET DE LUMIÈRE QUI SUIT LA SOURIS =====
    const spotlightSections = document.querySelectorAll('.spotlight-section');
    
    spotlightSections.forEach(section => {
        const light = document.createElement('div');
        light.className = 'mouse-light';
        light.style.cssText = `
            position: absolute;
            width: 300px;
            height: 300px;
            background: radial-gradient(circle, rgba(76, 175, 80, 0.15) 0%, transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            opacity: 0;
            transition: opacity 0.3s ease;
            transform: translate(-50%, -50%);
            z-index: 1;
        `;
        
        section.style.position = 'relative';
        section.appendChild(light);
        
        section.addEventListener('mousemove', (e) => {
            const rect = section.getBoundingClientRect();
            light.style.left = (e.clientX - rect.left) + 'px';
            light.style.top = (e.clientY - rect.top) + 'px';
            light.style.opacity = '1';
        });
        
        section.addEventListener('mouseleave', () => {
            light.style.opacity = '0';
        });
    });
    
    // ===== EFFET DE VAGUE SUR LES BOUTONS =====
    const waveButtons = document.querySelectorAll('.btn-wave');
    
    waveButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const wave = document.createElement('span');
            wave.style.cssText = `
                position: absolute;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: wave-animation 0.6s ease-out;
                pointer-events: none;
                left: ${x}px;
                top: ${y}px;
                width: 100px;
                height: 100px;
                margin-left: -50px;
                margin-top: -50px;
            `;
            
            btn.style.position = 'relative';
            btn.style.overflow = 'hidden';
            btn.appendChild(wave);
            
            setTimeout(() => wave.remove(), 600);
        });
    });
    
    // Animation CSS pour la vague
    const waveStyle = document.createElement('style');
    waveStyle.textContent = `
        @keyframes wave-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(waveStyle);
    
    // ===== EFFET DE DÉCOMPOSITION/RECOMPOSITION =====
    const glitchElements = document.querySelectorAll('.glitch-hover');
    
    glitchElements.forEach(el => {
        const originalText = el.textContent;
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        
        el.addEventListener('mouseenter', () => {
            let iterations = 0;
            const interval = setInterval(() => {
                el.textContent = originalText
                    .split('')
                    .map((char, index) => {
                        if (index < iterations) {
                            return originalText[index];
                        }
                        return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join('');
                
                if (iterations >= originalText.length) {
                    clearInterval(interval);
                }
                
                iterations += 1/3;
            }, 30);
        });
    });
    
    // ===== EFFET DE SCAN =====
    const scanElements = document.querySelectorAll('.scan-effect');
    
    scanElements.forEach(el => {
        const scanLine = document.createElement('div');
        scanLine.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 2px;
            background: linear-gradient(90deg, transparent, #4CAF50, transparent);
            box-shadow: 0 0 10px #4CAF50;
            opacity: 0;
            pointer-events: none;
        `;
        
        el.style.position = 'relative';
        el.appendChild(scanLine);
        
        el.addEventListener('mouseenter', () => {
            scanLine.style.opacity = '1';
            scanLine.style.animation = 'scan-move 1s ease-in-out';
        });
        
        el.addEventListener('animationend', () => {
            scanLine.style.opacity = '0';
        });
    });
    
    const scanStyle = document.createElement('style');
    scanStyle.textContent = `
        @keyframes scan-move {
            0% { top: 0; }
            100% { top: 100%; }
        }
    `;
    document.head.appendChild(scanStyle);
    
    // ===== EFFET DE RESSORT =====
    const springElements = document.querySelectorAll('.spring-hover');
    
    springElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            el.style.transition = 'transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            el.style.transform = 'scale(1.1)';
        });
        
        el.addEventListener('mouseleave', () => {
            el.style.transform = 'scale(1)';
        });
    });
    
    // ===== EFFET DE PULSE =====
    const pulseElements = document.querySelectorAll('.pulse-glow');
    
    pulseElements.forEach(el => {
        el.style.animation = 'pulse-glow 2s ease-in-out infinite';
    });
    
    const pulseStyle = document.createElement('style');
    pulseStyle.textContent = `
        @keyframes pulse-glow {
            0%, 100% {
                box-shadow: 0 0 5px rgba(76, 175, 80, 0.5);
            }
            50% {
                box-shadow: 0 0 20px rgba(76, 175, 80, 0.8), 0 0 40px rgba(76, 175, 80, 0.4);
            }
        }
    `;
    document.head.appendChild(pulseStyle);
    
    // ===== EFFET DE FLIP AU SCROLL =====
    const flipElements = document.querySelectorAll('.flip-scroll');
    
    const flipObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'flip-in 0.8s ease forwards';
                flipObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    flipElements.forEach(el => {
        el.style.opacity = '0';
        flipObserver.observe(el);
    });
    
    const flipStyle = document.createElement('style');
    flipStyle.textContent = `
        @keyframes flip-in {
            from {
                opacity: 0;
                transform: perspective(1000px) rotateY(90deg);
            }
            to {
                opacity: 1;
                transform: perspective(1000px) rotateY(0);
            }
        }
    `;
    document.head.appendChild(flipStyle);
    
    // ===== EFFET D'ONDULATION =====
    const rippleContainers = document.querySelectorAll('.ripple-container');
    
    rippleContainers.forEach(container => {
        container.addEventListener('click', function(e) {
            const rect = container.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('div');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(76, 175, 80, 0.3);
                transform: scale(0);
                animation: ripple-spread 0.6s ease-out;
                left: ${x}px;
                top: ${y}px;
                width: 10px;
                height: 10px;
                margin-left: -5px;
                margin-top: -5px;
            `;
            
            container.style.position = 'relative';
            container.style.overflow = 'hidden';
            container.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple-spread {
            to {
                transform: scale(20);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);
    
    // ===== EFFET DE NÉON CLIGNOTANT =====
    const neonElements = document.querySelectorAll('.neon-blink');
    
    neonElements.forEach(el => {
        el.style.animation = 'neon-blink 1.5s ease-in-out infinite';
    });
    
    const neonStyle = document.createElement('style');
    neonStyle.textContent = `
        @keyframes neon-blink {
            0%, 100% {
                text-shadow: 0 0 5px #4CAF50, 0 0 10px #4CAF50, 0 0 20px #4CAF50;
                opacity: 1;
            }
            50% {
                text-shadow: 0 0 10px #4CAF50, 0 0 20px #4CAF50, 0 0 30px #4CAF50;
                opacity: 0.8;
            }
        }
    `;
    document.head.appendChild(neonStyle);
    
    // ===== EFFET DE LIQUIDE =====
    const liquidElements = document.querySelectorAll('.liquid-hover');
    
    liquidElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            el.style.transition = 'border-radius 0.5s ease, transform 0.5s ease';
            el.style.borderRadius = '30% 70% 70% 30% / 30% 30% 70% 70%';
        });
        
        el.addEventListener('mouseleave', () => {
            el.style.borderRadius = '';
        });
    });
    
    // ===== EFFET DE TREMblement =====
    const shakeElements = document.querySelectorAll('.shake-hover');
    
    shakeElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            el.style.animation = 'shake 0.5s ease-in-out';
        });
        
        el.addEventListener('animationend', () => {
            el.style.animation = '';
        });
    });
    
    const shakeStyle = document.createElement('style');
    shakeStyle.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(shakeStyle);
    
    // ===== EFFET DE COEUR BATTANT =====
    const heartElements = document.querySelectorAll('.heart-beat');
    
    heartElements.forEach(el => {
        el.style.animation = 'heart-beat 1.2s ease-in-out infinite';
    });
    
    const heartStyle = document.createElement('style');
    heartStyle.textContent = `
        @keyframes heart-beat {
            0%, 100% { transform: scale(1); }
            14% { transform: scale(1.1); }
            28% { transform: scale(1); }
            42% { transform: scale(1.1); }
            70% { transform: scale(1); }
        }
    `;
    document.head.appendChild(heartStyle);
    
    // ===== EFFET DE BALANCEMENT =====
    const swingElements = document.querySelectorAll('.swing-hover');
    
    swingElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            el.style.animation = 'swing 1s ease-in-out';
        });
        
        el.addEventListener('animationend', () => {
            el.style.animation = '';
        });
    });
    
    const swingStyle = document.createElement('style');
    swingStyle.textContent = `
        @keyframes swing {
            20% { transform: rotate(15deg); }
            40% { transform: rotate(-10deg); }
            60% { transform: rotate(5deg); }
            80% { transform: rotate(-5deg); }
            100% { transform: rotate(0deg); }
        }
    `;
    document.head.appendChild(swingStyle);
    
    console.log('✨ CARES ONG Premium Visual Effects Loaded');
});
