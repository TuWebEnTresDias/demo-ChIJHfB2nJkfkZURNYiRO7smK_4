/* ============================================
   MIRADOR FOOD & DRINKS - LANDING PAGE SCRIPTS
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // ========== Header Scroll Effect ==========
    const header = document.getElementById('header');
    const headerScrollThreshold = 50;

    function handleHeaderScroll() {
        if (window.scrollY > headerScrollThreshold) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleHeaderScroll);
    handleHeaderScroll(); // Initial check

    // ========== Mobile Menu ==========
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuClose = document.getElementById('menuClose');
    const mobileMenuLinks = document.querySelectorAll('.mobile-menu__link');

    function openMobileMenu() {
        mobileMenu.classList.add('active');
        menuBtn.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeMobileMenu() {
        mobileMenu.classList.remove('active');
        menuBtn.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (menuBtn) {
        menuBtn.addEventListener('click', function() {
            if (mobileMenu.classList.contains('active')) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });
    }

    if (menuClose) {
        menuClose.addEventListener('click', closeMobileMenu);
    }

    mobileMenuLinks.forEach(function(link) {
        link.addEventListener('click', closeMobileMenu);
    });

    // Close mobile menu on resize if width > 1024
    window.addEventListener('resize', function() {
        if (window.innerWidth > 1024 && mobileMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });

    // ========== Menu Tabs ==========
    const menuTabs = document.querySelectorAll('.menu__tab');
    const menuCategories = document.querySelectorAll('.menu__category');

    menuTabs.forEach(function(tab) {
        tab.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');

            // Update active tab
            menuTabs.forEach(function(t) {
                t.classList.remove('active');
            });
            this.classList.add('active');

            // Show target category
            menuCategories.forEach(function(category) {
                category.classList.remove('active');
            });

            const targetCategory = document.getElementById(targetTab);
            if (targetCategory) {
                targetCategory.classList.add('active');
            }
        });
    });

    // ========== Scroll Animations (Intersection Observer) ==========
    const animateElements = document.querySelectorAll('.about__feature, .about__story-content, .about__story-image, .menu__item, .featured__text, .featured__image, .gallery__item, .testimonial, .moment, .contact__info, .contact__form-container');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animateElements.forEach(function(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });

    // Stagger animation for grid items
    function staggerAnimation(items, delayIncrement) {
        items.forEach(function(item, index) {
            item.style.transitionDelay = (index * delayIncrement) + 'ms';
        });
    }

    // Apply stagger to menu items within each category
    menuCategories.forEach(function(category) {
        const items = category.querySelectorAll('.menu__item');
        staggerAnimation(items, 100);
    });

    // Apply stagger to testimonials
    const testimonials = document.querySelectorAll('.testimonial');
    staggerAnimation(testimonials, 150);

    // Apply stagger to gallery items
    const galleryItems = document.querySelectorAll('.gallery__item');
    staggerAnimation(galleryItems, 100);

    // Apply stagger to moments
    const moments = document.querySelectorAll('.moment');
    staggerAnimation(moments, 150);

    // Apply stagger to about features
    const aboutFeatures = document.querySelectorAll('.about__feature');
    staggerAnimation(aboutFeatures, 150);

    // ========== Smooth Scroll for Anchor Links ==========
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========== Contact Form to WhatsApp ==========
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            const guests = document.getElementById('guests').value;
            const message = document.getElementById('message').value;

            // Format date nicely
            let formattedDate = date;
            if (date) {
                const dateObj = new Date(date + 'T12:00:00');
                const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
                formattedDate = dateObj.toLocaleDateString('es-AR', options);
            }

            // Build WhatsApp message
            let whatsappMessage = '🍽️ *Reserva en Mirador Food & Drinks*\n\n';
            whatsappMessage += '👤 *Nombre:* ' + name + '\n';
            
            if (phone) {
                whatsappMessage += '📱 *Teléfono:* ' + phone + '\n';
            }
            
            whatsappMessage += '📅 *Fecha:* ' + formattedDate + '\n';
            whatsappMessage += '🕐 *Horario:* ' + time + '\n';
            whatsappMessage += '👥 *Personas:* ' + guests + '\n';
            
            if (message) {
                whatsappMessage += '💬 *Mensaje:* ' + message + '\n';
            }

            // Encode message for URL
            const encodedMessage = encodeURIComponent(whatsappMessage);
            
            // WhatsApp URL
            const whatsappUrl = 'https://wa.me/5492494052646?text=' + encodedMessage;
            
            // Open WhatsApp
            window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

            // Reset form
            contactForm.reset();
        });
    }

    // ========== WhatsApp Float Button Animation ==========
    const whatsappFloat = document.getElementById('whatsappFloat');
    
    if (whatsappFloat) {
        // Show tooltip after 3 seconds
        setTimeout(function() {
            const tooltip = whatsappFloat.querySelector('.whatsapp-float__tooltip');
            if (tooltip) {
                tooltip.style.opacity = '1';
                tooltip.style.visibility = 'visible';
                
                // Hide tooltip after 5 seconds
                setTimeout(function() {
                    tooltip.style.opacity = '0';
                    tooltip.style.visibility = 'hidden';
                }, 5000);
            }
        }, 3000);
    }

    // ========== Image Lazy Loading Fallback ==========
    if ('loading' in HTMLImageElement.prototype) {
        // Browser supports lazy loading natively
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        lazyImages.forEach(function(img) {
            img.src = img.src; // Force load
        });
    } else {
        // Fallback for browsers that don't support lazy loading
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.src;
                    imageObserver.unobserve(img);
                }
            });
        });

        lazyImages.forEach(function(img) {
            imageObserver.observe(img);
        });
    }

    // ========== Parallax Effect on Hero ==========
    const heroBg = document.querySelector('.hero__bg-img');
    
    if (heroBg && window.innerWidth > 768) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.3;
            heroBg.style.transform = 'scale(1.05) translateY(' + rate + 'px)';
        });
    }

    // ========== Active Nav Link on Scroll ==========
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.header__nav-link');

    function highlightNavLink() {
        const scrollPos = window.scrollY + 100;

        sections.forEach(function(section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(function(link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNavLink);

    // ========== Dynamic Copyright Year ==========
    const copyrightYear = document.querySelector('.footer__copyright');
    if (copyrightYear) {
        const currentYear = new Date().getFullYear();
        copyrightYear.innerHTML = copyrightYear.innerHTML.replace('2026', currentYear);
    }

    // ========== Preload Critical Images ==========
    function preloadImage(src) {
        const img = new Image();
        img.src = src;
    }

    // Preload hero image
    const heroImg = document.querySelector('.hero__bg-img');
    if (heroImg) {
        preloadImage(heroImg.src);
    }

    // ========== Touch Device Detection ==========
    function isTouchDevice() {
        return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    }

    if (isTouchDevice()) {
        document.body.classList.add('touch-device');
    }

    // ========== Performance: Reduce Animations on Low Power ==========
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.querySelectorAll('*').forEach(function(element) {
            element.style.animationDuration = '0.01ms';
            element.style.animationIterationCount = '1';
            element.style.transitionDuration = '0.01ms';
        });
    }

    // ========== Console Easter Egg ==========
    console.log('%c🍽️ Mirador Food & Drinks', 'font-size: 24px; font-weight: bold; color: #2B5336;');
    console.log('%cEl mejor lugar para disfrutar de comida y bebidas con vista en Tandil', 'font-size: 14px; color: #E5A83B;');
    console.log('%cDesarrollado por tuweben3dias.com', 'font-size: 12px; color: #9A9590;');
});