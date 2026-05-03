/**
 * Spoken English Course - Landing Page
 * Interactive functionality
 */

document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const animatedElements = document.querySelectorAll('[data-animate]');
    const contactForm = document.getElementById('contactForm');

    // ============================================
    // NAVBAR SCROLL EFFECT
    // ============================================
    function handleScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on load

    // ============================================
    // MOBILE MENU TOGGLE
    // ============================================
    navToggle.addEventListener('click', function() {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking a link
    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navbar.contains(e.target) && navMenu.classList.contains('active')) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // ============================================
    // SCROLL-TRIGGERED ANIMATIONS
    // ============================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(function() {
                    entry.target.classList.add('animated');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(function(el) {
        observer.observe(el);
    });

    // ============================================
    // URGENCY COUNTDOWN TIMER
    // ============================================
    function initCountdown() {
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');

        if (!hoursEl || !minutesEl || !secondsEl) return;

        // Set target to tomorrow at 2:30 PM
        const now = new Date();
        const target = new Date(now);
        target.setDate(target.getDate() + 1);
        target.setHours(14, 30, 0, 0);

        function updateCountdown() {
            const current = new Date();
            const diff = target - current;

            if (diff <= 0) {
                // Reset for next day if passed
                target.setDate(target.getDate() + 1);
                return;
            }

            const hours = Math.floor(diff / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);

            hoursEl.textContent = String(hours).padStart(2, '0');
            minutesEl.textContent = String(minutes).padStart(2, '0');
            secondsEl.textContent = String(seconds).padStart(2, '0');
        }

        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    initCountdown();

    // ============================================
    // CONTACT FORM HANDLING
    // ============================================
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();

            if (!name || !phone) {
                showNotification('Please fill in all fields', 'error');
                return;
            }

            // Phone validation (basic Indian format)
            const phoneRegex = /^[\d\s\-+()]{10,}$/;
            if (!phoneRegex.test(phone)) {
                showNotification('Please enter a valid phone number', 'error');
                return;
            }

            // Simulate form submission
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span>Sending...</span>';
            submitBtn.disabled = true;

            setTimeout(function() {
                showNotification('Thank you! We will call you back within 10 minutes.', 'success');
                contactForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }

    // ============================================
    // NOTIFICATION SYSTEM
    // ============================================
    function showNotification(message, type) {
        // Remove existing notifications
        const existing = document.querySelector('.notification');
        if (existing) existing.remove();

        const notification = document.createElement('div');
        notification.className = 'notification notification-' + type;
        notification.innerHTML = '\n            <span>' + message + '</span>\n            <button onclick="this.parentElement.remove()">&times;</button>\n        ';

        // Add styles
        notification.style.cssText = '\n            position: fixed;\n            top: 100px;\n            right: 24px;\n            padding: 16px 24px;\n            border-radius: 12px;\n            font-weight: 500;\n            font-size: 0.95rem;\n            z-index: 10000;\n            display: flex;\n            align-items: center;\n            gap: 12px;\n            animation: slideIn 0.3s ease;\n            max-width: 400px;\n            box-shadow: 0 10px 40px rgba(0,0,0,0.15);\n        ';

        if (type === 'success') {
            notification.style.background = '#ECFDF5';
            notification.style.color = '#065F46';
            notification.style.border = '1px solid #A7F3D0';
        } else {
            notification.style.background = '#FEF2F2';
            notification.style.color = '#991B1B';
            notification.style.border = '1px solid #FECACA';
        }

        const btn = notification.querySelector('button');
        btn.style.cssText = '\n            background: none;\n            border: none;\n            font-size: 1.25rem;\n            cursor: pointer;\n            color: inherit;\n            opacity: 0.6;\n            padding: 0;\n            line-height: 1;\n        ';

        document.body.appendChild(notification);

        setTimeout(function() {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }

    // Add keyframe animation for notifications
    const style = document.createElement('style');
    style.textContent = '\n        @keyframes slideIn {\n            from { transform: translateX(100%); opacity: 0; }\n            to { transform: translateX(0); opacity: 1; }\n        }\n    ';
    document.head.appendChild(style);

    // ============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const navHeight = navbar.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // PRICING CARD HOVER EFFECT
    // ============================================
    const pricingCard = document.querySelector('.pricing-card');
    if (pricingCard) {
        pricingCard.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        pricingCard.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    }

    // ============================================
    // SEATS PROGRESS BAR ANIMATION
    // ============================================
    const seatsFill = document.querySelector('.seats-fill');
    if (seatsFill) {
        const seatsObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    seatsFill.style.width = '0%';
                    setTimeout(function() {
                        seatsFill.style.width = '85%';
                    }, 300);
                    seatsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        seatsObserver.observe(seatsFill);
    }

    // ============================================
    // PARALLAX EFFECT FOR HERO SHAPES
    // ============================================
    const shapes = document.querySelectorAll('.shape');
    if (shapes.length && window.innerWidth > 768) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            shapes.forEach(function(shape, index) {
                const speed = 0.1 + (index * 0.05);
                shape.style.transform = 'translateY(' + (scrolled * speed) + 'px)';
            });
        });
    }

    console.log('SpokenPro Landing Page loaded successfully!');
});
