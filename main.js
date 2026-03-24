/**
 * Tourism Confederation of Tanzania (TCT)
 * Professional One-Page Website JavaScript
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initNavbar();
    initHeroSlider();
    initSmoothScroll();
    initScrollToTop();
    initResources();
    initGallery();
    initContactForm();
    initScrollSpy();
});

/**
 * Navbar - Scroll Effect & Mobile Toggle
 */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    // Scroll effect for navbar
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            
            // Animate hamburger
            const spans = navToggle.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
    
    // Close mobile menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            
            const spans = navToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });
}

/**
 * Hero Slider
 */
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const navBtns = document.querySelectorAll('.hero-nav-btn');
    let currentSlide = 0;
    const slideInterval = 5000; // 5 seconds
    
    // Function to show a specific slide
    function showSlide(index) {
        // Remove active class from all slides and buttons
        slides.forEach(function(slide) {
            slide.classList.remove('active');
        });
        navBtns.forEach(function(btn) {
            btn.classList.remove('active');
        });
        
        // Add active class to current slide and button
        slides[index].classList.add('active');
        navBtns[index].classList.add('active');
        currentSlide = index;
    }
    
    // Auto advance slides
    let slideTimer = setInterval(function() {
        let nextSlide = (currentSlide + 1) % slides.length;
        showSlide(nextSlide);
    }, slideInterval);
    
    // Manual navigation
    navBtns.forEach(function(btn, index) {
        btn.addEventListener('click', function() {
            clearInterval(slideTimer);
            showSlide(index);
            // Restart timer
            slideTimer = setInterval(function() {
                let nextSlide = (currentSlide + 1) % slides.length;
                showSlide(nextSlide);
            }, slideInterval);
        });
    });
    
    // Pause on hover
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.addEventListener('mouseenter', function() {
            clearInterval(slideTimer);
        });
        hero.addEventListener('mouseleave', function() {
            slideTimer = setInterval(function() {
                let nextSlide = (currentSlide + 1) % slides.length;
                showSlide(nextSlide);
            }, slideInterval);
        });
    }
}

/**
 * Smooth Scroll for Navigation Links
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(function(link) {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only apply to section links (not #)
            if (href !== '#') {
                e.preventDefault();
                
                const target = document.querySelector(href);
                if (target) {
                    const navbarHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = target.offsetTop - navbarHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

/**
 * Scroll to Top Button
 */
