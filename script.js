/* ============================================
   PRINCE TILES – script.js
   ============================================ */

'use strict';

// ============================================
// LOADER
// ============================================
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) loader.classList.add('hide');
    }, 2000);
});

// ============================================
// CUSTOM CURSOR
// ============================================
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (cursor) {
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    }
});

function animateCursor() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    if (cursorFollower) {
        cursorFollower.style.left = followerX + 'px';
        cursorFollower.style.top = followerY + 'px';
    }
    requestAnimationFrame(animateCursor);
}
animateCursor();

// ============================================
// HEADER SCROLL BEHAVIOR
// ============================================
const header = document.getElementById('header');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Header
    if (header) {
        if (scrollY > 60) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    // Back to top
    if (backToTop) {
        if (scrollY > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }

    // Active nav link
    updateActiveNav();
});

// ============================================
// ACTIVE NAV LINK ON SCROLL
// ============================================
function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;
        const scrollY = window.scrollY;

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + section.id) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ============================================
// HAMBURGER MENU
// ============================================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        navLinks.classList.toggle('open');
    });

    // Close on link click
    navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('open');
            navLinks.classList.remove('open');
        });
    });
}

// ============================================
// BACK TO TOP
// ============================================
if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ============================================
// SCROLL REVEAL ANIMATION
// ============================================
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            // Stagger children if they're siblings
            const siblings = entry.target.parentElement.querySelectorAll('[data-reveal]');
            let delay = 0;
            siblings.forEach((el, index) => {
                if (el === entry.target) delay = index * 100;
            });

            setTimeout(() => {
                entry.target.classList.add('revealed');
            }, delay);

            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12,
    rootMargin: '0px 0px -60px 0px'
});

document.querySelectorAll('[data-reveal]').forEach(el => {
    revealObserver.observe(el);
});

// ============================================
// COUNTER ANIMATION
// ============================================
function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 2000;
    const start = performance.now();

    function update(time) {
        const elapsed = time - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease out cubic
        const current = Math.round(eased * target);
        el.textContent = current.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            el.textContent = target.toLocaleString();
        }
    }
    requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counterEl = entry.target.querySelector('.counter-num');
            if (counterEl && !counterEl.classList.contains('counted')) {
                counterEl.classList.add('counted');
                animateCounter(counterEl);
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.counter-item').forEach(item => {
    counterObserver.observe(item);
});

// ============================================
// GALLERY FILTER
// ============================================
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        galleryItems.forEach((item, i) => {
            const category = item.getAttribute('data-category');
            const shouldShow = filter === 'all' || category === filter;

            if (shouldShow) {
                item.classList.remove('hidden');
                item.style.animationDelay = (i * 0.05) + 's';
                item.style.animation = 'none';
                item.offsetHeight; // reflow
                item.style.animation = 'fadeUp 0.5s ease ' + (i * 0.05) + 's both';
            } else {
                item.classList.add('hidden');
            }
        });
    });
});

// ============================================
// GALLERY LIGHTBOX
// ============================================
const lightbox = document.getElementById('lightbox');
const lightboxContent = document.getElementById('lightboxContent');
const lightboxClose = document.getElementById('lightboxClose');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('.gallery-img');
        const tag = item.querySelector('.gallery-tag').textContent;
        const title = item.querySelector('h4').textContent;
        const location = item.querySelector('p').textContent;
        const bgStyle = img ? img.style.background : '';

        if (lightboxContent) {
            lightboxContent.innerHTML = `
                <div class="lightbox-img" style="background: ${bgStyle}; position: relative;">
                    <div style="position:absolute;inset:0;background-image:repeating-linear-gradient(45deg,rgba(255,255,255,0.05) 0,rgba(255,255,255,0.05) 1px,transparent 1px,transparent 30px);"></div>
                </div>
                <div class="lightbox-meta">
                    <span class="gallery-tag">${tag}</span>
                    <h4>${title}</h4>
                    <p><i class="fas fa-map-marker-alt" style="color:#c9a96e;margin-right:4px;"></i>${location}</p>
                </div>
            `;
        }

        if (lightbox) {
            lightbox.classList.add('open');
            document.body.style.overflow = 'hidden';
        }
    });
});

