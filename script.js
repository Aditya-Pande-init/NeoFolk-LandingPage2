/**
 * NeoFolks Landing Page Script
 *
 * This script initializes all dynamic and interactive features of the landing page.
 * This version is cleaned, deduplicated, and contains fixes for all reported issues.
 */

// --- GLOBAL CONSTANTS ---
const GALLERY_ITEMS = [
    { title: "Tinkerthon 3.0", description: "30-hour hackathon", image: "images/tink.jpg", placeholder: "Tinkerthon 3.0" },
    { title: "Git Set Code", description: "Hands-on version control", image: "images/hacktober.jpg", placeholder: "Git Set Code" },
    { title: "Code Sprint", description: "Programming challenge", image: "images/hacktoberteam.jpg", placeholder: "Code Sprint" },
    { title: "Tech Talks", description: "Insights from experts", image: "images/tinkopening.jpg", placeholder: "Tech Talks" },
    { title: "Workshop Series", description: "Weekly skill-building", image: "images/tinkwinners.jpg", placeholder: "Workshop Series" }
];

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', initializeAllFeatures);

/**
 * Main function to orchestrate the initialization of all features.
 */
function initializeAllFeatures() {
    console.log('🚀 Initializing NeoFolks Features...');
    initCustomCursor();
    createEnhancedBackground();
    initMobileMenu();
    initSmoothScroll();
    initNavbarEffects();
    initEnhancedGallery();
    initIntersectionObserver();
    initTiltEffects();
    initFormEnhancements();
    initCodeAnimation();
    initGlitchEffects();
    initLazyLoading();
    optimizePerformance();
    console.log('✅ All features initialized successfully!');
}

// --- FEATURE FUNCTIONS ---

/**
 * Initializes a custom cursor that follows the mouse and changes on hover.
 * FIXED: Uses clientX/clientY and transform for smooth, synchronized tracking.
 */
function initCustomCursor() {
    let cursor = document.querySelector('.custom-cursor');
    if (!cursor) {
        cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        document.body.appendChild(cursor);
    }

    document.addEventListener('mousemove', (e) => {
        cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        cursor.classList.add('visible');
    }, { passive: true });

    document.body.addEventListener('mouseleave', () => cursor.classList.remove('visible'));
    document.body.addEventListener('mouseenter', () => cursor.classList.add('visible'));

    document.addEventListener('mouseover', (e) => {
        if (e.target.matches('a, button, .btn, .nav-link, .social-link')) {
            cursor.classList.add('hover-button');
        } else if (e.target.matches('input, textarea, .form-input')) {
            cursor.classList.add('hover-input');
        } else if (e.target.closest('.stat-card, .about-card, .team-member, .event-card, .gallery-item')) {
            cursor.classList.add('hover-card');
        }
    });

    document.addEventListener('mouseout', () => {
        cursor.classList.remove('hover-button', 'hover-input', 'hover-card');
    });

    console.log('🖱️ Custom cursor initialized and scroll-desync fixed.');
}

/**
 * Dynamically creates animated background elements.
 */
function createEnhancedBackground() {
    const bgContainer = document.querySelector('.bg-animation');
    if (!bgContainer) return;
    const createElements = (count, className, parent) => {
        for (let i = 0; i < count; i++) {
            const el = document.createElement('div');
            el.className = className;
            el.style.left = `${Math.random() * 100}%`;
            el.style.top = `${Math.random() * 100}%`;
            el.style.animationDelay = `${Math.random() * 15}s`;
            parent.appendChild(el);
        }
    };
    createElements(4, 'geo-shape geo-triangle', bgContainer);
    createElements(3, 'geo-shape geo-hexagon', bgContainer);
    console.log('🌟 Enhanced background created');
}

/**
 * Sets up the hamburger menu for mobile devices.
 */
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    if (!hamburger || !navMenu) return;
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

