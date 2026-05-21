/**
 * Main Script for Portfolio Website
 * Developer: Shubham
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Initialize AOS (Animate on Scroll)
    AOS.init({
        once: true, // whether animation should happen only once - while scrolling down
        offset: 100, // offset (in px) from the original trigger point
        duration: 800, // values from 0 to 3000, with step 50ms
        easing: 'ease-in-out-cubic', // default easing for AOS animations
    });

    // 2. Navbar Scroll Effect & Active Link highlighting
    const navbar = document.querySelector('.transition-navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Dark Mode Toggle
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const htmlElement = document.documentElement;

    // Check for saved theme preference or use system preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        htmlElement.setAttribute('data-theme', 'dark');
        themeIcon.classList.replace('bi-moon-stars-fill', 'bi-sun-fill');
    }

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        
        if (currentTheme === 'light') {
            htmlElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeIcon.classList.replace('bi-moon-stars-fill', 'bi-sun-fill');
        } else {
            htmlElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            themeIcon.classList.replace('bi-sun-fill', 'bi-moon-stars-fill');
        }
    });

    // 4. Project Filtering
    const filterBtns = document.querySelectorAll('.project-filters .btn');
    const projectItems = document.querySelectorAll('.project-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active', 'btn-primary'));
            filterBtns.forEach(b => b.classList.add('btn-outline-primary'));
            
            // Add active class to clicked button
            btn.classList.remove('btn-outline-primary');
            btn.classList.add('btn-primary', 'active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            projectItems.forEach(item => {
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    item.style.display = 'block';
                    // Small delay to allow display flex to apply before changing opacity
                    setTimeout(() => {
                        item.classList.remove('hide');
                        // re-trigger AOS if needed slightly later
                    }, 50);
                } else {
                    item.classList.add('hide');
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 400); // match CSS transition duration
                }
            });
        });
    });

    // 5. Contact Form Validation and Submission (Mock)
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    if(contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();
            
            if (!contactForm.checkValidity()) {
                event.stopPropagation();
            } else {
                // Simulate form submission
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalBtnText = submitBtn.innerHTML;
                
                // Show loading state
                submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Sending...';
                submitBtn.disabled = true;
                
                // Mock API call delay
                setTimeout(() => {
                    // Show success message
                    formSuccess.classList.remove('d-none');
                    
                    // Reset form
                    contactForm.reset();
                    contactForm.classList.remove('was-validated');
                    
                    // Reset button
                    submitBtn.innerHTML = originalBtnText;
                    submitBtn.disabled = false;
                    
                    // Hide success message after 5 seconds
                    setTimeout(() => {
                        formSuccess.classList.add('d-none');
                    }, 5000);
                }, 1500);
            }
            
            contactForm.classList.add('was-validated');
        }, false);
    }

    // 6. Dynamic current year in footer
    const currentYearSpan = document.getElementById('currentYear');
    if(currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    // 7. Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            
            // Skip if it's just "#"
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if(targetElement) {
                e.preventDefault();
                
                // Close mobile navbar if open
                const navbarToggler = document.querySelector('.navbar-toggler');
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if(navbarCollapse.classList.contains('show')) {
                    navbarToggler.click();
                }
                
                // Calculate offset considering fixed navbar
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // 8. Typing Animation Extension (Handled by CSS mostly, but setting up words)
    const typingSpan = document.querySelector('.typing-text');
    if(typingSpan) {
        const words = ["Java Developer", "MCA Student", "Backend Engineer", "Problem Solver"];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let isEnd = false;
        
        function typeEffect() {
            isEnd = false;
            typingSpan.innerHTML = words[wordIndex].substring(0, charIndex);
            
            let speed = 100; // default typing speed
            
            if(isDeleting) {
                speed /= 2; // faster deletion
            }
            
            if(!isDeleting && charIndex === words[wordIndex].length) {
                isEnd = true;
                isDeleting = true;
                speed = 2000; // Pause at end of word
            } else if(isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                speed = 500; // Pause before typing new word
            }
            
            charIndex += isDeleting ? -1 : 1;
            
            setTimeout(typeEffect, speed);
        }
        
        // Start effect
        // We use the existing html text "Java Developer | MCA Student" initially, 
        // to avoid flash of empty text, but then start animation.
        // Wait 2 secs before starting animation overwriting initial text
        setTimeout(() => {
            typingSpan.innerHTML = "";
            typeEffect();
        }, 2000);
    }
});
