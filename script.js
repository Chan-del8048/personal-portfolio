/**
 * Preekshit Portfolio — Interactive Logic & Synchronized Hero Animation
 */

(() => {
  'use strict';

  // Centralized asset folder paths (swap files inside assets/ without touching layout code)
  const ASSET_PATHS = {
    certificates: 'assets/certificates/',
    projects: 'assets/projects/',
    badges: 'assets/badges/',
    profile: 'assets/profile/',
    branding: 'assets/branding/',
    fonts: 'assets/fonts/',
  };

  // Certificate metadata mapped to assets/certificates/*.png with automatic vector fallback
  const CERTIFICATES = {
    'arm-cortex-m': {
      title: 'Python for Beginners',
      /**year: '2025',
      issuer: 'EMBEDDED HARDWARE & ARCHITECTURE TRACK',
      credentialId: 'ECE-2025-ARM',**/
      image: `${ASSET_PATHS.certificates}pfb-190_signed (2)_page-0001.jpg`,
    },
    'cs50-python': {
      title: 'Java Programming Fundamentals',
      /**year: '2025',
      issuer: 'HARVARDX / CS50 PROGRAMMING TRACK',
      credentialId: 'CS50P-2025-PY',**/
      image: `${ASSET_PATHS.certificates}java cerification_page-0001.jpg`,
    },
    'fullstack-js': {
      title: 'Internal Smart India Hackathon (SIH) 2026',
      /**year: '2024',
      issuer: 'FULL-STACK WEB ENGINEERING TRACK',
      credentialId: 'FSJS-2024-WEB',**/
      image: `${ASSET_PATHS.certificates}IMG_2089.PNG`,
    },
    'verilog-hdl': {
      title: 'Graviton Hackathon',
      /**year: '2024',
      issuer: 'DIGITAL LOGIC & RTL DESIGN TRACK',
      credentialId: 'HDL-2024-RTL',**/
      image: `${ASSET_PATHS.certificates}1794210667063.jpg`,
    },
  };

  // Optional Web3Forms access key (leave empty to use mailto:singhpreekshit@gmail.com fallback)
  const WEB3FORMS_ACCESS_KEY = '';

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* --------------------------------------------------------------------------
     1. Sticky Mobile Navigation Drawer
     -------------------------------------------------------------------------- */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  function setMobileMenuOpen(isOpen) {
    if (!mobileMenuBtn || !mobileMenu) return;
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.hidden = !isOpen;
  }

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const currentlyOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      setMobileMenuOpen(!currentlyOpen);
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        setMobileMenuOpen(false);
      });
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     2. Hero 15-Language Roll-On, Synchronized Reveal & 3-Loop Pencil Sketch
     -------------------------------------------------------------------------- */
  const helloStage = document.getElementById('hello-stage');
  const helloTrack = document.getElementById('hello-track');
  const identityReveal = document.getElementById('identity-reveal');
  const sketchPath = document.getElementById('sketch-ellipse-path');
  const sketchNibDot = document.getElementById('sketch-nib-dot');
  const replayBtn = document.getElementById('replay-intro-btn');

  let activeTimers = [];
  let activeRafId = null;

  function clearIntroAnimations() {
    activeTimers.forEach((id) => window.clearTimeout(id));
    activeTimers = [];
    if (activeRafId !== null) {
      window.cancelAnimationFrame(activeRafId);
      activeRafId = null;
    }
  }

  function getHelloStepHeight() {
    if (!helloTrack) return 0;
    const firstItem = helloTrack.querySelector('.hello-item');
    return firstItem ? firstItem.getBoundingClientRect().height : 0;
  }

  function applyCompletedHeroState() {
    clearIntroAnimations();
    if (!helloTrack || !helloStage || !identityReveal || !sketchPath) return;

    const items = helloTrack.querySelectorAll('.hello-item');
    const finalIndex = Math.max(0, items.length - 1);
    const stepHeight = getHelloStepHeight();

    helloTrack.style.transition = 'none';
    helloTrack.style.transform = `translateY(-${finalIndex * stepHeight}px)`;

    helloStage.classList.add('is-lifted');
    identityReveal.classList.add('is-visible');

    const totalLen = sketchPath.getTotalLength();
    sketchPath.style.transition = 'none';
    sketchPath.style.strokeDasharray = `${totalLen}`;
    sketchPath.style.strokeDashoffset = '0';

    if (sketchNibDot) {
      sketchNibDot.style.opacity = '0';
    }
  }

  function animateSketchStroke() {
    if (!sketchPath) return;

    const totalLen = sketchPath.getTotalLength();
    sketchPath.style.transition = 'none';
    sketchPath.style.strokeDasharray = `${totalLen}`;
    sketchPath.style.strokeDashoffset = `${totalLen}`;

    if (sketchNibDot) {
      const startPt = sketchPath.getPointAtLength(0);
      sketchNibDot.setAttribute('cx', startPt.x.toFixed(2));
      sketchNibDot.setAttribute('cy', startPt.y.toFixed(2));
      sketchNibDot.style.opacity = '1';
    }

    const durationMs = 1350;
    let startTime = null;

    function tick(timestamp) {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const linear = Math.min(1, elapsed / durationMs);
      // Smooth ease-in-out progress across the 3 loops
      const eased =
        linear < 0.5
          ? 2 * linear * linear
          : 1 - Math.pow(-2 * linear + 2, 2) / 2;

      const drawnLength = eased * totalLen;
      sketchPath.style.strokeDashoffset = `${Math.max(0, totalLen - drawnLength)}`;

      if (sketchNibDot) {
        const pt = sketchPath.getPointAtLength(drawnLength);
        sketchNibDot.setAttribute('cx', pt.x.toFixed(2));
        sketchNibDot.setAttribute('cy', pt.y.toFixed(2));
      }

      if (linear < 1) {
        activeRafId = window.requestAnimationFrame(tick);
      } else {
        activeRafId = null;
        if (sketchNibDot) {
          sketchNibDot.style.opacity = '0';
        }
      }
    }

    activeRafId = window.requestAnimationFrame(tick);
  }

  function runHeroSequence() {
    if (!helloTrack || !helloStage || !identityReveal || !sketchPath) return;

    if (reducedMotionQuery.matches) {
      applyCompletedHeroState();
      return;
    }

    clearIntroAnimations();

    const items = helloTrack.querySelectorAll('.hello-item');
    const totalCount = items.length;
    const totalLen = sketchPath.getTotalLength();

    // Reset initial states cleanly
    helloStage.classList.remove('is-lifted');
    identityReveal.classList.remove('is-visible');
    helloTrack.style.transition = 'none';
    helloTrack.style.transform = 'translateY(0px)';

    sketchPath.style.transition = 'none';
    sketchPath.style.strokeDasharray = `${totalLen}`;
    sketchPath.style.strokeDashoffset = `${totalLen}`;
    if (sketchNibDot) {
      sketchNibDot.style.opacity = '0';
    }

    // Force reflow before starting transitions
    void helloTrack.offsetHeight;

    let currentIndex = 0;

    function stepNextGreeting() {
      currentIndex += 1;
      const stepHeight = getHelloStepHeight();
      const isLast = currentIndex >= totalCount - 1;

      helloTrack.style.transition = isLast
        ? 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1)'
        : 'transform 105ms cubic-bezier(0.25, 0.85, 0.35, 1)';
      helloTrack.style.transform = `translateY(-${currentIndex * stepHeight}px)`;

      if (!isLast) {
        // Slight ease-out cadence across the 15 greetings
        const progress = currentIndex / (totalCount - 1);
        const stepDelay = Math.round(95 + progress * 45);
        activeTimers.push(window.setTimeout(stepNextGreeting, stepDelay));
      } else {
        // Settle on "Hello!", then lift #hello-stage by 10px & reveal "I am Preekshit"
        activeTimers.push(
          window.setTimeout(() => {
            helloStage.classList.add('is-lifted');
            identityReveal.classList.add('is-visible');

            // Draw the 3-loop hand-sketched ellipse right after "I am Preekshit" appears
            activeTimers.push(
              window.setTimeout(() => {
                animateSketchStroke();
              }, 360)
            );
          }, 360)
        );
      }
    }

    // Initial pause on "नमस्ते" before rolling through the 15 greetings
    activeTimers.push(window.setTimeout(stepNextGreeting, 320));
  }

  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      runHeroSequence();
    });
  }

  window.addEventListener('resize', () => {
    if (!helloTrack || !helloStage) return;
    // Keep the settled final greeting aligned if viewport resizes
    if (helloStage.classList.contains('is-lifted') || reducedMotionQuery.matches) {
      const items = helloTrack.querySelectorAll('.hello-item');
      const finalIndex = Math.max(0, items.length - 1);
      const stepHeight = getHelloStepHeight();
      helloTrack.style.transition = 'none';
      helloTrack.style.transform = `translateY(-${finalIndex * stepHeight}px)`;
    }
  });

  if (typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', (event) => {
      if (event.matches) {
        applyCompletedHeroState();
      }
    });
  }

  /* --------------------------------------------------------------------------
     3. Certifications Lightbox Modal & Vector Fallback
     -------------------------------------------------------------------------- */
  const certModal = document.getElementById('certificate-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalCertTitle = document.getElementById('modal-cert-title');
  const modalCertSubtitle = document.getElementById('modal-cert-subtitle');
  const modalCertYear = document.getElementById('modal-cert-year');
  const modalCertImg = document.getElementById('modal-cert-img');
  const modalCertFallback = document.getElementById('modal-cert-fallback');

  const svgCertIssuer = document.getElementById('svg-cert-issuer');
  const svgCertTitleLine1 = document.getElementById('svg-cert-title-line1');
  const svgCertTitleLine2 = document.getElementById('svg-cert-title-line2');
  const svgCertYear = document.getElementById('svg-cert-year');
  const svgCertId = document.getElementById('svg-cert-id');

  let lastFocusedTrigger = null;

  function splitTitleIntoTwoLines(title) {
    const words = title.split(' ');
    if (words.length <= 4) {
      return [title, ''];
    }
    const midpoint = Math.ceil(words.length / 2);
    return [words.slice(0, midpoint).join(' '), words.slice(midpoint).join(' ')];
  }

  function populateVectorFallback(cert) {
    const [line1, line2] = splitTitleIntoTwoLines(cert.title);
    if (svgCertIssuer) svgCertIssuer.textContent = cert.issuer;
    if (svgCertTitleLine1) svgCertTitleLine1.textContent = line1;
    if (svgCertTitleLine2) svgCertTitleLine2.textContent = line2;
    if (svgCertYear) svgCertYear.textContent = cert.year;
    if (svgCertId) svgCertId.textContent = cert.credentialId;
  }

  function showVectorFallback(cert) {
    populateVectorFallback(cert);
    if (modalCertImg) modalCertImg.hidden = true;
    if (modalCertFallback) modalCertFallback.hidden = false;
  }

  function openCertificateModal(certId, triggerEl) {
    const cert = CERTIFICATES[certId];
    if (!cert || !certModal) return;

    lastFocusedTrigger = triggerEl || document.activeElement;

    if (modalCertTitle) modalCertTitle.textContent = cert.title;
    if (modalCertSubtitle) modalCertSubtitle.textContent = `Issued to Preekshit • ${cert.credentialId}`;
    if (modalCertYear) modalCertYear.textContent = cert.year;

    if (modalCertFallback) modalCertFallback.hidden = true;

    if (modalCertImg) {
      modalCertImg.hidden = false;
      modalCertImg.alt = `${cert.title} certificate`;
      modalCertImg.onload = () => {
        modalCertImg.hidden = false;
        if (modalCertFallback) modalCertFallback.hidden = true;
      };
      modalCertImg.onerror = () => {
        showVectorFallback(cert);
      };
      modalCertImg.src = cert.image;
    } else {
      showVectorFallback(cert);
    }

    certModal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeCertificateModal() {
    if (!certModal || certModal.hidden) return;
    certModal.hidden = true;
    document.body.style.overflow = '';
    if (modalCertImg) {
      modalCertImg.removeAttribute('src');
    }
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll('.view-cert-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const certId = btn.getAttribute('data-cert-id');
      openCertificateModal(certId, btn);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeCertificateModal);
  }
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', closeCertificateModal);
  }
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && certModal && !certModal.hidden) {
      closeCertificateModal();
    }
  });

  /* --------------------------------------------------------------------------
     4. Contact Form Validation, Web3Forms / mailto Fallback & Status Banner
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('contact-submit-btn');
  let statusDismissTimer = null;

  function showFormStatus(message, isError = false) {
    if (!formStatus) return;
    if (statusDismissTimer) {
      window.clearTimeout(statusDismissTimer);
      statusDismissTimer = null;
    }

    formStatus.textContent = message;
    formStatus.classList.remove('is-success', 'is-error');
    formStatus.classList.add(isError ? 'is-error' : 'is-success');
    formStatus.hidden = false;

    statusDismissTimer = window.setTimeout(() => {
      formStatus.hidden = true;
      statusDismissTimer = null;
    }, 5000);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const name = (document.getElementById('contact-name')?.value || '').trim();
      const email = (document.getElementById('contact-email')?.value || '').trim();
      const subject = (document.getElementById('contact-subject')?.value || '').trim();
      const message = (document.getElementById('contact-message')?.value || '').trim();

      if (!name || !email || !subject || !message) {
        showFormStatus('Please fill in your name, email, subject, and message.', true);
        return;
      }

      if (!isValidEmail(email)) {
        showFormStatus('Please enter a valid email address.', true);
        return;
      }

      const configuredKey =
        (contactForm.getAttribute('data-web3forms-key') || '').trim() ||
        WEB3FORMS_ACCESS_KEY.trim();

      if (configuredKey) {
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Sending...';
        }
        try {
          const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              access_key: configuredKey,
              name,
              email,
              subject,
              message,
            }),
          });
          const data = await response.json();
          if (response.ok && data.success) {
            contactForm.reset();
            showFormStatus('Message sent successfully! Thank you for reaching out.');
          } else {
            showFormStatus(
              data.message || 'Unable to send via Web3Forms right now. Please try email directly.',
              true
            );
          }
        } catch (err) {
          showFormStatus('Network error while sending. Please email singhpreekshit@gmail.com.', true);
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
          }
        }
      } else {
        // Fallback to mailto:singhpreekshit@gmail.com when Web3Forms key is not configured
        const mailtoBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;
        const mailtoUrl = `mailto:singhpreekshit@gmail.com?subject=${encodeURIComponent(
          subject
        )}&body=${encodeURIComponent(mailtoBody)}`;
        window.location.href = mailtoUrl;
        contactForm.reset();
        showFormStatus(
          'Opening your mail client to send to singhpreekshit@gmail.com.'
        );
      }
    });
  }

  /* --------------------------------------------------------------------------
     5. Dynamic Footer Year & Initialize Hero Sequence
     -------------------------------------------------------------------------- */
  const footerYear = document.getElementById('footer-year');
  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }

  // Run the synchronized hero roll-on sequence after fonts/layout stabilize
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      runHeroSequence();
    });
  } else {
    window.addEventListener('DOMContentLoaded', runHeroSequence);
  }
})();
