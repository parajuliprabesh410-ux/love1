// ========================================
// ROSE DAY PROPOSAL WEBSITE - JavaScript
// WITH EPIC INTERACTIVE FEATURES!
// ========================================

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

// Global variables
let noClickCount = 0;
let scrollBokehSize = 100;
let isMobile = window.innerWidth <= 768;

// ========================================
// INITIALIZATION
// ========================================
function initializeWebsite() {
    createFallingPetals();
    initScrollAnimations();
    initParallaxEffect();
    smoothScrolling();
    initCustomCursor();
    initMobileScrollEffects();
    createBackgroundBokeh();
    initHeartRain();
    initFlowerParticles();
    
    // Show hint after 3 seconds
    setTimeout(() => {
        const hint = document.getElementById('hint-text');
        if (hint) hint.style.opacity = '0.7';
    }, 3000);
}

// ========================================
// CUSTOM ROSE BOKEH CURSOR (DESKTOP)
// ========================================
function initCustomCursor() {
    if (isMobile) return; // Skip on mobile
    
    const cursor = document.getElementById('custom-cursor');
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 20 + 'px';
        cursor.style.top = e.clientY - 20 + 'px';
    });
    
    // Pulse effect on click
    document.addEventListener('mousedown', () => {
        cursor.style.transform = 'scale(1.5)';
    });
    
    document.addEventListener('mouseup', () => {
        cursor.style.transform = 'scale(1)';
    });
}

// ========================================
// MOBILE SCROLL EFFECTS
// ========================================
function initMobileScrollEffects() {
    if (!isMobile) return;
    
    const bokeh = document.getElementById('scroll-bokeh');
    let lastScroll = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        const scrollDiff = Math.abs(currentScroll - lastScroll);
        
        // Show and grow bokeh on scroll
        if (scrollDiff > 5) {
            bokeh.classList.add('active');
            scrollBokehSize = Math.min(300, scrollBokehSize + scrollDiff * 0.5);
            bokeh.style.fontSize = scrollBokehSize + 'px';
            bokeh.style.filter = `blur(${scrollBokehSize / 30}px)`;
            
            // Fade out after scroll stops
            clearTimeout(window.bokehTimeout);
            window.bokehTimeout = setTimeout(() => {
                bokeh.classList.remove('active');
                scrollBokehSize = 100;
                bokeh.style.fontSize = '100px';
                bokeh.style.filter = 'blur(8px)';
            }, 200);
        }
        
        lastScroll = currentScroll;
    });
}

// ========================================
// BACKGROUND BOKEH LAYER
// ========================================
function createBackgroundBokeh() {
    const container = document.getElementById('bg-bokeh-container');
    const bokehCount = isMobile ? 5 : 10;
    
    for (let i = 0; i < bokehCount; i++) {
        const bokeh = document.createElement('div');
        bokeh.className = 'bg-bokeh';
        bokeh.style.width = (Math.random() * 200 + 100) + 'px';
        bokeh.style.height = bokeh.style.width;
        bokeh.style.left = Math.random() * 100 + 'vw';
        bokeh.style.top = Math.random() * 100 + 'vh';
        bokeh.style.animationDelay = Math.random() * 5 + 's';
        
        container.appendChild(bokeh);
    }
}

// ========================================
// HEART RAIN EFFECT
// ========================================
function initHeartRain() {
    if (!isMobile) return;
    
    setInterval(() => {
        createHeartDrop();
    }, 800);
}

function createHeartDrop() {
    const container = document.getElementById('heart-rain-container');
    const hearts = ['❤️', '💕', '💖', '💗', '💝', '💞'];
    
    const heart = document.createElement('div');
    heart.className = 'heart-rain';
    heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
    
    container.appendChild(heart);
    
    setTimeout(() => heart.remove(), 6000);
}

// ========================================
// FLOWER PARTICLES
// ========================================
function initFlowerParticles() {
    setInterval(() => {
        createFlowerParticle();
    }, 1500);
}

function createFlowerParticle() {
    const container = document.getElementById('flower-container');
    const flowers = ['🌸', '🌺', '🌼', '🌻', '🏵️', '💐', '🌷'];
    
    const flower = document.createElement('div');
    flower.className = 'flower-particle';
    flower.innerHTML = flowers[Math.floor(Math.random() * flowers.length)];
    flower.style.left = Math.random() * 100 + 'vw';
    flower.style.animationDuration = (Math.random() * 4 + 4) + 's';
    
    container.appendChild(flower);
    
    setTimeout(() => flower.remove(), 8000);
}

