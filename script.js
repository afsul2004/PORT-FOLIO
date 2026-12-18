/**
 * Afsuldeen J — Python Full-Stack Developer Portfolio
 * Interactive navigation, project filtering, certificate & screenshot modals, and form validation.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Scroll Progress Bar & Floating Scroll-To-Top
  const scrollProgressBar = document.getElementById('scroll-progress');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links .nav-item');
  const dockItems = document.querySelectorAll('.mobile-dock .dock-item');

  function handleScroll() {
    const scrollY = window.scrollY;
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (scrollProgressBar && totalHeight > 0) {
      scrollProgressBar.style.width = `${(scrollY / totalHeight) * 100}%`;
    }

    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle('visible', scrollY > 360);
    }

    // Active section highlight
    let currentId = 'home';
    const marker = scrollY + 140;
    sections.forEach(section => {
      if (marker >= section.offsetTop && marker < section.offsetTop + section.offsetHeight) {
        currentId = section.id;
      }
    });

    navItems.forEach(item => {
      item.classList.toggle('active', item.getAttribute('href') === `#${currentId}`);
    });

    dockItems.forEach(item => {
      const href = item.getAttribute('href');
      if (href && href.startsWith('#')) {
        item.classList.toggle('active', href === `#${currentId}`);
      }
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 2. Mobile Navigation Drawer
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  const navBackdrop = document.getElementById('navBackdrop');
  const navDrawerClose = document.getElementById('navDrawerClose');

  function openMobileMenu() {
    if (!navLinks) return;
    navLinks.classList.add('active');
    if (mobileToggle) {
      mobileToggle.classList.add('active');
      mobileToggle.setAttribute('aria-expanded', 'true');
    }
    if (navBackdrop) navBackdrop.classList.add('active');
    document.body.classList.add('menu-open');
  }

  function closeMobileMenu() {
    if (!navLinks) return;
    navLinks.classList.remove('active');
    if (mobileToggle) {
      mobileToggle.classList.remove('active');
      mobileToggle.setAttribute('aria-expanded', 'false');
    }
    if (navBackdrop) navBackdrop.classList.remove('active');
    document.body.classList.remove('menu-open');
  }

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      if (navLinks.classList.contains('active')) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    if (navDrawerClose) navDrawerClose.addEventListener('click', closeMobileMenu);
    if (navBackdrop) navBackdrop.addEventListener('click', closeMobileMenu);

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  // 3. Subtle Section Reveal on Scroll
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  // 4. Project Category Filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      filterBtns.forEach(b => {
        const isSelected = b === btn;
        b.classList.toggle('active', isSelected);
        b.setAttribute('aria-selected', String(isSelected));
      });

      projectCards.forEach(card => {
        const categories = (card.getAttribute('data-category') || '').split(/\s+/);
        const visible = filter === 'all' || categories.includes(filter);
        card.classList.toggle('is-hidden', !visible);
      });
    });
  });

  // 5. Toast Notification Utility
  const toast = document.getElementById('toast');
  let toastTimer;

  function showToast(message, duration = 2800) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, duration);
  }

  // 6. Copy-to-Clipboard Buttons
  document.querySelectorAll('[data-copy]').forEach(button => {
    button.addEventListener('click', () => {
      const value = button.getAttribute('data-copy');
      if (!value) return;

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(value)
          .then(() => showToast(`Copied ${value} to clipboard`))
          .catch(() => fallbackCopy(value));
      } else {
        fallbackCopy(value);
      }
    });
  });

  function fallbackCopy(text) {
    const temp = document.createElement('input');
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand('copy');
      showToast(`Copied ${text} to clipboard`);
    } catch {
      showToast(`Copy failed — ${text}`);
    }
    document.body.removeChild(temp);
  }

  // 7. Certificate Modal (VEBBOX, BCA Provisional, JSpiders)
  const CERTIFICATES = {
    vebbox: {
      badge: 'Verified Internship Credential',
      title: 'Certificate of Appreciation — Full Stack Development Internship',
      org: 'VEBBOX Software Solutions Private Limited (ISO 9001:2015 Certified)',
      pdf: './Intern%20from%20vebbox.pdf',
      downloadName: 'VEBBOX_Internship_Certificate_Afsuldeen_J.pdf',
      rows: [
        ['Recipient', 'AFSULDEEN J'],
        ['Position', 'Full Stack Development Intern'],
        ['Duration', '20.05.2026 to 30.11.2026 (6 Months)'],
        ['Certificate No.', 'VB0201260993'],
        ['Registration No.', 'TN22D0010344'],
        ['Issue Date', '30.11.2026'],
        ['Authorized Signatory', 'Vignesh V (Managing Director)'],
        ['Address', '72, Second Floor, Kumbeswaran South Street, Kumbakonam, Tamil Nadu - 612 001']
      ]
    },
    bca: {
      badge: 'University Provisional Certificate',
      title: 'Bachelor of Computer Applications (B.C.A.)',
      org: 'Bharathidasan University • Annai College of Arts and Science',
      pdf: './Bharathidasan%20University%20Provisional%20Certificate.pdf',
      downloadName: 'Bharathidasan_University_BCA_Provisional_Certificate_Afsuldeen_J.pdf',
      rows: [
        ['Candidate Name', 'AFSULDEEN J'],
        ['Degree', 'Bachelor of Computer Applications (B.C.A.)'],
        ['Examination Held', 'April 2025'],
        ['Register No.', 'CB22S 606926'],
        ['Folio No.', 'SS 352822'],
        ['Centre Code', '146'],
        ['Part-I (Arabic)', 'Above Average with B Grade'],
        ['Part-II (English)', 'Above Average with B Grade'],
        ['Part-III (Major — Computer Applications)', 'Good with B+ Grade'],
        ['Issue Date', '19.11.2026']
      ]
    },
    jspiders: {
      badge: 'Verified Course & Training Credential',
      title: 'Java Full-Stack Developer — Certificate of Completion',
      org: 'JSpiders Software Training Institute • QSpiders Velachery, Chennai',
      image: './assets/qspiders_jspiders_certificate.jpg',
      imageAlt: 'Afsuldeen J — Java Full-Stack Developer Certificate from JSpiders and QSpiders',
      rows: [
        ['Recipient Name', 'AFSULDEEN J'],
        ['Course Completed', 'Java Full-Stack Developer'],
        ['Date Granted', '31/03/2026'],
        ['Issuing Organization', 'JSpiders Software Training Institute'],
        ['Official Centre Stamp', 'QSpiders Software Testing Training Institute, Velachery, Chennai - 600 042'],
        ['Authorized Signatory', 'K. N. Kalaivani']
      ]
    }
  };

  const certModal = document.getElementById('certModal');
  const certModalBadge = document.getElementById('certModalBadge');
  const certModalTitle = document.getElementById('certModalTitle');
  const certModalOrg = document.getElementById('certModalOrg');
  const certModalBody = document.getElementById('certModalBody');
  const certModalFooter = document.getElementById('certModalFooter');
  const certModalClose = document.getElementById('certModalClose');
  const certModalCloseBtn = document.getElementById('certModalCloseBtn');
  const certModalBackdrop = document.getElementById('certModalBackdrop');

  function openCertModal(certKey) {
    const data = CERTIFICATES[certKey];
    if (!certModal || !data) return;

    certModalBadge.textContent = data.badge;
    certModalTitle.textContent = data.title;
    certModalOrg.textContent = data.org;

    certModalBody.innerHTML = '';

    if (data.image) {
      const frame = document.createElement('div');
      frame.className = 'cert-img-frame';
      const img = document.createElement('img');
      img.src = data.image;
      img.alt = data.imageAlt || data.title;
      frame.appendChild(img);
      certModalBody.appendChild(frame);
    }

    if (data.pdf) {
      const pdfFrame = document.createElement('div');
      pdfFrame.className = 'cert-pdf-frame';
      const iframe = document.createElement('iframe');
      iframe.src = `${data.pdf}#view=FitH`;
      iframe.title = data.title;
      pdfFrame.appendChild(iframe);
      certModalBody.appendChild(pdfFrame);
    }

    const table = document.createElement('div');
    table.className = 'cert-meta-table';
    data.rows.forEach(([key, val]) => {
      const row = document.createElement('div');
      row.className = 'cert-meta-row';

      const k = document.createElement('span');
      k.className = 'cert-meta-key';
      k.textContent = key;

      const v = document.createElement('span');
      v.className = 'cert-meta-val';
      v.textContent = val;

      row.appendChild(k);
      row.appendChild(v);
      table.appendChild(row);
    });
    certModalBody.appendChild(table);

    // Update footer external links for image or PDF
    certModalFooter.querySelectorAll('.cert-external-link').forEach(el => el.remove());

    if (data.image) {
      const link = document.createElement('a');
      link.href = data.image;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'btn btn-primary btn-sm cert-external-link';
      link.textContent = 'Open Full Image';
      certModalFooter.insertBefore(link, certModalCloseBtn);
    }

    if (data.pdf) {
      const openLink = document.createElement('a');
      openLink.href = data.pdf;
      openLink.target = '_blank';
      openLink.rel = 'noopener noreferrer';
      openLink.className = 'btn btn-primary btn-sm cert-external-link';
      openLink.textContent = 'Open PDF';
      certModalFooter.insertBefore(openLink, certModalCloseBtn);

      const dlLink = document.createElement('a');
      dlLink.href = data.pdf;
      dlLink.download = data.downloadName || '';
      dlLink.className = 'btn btn-outline btn-sm cert-external-link';
      dlLink.textContent = 'Download PDF';
      certModalFooter.insertBefore(dlLink, certModalCloseBtn);
    }

    certModal.classList.add('active');
    certModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (certModalClose) certModalClose.focus();
  }

  function closeCertModal() {
    if (!certModal) return;
    certModal.classList.remove('active');
    certModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  document.querySelectorAll('.cert-view-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const key = btn.getAttribute('data-cert');
      if (key) openCertModal(key);
    });
  });

  if (certModalClose) certModalClose.addEventListener('click', closeCertModal);
  if (certModalCloseBtn) certModalCloseBtn.addEventListener('click', closeCertModal);
  if (certModalBackdrop) certModalBackdrop.addEventListener('click', closeCertModal);

  // 8. Project Screenshot Lightbox Modal
  const shotModal = document.getElementById('shotModal');
  const shotModalTitle = document.getElementById('shotModalTitle');
  const shotModalImg = document.getElementById('shotModalImg');
  const shotModalClose = document.getElementById('shotModalClose');
  const shotModalBackdrop = document.getElementById('shotModalBackdrop');

  function openShotModal(src, title) {
    if (!shotModal || !shotModalImg) return;
    shotModalImg.src = src;
    shotModalImg.alt = title || 'Project screenshot';
    if (shotModalTitle) shotModalTitle.textContent = title || 'Project Preview';
    shotModal.classList.add('active');
    shotModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (shotModalClose) shotModalClose.focus();
  }

  function closeShotModal() {
    if (!shotModal) return;
    shotModal.classList.remove('active');
    shotModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  document.querySelectorAll('.project-thumb-wrap').forEach(wrap => {
    wrap.addEventListener('click', () => {
      const btn = wrap.querySelector('.thumb-zoom-btn');
      if (!btn) return;
      const src = btn.getAttribute('data-shot');
      const title = btn.getAttribute('data-title');
      if (src) openShotModal(src, title);
    });
  });

  if (shotModalClose) shotModalClose.addEventListener('click', closeShotModal);
  if (shotModalBackdrop) shotModalBackdrop.addEventListener('click', closeShotModal);

  // Global Escape handler for drawer and modals
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (navLinks && navLinks.classList.contains('active')) closeMobileMenu();
    if (certModal && certModal.classList.contains('active')) closeCertModal();
    if (shotModal && shotModal.classList.contains('active')) closeShotModal();
  });

  // 9. Contact Form Validation & Mailto Delivery
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    const fields = {
      name: {
        input: document.getElementById('senderName'),
        error: document.getElementById('nameError'),
        validate: v => v.trim() ? '' : 'Please enter your name.'
      },
      email: {
        input: document.getElementById('senderEmail'),
        error: document.getElementById('emailError'),
        validate: v => {
          if (!v.trim()) return 'Please enter your email address.';
          return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.';
        }
      },
      subject: {
        input: document.getElementById('senderSubject'),
        error: document.getElementById('subjectError'),
        validate: v => v.trim() ? '' : 'Please enter a subject.'
      },
      message: {
        input: document.getElementById('senderMessage'),
        error: document.getElementById('messageError'),
        validate: v => {
          if (!v.trim()) return 'Please write a brief message.';
          return v.trim().length >= 10 ? '' : 'Message must be at least 10 characters.';
        }
      }
    };

    Object.values(fields).forEach(({ input, error }) => {
      if (input && error) {
        input.addEventListener('input', () => {
          error.textContent = '';
        });
      }
    });

    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      let isValid = true;

      Object.values(fields).forEach(({ input, error, validate }) => {
        if (!input || !error) return;
        const msg = validate(input.value);
        error.textContent = msg;
        if (msg) isValid = false;
      });

      if (!isValid) return;

      const senderName = fields.name.input.value.trim();
      const senderEmail = fields.email.input.value.trim();
      const subject = fields.subject.input.value.trim();
      const message = fields.message.input.value.trim();

      const body = `Hello Afsuldeen,\n\n${message}\n\nBest regards,\n${senderName}\nEmail: ${senderEmail}`;
      const mailtoUrl = `mailto:afsal8133@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      if (formStatus) {
        formStatus.style.display = 'block';
        formStatus.className = 'form-status success';
        formStatus.textContent = '';

        const strong = document.createElement('strong');
        strong.textContent = `Thank you, ${senderName}. `;
        formStatus.appendChild(strong);

        formStatus.appendChild(document.createTextNode('Opening your email client to send to afsal8133@gmail.com. '));

        const fallbackLink = document.createElement('a');
        fallbackLink.href = mailtoUrl;
        fallbackLink.textContent = 'Click here if it did not open automatically.';
        fallbackLink.style.textDecoration = 'underline';
        formStatus.appendChild(fallbackLink);
      }

      showToast('Opening email client...');
      setTimeout(() => {
        window.location.href = mailtoUrl;
      }, 300);
    });
  }

  // 10. Architectural Surface Sheen & Custom Precision Cursor
  const supportsFinePointer =
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (supportsFinePointer) {
    // Subtle pointer-tracked spotlight sheen across modern boxes
    document.querySelectorAll('.surface-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      }, { passive: true });
    });

    const cursorDot = document.getElementById('cursorDot');
    const cursorRing = document.getElementById('cursorRing');
    const cursorLabel = document.getElementById('cursorLabel');

    if (cursorDot && cursorRing && cursorLabel) {
      let targetX = -100;
      let targetY = -100;
      let ringX = -100;
      let ringY = -100;
      let cursorEnabled = false;
      let isPressed = false;
      let rafId = null;

      function animateCursor() {
        ringX += (targetX - ringX) * 0.18;
        ringY += (targetY - ringY) * 0.18;
        const pressScale = isPressed ? ' scale(0.86)' : '';
        cursorDot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
        cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)${pressScale}`;
        if (cursorEnabled) {
          rafId = requestAnimationFrame(animateCursor);
        }
      }

      function clearCursorState() {
        cursorRing.classList.remove('is-hover', 'is-badge', 'is-hidden');
        cursorDot.classList.remove('is-hover', 'is-badge', 'is-hidden');
        cursorLabel.textContent = '';
      }

      function updateCursorContext(target) {
        clearCursorState();
        if (!target || !(target instanceof Element)) return;

        if (target.closest('input, textarea, select')) {
          cursorRing.classList.add('is-hidden');
          cursorDot.classList.add('is-hidden');
          return;
        }

        if (target.closest('.project-thumb-wrap, .thumb-zoom-btn')) {
          cursorRing.classList.add('is-badge');
          cursorDot.classList.add('is-badge');
          cursorLabel.textContent = 'VIEW';
          return;
        }

        if (target.closest('.cert-view-btn')) {
          cursorRing.classList.add('is-badge');
          cursorDot.classList.add('is-badge');
          cursorLabel.textContent = 'OPEN';
          return;
        }

        if (target.closest('.copy-btn')) {
          cursorRing.classList.add('is-badge');
          cursorDot.classList.add('is-badge');
          cursorLabel.textContent = 'COPY';
          return;
        }

        if (target.closest('a, button, .filter-btn, .nav-item, .dock-item')) {
          cursorRing.classList.add('is-hover');
          cursorDot.classList.add('is-hover');
        }
      }

      document.addEventListener('mousemove', e => {
        targetX = e.clientX;
        targetY = e.clientY;

        if (!cursorEnabled) {
          cursorEnabled = true;
          ringX = targetX;
          ringY = targetY;
          document.body.classList.add('custom-cursor-active');
          rafId = requestAnimationFrame(animateCursor);
        }

        updateCursorContext(e.target);
      }, { passive: true });

      document.addEventListener('mousedown', () => {
        isPressed = true;
      });

      document.addEventListener('mouseup', () => {
        isPressed = false;
      });

      document.addEventListener('mouseleave', () => {
        cursorRing.classList.add('is-hidden');
        cursorDot.classList.add('is-hidden');
      });

      document.addEventListener('mouseenter', () => {
        cursorRing.classList.remove('is-hidden');
        cursorDot.classList.remove('is-hidden');
      });

      // Disable custom cursor cleanly if user switches to touch input
      window.addEventListener('touchstart', () => {
        cursorEnabled = false;
        if (rafId) cancelAnimationFrame(rafId);
        document.body.classList.remove('custom-cursor-active');
      }, { passive: true, once: true });
    }
  }
});
