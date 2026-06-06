document.addEventListener('DOMContentLoaded', function() {
    // Navbar Scroll Effect
    const mainNav = document.getElementById('mainNav');
    
    const toggleNavbarBackground = () => {
        if (window.scrollY > 50) {
            mainNav.classList.add('scrolled');
        } else {
            mainNav.classList.remove('scrolled');
        }
    };

    // Initial check in case page is loaded scrolled down
    toggleNavbarBackground();

    // Listen to scroll events
    window.addEventListener('scroll', toggleNavbarBackground);

    // Form Submission Simulation
    const projectForm = document.getElementById('projectForm');
    const formSuccess = document.getElementById('formSuccess');
    const btnSubmit = document.querySelector('.btn-submit');
    const btnText = btnSubmit.querySelector('span');

    if (projectForm) {
        projectForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Change button state to simulate loading
            const originalText = btnText.textContent;
            btnText.textContent = 'Sending...';
            btnSubmit.disabled = true;

            // Simulate network request delay
            setTimeout(() => {
                // Hide form, show success message
                projectForm.reset();
                formSuccess.classList.remove('d-none');
                
                // Reset button
                btnText.textContent = originalText;
                btnSubmit.disabled = false;

                // Hide success message after 5 seconds
                setTimeout(() => {
                    formSuccess.classList.add('d-none');
                }, 5000);
            }, 1500);
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu if open
                const navbarToggler = document.querySelector('.navbar-toggler');
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    navbarToggler.click();
                }
            }
        });
    });
});
