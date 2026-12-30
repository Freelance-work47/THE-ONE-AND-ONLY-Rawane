
function createStaticLeaves() {
    
    const leafColors = [
        'radial-gradient(circle, #F4A340, #F7B267)',
        'radial-gradient(circle, #F7B267, #FFD09B)',
        'radial-gradient(circle, #FFE1B8, #FFF2DB)',
        'radial-gradient(circle, #F6B45C, #D98E24)',
        'radial-gradient(circle, #FFD08A, #E99A45)',
        'radial-gradient(circle, #E88C2A, #C96A19)',
        'radial-gradient(circle, #FFE2B8, #F8C780)'
    ];
    
    
    const leafShapes = [
        '50% 0',      
        '50% 50% 0 50%', 
        '30% 70% 70% 30%',
        '50% 20% 50% 80%' 
    ];
    
    const staticLeafCount = 50;
    
    for (let i = 0; i < staticLeafCount; i++) {
        const leaf = document.createElement('div');
        leaf.className = 'static-leaf';
        
       
        const sectionWidth = 100 / staticLeafCount;
        const basePositionX = sectionWidth * i;
      
        const positionX = basePositionX + (Math.random() * sectionWidth * 0.8);
        
       
        const size = Math.random() * 12 + 8; // 8-20px
        const positionY = Math.random() * 8; // 0-8% from the top (increased range)
        const rotation = Math.random() * 360; // Random rotation
        const scale = Math.random() * 0.5 + 0.8; // 0.8-1.3 scale
        const opacity = (Math.random() * 0.3 + 0.5).toFixed(2); // 0.5-0.8
        
        // Set CSS variables
        leaf.style.setProperty('--size', size + 'px');
        leaf.style.setProperty('--rotation', rotation + 'deg');
        leaf.style.setProperty('--gradient', leafColors[Math.floor(Math.random() * leafColors.length)]);
        leaf.style.setProperty('--shape', leafShapes[Math.floor(Math.random() * leafShapes.length)]);
        leaf.style.setProperty('--opacity', opacity);
        leaf.style.setProperty('--scale', scale);
        
        // Animation variables for the sway effect
        const swayDuration = (Math.random() * 4 + 3).toFixed(1) + 's'; // 3-7s
        const swayAngle = (Math.random() * 8 + 2).toFixed(1) + 'deg'; // 2-10deg
        const swayX = (Math.random() * 8 - 4).toFixed(1) + 'px'; // -4px to 4px
        
        leaf.style.setProperty('--sway-duration', swayDuration);
        leaf.style.setProperty('--sway-angle', swayAngle);
        leaf.style.setProperty('--sway-x', swayX);
        
        // Position - ensure leaves are visible at the top of the landing section
        leaf.style.left = positionX + '%';
        leaf.style.top = positionY + '%';
        leaf.style.zIndex = '999'; // Force a very high z-index to ensure visibility
        
        // Append directly to body instead of petals container to ensure they're at the top
        document.body.appendChild(leaf);
    }
}

createStaticLeaves();

document.addEventListener('DOMContentLoaded', function() {
    initializePetals();
    initializeScrollAnimations();
    initializeLetterAnimation();
    initializeKeyboardShortcuts();
    initializeTouchInteractions();
    initializeScrollToTop();
    
    document.documentElement.style.scrollBehavior = 'smooth';
});

function initializeTouchInteractions() {
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (isTouchDevice) {
        
        const envelope = document.getElementById('envelope');
        if (envelope) {
            envelope.addEventListener('touchstart', function(e) {
                this.classList.toggle('opened');
                const letter = document.getElementById('letter');
                if (letter) {
                    setTimeout(() => {
                        letter.classList.toggle('visible');
                        if (letter.classList.contains('visible')) {
                            const letterLines = document.querySelectorAll('.letter-line');
                            letterLines.forEach(line => {
                                const delay = parseInt(line.getAttribute('data-delay')) || 0;
                                setTimeout(() => {
                                    line.classList.add('visible');
                                }, delay);
                            });
                        }
                    }, 500);
                }
                e.preventDefault();
            });
        }
        
        const interactiveElements = document.querySelectorAll('.story-card');
        interactiveElements.forEach(element => {
            element.addEventListener('touchstart', function() {
                this.style.transform = 'scale(0.95)';
            });
            
            element.addEventListener('touchend', function() {
                this.style.transform = '';
            });
        });
        
    }
}

function initializePetals() {
    const petalsContainer = document.getElementById('petals');
    const petalCount = 50;
    
    function createPetal() {
        const petal = document.createElement('div');
        petal.className = 'petal';
        const size = Math.random() * 8 + 6; // 6-14px
        const startPosition = Math.random() * window.innerWidth;
        const animationDuration = Math.random() * 3 + 4; // 4-7 seconds
        const delay = Math.random() * 2; // 0-2 seconds delay
        
        petal.style.width = size + 'px';
        petal.style.height = size + 'px';
        petal.style.left = startPosition + 'px';
        petal.style.animationDuration = animationDuration + 's';
        petal.style.animationDelay = delay + 's';
        
        const colors = [
            'radial-gradient(circle, #F4A340, #F7B267)',
            'radial-gradient(circle, #F7B267, #FFD09B)',
            'radial-gradient(circle, #FFE1B8, #FFF2DB)',
            'radial-gradient(circle, #F6B45C, #D98E24)'
        ];
        petal.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        petalsContainer.appendChild(petal);
        
        setTimeout(() => {
            if (petal.parentNode) {
                petal.parentNode.removeChild(petal);
            }
        }, (animationDuration + delay) * 1000);
    }
    
    for (let i = 0; i < petalCount; i++) {
        setTimeout(createPetal, i * 100);
    }
    
    setInterval(createPetal, 300);
}

