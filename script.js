// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const navButtons = document.querySelectorAll('.nav-btn');
    
    navButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Remove active class from all buttons
            navButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
        });
    });

    // Read More button - Navigate to STEM Guide page
    const readMoreBtn = document.querySelector('.read-more-button');
    if (readMoreBtn) {
        readMoreBtn.addEventListener('click', function() {
            window.location.href = 'guide.html';
        });
    }

    // Add intersection observer for fade-in animation
    const cards = document.querySelectorAll('.testimonial-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Add click sound effect to testimonial cards (optional)
    cards.forEach(card => {
        card.addEventListener('click', function() {
            // Optional: Add any click behavior for cards
            this.style.transform = 'translateY(-15px) scale(1.03)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });

    // Add smooth hover effect to hero logo
    const heroLogo = document.querySelector('.hero-logo-complete');
    if (heroLogo) {
        heroLogo.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        heroLogo.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }

    // Add parallax effect to hero background
    const heroSection = document.querySelector('.hero-section');
    const heroBg = document.querySelector('.hero-bg-image');
    
    if (heroSection && heroBg) {
        heroSection.addEventListener('mousemove', function(e) {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            
            heroBg.style.transform = `translate(${x * 20 - 10}px, ${y * 20 - 10}px) scale(1.05)`;
        });
        
        heroSection.addEventListener('mouseleave', function() {
            heroBg.style.transform = 'translate(0, 0) scale(1)';
        });
    }

    // Add gear rotation on card hover
    cards.forEach(card => {
        const gear = card.querySelector('.gear-image');
        
        card.addEventListener('mouseenter', function() {
            if (gear) {
                gear.style.transform = 'rotate(180deg)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (gear) {
                gear.style.transform = 'rotate(0deg)';
            }
        });
    });
});

// Add smooth scrolling to all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add keyboard navigation for testimonial cards
document.addEventListener('keydown', function(e) {
    const cards = document.querySelectorAll('.testimonial-card');
    const focusedCard = document.activeElement;
    
    if (focusedCard.classList.contains('testimonial-card')) {
        const currentIndex = Array.from(cards).indexOf(focusedCard);
        
        if (e.key === 'ArrowRight' && currentIndex < cards.length - 1) {
            cards[currentIndex + 1].focus();
        } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
            cards[currentIndex - 1].focus();
        }
    }
});

// Make cards focusable for accessibility
document.querySelectorAll('.testimonial-card').forEach(card => {
    card.setAttribute('tabindex', '0');
});