// ========================================
// FALLING ROSE PETALS ANIMATION
// ========================================
function createFallingPetals() {
    const container = document.getElementById('petals-container');
    const petalCount = isMobile ? 8 : 15;
    
    const petalEmojis = ['🌹', '🌸', '💮', '🏵️'];
    
    for (let i = 0; i < petalCount; i++) {
        createPetal(container, petalEmojis);
    }
    
    setInterval(() => {
        createPetal(container, petalEmojis);
    }, 3000);
}

function createPetal(container, emojis) {
    const petal = document.createElement('div');
    petal.className = 'petal';
    petal.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
    petal.style.left = Math.random() * 100 + 'vw';
    petal.style.fontSize = (Math.random() * 20 + 15) + 'px';
    petal.style.opacity = Math.random() * 0.5 + 0.3;
    petal.style.animationDuration = (Math.random() * 10 + 10) + 's';
    petal.style.animationDelay = Math.random() * 5 + 's';
    
    container.appendChild(petal);
    
    setTimeout(() => petal.remove(), 20000);
}

// ========================================
// INTERACTIVE "NO" BUTTON
// ========================================
function moveNoButton() {
    const noBtn = document.getElementById('no-btn');
    const yesBtn = document.getElementById('yes-btn');
    const proposalSection = document.getElementById('proposal');
    
    // Grow Yes button
    const currentSize = parseFloat(getComputedStyle(yesBtn).fontSize);
    yesBtn.style.fontSize = (currentSize + 2) + 'px';
    yesBtn.style.padding = '1.5rem 3.5rem';
    
    // Move No button to random position
    const sectionRect = proposalSection.getBoundingClientRect();
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;
    
    const maxX = sectionRect.width - btnWidth - 40;
    const maxY = sectionRect.height - btnHeight - 40;
    
    const randomX = Math.random() * maxX - maxX / 2;
    const randomY = Math.random() * maxY - maxY / 2;
    
    noBtn.style.position = 'relative';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    
    // Shrink No button
    noBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        noBtn.style.transform = 'scale(1)';
    }, 100);
}

function handleNoClick() {
    noClickCount++;
    
    const messages = [
        "Don't say no! 🥺",
        "Are you sure? Really? 💔",
        "Think about it... we'd be perfect together! 😢",
        "The roses are crying... 🌹😭",
        "My heart is breaking... 💔",
        "Please reconsider... I really care about you 🥺",
        "Even the stars want us together ✨",
        "One more chance? 💕",
        "I promise to make you smile every day! 😊",
        "The whole world is rooting for us! 🌍❤️"
    ];
    
    const message = messages[Math.min(noClickCount - 1, messages.length - 1)];
    showRejectionMessage(message);
    
    // Extra effects
    if (noClickCount > 3) {
        createSadHearts();
    }
}

function showRejectionMessage(message) {
    const msgDiv = document.getElementById('rejection-message');
    const msgText = document.getElementById('rejection-text');
    
    msgText.innerHTML = message;
    msgDiv.style.display = 'block';
}

function closeRejectionMessage() {
    document.getElementById('rejection-message').style.display = 'none';
}

function createSadHearts() {
    const container = document.getElementById('confetti-container');
    
    for (let i = 0; i < 10; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '💔';
        heart.style.position = 'fixed';
        heart.style.fontSize = '30px';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = '-50px';
        heart.style.opacity = '0.7';
        heart.style.zIndex = '9999';
        heart.style.animation = 'heartFall 3s linear forwards';
        
        container.appendChild(heart);
        setTimeout(() => heart.remove(), 3000);
    }
}

// ========================================
// SCROLL ANIMATIONS
// ========================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    const animatedElements = document.querySelectorAll('.fade-in, .slide-left, .slide-right');
    animatedElements.forEach(el => observer.observe(el));
}

// ========================================
// PARALLAX EFFECT
// ========================================
function initParallaxEffect() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        const hero = document.getElementById('hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
        
        const today = document.getElementById('today');
        if (today) {
            const todayOffset = today.offsetTop;
            if (scrolled > todayOffset - window.innerHeight) {
                today.style.backgroundPositionY = `${(scrolled - todayOffset) * 0.5}px`;
            }
        }
    });
}

// ========================================
// SMOOTH SCROLLING
// ========================================
function smoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
}

