// MovieFlix Main JavaScript - Enhanced Visual Effects and Interactions

// Initialize all effects when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeScrollEffects();
    initializeParticleSystem();
    initializeHoverEffects();
    initializeSearchEnhancements();
    initializeVideoPlayerEnhancements();
});

// Initialize core animations
function initializeAnimations() {
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    document.querySelectorAll('.movie-card, .section-animate').forEach(el => {
        observer.observe(el);
    });
}

// Scroll-based effects
function initializeScrollEffects() {
    let ticking = false;
    
    function updateScrollEffects() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        // Parallax effect for hero sections
        const heroElements = document.querySelectorAll('.hero-parallax');
        heroElements.forEach(hero => {
            hero.style.transform = `translateY(${rate}px)`;
        });
        
        // Fade effect for navigation
        const nav = document.querySelector('nav');
        if (nav) {
            const opacity = Math.min(scrolled / 100, 1);
            nav.style.backgroundColor = `rgba(0, 0, 0, ${0.9 + opacity * 0.1})`;
        }
        
        ticking = false;
    }
    
    function requestScrollUpdate() {
        if (!ticking) {
            requestAnimationFrame(updateScrollEffects);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestScrollUpdate);
}

// Particle system for background effects
function initializeParticleSystem() {
    const canvas = document.createElement('canvas');
    canvas.id = 'particle-canvas';
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '1';
    canvas.style.opacity = '0.3';
    
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    function createParticle() {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            size: Math.random() * 2 + 1,
            opacity: Math.random() * 0.5 + 0.2
        };
    }
    
    function initParticles() {
        particles = [];
        for (let i = 0; i < 50; i++) {
            particles.push(createParticle());
        }
    }
    
    function updateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
            
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(239, 68, 68, ${particle.opacity})`;
            ctx.fill();
        });
        
        requestAnimationFrame(updateParticles);
    }
    
    resizeCanvas();
    initParticles();
    updateParticles();
    
    window.addEventListener('resize', () => {
        resizeCanvas();
        initParticles();
    });
}

// Enhanced hover effects
function initializeHoverEffects() {
    const movieCards = document.querySelectorAll('.movie-card');
    
    movieCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(239, 68, 68, 0.3)';
            this.style.zIndex = '10';
            
            // Add glow effect
            this.style.filter = 'drop-shadow(0 0 20px rgba(239, 68, 68, 0.4))';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.3)';
            this.style.zIndex = '1';
            this.style.filter = 'none';
        });
        
        // 3D tilt effect
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.02)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)';
        });
    });
}

// Search enhancements
function initializeSearchEnhancements() {
    const searchInputs = document.querySelectorAll('input[placeholder*="Search"]');
    
    searchInputs.forEach(input => {
        let searchTimeout;
        
        input.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            const query = this.value.trim();
            
            if (query.length > 2) {
                searchTimeout = setTimeout(() => {
                    performLiveSearch(query, this);
                }, 300);
            } else {
                hideSearchSuggestions(this);
            }
        });
        
        input.addEventListener('blur', function() {
            setTimeout(() => hideSearchSuggestions(this), 200);
        });
    });
}

function performLiveSearch(query, inputElement) {
    // Simulate live search results
    const suggestions = [
        'Action Movies', 'Comedy Movies', 'Drama Movies', 'Horror Movies',
        'Sci-Fi Movies', 'Thriller Movies', 'Romantic Movies'
    ].filter(item => item.toLowerCase().includes(query.toLowerCase()));
    
    showSearchSuggestions(suggestions, inputElement);
}

function showSearchSuggestions(suggestions, inputElement) {
    let suggestionsContainer = inputElement.parentNode.querySelector('.search-suggestions');
    
    if (!suggestionsContainer) {
        suggestionsContainer = document.createElement('div');
        suggestionsContainer.className = 'search-suggestions absolute top-full left-0 right-0 bg-gray-800 border border-gray-700 rounded-lg mt-1 z-50';
        inputElement.parentNode.style.position = 'relative';
        inputElement.parentNode.appendChild(suggestionsContainer);
    }
    
    suggestionsContainer.innerHTML = suggestions.map(suggestion => 
        `<div class="p-3 hover:bg-gray-700 cursor-pointer transition-colors">${suggestion}</div>`
    ).join('');
    
    suggestionsContainer.style.display = 'block';
    
    // Add click handlers
    suggestionsContainer.querySelectorAll('div').forEach((div, index) => {
        div.addEventListener('click', () => {
            inputElement.value = suggestions[index];
            hideSearchSuggestions(inputElement);
            inputElement.dispatchEvent(new KeyboardEvent('keypress', { key: 'Enter' }));
        });
    });
}

function hideSearchSuggestions(inputElement) {
    const suggestionsContainer = inputElement.parentNode.querySelector('.search-suggestions');
    if (suggestionsContainer) {
        suggestionsContainer.style.display = 'none';
    }
}

// Video player enhancements
function initializeVideoPlayerEnhancements() {
    const videoPlayers = document.querySelectorAll('video');
    
    videoPlayers.forEach(video => {
        // Custom controls
        createCustomVideoControls(video);
        
        // Keyboard shortcuts
        video.addEventListener('keydown', function(e) {
            switch(e.key) {
                case ' ':
                    e.preventDefault();
                    if (this.paused) this.play(); else this.pause();
                    break;
                case 'ArrowLeft':
                    this.currentTime -= 10;
                    break;
                case 'ArrowRight':
                    this.currentTime += 10;
                    break;
                case 'f':
                    if (this.requestFullscreen) this.requestFullscreen();
                    break;
            }
        });
        
        // Picture-in-picture support
        if ('pictureInPictureEnabled' in document) {
            video.addEventListener('dblclick', async () => {
                try {
                    if (document.pictureInPictureElement) {
                        await document.exitPictureInPicture();
                    } else {
                        await video.requestPictureInPicture();
                    }
                } catch (error) {
                    console.log('Picture-in-picture not supported');
                }
            });
        }
    });
}

function createCustomVideoControls(video) {
    // Skip if already has custom controls
    if (video.parentNode.querySelector('.custom-video-controls')) return;
    
    const controlsContainer = document.createElement('div');
    controlsContainer.className = 'custom-video-controls absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 transition-opacity duration-300';
    
    const controlsHTML = `
        <div class="flex items-center space-x-4">
            <button class="play-pause text-white hover:text-red-500 transition-colors">
                <i class="fas fa-play"></i>
            </button>
            <div class="flex-1 bg-gray-600 rounded-full h-1 cursor-pointer">
                <div class="progress bg-red-500 h-1 rounded-full transition-all duration-300" style="width: 0%"></div>
            </div>
            <span class="time text-white text-sm">0:00 / 0:00</span>
            <button class="volume text-white hover:text-red-500 transition-colors">
                <i class="fas fa-volume-up"></i>
            </button>
            <button class="fullscreen text-white hover:text-red-500 transition-colors">
                <i class="fas fa-expand"></i>
            </button>
        </div>
    `;
    
    controlsContainer.innerHTML = controlsHTML;
    video.parentNode.style.position = 'relative';
    video.parentNode.appendChild(controlsContainer);
    
    // Show/hide controls
    video.parentNode.addEventListener('mouseenter', () => {
        controlsContainer.style.opacity = '1';
    });
    
    video.parentNode.addEventListener('mouseleave', () => {
        controlsContainer.style.opacity = '0';
    });
    
    // Control functionality
    const playPauseBtn = controlsContainer.querySelector('.play-pause');
    const progressBar = controlsContainer.querySelector('.progress');
    const timeDisplay = controlsContainer.querySelector('.time');
    const volumeBtn = controlsContainer.querySelector('.volume');
    const fullscreenBtn = controlsContainer.querySelector('.fullscreen');
    
    playPauseBtn.addEventListener('click', () => {
        if (video.paused) {
            video.play();
            playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        } else {
            video.pause();
            playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        }
    });
    
    video.addEventListener('timeupdate', () => {
        const progress = (video.currentTime / video.duration) * 100;
        progressBar.style.width = `${progress}%`;
        
        const currentTime = formatTime(video.currentTime);
        const duration = formatTime(video.duration);
        timeDisplay.textContent = `${currentTime} / ${duration}`;
    });
    
    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
    
    // Fullscreen functionality
    fullscreenBtn.addEventListener('click', () => {
        if (video.requestFullscreen) {
            video.requestFullscreen();
        }
    });
}

// Utility functions
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg transition-all duration-300 transform translate-x-full`;
    
    switch(type) {
        case 'success':
            notification.classList.add('bg-green-600', 'text-white');
            break;
        case 'error':
            notification.classList.add('bg-red-600', 'text-white');
            break;
        case 'warning':
            notification.classList.add('bg-yellow-600', 'text-white');
            break;
        default:
            notification.classList.add('bg-blue-600', 'text-white');
    }
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Export functions for global use
window.MovieFlix = {
    showNotification,
    performLiveSearch,
    hideSearchSuggestions
};