/**
 * Enables smooth scrolling for anchor links.
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetElement = document.querySelector(this.getAttribute('href'));
            if (targetElement) {
                const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 70;
                window.scrollTo({ top: targetElement.offsetTop - navbarHeight, behavior: 'smooth' });
            }
        });
    });
}

/**
 * Handles navbar style changes on scroll.
 */
function initNavbarEffects() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
        const currentScrollY = window.scrollY;
        navbar.classList.toggle('scrolled', currentScrollY > 50);
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        lastScrollY = currentScrollY <= 0 ? 0 : currentScrollY;
    };
    window.addEventListener('scroll', throttle(handleScroll, 100), { passive: true });
}

/**
 * Populates the event gallery carousel.
 */
function initEnhancedGallery() {
  const carouselTrack = document.getElementById('carouselTrack');
  if (!carouselTrack) return;

  // Duplicate items
  const allItems = [...GALLERY_ITEMS, ...GALLERY_ITEMS];
  carouselTrack.innerHTML = allItems.map(item => `
    <div class="gallery-item">
      ${item.image 
        ? `<img data-lazy="${item.image}" loading="lazy" alt="${item.title}" class="gallery-image">` 
        : `<div class="gallery-placeholder">${item.placeholder}</div>`}
      <div class="gallery-overlay"><h4>${item.title}</h4><p>${item.description}</p></div>
    </div>`).join('');

  // Seamless scroll loop
  let scrollAmount = 0;
  const speed = 1; 
  let paused = false;

  function animate() {
    if (!paused) {
      scrollAmount -= speed;
      if (Math.abs(scrollAmount) >= carouselTrack.scrollWidth / 2) {
        scrollAmount = 0;
      }
      carouselTrack.style.transform = `translateX(${scrollAmount}px)`;
    }
    requestAnimationFrame(animate);
  }
  animate();

  // Pause on hover (track + items)
  carouselTrack.addEventListener('mouseenter', () => paused = true);
  carouselTrack.addEventListener('mouseleave', () => paused = false);

  carouselTrack.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('mouseenter', () => paused = true);
    item.addEventListener('mouseleave', () => paused = false);
  });

  console.log('📸 Gallery: seamless loop + pause on hover (track & items).');
}
/**
 * Sets up Intersection Observer to trigger animations on scroll.
 */
function initIntersectionObserver() {
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
                if (entry.target.classList.contains('stat-card')) {
                    animateStatCard(entry.target);
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('.fade-in-section, .stat-card').forEach(el => observer.observe(el));
}

/**
 * Animates a stat card's number and progress bar.
 */
function animateStatCard(card) {
    const numberEl = card.querySelector('.stat-number');
    if (numberEl && !numberEl.dataset.animated) {
        numberEl.dataset.animated = 'true';
        const target = parseInt(numberEl.dataset.target, 10);
        let current = 0;
        const timer = setInterval(() => {
            current += Math.ceil(target / 100);
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            numberEl.textContent = current;
        }, 20);
    }
    const progressBar = card.querySelector('.progress-bar');
    if (progressBar) setTimeout(() => progressBar.style.width = '100%', 300);
}

/**
 * Adds a 3D tilt effect to elements with `data-tilt`.
 */
function initTiltEffects() {
    document.querySelectorAll('[data-tilt]').forEach(el => {
        const handleMove = (e) => {
            const { width, height, left, top } = el.getBoundingClientRect();
            const x = e.clientX - left;
            const y = e.clientY - top;
            const rotateX = ((y / height) - 0.5) * -15;
            const rotateY = ((x / width) - 0.5) * 15;
            el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        };
        const handleLeave = () => { el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)'; };
        el.addEventListener('mousemove', handleMove);
        el.addEventListener('mouseleave', handleLeave);
    });
}

/**
 * Adds validation and submission handling for the contact form.
 */
function initFormEnhancements() {
    const form = document.querySelector('.form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = Array.from(form.querySelectorAll('.form-input[required]')).every(input => validateInput(input));
        if (isValid) submitForm(form);
    });
    form.querySelectorAll('.form-input[required]').forEach(input => {
        input.addEventListener('blur', (e) => validateInput(e.target));
    });
}

