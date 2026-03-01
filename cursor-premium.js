// ========================================
// CARES ONG - Curseur Personnalisé Premium
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // Ne pas activer sur mobile
    if (window.matchMedia('(pointer: coarse)').matches) {
        return;
    }
    
    // Créer les éléments du curseur
    const cursorDot = document.createElement('div');
    const cursorCircle = document.createElement('div');
    const cursorTrail = document.createElement('div');
    
    cursorDot.className = 'cursor-dot';
    cursorCircle.className = 'cursor-circle';
    cursorTrail.className = 'cursor-trail';
    
    document.body.appendChild(cursorDot);
    document.body.appendChild(cursorCircle);
    document.body.appendChild(cursorTrail);
    
    // Styles CSS injectés
    const cursorStyles = document.createElement('style');
    cursorStyles.textContent = `
        * {
            cursor: none !important;
        }
        
        .cursor-dot {
            width: 8px;
            height: 8px;
            background: #2E7D32;
            border-radius: 50%;
            position: fixed;
            pointer-events: none;
            z-index: 99999;
            transform: translate(-50%, -50%);
            transition: width 0.2s, height 0.2s, background 0.2s;
            mix-blend-mode: difference;
        }
        
        .cursor-dot.hover {
            width: 12px;
            height: 12px;
            background: #4CAF50;
        }
        
        .cursor-circle {
            width: 40px;
            height: 40px;
            border: 2px solid rgba(46, 125, 50, 0.5);
            border-radius: 50%;
            position: fixed;
            pointer-events: none;
            z-index: 99998;
            transform: translate(-50%, -50%);
            transition: width 0.3s, height 0.3s, border-color 0.3s;
        }
        
        .cursor-circle.hover {
            width: 60px;
            height: 60px;
            border-color: rgba(76, 175, 80, 0.8);
        }
        
        .cursor-circle.click {
            width: 30px;
            height: 30px;
            border-color: #81C784;
        }
        
        .cursor-trail {
            width: 20px;
            height: 20px;
            background: radial-gradient(circle, rgba(46, 125, 50, 0.3) 0%, transparent 70%);
            border-radius: 50%;
            position: fixed;
            pointer-events: none;
            z-index: 99997;
            transform: translate(-50%, -50%);
            opacity: 0;
            transition: opacity 0.3s;
        }
        
        .cursor-trail.active {
            opacity: 1;
        }
        
        /* Curseur spécial pour différents éléments */
        .cursor-text .cursor-circle {
            width: 2px;
            height: 30px;
            border-radius: 1px;
            border-color: rgba(46, 125, 50, 0.8);
        }
        
        .cursor-link .cursor-circle {
            border-color: transparent;
            background: rgba(46, 125, 50, 0.1);
        }
        
        .cursor-link .cursor-dot {
            background: #4CAF50;
        }
    `;
    document.head.appendChild(cursorStyles);
    
    // Position du curseur
    let mouseX = 0, mouseY = 0;
    let dotX = 0, dotY = 0;
    let circleX = 0, circleY = 0;
    let trailX = 0, trailY = 0;
    
    // Suivre la souris
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursorTrail.classList.add('active');
        
        clearTimeout(window.cursorTimeout);
        window.cursorTimeout = setTimeout(() => {
            cursorTrail.classList.remove('active');
        }, 100);
    });
    
    // Animation fluide
    function animateCursor() {
        // Dot suit instantanément
        dotX += (mouseX - dotX) * 0.2;
        dotY += (mouseY - dotY) * 0.2;
        
        // Circle suit avec retard
        circleX += (mouseX - circleX) * 0.1;
        circleY += (mouseY - circleY) * 0.1;
        
        // Trail suit avec plus de retard
        trailX += (mouseX - trailX) * 0.05;
        trailY += (mouseY - trailY) * 0.05;
        
        cursorDot.style.left = dotX + 'px';
        cursorDot.style.top = dotY + 'px';
        
        cursorCircle.style.left = circleX + 'px';
        cursorCircle.style.top = circleY + 'px';
        
        cursorTrail.style.left = trailX + 'px';
        cursorTrail.style.top = trailY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
    
    // Effets au clic
    document.addEventListener('mousedown', function() {
        cursorCircle.classList.add('click');
        cursorDot.style.transform = 'translate(-50%, -50%) scale(0.8)';
    });
    
    document.addEventListener('mouseup', function() {
        cursorCircle.classList.remove('click');
        cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
    });
    
    // Effets de survol sur les éléments interactifs
    const interactiveElements = document.querySelectorAll('a, button, .btn, .nav-link, .card, input, textarea');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', function() {
            cursorDot.classList.add('hover');
            cursorCircle.classList.add('hover');
            
            // Types spéciaux de curseur
            if (this.tagName === 'A' || this.classList.contains('btn')) {
                document.body.classList.add('cursor-link');
            }
            if (this.tagName === 'INPUT' || this.tagName === 'TEXTAREA') {
                document.body.classList.add('cursor-text');
            }
        });
        
        el.addEventListener('mouseleave', function() {
            cursorDot.classList.remove('hover');
            cursorCircle.classList.remove('hover');
            document.body.classList.remove('cursor-link', 'cursor-text');
        });
    });
    
    // Effet de particules au clic
    document.addEventListener('click', function(e) {
        createClickParticles(e.clientX, e.clientY);
    });
    
    function createClickParticles(x, y) {
        const particleCount = 8;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                width: 6px;
                height: 6px;
                background: #4CAF50;
                border-radius: 50%;
                pointer-events: none;
                z-index: 99996;
                left: ${x}px;
                top: ${y}px;
            `;
            
            document.body.appendChild(particle);
            
            const angle = (i / particleCount) * Math.PI * 2;
            const velocity = 50 + Math.random() * 50;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;
            
            let posX = x;
            let posY = y;
            let opacity = 1;
            
            function animateParticle() {
                posX += vx * 0.1;
                posY += vy * 0.1;
                opacity -= 0.02;
                
                particle.style.left = posX + 'px';
                particle.style.top = posY + 'px';
                particle.style.opacity = opacity;
                particle.style.transform = `scale(${opacity})`;
                
                if (opacity > 0) {
                    requestAnimationFrame(animateParticle);
                } else {
                    particle.remove();
                }
            }
            
            animateParticle();
        }
    }
    
    console.log('🖱️ CARES ONG Premium Cursor Initialized');
});
