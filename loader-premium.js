// ========================================
// CARES ONG - Loader Premium JavaScript
// ========================================

(function() {
    'use strict';
    
    // Créer le preloader
    function createPreloader() {
        const preloader = document.createElement('div');
        preloader.className = 'preloader';
        preloader.id = 'preloader';
        
        preloader.innerHTML = `
            <div class="preloader-content">
                <div class="preloader-logo">
                    <img src="imageA.jpg" alt="CARES ONG">
                </div>
                <div class="loader-dots">
                    <div></div>
                    <div></div>
                    <div></div>
                </div>
                <div class="preloader-text">
                    <span>C</span><span>A</span><span>R</span><span>E</span><span>S</span>
                    <span> </span>
                    <span>O</span><span>N</span><span>G</span>
                </div>
                <div class="preloader-bar">
                    <div class="preloader-progress"></div>
                </div>
                <div class="preloader-percent">0%</div>
            </div>
        `;
        
        document.body.insertBefore(preloader, document.body.firstChild);
        
        return preloader;
    }
    
    // Gérer le chargement
    function handleLoading() {
        const preloader = document.getElementById('preloader') || createPreloader();
        const progress = preloader.querySelector('.preloader-progress');
        const percent = preloader.querySelector('.preloader-percent');
        
        let loadedResources = 0;
        const totalResources = document.images.length + document.querySelectorAll('link[rel="stylesheet"]').length + document.querySelectorAll('script[src]').length;
        
        function updateProgress() {
            loadedResources++;
            const percentage = Math.min(Math.round((loadedResources / totalResources) * 100), 100);
            
            if (progress) {
                progress.style.width = percentage + '%';
            }
            if (percent) {
                percent.textContent = percentage + '%';
            }
            
            if (percentage >= 100) {
                setTimeout(hidePreloader, 500);
            }
        }
        
        // Attendre que tout soit chargé
        window.addEventListener('load', () => {
            if (progress) progress.style.width = '100%';
            if (percent) percent.textContent = '100%';
            setTimeout(hidePreloader, 800);
        });
        
        // Fallback si le chargement prend trop de temps
        setTimeout(hidePreloader, 5000);
    }
    
    // Cacher le preloader
    function hidePreloader() {
        const preloader = document.getElementById('preloader');
        if (preloader && !preloader.classList.contains('hidden')) {
            preloader.classList.add('hidden');
            document.body.classList.add('loaded');
            
            // Déclencher les animations d'entrée
            triggerEntranceAnimations();
            
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 800);
        }
    }
    
    // Animations d'entrée
    function triggerEntranceAnimations() {
        const elements = document.querySelectorAll('.hero-content-2026, .section-header-center, .intro-content-modern');
        elements.forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('slide-in-up');
            }, index * 100);
        });
    }
    
    // Initialiser
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', handleLoading);
    } else {
        handleLoading();
    }
    
    // Page transitions
    document.querySelectorAll('a[href]').forEach(link => {
        if (link.hostname === window.location.hostname) {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href && !href.startsWith('#') && !href.startsWith('javascript:')) {
                    e.preventDefault();
                    
                    const transition = document.createElement('div');
                    transition.className = 'page-transition';
                    document.body.appendChild(transition);
                    
                    transition.classList.add('active');
                    
                    setTimeout(() => {
                        window.location.href = href;
                    }, 600);
                }
            });
        }
    });
    
    console.log('✨ CARES ONG Premium Loader Initialized');
})();
