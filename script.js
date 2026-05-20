document.addEventListener("DOMContentLoaded", () => {
    // 2. Active Scroll Progress Indicator & Navbar Scroll Style
    const navbar = document.querySelector('.navbar');
    const progressBar = document.getElementById('progressBar');
    const timelineProgressFill = document.getElementById('timelineProgressFill');
    const processSection = document.getElementById('process');
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        // A. Toggle Navbar Scrolled class
        if (scrollTop > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // B. Update top progress bar
        if (progressBar && docHeight > 0) {
            const scrollPercentage = (scrollTop / docHeight) * 100;
            progressBar.style.width = `${scrollPercentage}%`;
        }
        
        // C. Update architectural timeline progress fill dynamically on scroll
        if (timelineProgressFill && processSection) {
            const sectionRect = processSection.getBoundingClientRect();
            const sectionHeight = processSection.offsetHeight;
            const viewportHeight = window.innerHeight;
            
            // Calculate how far the section is from the top of the viewport
            const sectionScrollTop = -sectionRect.top;
            
            // Progress triggers when the top of the process section enters the screen
            const startScroll = 0;
            const endScroll = sectionHeight - viewportHeight / 2;
            
            if (sectionScrollTop >= startScroll) {
                let progress = (sectionScrollTop / (sectionHeight - viewportHeight + 150)) * 100;
                progress = Math.min(Math.max(progress, 0), 100);
                timelineProgressFill.style.width = `${progress}%`;
            } else {
                timelineProgressFill.style.width = '0%';
            }
        }
    });

    // 3. Smooth Scrolling for Navigation Links & Scroll Spy (Active nav highlights)
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    // A. Smooth anchor scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if active
                const mobileMenu = document.querySelector('.nav-links');
                const menuBtn = document.querySelector('.mobile-menu-btn');
                if (mobileMenu.classList.contains('mobile-active')) {
                    mobileMenu.classList.remove('mobile-active');
                    menuBtn.classList.remove('active');
                }
                
                // Fine offset adjustments to account for navbar height
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - (navbarHeight - 5);
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // B. Scroll Spy - highlight active link on scroll
    const scrollSpyOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies the active mid-zone
        threshold: 0
    };

    const scrollSpyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                    }
                    if (activeId === 'hero' && link.getAttribute('href') === '#') {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, scrollSpyOptions);

    sections.forEach(section => {
        scrollSpyObserver.observe(section);
    });

    // 4. Intersection Observer for Scroll Reveals
    const revealOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    const revealSections = document.querySelectorAll('.fade-in-section');
    revealSections.forEach(section => {
        revealObserver.observe(section);
    });

    // 5. Mobile Menu Overlay Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNavLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && mobileNavLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            mobileNavLinks.classList.toggle('mobile-active');
        });
    }

    // 6. Luxury Glass Form submission feedback
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('.submit-btn');
            const submitBtnText = submitBtn.querySelector('span');
            
            // Extract inquiry fields
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const brief = document.getElementById('brief').value;

            // Construct and trigger mailto link to forward design inquiry
            const subject = encodeURIComponent(`Atmozer Design Inquiry from ${name}`);
            const body = encodeURIComponent(
                `Design Inquiry Details:\n` +
                `----------------------------------------\n` +
                `Name: ${name}\n` +
                `Email: ${email}\n` +
                `Contact Number: ${phone}\n` +
                `----------------------------------------\n` +
                `Dream Space Description:\n` +
                `${brief}\n` +
                `----------------------------------------\n` +
                `Submitted via Atmozer Luxury Portal.`
            );

            // Animate transition to sending state
            submitBtn.style.pointerEvents = 'none';
            submitBtnText.style.opacity = '0';
            
            setTimeout(() => {
                submitBtnText.textContent = 'Launching Mail Client...';
                submitBtnText.style.opacity = '1';
                
                // Open user's default email client
                window.location.href = `mailto:jeffinjoseph198@gmail.com?subject=${subject}&body=${body}`;

                setTimeout(() => {
                    submitBtnText.textContent = 'Inquiry Forwarded ✓';
                    submitBtn.style.backgroundColor = 'var(--status-success)';
                    submitBtn.style.borderColor = 'var(--status-success)';
                    
                    // Reset fields elegantly
                    contactForm.reset();
                    
                    setTimeout(() => {
                        // Restore button
                        submitBtn.style.pointerEvents = 'auto';
                        submitBtn.style.backgroundColor = 'var(--accent-gold)';
                        submitBtn.style.borderColor = 'var(--accent-gold)';
                        submitBtnText.textContent = 'Send Message';
                    }, 4000);
                }, 1500);
            }, 500);
        });
    }
});