function closeLightbox() {
    if (lightbox) {
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
    }
}

if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
});

// ============================================
// TESTIMONIALS SLIDER
// ============================================
const testimonialsTrack = document.getElementById('testimonialsTrack');
const tPrev = document.getElementById('tPrev');
const tNext = document.getElementById('tNext');
const tDotsContainer = document.getElementById('tDots');

if (testimonialsTrack) {
    const cards = testimonialsTrack.querySelectorAll('.testimonial-card');
    const totalCards = cards.length;
    let currentIndex = 0;
    let cardsVisible = getCardsVisible();
    let autoPlayInterval;

    function getCardsVisible() {
        if (window.innerWidth < 640) return 1;
        if (window.innerWidth < 900) return 2;
        return 3;
    }

    // Create dots
    function createDots() {
        if (!tDotsContainer) return;
        tDotsContainer.innerHTML = '';
        const totalDots = Math.ceil(totalCards / cardsVisible);
        for (let i = 0; i < totalDots; i++) {
            const dot = document.createElement('button');
            dot.classList.add('t-dot');
            dot.setAttribute('aria-label', `Slide ${i + 1}`);
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            tDotsContainer.appendChild(dot);
        }
    }

    function updateDots() {
        const dots = tDotsContainer ? tDotsContainer.querySelectorAll('.t-dot') : [];
        const activeIndex = Math.floor(currentIndex / cardsVisible);
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === activeIndex);
        });
    }

    function updateSlider() {
        cardsVisible = getCardsVisible();
        const cardWidth = 100 / cardsVisible;
        const gapPercent = 1;
        const offset = currentIndex * (cardWidth + gapPercent);
        testimonialsTrack.style.transform = `translateX(-${offset}%)`;
        cards.forEach(card => {
            card.style.flex = `0 0 calc(${cardWidth}% - 1rem)`;
        });
        updateDots();
    }

    function goToSlide(index) {
        const maxIndex = totalCards - cardsVisible;
        currentIndex = Math.max(0, Math.min(index * cardsVisible, maxIndex));
        updateSlider();
    }

    function nextSlide() {
        const maxIndex = totalCards - cardsVisible;
        currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
        updateSlider();
    }

    function prevSlide() {
        const maxIndex = totalCards - cardsVisible;
        currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
        updateSlider();
    }

    if (tNext) tNext.addEventListener('click', () => { nextSlide(); resetAutoPlay(); });
    if (tPrev) tPrev.addEventListener('click', () => { prevSlide(); resetAutoPlay(); });

    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, 4500);
    }

    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    }

    // Touch / swipe support
    let touchStartX = 0;
    testimonialsTrack.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    testimonialsTrack.addEventListener('touchend', (e) => {
        const diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) {
            diff > 0 ? nextSlide() : prevSlide();
            resetAutoPlay();
        }
    }, { passive: true });

    window.addEventListener('resize', () => {
        cardsVisible = getCardsVisible();
        currentIndex = 0;
        createDots();
        updateSlider();
    });

    // Init
    createDots();
    updateSlider();
    startAutoPlay();
}

