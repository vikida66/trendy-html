// Header Scroll Script
window.addEventListener('scroll', function () {
    const header = document.getElementById('main-header');
    if (window.scrollY > 40) {
        header.classList.add('header-scrolled');
    } else {
        header.classList.remove('header-scrolled');
    }
});

// Cleopatra Column Scroll Animation
document.addEventListener('DOMContentLoaded', function() {
    const cleopatraProjectSection = document.querySelector('.cleopatra-section');
    const bgLeft = document.querySelector('.cleopatra-section .cleopatra-bg-left');
    
    if (cleopatraProjectSection && bgLeft) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    bgLeft.classList.add('active');
                } else {
                    bgLeft.classList.remove('active');
                }
            });
        }, {
            threshold: 0.15
        });
        
        observer.observe(cleopatraProjectSection);
    }
});
