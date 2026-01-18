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

    // Add fade-in animation for content
    const headerContainer = document.querySelector('.header-container');
    const thinkSmartSection = document.querySelector('.think-smart-section');
    const columns = document.querySelectorAll('.column');
    
    if (headerContainer) {
        setTimeout(() => {
            headerContainer.style.opacity = '1';
            headerContainer.style.transform = 'translateY(0)';
        }, 200);
    }

    if (thinkSmartSection) {
        setTimeout(() => {
            thinkSmartSection.style.opacity = '1';
            thinkSmartSection.style.transform = 'translateY(0)';
        }, 400);
    }

    columns.forEach((column, index) => {
        setTimeout(() => {
            column.style.opacity = '1';
            column.style.transform = 'translateY(0)';
        }, 600 + (index * 200));
    });
});

// Initial state for animations
window.addEventListener('load', function() {
    const headerContainer = document.querySelector('.header-container');
    const thinkSmartSection = document.querySelector('.think-smart-section');
    const columns = document.querySelectorAll('.column');
    
    if (headerContainer) {
        headerContainer.style.opacity = '0';
        headerContainer.style.transform = 'translateY(20px)';
        headerContainer.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    }

    if (thinkSmartSection) {
        thinkSmartSection.style.opacity = '0';
        thinkSmartSection.style.transform = 'translateY(20px)';
        thinkSmartSection.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    }

    columns.forEach(column => {
        column.style.opacity = '0';
        column.style.transform = 'translateY(20px)';
        column.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
});