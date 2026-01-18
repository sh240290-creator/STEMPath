// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const navButtons = document.querySelectorAll('.nav-button');
    
    navButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Remove active class from all buttons
            navButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
        });
    });

    // Take The Test button functionality
    const takeTestBtn = document.querySelector('.take-test-button');
    if (takeTestBtn) {
        takeTestBtn.addEventListener('click', function() {
            // Add your quiz start logic here
            console.log('Starting STEMPath Quiz...');
            // Example: window.location.href = 'quiz-start.html';
        });
    }

    // Add fade-in animation for content
    const textContainer = document.querySelector('.text-container');
    const takeTestButton = document.querySelector('.take-test-button');
    
    if (textContainer) {
        setTimeout(() => {
            textContainer.style.opacity = '1';
            textContainer.style.transform = 'translateY(0)';
        }, 300);
    }

    if (takeTestButton) {
        setTimeout(() => {
            takeTestButton.style.opacity = '1';
        }, 600);
    }
});

// Initial state for animations
window.addEventListener('load', function() {
    const textContainer = document.querySelector('.text-container');
    const takeTestButton = document.querySelector('.take-test-button');
    
    if (textContainer) {
        textContainer.style.opacity = '0';
        textContainer.style.transform = 'translateY(20px)';
        textContainer.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    }

    if (takeTestButton) {
        takeTestButton.style.opacity = '0';
        takeTestButton.style.transition = 'opacity 0.8s ease';
    }
});