document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById('nav-toggle');
  const navLinksContainer = document.getElementById('nav-links');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && navLinksContainer) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinksContainer.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navLinksContainer.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Experience & Certificates Filter Tabs
  const tabButtons = document.querySelectorAll('.tab-btn');
  const credentialCards = document.querySelectorAll('.credential-card');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      tabButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      credentialCards.forEach((card) => {
        const type = card.getAttribute('data-type');
        const shouldShow = filter === 'all' || type === filter;
        card.classList.toggle('is-hidden', !shouldShow);
      });
    });
  });

  // 3. Contact Form with EmailJS
  const EMAILJS_PUBLIC_KEY = 'UkMKCLvjpXRtiRyT4';
  const EMAILJS_SERVICE_ID = 'service_zjdyfcq';
  const EMAILJS_TEMPLATE_ID = 'template_npipsci';

  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('submit-btn');

  if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY) {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !subject || !message) {
        formStatus.textContent = 'Please fill in all fields before sending.';
        return;
      }

      if (
        typeof emailjs === 'undefined' ||
        !EMAILJS_PUBLIC_KEY ||
        !EMAILJS_SERVICE_ID ||
        !EMAILJS_TEMPLATE_ID
      ) {
        formStatus.textContent =
          'EmailJS is not loaded or configured. Please check your connection and script.js keys.';
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }
      formStatus.textContent = '';

      try {
        await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, contactForm);
        formStatus.textContent = `Thank you, ${name}! Your message has been sent.`;
        contactForm.reset();
      } catch (error) {
        console.error('EmailJS error:', error);
        formStatus.textContent =
          'Failed to send message. Please try again or email directly.';
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Message';
        }
      }
    });
  }

  // 4. Dynamic Footer Year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 5. Typed.js Profile Role Animation
  const typedRoleEl = document.getElementById('typed-role');
  if (typedRoleEl && typeof Typed !== 'undefined') {
    new Typed('#typed-role', {
      strings: ['Android Developer', 'Web Developer', 'Data Analyst'],
      typeSpeed: 65,
      backSpeed: 40,
      backDelay: 1800,
      loop: true,
      showCursor: true,
      cursorChar: '|',
    });
  }
});
