/**
 * RoadBuild Pro - Custom JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Initialize AOS (Animation on Scroll)
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100
    });

    // Initialize 3D Swiper Coverflow Testimonials
    if (document.querySelector('.testimonials-swiper') && typeof Swiper !== 'undefined') {
        const testimonialsSwiper = new Swiper('.testimonials-swiper', {
            effect: 'coverflow',
            grabCursor: true,
            centeredSlides: true,
            slidesPerView: 'auto',
            initialSlide: 1, // Start on the middle slide
            loop: true,
            speed: 1000, // Smooth transition duration (1 second)
            coverflowEffect: {
                rotate: 20, // Slider rotation degree
                stretch: 0,
                depth: 250, // Depth modifier for 3D effect
                modifier: 1,
                slideShadows: false, // Turned off default shadows for our custom CSS glowing ones
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            autoplay: {
                delay: 2000, // Auto animate after 2 seconds
                disableOnInteraction: false,
            },
            breakpoints: {
                // Adjust depth for smaller screens
                320: {
                    coverflowEffect: {
                        depth: 100,
                    }
                },
                768: {
                    coverflowEffect: {
                        depth: 250,
                    }
                }
            }
        });
    }

    // 2. Sticky Navbar Effect on Scroll
    const navbarWrapper = document.getElementById('navbarWrapper');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbarWrapper.classList.add('scrolled');
        } else {
            navbarWrapper.classList.remove('scrolled');
        }
    });

    // 3. Number Counter Animation for Statistics Section
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // The lower the slower

    // Intersection Observer to start counting only when visible
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const updateCount = () => {
                    const target = +counter.getAttribute('data-count');
                    const count = +counter.innerText;
                    
                    // Increment step
                    const inc = target / speed;
                    
                    if (count < target) {
                        counter.innerText = Math.ceil(count + inc);
                        setTimeout(updateCount, 15);
                    } else {
                        counter.innerText = target;
                    }
                };
                
                updateCount();
                // Stop observing once animation is done
                observer.unobserve(counter);
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });

    // 4. Force Carousel to start playing and handling animations
    const carouselElement = document.getElementById('heroCarousel');
    if (carouselElement) {
        // Elements to animate inside carousel
        const animatedElements = document.querySelectorAll('.carousel-item .animated');
        
        // Hide elements initially
        animatedElements.forEach(el => el.style.opacity = '0');

        carouselElement.addEventListener('slid.bs.carousel', function (e) {
            // Reset animations for all slides
            animatedElements.forEach(el => {
                el.style.animationName = 'none';
                el.style.opacity = '0';
            });

            // Trigger animations for active slide
            const activeSlideElements = e.relatedTarget.querySelectorAll('.animated');
            activeSlideElements.forEach(el => {
                // Read a layout property to force reflow
                void el.offsetWidth;
                
                // Get original animation name from classes (simplified approach)
                if (el.classList.contains('slideInDown')) el.style.animationName = 'slideInDown';
                if (el.classList.contains('fadeInRight')) el.style.animationName = 'fadeInRight';
                if (el.classList.contains('fadeInUp')) el.style.animationName = 'fadeInUp';
                
                el.style.opacity = '1';
            });
        });

        // Trigger for the first slide on load
        setTimeout(() => {
            const firstSlideElements = carouselElement.querySelectorAll('.carousel-item.active .animated');
            firstSlideElements.forEach(el => {
                el.style.opacity = '1';
            });
        }, 300);
    }
    
    // 5. Smooth scrolling for internal links
    document.querySelectorAll('a.nav-link[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Adjust scroll position for sticky header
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

    // 6. Advanced Contact Form Submission Animation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            if (!this.checkValidity()) {
                e.stopPropagation();
                this.classList.add('was-validated');
                return;
            }

            const btn = this.querySelector('button[type="submit"]');
            const btnText = btn.querySelector('.btn-text');
            const btnIcon = btn.querySelector('.btn-icon-wrapper i');
            
            // Loading state
            btnText.innerText = 'Sending...';
            btnIcon.className = 'bi bi-arrow-repeat spinner-border spinner-border-sm fs-5';
            btn.classList.add('disabled');
            
            // Simulate network request
            setTimeout(() => {
                btnText.innerText = 'Message Sent Successfully!';
                btnIcon.className = 'bi bi-check-circle-fill fs-4';
                btn.classList.remove('btn-primary-custom');
                btn.classList.add('btn-success', 'text-white');
                
                // Reset form
                this.reset();
                this.classList.remove('was-validated');
                
                // Reset button after 3 seconds
                setTimeout(() => {
                    btnText.innerText = 'Send Message';
                    btnIcon.className = 'bi bi-send-fill fs-4';
                    btn.classList.remove('btn-success', 'disabled', 'text-white');
                    btn.classList.add('btn-primary-custom');
                }, 3000);
            }, 1500);
        });
    }

    // 7. Dark Mode Toggle Logic
    const darkModeSwitch = document.getElementById('darkModeSwitch');
    
    // Check local storage for preference
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        if (currentTheme === 'dark') {
            document.body.classList.add('dark-mode');
            if (darkModeSwitch) darkModeSwitch.checked = true;
        }
    } else {
        // Check system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (prefersDark) {
            document.body.classList.add('dark-mode');
            if (darkModeSwitch) darkModeSwitch.checked = true;
        }
    }

    if (darkModeSwitch) {
        darkModeSwitch.addEventListener('change', function(e) {
            if (e.target.checked) {
                document.body.classList.add('dark-mode');
                localStorage.setItem('theme', 'dark');
            } else {
                document.body.classList.remove('dark-mode');
                localStorage.setItem('theme', 'light');
            }
        });
    }


    // 8. Dynamic Navbar Active State
    const currentPath = window.location.pathname;
    const currentHash = window.location.hash;
    const pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1) || 'index.html';

    let targetSelector = '';
    if (pageName === 'index.html' && currentHash) {
        targetSelector = `a.nav-link[href="index.html${currentHash}"]`;
    } else {
        targetSelector = `a.nav-link[href="${pageName}"], a.dropdown-item[href="${pageName}"]`;
    }

    const activeLinks = document.querySelectorAll(targetSelector);
    let matched = false;

    if (activeLinks.length > 0) {
        // Clear all active classes first
        document.querySelectorAll('.nav-link.nav-tab').forEach(link => link.classList.remove('active'));
        document.querySelectorAll('.dropdown-item').forEach(link => link.classList.remove('active'));
        
        activeLinks.forEach(link => {
            matched = true;
            if (link.classList.contains('dropdown-item')) {
                // Highlight the parent dropdown as well
                const parentDropdown = link.closest('.dropdown');
                if (parentDropdown) {
                    const parentNavLink = parentDropdown.querySelector('.nav-link.dropdown-toggle');
                    if (parentNavLink) {
                        parentNavLink.classList.add('active');
                    }
                }
                // Highlight the dropdown item itself
                link.classList.add('active');
            } else {
                // It's a top-level nav link
                link.classList.add('active');
            }
        });
    }

    // Default to home if no match and on root/index
    if (!matched && (pageName === 'index.html' || pageName === '')) {
        document.querySelectorAll('.nav-link.nav-tab').forEach(link => link.classList.remove('active'));
        const homeLink = document.querySelector('a.nav-link[href="index.html#home"], a.nav-link[href="index.html"]');
        if (homeLink) homeLink.classList.add('active');
    }
});
