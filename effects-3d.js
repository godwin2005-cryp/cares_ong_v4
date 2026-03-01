// ========================================
// CARES ONG - Effets 3D & Parallax Avancés
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== EFFET PARALLAX MULTI-COUCHE =====
    const parallaxLayers = document.querySelectorAll('.parallax-bg, .parallax-mid, .parallax-front');
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        
        parallaxLayers.forEach((layer, index) => {
            const speed = (index + 1) * 0.3;
            const yPos = -(scrolled * speed);
            layer.style.transform = `translate3d(0, ${yPos}px, 0)`;
        });
    }
    
    let ticking = false;
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                updateParallax();
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
    
    // ===== EFFET 3D TILT AVANCÉ =====
    const tiltCards = document.querySelectorAll('.tilt-3d');
    
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -15;
            const rotateY = ((x - centerX) / centerX) * 15;
            
            this.style.transform = `
                perspective(1000px) 
                rotateX(${rotateX}deg) 
                rotateY(${rotateY}deg) 
                scale3d(1.02, 1.02, 1.02)
            `;
            
            // Effet de brillance dynamique
            const shine = this.querySelector('.shine');
            if (shine) {
                const shineX = ((x / rect.width) * 100);
                const shineY = ((y / rect.height) * 100);
                shine.style.background = `radial-gradient(circle at ${shineX}% ${shineY}%, rgba(255,255,255,0.3) 0%, transparent 60%)`;
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            const shine = this.querySelector('.shine');
            if (shine) {
                shine.style.background = 'transparent';
            }
        });
    });
    
    // ===== EFFET DE VAGUE AU SCROLL =====
    const waveElements = document.querySelectorAll('.wave-scroll');
    
    function updateWave() {
        const scrolled = window.pageYOffset;
        
        waveElements.forEach((el, index) => {
            const offset = scrolled * 0.1 * (index % 2 === 0 ? 1 : -1);
            el.style.transform = `translateY(${Math.sin(scrolled * 0.01 + index) * 20}px)`;
        });
    }
    
    window.addEventListener('scroll', updateWave, { passive: true });
    
    // ===== EFFET DE PROFONDEUR SUR LES SECTIONS =====
    const depthSections = document.querySelectorAll('.depth-section');
    
    depthSections.forEach(section => {
        section.style.transformStyle = 'preserve-3d';
        section.style.perspective = '1000px';
    });
    
    // ===== ANIMATION AU SCROLL AVEC TIMING PRÉCIS =====
    const scrollAnimations = document.querySelectorAll('[data-scroll-animate]');
    
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animation = entry.target.dataset.scrollAnimate;
                const delay = entry.target.dataset.scrollDelay || 0;
                
                setTimeout(() => {
                    entry.target.classList.add(animation);
                }, delay);
                
                scrollObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2,
        rootMargin: '0px 0px -10% 0px'
    });
    
    scrollAnimations.forEach(el => scrollObserver.observe(el));
    
    // ===== EFFET DE FLOTTEMENT AMÉLIORÉ =====
    const floatElements = document.querySelectorAll('.float-enhanced');
    
    floatElements.forEach((el, index) => {
        let time = index * 1000;
        
        function animate() {
            time += 16;
            const y = Math.sin(time * 0.001) * 15;
            const rotate = Math.sin(time * 0.0005) * 3;
            
            el.style.transform = `translateY(${y}px) rotate(${rotate}deg)`;
            requestAnimationFrame(animate);
        }
        
        animate();
    });
    
    // ===== EFFET DE MORPHING SUR LES FORMES =====
    const morphElements = document.querySelectorAll('.morph-shape');
    
    morphElements.forEach(el => {
        const shapes = [
            'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
            'polygon(10% 0%, 100% 10%, 90% 100%, 0% 90%)',
            'polygon(0% 10%, 90% 0%, 100% 90%, 10% 100%)',
            'polygon(5% 5%, 95% 0%, 100% 95%, 0% 100%)'
        ];
        
        let currentShape = 0;
        
        setInterval(() => {
            currentShape = (currentShape + 1) % shapes.length;
            el.style.clipPath = shapes[currentShape];
        }, 3000);
    });
    
    // ===== EFFET DE DISTORSION AU SURVOL =====
    const distortionElements = document.querySelectorAll('.distort-hover');
    
    distortionElements.forEach(el => {
        el.addEventListener('mouseenter', function() {
            this.style.filter = 'url(#distortion)';
            this.style.transition = 'filter 0.3s ease';
        });
        
        el.addEventListener('mouseleave', function() {
            this.style.filter = 'none';
        });
    });
    
    // ===== EFFET DE RÉVÉLATION PROGRESSIVE =====
    const revealProgressive = document.querySelectorAll('.reveal-progressive');
    
    revealProgressive.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 150);
    });
    
    // ===== EFFET DE ZOOM AU SCROLL =====
    const zoomScrollElements = document.querySelectorAll('.zoom-scroll');
    
    function updateZoom() {
        const scrolled = window.pageYOffset;
        
        zoomScrollElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            
            if (rect.top < windowHeight && rect.bottom > 0) {
                const progress = 1 - (rect.top / windowHeight);
                const scale = 0.8 + (progress * 0.4);
                const opacity = Math.min(progress * 1.5, 1);
                
                el.style.transform = `scale(${Math.min(scale, 1.1)})`;
                el.style.opacity = opacity;
            }
        });
    }
    
    window.addEventListener('scroll', updateZoom, { passive: true });
    
    // ===== EFFET DE ROTATION AU SCROLL =====
    const rotateScrollElements = document.querySelectorAll('.rotate-scroll');
    
    function updateRotation() {
        const scrolled = window.pageYOffset;
        
        rotateScrollElements.forEach(el => {
            const rotate = scrolled * 0.1;
            el.style.transform = `rotate(${rotate}deg)`;
        });
    }
    
    window.addEventListener('scroll', updateRotation, { passive: true });
    
    // ===== EFFET DE BLUR AU SCROLL =====
    const blurScrollElements = document.querySelectorAll('.blur-scroll');
    
    function updateBlur() {
        blurScrollElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            const center = rect.top + rect.height / 2;
            const distance = Math.abs(windowHeight / 2 - center);
            const maxDistance = windowHeight / 2;
            const blur = Math.max(0, (distance / maxDistance) * 10);
            
            el.style.filter = `blur(${blur}px)`;
        });
    }
    
    window.addEventListener('scroll', updateBlur, { passive: true });
    
    // ===== ANIMATION DE LIGNE SVG =====
    const svgLines = document.querySelectorAll('.animate-line');
    
    svgLines.forEach(line => {
        const length = line.getTotalLength();
        line.style.strokeDasharray = length;
        line.style.strokeDashoffset = length;
        
        const lineObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    line.style.transition = 'stroke-dashoffset 2s ease';
                    line.style.strokeDashoffset = '0';
                    lineObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        lineObserver.observe(line);
    });
    
    // ===== EFFET DE TEXTURE ANIMÉE =====
    const textureElements = document.querySelectorAll('.animated-texture');
    
    textureElements.forEach(el => {
        el.style.backgroundSize = '200% 200%';
        
        function animateTexture() {
            el.style.backgroundPosition = `${Math.random() * 100}% ${Math.random() * 100}%`;
            setTimeout(animateTexture, 3000);
        }
        
        animateTexture();
    });
    
    // ===== EFFET DE GRAVITÉ SUR LES ÉLÉMENTS =====
    const gravityElements = document.querySelectorAll('.gravity');
    
    gravityElements.forEach(el => {
        let velocity = 0;
        let position = 0;
        let isHovered = false;
        
        el.addEventListener('mouseenter', () => isHovered = true);
        el.addEventListener('mouseleave', () => {
            isHovered = false;
            velocity = -10;
        });
        
        function applyGravity() {
            if (!isHovered) {
                velocity += 0.5;
                position += velocity;
                
                if (position > 0) {
                    position = 0;
                    velocity *= -0.5;
                }
                
                el.style.transform = `translateY(${position}px)`;
            }
            
            requestAnimationFrame(applyGravity);
        }
        
        applyGravity();
    });
    
    // ===== EFFET DE BRUIT (NOISE) =====
    const noiseCanvas = document.querySelector('.noise-canvas');
    
    if (noiseCanvas) {
        const ctx = noiseCanvas.getContext('2d');
        
        function generateNoise() {
            const imageData = ctx.createImageData(noiseCanvas.width, noiseCanvas.height);
            const data = imageData.data;
            
            for (let i = 0; i < data.length; i += 4) {
                const value = Math.random() * 255;
                data[i] = value;
                data[i + 1] = value;
                data[i + 2] = value;
                data[i + 3] = 20;
            }
            
            ctx.putImageData(imageData, 0, 0);
        }
        
        let frame = 0;
        function animateNoise() {
            frame++;
            if (frame % 3 === 0) {
                generateNoise();
            }
            requestAnimationFrame(animateNoise);
        }
        
        animateNoise();
    }
    
    console.log('🎨 CARES ONG 3D & Parallax Effects Loaded');
});