// ========================================
// PROPOSAL ACCEPTANCE - EPIC CELEBRATION!
// ========================================
function acceptProposal() {
    const proposalSection = document.getElementById('proposal');
    const responseSection = document.getElementById('response');
    
    // EPIC CITY CELEBRATION!
    showCityCelebration();
    
    // Massive confetti explosion
    createMassiveConfetti();
    
    // Heart fireworks
    createHeartFireworks();
    
    // Smooth transition
    setTimeout(() => {
        proposalSection.style.transition = 'opacity 1s ease';
        proposalSection.style.opacity = '0';
        
        setTimeout(() => {
            proposalSection.classList.add('hidden');
            responseSection.classList.remove('hidden');
            responseSection.style.opacity = '0';
            
            setTimeout(() => {
                responseSection.style.transition = 'opacity 1s ease';
                responseSection.style.opacity = '1';
                responseSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
        }, 1000);
    }, 2000);
}

// ========================================
// CITY CELEBRATION EFFECT
// ========================================
function showCityCelebration() {
    const celebration = document.getElementById('city-celebration');
    celebration.style.display = 'block';
    
    // Flash of golden light
    celebration.style.background = 'radial-gradient(circle, rgba(255,215,0,0.9) 0%, rgba(255,182,193,0.5) 100%)';
    
    setTimeout(() => {
        celebration.style.opacity = '0';
        celebration.style.transition = 'opacity 1s ease';
    }, 1500);
    
    setTimeout(() => {
        celebration.style.display = 'none';
    }, 2500);
}

// ========================================
// MASSIVE CONFETTI EXPLOSION
// ========================================
function createMassiveConfetti() {
    const container = document.getElementById('confetti-container');
    const confettiCount = isMobile ? 200 : 300;
    const colors = ['#C41E3A', '#FF69B4', '#FFB6C1', '#FFC0CB', '#FF1493', '#DC143C', '#FFD700'];
    const shapes = ['❤️', '💕', '💖', '💗', '💝', '🌹', '🌸', '✨', '🎉', '🎊'];
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            const useShape = Math.random() > 0.3;
            
            if (useShape) {
                confetti.innerHTML = shapes[Math.floor(Math.random() * shapes.length)];
                confetti.style.fontSize = (Math.random() * 30 + 20) + 'px';
            } else {
                confetti.className = 'confetti';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.width = (Math.random() * 15 + 8) + 'px';
                confetti.style.height = (Math.random() * 15 + 8) + 'px';
            }
            
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-50px';
            confetti.style.opacity = Math.random() * 0.5 + 0.5;
            confetti.style.animation = `confetti-fall ${Math.random() * 3 + 2}s linear forwards`;
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            confetti.style.zIndex = '9999';
            
            container.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 5000);
        }, i * 10);
    }
    
    // Multiple explosion waves
    setTimeout(() => createConfettiBurst(), 500);
    setTimeout(() => createConfettiBurst(), 1000);
    setTimeout(() => createConfettiBurst(), 1500);
}

function createConfettiBurst() {
    const container = document.getElementById('confetti-container');
    const colors = ['#C41E3A', '#FF69B4', '#FFB6C1', '#FFC0CB', '#FFD700'];
    const burstCount = isMobile ? 30 : 60;
    
    for (let i = 0; i < burstCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = (Math.random() * 12 + 6) + 'px';
        confetti.style.height = confetti.style.width;
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.left = '50%';
        confetti.style.top = '50%';
        confetti.style.zIndex = '9999';
        
        const angle = (Math.PI * 2 * i) / burstCount;
        const velocity = Math.random() * 300 + 150;
        
        confetti.animate([
            {
                transform: 'translate(0, 0) scale(1)',
                opacity: 1
            },
            {
                transform: `translate(${Math.cos(angle) * velocity}px, ${Math.sin(angle) * velocity}px) scale(0)`,
                opacity: 0
            }
        ], {
            duration: Math.random() * 1500 + 1000,
            easing: 'cubic-bezier(0, .9, .57, 1)'
        });
        
        container.appendChild(confetti);
        setTimeout(() => confetti.remove(), 2500);
    }
}

// ========================================
// HEART FIREWORKS
// ========================================
function createHeartFireworks() {
    const hearts = ['❤️', '💕', '💖', '💗', '💝', '💞', '💓', '💗'];
    const container = document.getElementById('confetti-container');
    const fireworksCount = isMobile ? 15 : 30;
    
    for (let i = 0; i < fireworksCount; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'fixed';
            heart.style.fontSize = (Math.random() * 40 + 30) + 'px';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.bottom = '-100px';
            heart.style.zIndex = '9999';
            heart.style.filter = 'drop-shadow(0 0 10px rgba(255, 105, 180, 0.8))';
            
            heart.animate([
                {
                    transform: 'translateY(0) scale(0) rotate(0deg)',
                    opacity: 0
                },
                {
                    transform: `translateY(-${window.innerHeight + 200}px) scale(1) rotate(${Math.random() * 360}deg)`,
                    opacity: 1
                },
                {
                    transform: `translateY(-${window.innerHeight + 300}px) scale(0.5) rotate(${Math.random() * 720}deg)`,
                    opacity: 0
                }
            ], {
                duration: Math.random() * 2000 + 2000,
                easing: 'ease-out'
            });
            
            container.appendChild(heart);
            setTimeout(() => heart.remove(), 4000);
        }, i * 150);
    }
}