function initializeScrollAnimations() {
    const animatedElements = document.querySelectorAll('.section-title, .story-card, .final-message, .birthday-wish');
    const sections = document.querySelectorAll('.letter-section, .story-cards, .final-wish');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const elementObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                if (entry.target.classList.contains('story-card')) {
                    const index = Array.from(entry.target.parentNode.children).indexOf(entry.target);
                    entry.target.style.transitionDelay = `${index * 0.2}s`;
                }
            }
        });
    }, observerOptions);
    
    const sectionObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('letter-section')) {
                    entry.target.style.animation = 'sectionSlideUp 1.4s ease-out forwards';
                } else if (entry.target.classList.contains('story-cards')) {
                    entry.target.style.animation = 'sectionSlideIn 1.3s ease-out forwards';
                } else if (entry.target.classList.contains('final-wish')) {
                    entry.target.style.animation = 'sectionFadeIn 1.5s ease-out forwards';
                }
            }
        });
    }, {
        root: null,
        rootMargin: '-10% 0px',
        threshold: 0.1
    });
    
    animatedElements.forEach(element => {
        elementObserver.observe(element);
    });
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
}

function initializeLetterAnimation() {
    const letter = document.getElementById('letter');
    const letterFullscreen = document.getElementById('letterFullscreen');
    const closeLetter = document.getElementById('closeLetter');
    const scribbleLines = document.querySelectorAll('.scribble-line');
    const fullscreenLetterLines = document.querySelectorAll('#letterFullscreen .letter-line');
    let letterVisible = false;
    
    const letterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !letterVisible) {
                setTimeout(() => {
                    showLetter();
                }, 1000);
            }
        });
    }, { threshold: 0.5 });
    
    letterObserver.observe(document.getElementById('letterSection'));
    
    letter.addEventListener('click', function() {
        letterFullscreen.classList.add('active');
        document.body.style.overflow = 'hidden';
        animateFullscreenLetterContent();
    });
    
    if (closeLetter) {
        closeLetter.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            letterFullscreen.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    letterFullscreen.addEventListener('click', function(e) {
        if (e.target === letterFullscreen || e.target.classList.contains('close-letter')) {
            letterFullscreen.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    function showLetter() {
        letterVisible = true;
        
        
        letter.classList.add('visible');
        animateScribbleContent();
    }
    
    function animateScribbleContent() {
        scribbleLines.forEach((line) => {
            const delay = parseInt(line.dataset.delay) || 0;
            setTimeout(() => {
                line.classList.add('visible');
            }, delay);
        });
    }
    
    function animateFullscreenLetterContent() {
        fullscreenLetterLines.forEach((line, index) => {
            setTimeout(() => {
                typeWriterEffect(line);
            }, index * 100);
        });
    }
    
    function typeWriterEffect(element) {
        if (element.classList.contains('title')) {
            element.style.opacity = '1';
            return;
        }
        
        const text = element.textContent;
        element.textContent = '';
        element.style.opacity = '1';
        
        let i = 0;
        const timer = setInterval(() => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(timer);
            }
        }, 20); // Faster typing for better effect
    }
}

function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.story-card').forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
});

window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-content');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Add heart particles on click
document.addEventListener('click', function(e) {
    createHeartParticle(e.clientX, e.clientY);
});

function createHeartParticle(x, y) {
    const heart = document.createElement('div');
    heart.innerHTML = '🧡';
    heart.style.position = 'fixed';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = '20px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '9999';
    heart.style.animation = 'heartFloat 2s ease-out forwards';
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    }, 2000);
}

// Add CSS for heart float animation
const heartCSS = `
@keyframes heartFloat {
    0% {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
    100% {
        opacity: 0;
        transform: translateY(-100px) scale(0.5);
    }
}
`;

const heartStyle = document.createElement('style');
heartStyle.textContent = heartCSS;
document.head.appendChild(heartStyle);



// Keyboard shortcuts
function initializeKeyboardShortcuts() {
    document.addEventListener('keydown', function(event) {
        // Escape key to close letter if open
        if (event.key === 'Escape') {
            // Close letter if open
            const letter = document.getElementById('letter');
            const envelope = document.getElementById('envelope');
            if (letter && letter.classList.contains('visible')) {
                letter.classList.remove('visible');
                if (envelope) envelope.classList.remove('opened');
            }
        }
        
        // Home key to scroll to top
        if (event.key === 'Home') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
}

// Scroll to Top Button
function initializeScrollToTop() {
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    
    if (!scrollTopBtn) {
        console.error('Scroll to top button not found in the DOM');
        return;
    }
    
    // Function to check scroll position and update button visibility
    function checkScrollPosition() {
        // Use either pageYOffset (older browsers) or scrollY (modern browsers)
        const scrollPosition = window.pageYOffset || window.scrollY || document.documentElement.scrollTop;
        
        if (scrollPosition > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    }
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', checkScrollPosition);
    
    // Scroll to top when button is clicked
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    // Force check on page load and after a short delay
    checkScrollPosition();
    
    // Additional check after a delay to ensure it works in all environments
    setTimeout(checkScrollPosition, 500);
}