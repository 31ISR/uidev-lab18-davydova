function initAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains("stagger-item")) {
                    const staggerItems = 
                        entry.target.parentElement.querySelectorAll(".stagger-item");
                    staggerItems.forEach((item, index) => {
                        setTimeout(() => {
                            item.classList.add("animate");
                        }, index * 200);
                    });
                } else {
                    entry.target.classList.add("animate");
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    document.querySelectorAll(
        ".animate-on-scroll, .slide-left, .slide-right, .scale-up, .fade-in, .stagger-item"
    ).forEach((el) => {
        observer.observe(el);
    });
}

function createParticles() {
    const particlesContainer = document.querySelector(".particles");
    const particleCount = 60;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement("div");
        particle.classList.add("particle");
        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDelay = Math.random() * 15 + "s";
        particle.style.animationDuration = Math.random() * 10 + 10 + "s";
        particle.style.width = Math.random() * 3 + 2 + "px";
        particle.style.height = particle.style.width;
        particlesContainer.appendChild(particle);
    }
}

function initScrollIndicator() {
    const scrollProgress = document.querySelector('.scroll-progress');
    
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        scrollProgress.style.width = scrolled + "%";
    });
}

function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initAnimations();
    createParticles();
    initScrollIndicator();
    initSmoothScrolling();
    initContactForm();
    
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.padding = '0.5rem 2rem';
            header.style.background = 'rgba(10, 10, 10, 0.95)';
        } else {
            header.style.padding = '1rem 2rem';
            header.style.background = 'rgba(10, 10, 10, 0.9)';
        }
    });
});