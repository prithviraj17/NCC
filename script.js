// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function () {

    // Smooth scrolling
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

    // Active navigation highlighting
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav a');

    function updateActiveNav() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);

    // Mobile menu toggle
    const mobileMenuButton = document.createElement('div');
    mobileMenuButton.className = 'mobile-menu-button';
    mobileMenuButton.innerHTML = '☰';
    document.querySelector('header').appendChild(mobileMenuButton);

    const nav = document.querySelector('nav');
    mobileMenuButton.addEventListener('click', function () {
        nav.classList.toggle('mobile-active');
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function (e) {
        if (!nav.contains(e.target) && !mobileMenuButton.contains(e.target)) {
            nav.classList.remove('mobile-active');
        }
    });

    // Add animation to cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    // Observe activity cards
    document.querySelectorAll('.activity-card').forEach(card => {
        observer.observe(card);
    });

    // Observe about info items
    document.querySelectorAll('.info-item').forEach(item => {
        observer.observe(item);
    });

    // Dynamic year in footer
    const currentYear = new Date().getFullYear();
    document.querySelector('footer p').innerHTML = `&copy; ${currentYear} GCT NCC | All Rights Reserved`;

    // Add hover effects to activity cards
    document.querySelectorAll('.activity-card').forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add typing effect to motto
    const mottoElement = document.querySelector('.motto');
    if (mottoElement) {
        const mottoText = mottoElement.textContent;
        mottoElement.textContent = '';
        let i = 0;
        const typingEffect = setInterval(() => {
            if (i < mottoText.length) {
                mottoElement.textContent += mottoText.charAt(i);
                i++;
            } else {
                clearInterval(typingEffect);
            }
        }, 100);
    }

    // Add counter animation for numbers
    function animateCounter(element, target, duration) {
        let start = 0;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start);
            }
        }, 16);
    }

    // Animate cadet strength number
    const cadetStrengthElement = document.querySelector('.info-item:first-child strong + span');
    if (cadetStrengthElement) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(cadetStrengthElement, 47, 2000);
                    observer.unobserve(entry.target);
                }
            });
        });
        observer.observe(cadetStrengthElement.closest('.info-item'));
    }

    // Add zoom functionality to member images
    const zoomableImages = document.querySelectorAll('.zoomable-face');
    zoomableImages.forEach(img => {
        img.addEventListener('click', function () {
            // Toggle zoom class
            this.classList.toggle('zoomed');

            // Store the current scale to allow toggling
            if (this.classList.contains('zoomed')) {
                this.style.transform = 'scale(1.8)';
            } else {
                this.style.transform = 'scale(1.2)';
            }
        });
    });

    // Add click interaction for Leadership Skills image
    const leadershipItem = document.getElementById('leadership-item');
    if (leadershipItem) {
        const objectiveDetails = leadershipItem.querySelector('.objective-details');
        const toggleIcon = leadershipItem.querySelector('.toggle-icon');

        leadershipItem.addEventListener('click', function () {
            // Toggle details visibility
            objectiveDetails.classList.toggle('hidden');
            objectiveDetails.classList.toggle('visible');

            // Toggle active class for rotation effect
            this.classList.toggle('active');
        });
    }

    // Add click interaction for Discipline and Time Management image
    const disciplineItem = document.getElementById('discipline-item');
    if (disciplineItem) {
        const disciplineDetails = disciplineItem.querySelector('.objective-details');
        const disciplineToggleIcon = disciplineItem.querySelector('.toggle-icon');

        disciplineItem.addEventListener('click', function () {
            // Toggle details visibility
            disciplineDetails.classList.toggle('hidden');
            disciplineDetails.classList.toggle('visible');

            // Toggle active class for rotation effect
            this.classList.toggle('active');
        });
    }

    // Add click interaction for Physical Fitness and Endurance image
    const fitnessItem = document.getElementById('fitness-item');
    if (fitnessItem) {
        const fitnessDetails = fitnessItem.querySelector('.objective-details');

        fitnessItem.addEventListener('click', function () {
            // Toggle details visibility
            fitnessDetails.classList.toggle('hidden');
            fitnessDetails.classList.toggle('visible');

            // Toggle active class for rotation effect
            this.classList.toggle('active');
        });
    }

    // Add horizontal scroll buttons for members section
    const membersGrid = document.querySelector('.members-grid');
    if (membersGrid) {
        // Create scroll buttons
        const leftBtn = document.createElement('button');
        leftBtn.textContent = '←';
        leftBtn.className = 'scroll-btn left-scroll-btn';
        leftBtn.setAttribute('aria-label', 'Scroll members left');

        const rightBtn = document.createElement('button');
        rightBtn.textContent = '→';
        rightBtn.className = 'scroll-btn right-scroll-btn';
        rightBtn.setAttribute('aria-label', 'Scroll members right');

        // Insert buttons around the members grid
        membersGrid.parentNode.insertBefore(leftBtn, membersGrid);
        membersGrid.parentNode.insertBefore(rightBtn, membersGrid.nextSibling);

        // Add scroll functionality
        leftBtn.addEventListener('click', () => {
            membersGrid.scrollBy({
                left: -300,
                behavior: 'smooth'
            });
        });

        rightBtn.addEventListener('click', () => {
            membersGrid.scrollBy({
                left: 300,
                behavior: 'smooth'
            });
        });
    }

});