function initScrollToTop() {
    const scrollTopBtn = document.getElementById('scrollTop');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * Scroll Spy - Active Navigation Highlighting
 */
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(function(section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            
            if (window.scrollY >= (sectionTop - navbarHeight - 100)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(function(link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

/**
 * Resources Section - PDF Upload & Filtering
 */
function initResources() {
    // Default resources data
    const defaultResources = [
        {
            title: 'TCT Annual Report 2025',
            description: 'Comprehensive annual report detailing TCT activities and achievements in 2025',
            type: 'reports',
            size: '2.4 MB'
        },
        {
            title: 'Tourism Guidelines 2026',
            description: 'Official guidelines for tourism operators in Tanzania for 2026',
            type: 'guidelines',
            size: '1.8 MB'
        },
        {
            title: 'Membership Application Form',
            description: 'Form for applying to become a member of TCT',
            type: 'forms',
            size: '0.5 MB'
        },
        {
            title: 'Tanzania Tourism Market Analysis',
            description: 'Research report on Tanzania tourism market trends and opportunities',
            type: 'research',
            size: '3.2 MB'
        },
        {
            title: 'Sustainable Tourism Policy',
            description: 'Framework for sustainable tourism practices in Tanzania',
            type: 'guidelines',
            size: '1.2 MB'
        }
    ];
    
    // Store resources in memory
    let resources = [...defaultResources];
    
    const resourcesList = document.getElementById('resourcesList');
    const resourceSearch = document.getElementById('resourceSearch');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    // Render resources
    function renderResources(filter = 'all', searchTerm = '') {
        resourcesList.innerHTML = '';
        
        let filteredResources = resources;
        
        // Apply type filter
        if (filter !== 'all') {
            filteredResources = filteredResources.filter(r => r.type === filter);
        }
        
        // Apply search filter
        if (searchTerm) {
            const term = searchTerm.toLowerCase();
            filteredResources = filteredResources.filter(r => 
                r.title.toLowerCase().includes(term) || 
                r.description.toLowerCase().includes(term)
            );
        }
        
        // Show empty state if no results
        if (filteredResources.length === 0) {
            resourcesList.innerHTML = `
                <div class="no-resources" style="text-align: center; padding: 40px; color: #666;">
                    <i class="fas fa-folder-open" style="font-size: 48px; margin-bottom: 15px; color: #ccc;"></i>
                    <p>No documents found matching your criteria.</p>
                </div>
            `;
            return;
        }
        
        // Render each resource
        filteredResources.forEach(function(resource, index) {
            const item = document.createElement('div');
            item.className = 'resource-item';
            item.innerHTML = `
                <div class="resource-icon">
                    <i class="fas fa-file-pdf"></i>
                </div>
                <div class="resource-info">
                    <h4>${resource.title}</h4>
                    <p>${resource.description} • ${resource.size}</p>
                </div>
                <button class="resource-download" data-index="${index}">
                    <i class="fas fa-download"></i> Download
                </button>
            `;
            
            // Add download handler
            const downloadBtn = item.querySelector('.resource-download');
            downloadBtn.addEventListener('click', function() {
                // For demo/placeholder files
                alert('This is a demo file. In a production environment, this would download the actual PDF file.');
            });
            
            resourcesList.appendChild(item);
        });
    }
    
    // Initial render
    renderResources();
    
    // Search functionality
    if (resourceSearch) {
        resourceSearch.addEventListener('input', function() {
            const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
            renderResources(activeFilter, this.value);
        });
    }
    
    // Filter buttons
    filterBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            // Update active state
            filterBtns.forEach(function(b) {
                b.classList.remove('active');
            });
            this.classList.add('active');
            
            // Apply filter
            const filterType = this.dataset.filter;
            const searchTerm = resourceSearch ? resourceSearch.value : '';
            renderResources(filterType, searchTerm);
        });
    });
}

/**
 * Photo Gallery - Lightbox Functionality
 */
function initGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.querySelector('.lightbox-img');
    const lightboxCaption = document.querySelector('.lightbox-caption');
    const lightboxClose = document.querySelector('.lightbox-close');
    
    // Open lightbox
    galleryItems.forEach(function(item) {
        item.addEventListener('click', function() {
            const img = item.querySelector('img');
            const caption = item.querySelector('.gallery-overlay span');
            
            lightboxImg.src = img.src.replace('w=600', 'w=1200');
            lightboxCaption.textContent = caption.textContent;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Close lightbox
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    lightboxClose.addEventListener('click', closeLightbox);
    
    // Close on background click
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
}

/**
 * Contact Form Validation
 */
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Basic validation
            if (!name || !email || !subject || !message) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // Simulate form submission
            // In production, this would send data to a server
            alert(`Thank you, ${name}! Your message has been sent successfully. We will get back to you at ${email} soon.`);
            
            // Reset form
            contactForm.reset();
        });
    }
    
    // Newsletter form
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    newsletterForms.forEach(function(form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = form.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (!email) {
                alert('Please enter your email address.');
                return;
            }
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            alert('Thank you for subscribing to our newsletter!');
            emailInput.value = '';
        });
    });
}

/**
 * Additional Utility Functions
 */

// Add loading animation for images
document.querySelectorAll('img').forEach(function(img) {
    img.addEventListener('load', function() {
        this.style.opacity = '1';
    });
    
    // If already loaded
    if (img.complete) {
        img.style.opacity = '1';
    }
});

// Add fade-in animation for sections on scroll
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const sectionObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.section').forEach(function(section) {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    sectionObserver.observe(section);
});

// Handle window resize for responsive adjustments
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        // Recalculate any dynamic measurements if needed
    }, 250);
});

// Console welcome message
console.log('%c Tourism Confederation of Tanzania (TCT) ', 'background: #1A3C40; color: #D4A056; padding: 10px; font-size: 16px; font-weight: bold;');
console.log('%c Welcome to the official TCT website! ', 'background: #D4A056; color: #fff; padding: 8px; font-size: 12px;');