function validateInput(input) {
    const group = input.parentElement;
    const value = input.value.trim();
    let error = '';
    if (!value) error = 'This field is required.';
    else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = 'Please enter a valid email address.';
    
    let errorContainer = group.querySelector('.error-message');
    if (error) {
        if (!errorContainer) {
            errorContainer = document.createElement('div');
            errorContainer.className = 'error-message';
            group.appendChild(errorContainer);
        }
        errorContainer.textContent = error;
        group.classList.add('error');
        return false;
    }
    if (errorContainer) errorContainer.remove();
    group.classList.remove('error');
    return true;
}

function submitForm(form) {
    const btn = form.querySelector('.form-submit');
    const originalText = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Sending...';
    setTimeout(() => {
        btn.textContent = 'Message Sent!';
        setTimeout(() => {
            btn.disabled = false;
            btn.textContent = originalText;
            form.reset();
            form.querySelectorAll('.error-message').forEach(el => el.remove());
            form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
        }, 2000);
    }, 1500);
}

/**
 * NEW: Replaces the broken typing animation with a robust character-reveal animation.
 */
function initCodeAnimation() {
  const codeEl = document.querySelector('.code-block pre code');
  if (!codeEl) return;

  if (codeEl.dataset.codeAnimated === 'true') return;
  codeEl.dataset.codeAnimated = 'true';

  // The code snippet (raw text, no spans)
  const rawCode = `
const innovation = async () => {
  while (curious) {
    await learn();
    create();
    innovate();
  }
  return 'future';
};
`.trim();

  codeEl.textContent = ''; // clear existing

  const textSpan = document.createElement('span');
  codeEl.appendChild(textSpan);

  const cursor = document.createElement('span');
  cursor.className = 'typing-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  codeEl.appendChild(cursor);

  let i = 0;
  const speed = 25; // ms per char

  function type() {
    if (i < rawCode.length) {
      textSpan.textContent += rawCode[i];
      i++;
      setTimeout(type, speed);
    } else {
      // After typing finishes, apply syntax highlighting
      highlightCode(textSpan, cursor);
    }
  }

  type();
}

// Highlight function: replaces plain text with spans
function highlightCode(textSpan, cursor) {
  const code = textSpan.textContent;

  // Basic regex-based highlighting
  let highlighted = code
    .replace(/(const|let|var|async|await|return|while)/g, '<span class="keyword">$1</span>')
    .replace(/(\b[A-Za-z_][A-Za-z0-9_]*)(?=\()/g, '<span class="function">$1</span>') // functions before ()
    .replace(/'([^']*)'/g, '<span class="string">\'$1\'</span>') // strings in single quotes
    .replace(/\/\/(.*)/g, '<span class="comment">//$1</span>'); // comments

  // Insert into DOM
  textSpan.innerHTML = highlighted;
  codeEl.appendChild(cursor); // keep cursor at end
}


/**
 * Initializes the glitch effect on the hero title.
 */
function initGlitchEffects() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle && !heroTitle.dataset.text) {
        heroTitle.setAttribute('data-text', heroTitle.innerText.replace(/\s+/g, ' ').trim());
    }
}

/**
 * Sets up lazy loading for images.
 */
function initLazyLoading() {
    const lazyImages = document.querySelectorAll('img[data-lazy]');
    if (!lazyImages.length) return;
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.lazy;
                img.removeAttribute('data-lazy');
                img.onload = () => img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    }, { rootMargin: '100px' });
    lazyImages.forEach(img => observer.observe(img));
}

// --- PERFORMANCE & UTILITY ---

function optimizePerformance() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.body.classList.add('reduced-motion');
        console.log('🎭 Reduced motion preference detected - animations disabled.');
    }
}

function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}