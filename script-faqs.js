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

    // Add fade-in animation for FAQ columns
    const faqColumns = document.querySelectorAll('.faq-column');
    
    faqColumns.forEach((column, index) => {
        column.style.opacity = '0';
        column.style.transform = 'translateY(30px)';
        column.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        setTimeout(() => {
            column.style.opacity = '1';
            column.style.transform = 'translateY(0)';
        }, 200 + (index * 150));
    });

    // Add fade-in animation for header
    const faqHeader = document.querySelector('.faq-header');
    if (faqHeader) {
        faqHeader.style.opacity = '0';
        faqHeader.style.transform = 'translateY(-20px)';
        faqHeader.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        setTimeout(() => {
            faqHeader.style.opacity = '1';
            faqHeader.style.transform = 'translateY(0)';
        }, 100);
    }

    // Smooth scroll behavior for anchor links (if any are added in the future)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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
});