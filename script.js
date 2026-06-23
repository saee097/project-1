/**
 * Pyare Templates — Native Core Presentation Logic Script
 * Handcrafted Clean JavaScript Architecture
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // Dark/Light Theme System Implementation
    // ==========================================================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    
    // Check local store settings or fallback to browser runtime rules
    const currentSavedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (currentSavedTheme === 'dark' || (!currentSavedTheme && systemPrefersDark)) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }

    themeToggleBtn.addEventListener('click', () => {
        if (document.documentElement.classList.contains('dark')) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        }
    });

    // ==========================================================================
    // Accessible Mobile Drawer Overlay System
    // ==========================================================================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const closeMobileMenuBtn = document.getElementById('close-mobile-menu');
    const mobileDrawerOverlay = document.getElementById('mobile-drawer');

    function openMobileDrawer() {
        mobileDrawerOverlay.classList.add('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
    }

    function closeMobileDrawer() {
        mobileDrawerOverlay.classList.remove('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }

    mobileMenuBtn.addEventListener('click', openMobileDrawer);
    closeMobileMenuBtn.addEventListener('click', closeMobileDrawer);
    
    // Close overlay if the background blur shield layout area gets clicked
    mobileDrawerOverlay.addEventListener('click', (e) => {
        if (e.target === mobileDrawerOverlay) {
            closeMobileDrawer();
        }
    });

    // ==========================================================================
    // 3D Perspective Mouse Tracker Realism Loop
    // ==========================================================================
    const trackingWrapper = document.getElementById('hero-3d-wrapper');
    const transformTarget = document.getElementById('hero-3d-inner');

    if (trackingWrapper && transformTarget) {
        trackingWrapper.addEventListener('mousemove', (event) => {
            const wrapperBoundingRect = trackingWrapper.getBoundingClientRect();
            
            // Derive absolute matching coordinates relative to card midpoints
            const mouseRelativeX = event.clientX - wrapperBoundingRect.left;
            const mouseRelativeY = event.clientY - wrapperBoundingRect.top;
            
            const cardMidpointX = wrapperBoundingRect.width / 2;
            const cardMidpointY = wrapperBoundingRect.height / 2;
            
            // Limit angles to provide precise immersive responses without distortion
            const tiltAngleX = ((mouseRelativeY - cardMidpointY) / cardMidpointY) * -12;
            const tiltAngleY = ((mouseRelativeX - cardMidpointX) / cardMidpointX) * 12;

            transformTarget.style.transform = `rotateX(${tiltAngleX}deg) rotateY(${tiltAngleY}deg)`;
        });

        trackingWrapper.addEventListener('mouseleave', () => {
            // Restore native neutral structural rotation gracefully
            transformTarget.style.transform = 'rotateX(0deg) rotateY(0deg)';
        });
    }

    // ==========================================================================
    // Scroll Reveal & Intersection Observers
    // ==========================================================================
    const scrollingRevealNodes = document.querySelectorAll('.reveal');
    
    const elementsRevealObserver = new IntersectionObserver((observedEntries) => {
        observedEntries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Unobserve after element has fired animation
                elementsRevealObserver.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    scrollingRevealNodes.forEach(node => {
        elementsRevealObserver.observe(node);
    });

    // ==========================================================================
    // Performance Metric Counter Animation System
    // ==========================================================================
    const statisticalNumbersNodes = document.querySelectorAll('.stat-counter-value');
    const globalStatsSection = document.getElementById('stats-section');

    function executeCountingSequence() {
        statisticalNumbersNodes.forEach(counter => {
            const finalNumericalTarget = parseInt(counter.getAttribute('data-target'), 10);
            let runningCountValue = 0;
            
            // Adjust step divisions relative to performance scales
            const frameIncrementStep = Math.ceil(finalNumericalTarget / 80);

            function progressNumericalFrame() {
                runningCountValue += frameIncrementStep;
                if (runningCountValue < finalNumericalTarget) {
                    counter.innerText = runningCountValue.toLocaleString();
                    requestAnimationFrame(progressNumericalFrame);
                } else {
                    counter.innerText = finalNumericalTarget.toLocaleString() + (finalNumericalTarget > 1000 ? '+' : '');
                }
            }
            requestAnimationFrame(progressNumericalFrame);
        });
    }

    if (globalStatsSection) {
        const statsSectionObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                executeCountingSequence();
                statsSectionObserver.disconnect();
            }
        }, { threshold: 0.3 });
        
        statsSectionObserver.observe(globalStatsSection);
    }

    // ==========================================================================
    // Back To Top Window Scroll Controller Logic
    // ==========================================================================
    const topScrollButton = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            topScrollButton.classList.add('visible');
        } else {
            topScrollButton.classList.remove('visible');
        }
    });

    topScrollButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ==========================================================================
    // Newsletter & Quiz Native Engagement Form Submissions
    // ==========================================================================
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Subscribed successfully!');
        });
    }
});