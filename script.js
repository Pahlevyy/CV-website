/* ==========================================================================
   Tailwind Configuration & Vanilla JavaScript Interactions
   ========================================================================== */

// Konfigurasi palet warna dan font Tailwind CSS (CDN)
if (typeof tailwind !== 'undefined') {
  tailwind.config = {
    theme: {
      extend: {
        fontFamily: {
          sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        },
        colors: {
          canvas: '#090D16',
          surface: '#111827',
          elevated: '#1E293B',
          borderline: '#1E293B',
          borderlight: '#334155',
          ink: '#F8FAFC',
          muted: '#94A3B8',
          accent: {
            DEFAULT: '#3B82F6',
            hover: '#2563EB',
          },
        },
        boxShadow: {
          glow: '0 0 32px -8px rgba(59, 130, 246, 0.35)',
          'glow-sm': '0 0 18px -4px rgba(59, 130, 246, 0.3)',
        },
      },
    },
  };
}

// Inisialisasi interaksi setelah seluruh DOM selesai dimuat
document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  // 1. Tahun otomatis di Footer
  var yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Toggle Menu Mobile (Hamburger)
  var menuToggle = document.getElementById('menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');
  var iconOpen = document.getElementById('icon-open');
  var iconClose = document.getElementById('icon-close');
  var mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function setMobileMenuOpen(isOpen) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.classList.toggle('hidden', !isOpen);
    if (iconOpen && iconClose) {
      iconOpen.classList.toggle('hidden', isOpen);
      iconClose.classList.toggle('hidden', !isOpen);
    }
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      var isCurrentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenuOpen(!isCurrentlyOpen);
    });

    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setMobileMenuOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    });
  }

  // 3. Highlight Menu Navigasi Aktif saat Scroll
  var navLinks = document.querySelectorAll('.nav-link');
  var sections = document.querySelectorAll('main section[id]');

  if ('IntersectionObserver' in window && navLinks.length > 0 && sections.length > 0) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            var matches = link.getAttribute('href') === '#' + id;
            link.classList.toggle('active', matches);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  // 4. Tombol Salin Email ke Clipboard
  var copyBtn = document.getElementById('copy-email-btn');
  var copyLabel = document.getElementById('copy-btn-label');
  var copyToast = document.getElementById('copy-toast');
  var toastTimer = null;

  function showCopyFeedback() {
    if (copyLabel) copyLabel.textContent = 'Tersalin!';
    if (copyToast) {
      copyToast.classList.remove('opacity-0', 'translate-y-4');
      copyToast.classList.add('opacity-100', 'translate-y-0');
    }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      if (copyLabel) copyLabel.textContent = 'Salin';
      if (copyToast) {
        copyToast.classList.add('opacity-0', 'translate-y-4');
        copyToast.classList.remove('opacity-100', 'translate-y-0');
      }
    }, 2200);
  }

  function fallbackCopy(text) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showCopyFeedback();
    } finally {
      document.body.removeChild(textarea);
    }
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-email') || '';
      if (!email) return;

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard
          .writeText(email)
          .then(showCopyFeedback)
          .catch(function () {
            fallbackCopy(email);
          });
      } else {
        fallbackCopy(email);
      }
    });
  }

  // 5. Tombol Cetak Halaman / Simpan PDF
  var printBtn = document.getElementById('print-cv-btn');
  if (printBtn) {
    printBtn.addEventListener('click', function () {
      window.print();
    });
  }
});
