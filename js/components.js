/* ============================================
   studio-ia | Shared Components
   Injects header, nav, and footer on every page
   ============================================ */

(function () {
  'use strict';

  // Determine path prefix based on page depth
  // Pages in root: '' | Pages in /projects/: '../'
  const path = window.SITE_ROOT || '';

  // ─── Header ───
  function renderHeader() {
    const header = document.createElement('header');
    header.className = 'header';
    header.innerHTML = `
      <div class="container">
        <div class="wrap">
          <a href="${path}index.html" class="logo">
            <span class="logo-text">studio-ia</span>
          </a>
        </div>
      </div>
    `;
    document.body.prepend(header);
  }

  // ─── Hamburger ───
  function renderHamburger() {
    const hamburger = document.createElement('div');
    hamburger.className = 'hamburger';
    hamburger.setAttribute('aria-label', 'Toggle menu');
    hamburger.setAttribute('role', 'button');
    hamburger.setAttribute('tabindex', '0');
    hamburger.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" class="menu-open" width="24" height="24" viewBox="0 0 27.39 23.44">
        <g>
          <path d="M0 0h27.39v2.37H0zM0 10.54h27.39v2.37H0zM0 21.07h27.39v2.37H0z"/>
        </g>
      </svg>
      <svg xmlns="http://www.w3.org/2000/svg" class="menu-close" width="24" height="24" viewBox="0 0 24.27 24.27">
        <g>
          <path d="M-.002 22.344 22.335.006l1.93 1.93L1.928 24.274z"/>
          <path d="M22.344 24.272.006 1.935l1.93-1.93 22.338 22.337z"/>
        </g>
      </svg>
    `;
    document.body.appendChild(hamburger);
  }

  // ─── Navigation Modal ───
  function renderNav() {
    // Determine current page for active state
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const inProjectsDir = window.location.pathname.includes('/projects/');

    function isActive(page) {
      if (page === 'projects.html' && inProjectsDir) return 'current';
      if (currentPage === page) return 'current';
      return '';
    }

    const navModal = document.createElement('div');
    navModal.className = 'nav-modal';
    navModal.innerHTML = `
      <div class="wrap">
        <div class="nav-modal__menu">
          <ul class="menu">
            <li class="${isActive('projects.html')}"><a href="${path}projects.html">Projects</a></li>
            <li class="${isActive('process.html')}"><a href="${path}process.html">Process</a></li>
            <li class="${isActive('contact.html')}"><a href="${path}contact.html">Contact</a></li>
          </ul>
        </div>
        <div class="nav-socials">
          <a href="https://www.instagram.com/studio-ia.com/" target="_blank" rel="noopener">Instagram</a>
        </div>
      </div>
    `;
    document.body.appendChild(navModal);

    // Overlay for closing nav
    const overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);
  }

  // ─── Footer ───
  function renderFooter() {
    const footer = document.createElement('footer');
    footer.className = 'footer';
    footer.innerHTML = `
      <div class="container">
        <div class="wrap">
          <div class="footer__info">
            <p>&copy; ${new Date().getFullYear()} studio-ia Ltd</p>
            <a href="tel:+447876708637">+44 7876 708637</a>
            <a href="mailto:info@studio-ia.com">info@studio-ia.com</a>
            <a href="${path}privacy.html">Privacy Policy</a>
          </div>
          <div class="footer__socials">
            <a href="https://www.instagram.com/studio-ia.com/" target="_blank" rel="noopener" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(footer);
  }

  // ─── Cookie Consent Banner ───
  function renderCookieBanner() {
    // Don't show if already accepted
    if (localStorage.getItem('cookie-consent') === 'accepted') return;

    const banner = document.createElement('div');
    banner.className = 'cookie-banner';
    banner.innerHTML = `
      <div class="cookie-banner__inner">
        <p>We use cookies to improve your experience and analyse site traffic. By continuing to use this site, you agree to our <a href="${path}privacy.html">privacy policy</a>.</p>
        <button class="cookie-banner__accept" type="button">Accept</button>
      </div>
    `;
    document.body.appendChild(banner);

    banner.querySelector('.cookie-banner__accept').addEventListener('click', () => {
      localStorage.setItem('cookie-consent', 'accepted');
      banner.classList.add('cookie-banner--hidden');
      // Load analytics after consent
      loadAnalytics();
    });
  }

  // ─── Google Analytics (placeholder) ───
  // Replace 'G-XXXXXXXXXX' with your actual GA4 Measurement ID
  function loadAnalytics() {
    if (!window.GA_MEASUREMENT_ID) return;
    const id = window.GA_MEASUREMENT_ID;
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);

    script.onload = () => {
      window.dataLayer = window.dataLayer || [];
      function gtag() { window.dataLayer.push(arguments); }
      window.gtag = gtag;
      gtag('js', new Date());
      gtag('config', id, { anonymize_ip: true });
    };
  }

  // ─── Navigation Toggle Logic ───
  function initNav() {
    const hamburger = document.querySelector('.hamburger');
    const navModal = document.querySelector('.nav-modal');
    const overlay = document.querySelector('.nav-overlay');

    if (!hamburger || !navModal) return;

    function toggleNav() {
      const isOpen = navModal.classList.contains('active');
      navModal.classList.toggle('active');
      hamburger.classList.toggle('active');
      overlay.classList.toggle('active');
      document.body.classList.toggle('nav-open');
    }

    hamburger.addEventListener('click', toggleNav);
    overlay.addEventListener('click', toggleNav);

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navModal.classList.contains('active')) {
        toggleNav();
      }
    });
  }

  // ─── Header scroll behaviour ───
  function initHeaderScroll() {
    const header = document.querySelector('.header');
    const hamburger = document.querySelector('.hamburger');
    const hero = document.querySelector('.hero, .project-hero');

    if (!header) return;

    function update() {
      const scrollY = window.scrollY;
      const threshold = hero ? hero.offsetHeight - 120 : 10;

      if (scrollY > threshold) {
        header.classList.add('scrolled');
        header.classList.remove('hero-visible');
        if (hamburger) {
          hamburger.classList.add('scrolled');
          hamburger.classList.remove('hero-visible');
        }
      } else if (hero) {
        header.classList.remove('scrolled');
        header.classList.add('hero-visible');
        if (hamburger) {
          hamburger.classList.remove('scrolled');
          hamburger.classList.add('hero-visible');
        }
      } else {
        header.classList.remove('scrolled', 'hero-visible');
        if (hamburger) hamburger.classList.remove('scrolled', 'hero-visible');
        if (scrollY > 10) {
          header.classList.add('scrolled');
          if (hamburger) hamburger.classList.add('scrolled');
        }
      }
    }

    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  // ─── Lightbox ───
  function initLightbox() {
    // Only init on project pages (pages with project image blocks)
    const projectImages = document.querySelectorAll(
      '.project-info__image img, .image-block img, .desc-image__image img'
    );
    if (!projectImages.length) return;

    // Create lightbox element
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
      <div class="lightbox__close" aria-label="Close">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <line x1="4" y1="4" x2="20" y2="20"/>
          <line x1="20" y1="4" x2="4" y2="20"/>
        </svg>
      </div>
      <img class="lightbox__img" src="" alt="">
    `;
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector('.lightbox__img');

    function openLightbox(src, alt) {
      lightboxImg.src = src;
      lightboxImg.alt = alt || '';
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }

    // Click on project images to open
    projectImages.forEach(img => {
      img.addEventListener('click', (e) => {
        e.preventDefault();
        openLightbox(img.src, img.alt);
      });
    });

    // Close on clicking backdrop or close button
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.closest('.lightbox__close')) {
        closeLightbox();
      }
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

  // ─── Init ───
  document.addEventListener('DOMContentLoaded', () => {
    renderHeader();
    renderHamburger();
    renderNav();
    renderFooter();
    initNav();
    initHeaderScroll();
    initLightbox();
    renderCookieBanner();

    // If user previously accepted cookies, load analytics
    if (localStorage.getItem('cookie-consent') === 'accepted') {
      loadAnalytics();
    }
  });
})();
