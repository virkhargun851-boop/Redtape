/* ============================================================
   REDTAPE GEN Z FOOTWEAR STORE — MAIN JAVASCRIPT
   Handles: Preloader, Navbar, Scroll Animations, Cart,
            Modals, Filters, Forms, Counters, Custom Cursor
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================
     AOS — ANIMATE ON SCROLL (Inline Initialization)
     ========================================================== */
  AOS.init({
    duration: 800,
    easing: 'ease-out-cubic',
    once: true,
    offset: 80,
    disable: 'mobile'
  });

  /* ==========================================================
     PRELOADER
     ========================================================== */
  const preloader = document.querySelector('.preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.classList.add('fade-out');
        document.body.style.overflow = '';
      }, 2000);
    });
    document.body.style.overflow = 'hidden';
  }

  /* ==========================================================
     CUSTOM CURSOR
     ========================================================== */
  const cursor = document.querySelector('.custom-cursor');
  if (cursor && window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });

    const hoverTargets = document.querySelectorAll('a, button, .product-card, .gallery-item, .filter-option, .color-swatch');
    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('active'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
    });
  }

  /* ==========================================================
     STICKY NAVBAR
     ========================================================== */
  const navbar = document.querySelector('.navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  });

  /* ==========================================================
     MOBILE HAMBURGER MENU
     ========================================================== */
  const hamburger = document.querySelector('.nav-hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  /* ==========================================================
     BUTTON RIPPLE EFFECT
     ========================================================== */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  /* ==========================================================
     SCROLL TO TOP
     ========================================================== */
  const scrollTopBtn = document.querySelector('.scroll-top');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ==========================================================
     CART SYSTEM
     ========================================================== */
  let cartCount = 0;
  const cartBadge = document.querySelector('.cart-count');

  window.addToCart = function(button) {
    cartCount++;
    if (cartBadge) {
      cartBadge.textContent = cartCount;
      cartBadge.classList.add('bump');
      setTimeout(() => cartBadge.classList.remove('bump'), 300);
    }

    // Fly-to-cart animation
    const rect = button.getBoundingClientRect();
    const cartIcon = document.querySelector('.nav-cart');
    if (!cartIcon) return;
    const cartRect = cartIcon.getBoundingClientRect();

    const flyEl = document.createElement('div');
    flyEl.classList.add('fly-to-cart');
    flyEl.style.left = rect.left + rect.width / 2 - 25 + 'px';
    flyEl.style.top = rect.top + 'px';
    document.body.appendChild(flyEl);

    requestAnimationFrame(() => {
      flyEl.style.left = cartRect.left + 'px';
      flyEl.style.top = cartRect.top + 'px';
      flyEl.style.opacity = '0';
      flyEl.style.transform = 'scale(0.2)';
    });

    setTimeout(() => flyEl.remove(), 900);
  };

  /* ==========================================================
     QUICK VIEW MODAL
     ========================================================== */
  const modalOverlay = document.querySelector('.modal-overlay');
  const modalClose = document.querySelector('.modal-close');

  window.openQuickView = function(productData) {
    if (!modalOverlay) return;
    const modal = modalOverlay.querySelector('.modal');

    // Populate modal
    const img = modal.querySelector('.modal-image img');
    const category = modal.querySelector('.modal-category');
    const title = modal.querySelector('.modal-title');
    const price = modal.querySelector('.modal-price');
    const desc = modal.querySelector('.modal-description');

    if (img) img.src = productData.image;
    if (category) category.textContent = productData.category;
    if (title) title.textContent = productData.name;
    if (price) price.textContent = productData.price;
    if (desc) desc.textContent = productData.description;

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  function closeModal() {
    if (modalOverlay) {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  // Modal size selection
  document.querySelectorAll('.modal-size').forEach(size => {
    size.addEventListener('click', function() {
      document.querySelectorAll('.modal-size').forEach(s => s.classList.remove('selected'));
      this.classList.add('selected');
    });
  });

  // Escape key closes modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  /* ==========================================================
     TESTIMONIALS SLIDER
     ========================================================== */
  const testimonialTrack = document.querySelector('.testimonial-track');
  const testimonialDots = document.querySelectorAll('.testimonial-dot');
  let currentSlide = 0;
  let slideInterval;

  function goToSlide(index) {
    if (!testimonialTrack) return;
    const slides = testimonialTrack.querySelectorAll('.testimonial-card');
    if (index >= slides.length) index = 0;
    if (index < 0) index = slides.length - 1;
    currentSlide = index;
    testimonialTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    testimonialDots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
    });
  }

  testimonialDots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goToSlide(i);
      resetSlideInterval();
    });
  });

  function resetSlideInterval() {
    clearInterval(slideInterval);
    slideInterval = setInterval(() => goToSlide(currentSlide + 1), 5000);
  }

  if (testimonialTrack) {
    resetSlideInterval();
  }

  /* ==========================================================
     ANIMATED COUNTERS
     ========================================================== */
  const counters = document.querySelectorAll('.counter-number');
  let countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'));
      const suffix = counter.getAttribute('data-suffix') || '';
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;

      const updateCounter = () => {
        current += step;
        if (current < target) {
          counter.textContent = Math.floor(current).toLocaleString() + suffix;
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target.toLocaleString() + suffix;
        }
      };
      updateCounter();
    });
    countersAnimated = true;
  }

  // Trigger counters when section is in view
  if (counters.length > 0) {
    const counterSection = counters[0].closest('section') || counters[0].closest('.counters-section');
    if (counterSection) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounters();
            observer.disconnect();
          }
        });
      }, { threshold: 0.3 });
      observer.observe(counterSection);
    }
  }

  /* ==========================================================
     SHOP FILTERS (Toggle)
     ========================================================== */
  // Filter options toggle
  document.querySelectorAll('.filter-option').forEach(option => {
    option.addEventListener('click', function() {
      this.classList.toggle('active');
    });
  });

  // Color swatch toggle
  document.querySelectorAll('.color-swatch').forEach(swatch => {
    swatch.addEventListener('click', function() {
      this.classList.toggle('active');
    });
  });

  // Mobile filter toggle
  const filterToggle = document.querySelector('.filter-toggle-mobile');
  const filterSidebar = document.querySelector('.filter-sidebar');
  if (filterToggle && filterSidebar) {
    filterToggle.addEventListener('click', () => {
      filterSidebar.classList.toggle('open');
      filterToggle.textContent = filterSidebar.classList.contains('open') ? '✕ Close Filters' : '☰ Show Filters';
    });
  }

  // Filter clear
  const filterClear = document.querySelector('.filter-clear');
  if (filterClear) {
    filterClear.addEventListener('click', () => {
      document.querySelectorAll('.filter-option.active').forEach(o => o.classList.remove('active'));
      document.querySelectorAll('.color-swatch.active').forEach(s => s.classList.remove('active'));
      document.querySelectorAll('.price-input').forEach(i => i.value = '');
    });
  }

  /* ==========================================================
     SHOP SORT
     ========================================================== */
  const sortSelect = document.querySelector('.shop-sort select');
  if (sortSelect) {
    sortSelect.addEventListener('change', function() {
      const grid = document.querySelector('.products-grid');
      if (!grid) return;
      const cards = Array.from(grid.querySelectorAll('.product-card'));

      cards.sort((a, b) => {
        const priceA = parseFloat(a.dataset.price) || 0;
        const priceB = parseFloat(b.dataset.price) || 0;
        const nameA = a.dataset.name || '';
        const nameB = b.dataset.name || '';

        switch(this.value) {
          case 'price-low': return priceA - priceB;
          case 'price-high': return priceB - priceA;
          case 'name-az': return nameA.localeCompare(nameB);
          case 'name-za': return nameB.localeCompare(nameA);
          default: return 0;
        }
      });

      // Animate re-order
      grid.style.opacity = '0';
      setTimeout(() => {
        cards.forEach(card => grid.appendChild(card));
        grid.style.opacity = '1';
      }, 300);
    });
  }

  /* ==========================================================
     SHOP PAGINATION
     ========================================================== */
  document.querySelectorAll('.page-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.page-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      // Fade grid for visual effect
      const grid = document.querySelector('.products-grid');
      if (grid) {
        grid.style.opacity = '0';
        grid.style.transform = 'translateY(20px)';
        setTimeout(() => {
          grid.style.opacity = '1';
          grid.style.transform = 'translateY(0)';
        }, 400);
      }
    });
  });

  /* ==========================================================
     CONTACT FORM
     ========================================================== */
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const submitBtn = this.querySelector('.btn');
      if (submitBtn) {
        submitBtn.textContent = 'Message Sent ✓';
        submitBtn.style.background = '#22c55e';
        submitBtn.style.boxShadow = '0 0 30px rgba(34,197,94,0.4)';
        setTimeout(() => {
          submitBtn.textContent = 'Send Message';
          submitBtn.style.background = '';
          submitBtn.style.boxShadow = '';
          this.reset();
        }, 3000);
      }
    });
  }

  /* ==========================================================
     PARALLAX on About Hero
     ========================================================== */
  const aboutHero = document.querySelector('.about-hero');
  if (aboutHero) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      aboutHero.style.backgroundPositionY = scrolled * 0.4 + 'px';
    });
  }

});
