/* =====================================================
   DJ HAP.S - Club Mix & Workout Beats
   Interactivity & Animations Script
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Navigation Scroll Effect
    const navbar = document.getElementById('navbar');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once in case page starts scrolled

    // 2. Mobile Menu Toggle
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navLinks.classList.toggle('open');
            navToggle.classList.toggle('active');
        });

        // Close menu when clicking a link
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                navToggle.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navbar.contains(e.target)) {
                navLinks.classList.remove('open');
                navToggle.classList.remove('active');
            }
        });
    }

    // 3. Smooth Active Link Highlighting on Scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinksList = document.querySelectorAll('.nav-link');

    const spyScroll = () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 160; // Offset for navbar

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinksList.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', spyScroll);
    spyScroll(); // Run initial spy

    // 4. Stats Counter Animation (Intersection Observer)
    const stats = document.querySelectorAll('.stat-number');
    
    if (stats.length > 0) {
        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const countTo = parseInt(target.getAttribute('data-count'), 10);
                    let current = 0;
                    const duration = 2000; // 2 seconds
                    const frameDuration = 1000 / 60; // 60fps
                    const totalFrames = Math.round(duration / frameDuration);
                    let frame = 0;
                    
                    const counter = setInterval(() => {
                        frame++;
                        const progress = frame / totalFrames;
                        // Ease out quad formula: progress * (2 - progress)
                        const easeProgress = progress * (2 - progress);
                        current = Math.round(countTo * easeProgress);
                        
                        target.textContent = current;
                        
                        if (frame >= totalFrames) {
                            target.textContent = countTo;
                            clearInterval(counter);
                        }
                    }, frameDuration);
                    
                    observer.unobserve(target);
                }
            });
        }, { threshold: 0.5 });

        stats.forEach(stat => statsObserver.observe(stat));
    }

    // 5. Scroll Reveal Effect (Fade-in)
    const revealElements = document.querySelectorAll('.section, .track-card, .about-grid');
    
    // Add fade-in classes dynamically to enable clean styling
    revealElements.forEach(el => {
        el.classList.add('fade-in');
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => revealObserver.observe(el));

    // 6. Direct Video Redirects
    const trackCards = document.querySelectorAll('.track-card');

    if (trackCards.length > 0) {
        trackCards.forEach(card => {
            card.addEventListener('click', () => {
                const videoId = card.getAttribute('data-video-id');
                const url = card.getAttribute('data-url');
                
                if (videoId) {
                    // Open YouTube video directly in a new tab to avoid iframe embed errors!
                    window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank');
                } else if (url) {
                    window.open(url, '_blank');
                }
            });
        });
    }

    // 7. Equalizer Bars Speedup on Hover
    const heroVisual = document.querySelector('.hero-visual');
    const eqBars = document.querySelectorAll('.eq-bar');

    if (heroVisual && eqBars.length > 0) {
        heroVisual.addEventListener('mouseenter', () => {
            eqBars.forEach((bar, index) => {
                bar.style.animationDuration = `${Math.random() * 0.3 + 0.2}s`;
            });
        });

        heroVisual.addEventListener('mouseleave', () => {
            eqBars.forEach((bar, index) => {
                const standardDurations = [0.8, 0.7, 0.9, 0.75, 0.85, 0.65, 0.75, 0.8, 0.95, 0.7, 0.75, 0.8];
                bar.style.animationDuration = `${standardDurations[index % standardDurations.length]}s`;
            });
        });
    }

    // 8. Background Music Controller (Browser Autoplay Compliant)
    const bgMusic = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    let hasInteracted = false;

    const playAudio = () => {
        if (bgMusic && bgMusic.paused) {
            bgMusic.play()
                .then(() => {
                    if (musicToggle) {
                        musicToggle.classList.add('playing');
                    }
                })
                .catch(err => {
                    console.log("Autoplay blocked by browser policy. Waiting for user interaction.");
                });
        }
    };

    const toggleAudio = (e) => {
        if (e) e.stopPropagation();
        if (!bgMusic) return;

        if (bgMusic.paused) {
            bgMusic.play();
            if (musicToggle) musicToggle.classList.add('playing');
        } else {
            bgMusic.pause();
            if (musicToggle) musicToggle.classList.remove('playing');
        }
    };

    if (musicToggle && bgMusic) {
        // Set initial volume slightly lower so it's a pleasant workout backdrop
        bgMusic.volume = 0.35;

        // Try playing immediately as the default state on load
        playAudio();

        // Toggle on button click
        musicToggle.addEventListener('click', toggleAudio);

        // Modern browsers block autoplay until a user click. Let's auto-start 
        // the background music on the very first user interaction with the page!
        const startOnFirstInteraction = () => {
            if (!hasInteracted) {
                hasInteracted = true;
                playAudio();
                // Clean up listeners
                document.removeEventListener('click', startOnFirstInteraction);
                document.removeEventListener('keydown', startOnFirstInteraction);
                document.removeEventListener('touchstart', startOnFirstInteraction);
            }
        };

        document.addEventListener('click', startOnFirstInteraction);
        document.addEventListener('keydown', startOnFirstInteraction);
        document.addEventListener('touchstart', startOnFirstInteraction);
    }
});