// ============================================
// FORM VALIDATION & SUBMISSION
// ============================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    const fields = {
        name: {
            el: document.getElementById('name'),
            error: document.getElementById('nameError'),
            validate: (v) => v.trim().length < 2 ? 'Please enter your full name.' : ''
        },
        phone: {
            el: document.getElementById('phone'),
            error: document.getElementById('phoneError'),
            validate: (v) => !/^[\+]?[\d\s\-]{8,15}$/.test(v.trim()) ? 'Please enter a valid phone number.' : ''
        },
        email: {
            el: document.getElementById('email'),
            error: document.getElementById('emailError'),
            validate: (v) => v.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? 'Please enter a valid email address.' : ''
        }
    };

    // Real-time validation
    Object.values(fields).forEach(field => {
        if (field.el) {
            field.el.addEventListener('blur', () => {
                const err = field.validate(field.el.value);
                if (field.error) field.error.textContent = err;
                field.el.style.borderColor = err ? '#e74c3c' : (field.el.value ? 'var(--gold)' : '');
            });

            field.el.addEventListener('input', () => {
                if (field.error && field.error.textContent) {
                    const err = field.validate(field.el.value);
                    field.error.textContent = err;
                    field.el.style.borderColor = err ? '#e74c3c' : 'var(--gold)';
                }
            });
        }
    });

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Validate all
        let isValid = true;
        Object.values(fields).forEach(field => {
            if (field.el) {
                const err = field.validate(field.el.value);
                if (field.error) field.error.textContent = err;
                if (err) {
                    field.el.style.borderColor = '#e74c3c';
                    isValid = false;
                }
            }
        });

        if (!isValid) return;

        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const email = document.getElementById('email').value.trim();
        const service = document.getElementById('service').value;
        const area = document.getElementById('area').value.trim();
        const message = document.getElementById('message').value.trim();

        const whatsappNumber = '917338770355';
        let whatsappMessage = `Hello, I'd like to request a free quote.\n\n*Name:* ${name}\n*Phone:* ${phone}`;
        if (email) whatsappMessage += `\n*Email:* ${email}`;
        if (service) whatsappMessage += `\n*Service:* ${service}`;
        if (area) whatsappMessage += `\n*Area (sq.ft):* ${area}`;
        if (message) whatsappMessage += `\n*Details:* ${message}`;

        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(whatsappUrl, '_blank');

        // Keep the form success simulation
        const submitBtn = document.getElementById('submitBtn');
        const btnText = document.getElementById('btnText');
        const btnIcon = document.getElementById('btnIcon');
        const formSuccess = document.getElementById('formSuccess');

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
        }
        if (btnText) btnText.textContent = 'Redirecting...';
        if (btnIcon) {
            btnIcon.className = 'fas fa-spinner fa-spin';
        }

        setTimeout(() => {
            if (formSuccess) formSuccess.classList.add('show');
        }, 500);

        // Reset after 4s
        setTimeout(() => {
            contactForm.reset();
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
            }
            if (btnText) btnText.textContent = 'Send Request';
            if (btnIcon) btnIcon.className = 'fas fa-paper-plane';
            if (formSuccess) formSuccess.classList.remove('show');

            // Reset border colors
            Object.values(fields).forEach(field => {
                if (field.el) field.el.style.borderColor = '';
            });
        }, 4000);
    });
}

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const headerHeight = header ? header.offsetHeight : 80;
            const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight;
            window.scrollTo({ top: targetTop, behavior: 'smooth' });
        }
    });
});

// ============================================
// MOSAIC TILE HOVER EFFECT
// ============================================
const mosaicTiles = document.querySelectorAll('.mosaic-tile');
mosaicTiles.forEach(tile => {
    tile.addEventListener('mouseover', () => {
        tile.style.transform = 'scale(0.92)';
        tile.style.transition = '0.2s ease';
    });
    tile.addEventListener('mouseleave', () => {
        tile.style.transform = 'scale(1)';
    });
});

// ============================================
// PARALLAX HERO BLOBS
// ============================================
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const blobs = document.querySelectorAll('.hero-blob');
    blobs.forEach((blob, i) => {
        const speed = (i + 1) * 0.3;
        blob.style.transform = `translateY(${scrollY * speed * 0.1}px)`;
    });
});

// ============================================
// INITIALISE
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Trigger scroll once to set active nav on load
    window.dispatchEvent(new Event('scroll'));
    console.log('%cPrince Tiles Website Loaded 🏠', 'color:#c9a96e;font-size:1.2rem;font-weight:bold;');
});