// ========================================
// REGULAR CONFETTI (Original function)
// ========================================
function createConfetti() {
    const container = document.getElementById('confetti-container');
    const confettiCount = 150;
    const colors = ['#C41E3A', '#FF69B4', '#FFB6C1', '#FFC0CB', '#FF1493', '#DC143C'];
    const shapes = ['❤️', '💕', '💖', '💗', '💝', '🌹', '🌸'];
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        const useShape = Math.random() > 0.5;
        
        if (useShape) {
            confetti.innerHTML = shapes[Math.floor(Math.random() * shapes.length)];
            confetti.style.fontSize = (Math.random() * 20 + 15) + 'px';
        } else {
            confetti.className = 'confetti';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = (Math.random() * 10 + 5) + 'px';
            confetti.style.height = (Math.random() * 10 + 5) + 'px';
        }
        
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.opacity = Math.random() * 0.5 + 0.5;
        confetti.style.animation = `confetti-fall ${Math.random() * 3 + 2}s linear forwards`;
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        confetti.style.zIndex = '9999';
        
        container.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

// ========================================
// PLAY HEART ANIMATION (Original)
// ========================================
function playHeartAnimation() {
    const hearts = ['❤️', '💕', '💖', '💗', '💝', '💞', '💓'];
    const container = document.getElementById('confetti-container');
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'fixed';
            heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.bottom = '-50px';
            heart.style.opacity = Math.random() * 0.5 + 0.5;
            heart.style.zIndex = '9999';
            
            heart.animate([
                {
                    transform: 'translateY(0) scale(0)',
                    opacity: 0
                },
                {
                    transform: `translateY(-${window.innerHeight + 100}px) scale(1)`,
                    opacity: 1
                }
            ], {
                duration: Math.random() * 2000 + 2000,
                easing: 'ease-out'
            });
            
            container.appendChild(heart);
            
            setTimeout(() => heart.remove(), 4000);
        }, i * 200);
    }
}

// ========================================
// HOVER EFFECTS FOR MEMORY CARDS
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.memory-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// ========================================
// REVEAL ELEMENTS ON SCROLL
// ========================================
function revealOnScroll() {
    const reveals = document.querySelectorAll('.fade-in, .slide-left, .slide-right');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);

// ========================================
// MOBILE OPTIMIZATION
// ========================================
function optimizeForMobile() {
    isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
        // Reduce particle count on mobile for performance
        const petals = document.querySelectorAll('.petal');
        petals.forEach((petal, index) => {
            if (index > 8) petal.remove();
        });
    }
}

window.addEventListener('resize', optimizeForMobile);

// ========================================
// PREVENT ACCIDENTAL NAVIGATION
// ========================================
window.addEventListener('beforeunload', function(e) {
    const responseSection = document.getElementById('response');
    if (responseSection && responseSection.classList.contains('hidden')) {
        e.preventDefault();
        e.returnValue = '';
    }
});

console.log('💕 Rose Day Proposal Website Loaded Successfully! 💕');
console.log('🌹 Made with love for the most special person 🌹');
console.log('✨ Every click, every scroll, every moment - crafted for her ✨');


// ========================================
// CONFETTI EXPLOSION
// ========================================
function createConfetti() {
    const container = document.getElementById('confetti-container');
    const confettiCount = 150;
    const colors = ['#C41E3A', '#FF69B4', '#FFB6C1', '#FFC0CB', '#FF1493', '#DC143C'];
    const shapes = ['❤️', '💕', '💖', '💗', '💝', '🌹', '🌸'];
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        const useShape = Math.random() > 0.5;
        
        if (useShape) {
            confetti.innerHTML = shapes[Math.floor(Math.random() * shapes.length)];
            confetti.style.fontSize = (Math.random() * 20 + 15) + 'px';
        } else {
            confetti.className = 'confetti';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = (Math.random() * 10 + 5) + 'px';
            confetti.style.height = (Math.random() * 10 + 5) + 'px';
        }
        
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.opacity = Math.random() * 0.5 + 0.5;
        confetti.style.animation = `confetti-fall ${Math.random() * 3 + 2}s linear forwards`;
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        confetti.style.zIndex = '9999';
        
        container.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
    
    // Multiple waves of confetti
    setTimeout(() => createConfettiBurst(), 500);
    setTimeout(() => createConfettiBurst(), 1000);
}

function createConfettiBurst() {
    const container = document.getElementById('confetti-container');
    const colors = ['#C41E3A', '#FF69B4', '#FFB6C1', '#FFC0CB'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.width = (Math.random() * 10 + 5) + 'px';
        confetti.style.height = (Math.random() * 10 + 5) + 'px';
        confetti.style.left = '50%';
        confetti.style.top = '50%';
        
        const angle = (Math.PI * 2 * i) / 50;
        const velocity = Math.random() * 200 + 100;
        
        confetti.animate([
            {
                transform: 'translate(0, 0) rotate(0deg)',
                opacity: 1
            },
            {
                transform: `translate(${Math.cos(angle) * velocity}px, ${Math.sin(angle) * velocity}px) rotate(${Math.random() * 720}deg)`,
                opacity: 0
            }
        ], {
            duration: Math.random() * 1000 + 1000,
            easing: 'cubic-bezier(0, .9, .57, 1)'
        });
        
        container.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 2000);
    }
}

// ========================================
// HEART ANIMATION
// ========================================
function playHeartAnimation() {
    const hearts = ['❤️', '💕', '💖', '💗', '💝', '💞', '💓'];
    const container = document.getElementById('confetti-container');
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'fixed';
            heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.bottom = '-50px';
            heart.style.opacity = Math.random() * 0.5 + 0.5;
            heart.style.zIndex = '9999';
            
            heart.animate([
                {
                    transform: 'translateY(0) scale(0)',
                    opacity: 0
                },
                {
                    transform: `translateY(-${window.innerHeight + 100}px) scale(1)`,
                    opacity: 1
                }
            ], {
                duration: Math.random() * 2000 + 2000,
                easing: 'ease-out'
            });
            
            container.appendChild(heart);
            
            setTimeout(() => heart.remove(), 4000);
        }, i * 200);
    }
}

// ========================================
// HOVER EFFECTS FOR MEMORY CARDS
// ========================================
document.querySelectorAll('.memory-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ========================================
// SCROLL PROGRESS INDICATOR (Optional)
// ========================================
window.addEventListener('scroll', () => {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    
    // You can add a progress bar at the top if desired
    // document.getElementById('progress-bar').style.width = scrolled + '%';
});

// ========================================
// REVEAL ELEMENTS ON SCROLL
// ========================================
function revealOnScroll() {
    const reveals = document.querySelectorAll('.fade-in, .slide-left, .slide-right');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);

// ========================================
// FLOATING ANIMATION FOR ROSES
// ========================================
function animateFloatingRoses() {
    const roses = document.querySelectorAll('.float');
    
    roses.forEach((rose, index) => {
        rose.style.animationDelay = `${index * 0.3}s`;
    });
}

animateFloatingRoses();

// ========================================
// MOBILE OPTIMIZATION
// ========================================
function optimizeForMobile() {
    if (window.innerWidth < 768) {
        // Reduce petal count on mobile for performance
        const petals = document.querySelectorAll('.petal');
        petals.forEach((petal, index) => {
            if (index > 8) petal.remove();
        });
    }
}

optimizeForMobile();
window.addEventListener('resize', optimizeForMobile);

// ========================================
// PREVENT ACCIDENTAL NAVIGATION
// ========================================
window.addEventListener('beforeunload', function(e) {
    // Only if proposal hasn't been accepted yet
    const responseSection = document.getElementById('response');
    if (responseSection.classList.contains('hidden')) {
        e.preventDefault();
        e.returnValue = '';
    }
});

// ========================================
// EASTER EGGS (Optional)
// ========================================
let clickCount = 0;
document.addEventListener('click', () => {
    clickCount++;
    if (clickCount === 50) {
        alert('❤️ Every click, every moment, I love you more! ❤️');
    }
});

// ========================================
// AUTO SCROLL HINT
// ========================================
setTimeout(() => {
    const scrollHint = document.querySelector('.pulse-slow');
    if (scrollHint && window.scrollY === 0) {
        scrollHint.style.animation = 'pulse 1s ease-in-out infinite';
    }
}, 3000);

console.log('💕 Rose Day Proposal Website Loaded Successfully! 💕');
console.log('🌹 Made with love for someone special 🌹');