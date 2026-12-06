document.addEventListener('DOMContentLoaded', () => {
  // 1. Experience & Certificates Filter Tabs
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

  // 2. Contact Form with EmailJS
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

  // 3. Dynamic Footer Year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 4. Typed.js Profile Role Animation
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

  // 5. Recent Project Hover Showcase & See More Toggle
  const showcaseEl = document.getElementById('projects-showcase');
  const showcaseTrack = document.getElementById('showcase-track');
  const showcaseCards = Array.from(document.querySelectorAll('.showcase-card'));
  const showcaseDots = Array.from(document.querySelectorAll('.showcase-dot'));
  const prevBtn = document.getElementById('proj-prev');
  const nextBtn = document.getElementById('proj-next');
  const seeMoreBtn = document.getElementById('projects-see-more');

  if (showcaseEl && showcaseCards.length > 0) {
    let activeIndex = 0;
    const total = showcaseCards.length;

    const clearHoverState = () => {
      if (showcaseTrack) {
        showcaseTrack.classList.remove('has-hover');
      }
      showcaseCards.forEach((c) => c.classList.remove('is-hovered'));
    };

    const updateCarousel = (newIndex) => {
      activeIndex = ((newIndex % total) + total) % total;
      const prevIndex = (activeIndex - 1 + total) % total;
      const nextIndex = (activeIndex + 1) % total;

      showcaseCards.forEach((card, idx) => {
        card.classList.remove('is-active', 'is-prev', 'is-next');
        if (idx === activeIndex) {
          card.classList.add('is-active');
        } else if (idx === prevIndex) {
          card.classList.add('is-prev');
        } else if (idx === nextIndex) {
          card.classList.add('is-next');
        }
      });

      showcaseDots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === activeIndex);
      });
    };

    showcaseCards.forEach((card, idx) => {
      card.addEventListener('mouseenter', () => {
        if (showcaseEl.classList.contains('is-expanded')) {
          return;
        }
        if (showcaseTrack) {
          showcaseTrack.classList.add('has-hover');
        }
        showcaseCards.forEach((c) => c.classList.remove('is-hovered'));
        card.classList.add('is-hovered');
        showcaseDots.forEach((dot, dIdx) => {
          dot.classList.toggle('active', dIdx === idx);
        });
      });

      card.addEventListener('click', () => {
        if (!showcaseEl.classList.contains('is-expanded') && idx !== activeIndex) {
          clearHoverState();
          updateCarousel(idx);
        }
      });
    });

    if (showcaseTrack) {
      showcaseTrack.addEventListener('mouseleave', () => {
        clearHoverState();
        showcaseDots.forEach((dot, dIdx) => {
          dot.classList.toggle('active', dIdx === activeIndex);
        });
      });
    }

    showcaseDots.forEach((dot) => {
      const selectDot = () => {
        const idx = Number(dot.getAttribute('data-index'));
        if (!Number.isNaN(idx) && idx !== activeIndex) {
          clearHoverState();
          updateCarousel(idx);
        }
      };
      dot.addEventListener('mouseenter', selectDot);
      dot.addEventListener('click', selectDot);
    });

    if (showcaseTrack) {
      let touchStartX = 0;
      showcaseTrack.addEventListener(
        'touchstart',
        (event) => {
          touchStartX = event.changedTouches[0].clientX;
        },
        { passive: true }
      );
      showcaseTrack.addEventListener(
        'touchend',
        (event) => {
          if (showcaseEl.classList.contains('is-expanded')) {
            return;
          }
          const deltaX = event.changedTouches[0].clientX - touchStartX;
          if (Math.abs(deltaX) > 40) {
            clearHoverState();
            updateCarousel(deltaX < 0 ? activeIndex + 1 : activeIndex - 1);
          }
        },
        { passive: true }
      );
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        clearHoverState();
        updateCarousel(activeIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        clearHoverState();
        updateCarousel(activeIndex + 1);
      });
    }

    if (seeMoreBtn) {
      seeMoreBtn.addEventListener('click', () => {
        clearHoverState();
        const expanded = showcaseEl.classList.toggle('is-expanded');
        seeMoreBtn.textContent = expanded ? 'Show Carousel' : 'See More';
        seeMoreBtn.setAttribute('aria-expanded', String(expanded));
      });
    }

    updateCarousel(0);
  }

  // 6. Connected Background Yellow Flow Line Across All Sections
  const mainEl = document.querySelector('main');
  const flowSvg = document.getElementById('site-flow-svg');
  const flowPath = document.getElementById('site-flow-path');

  if (mainEl && flowSvg && flowPath) {
    let rafId = null;

    const buildConnectedPath = () => {
      const w = mainEl.offsetWidth;
      const h = mainEl.offsetHeight;
      if (!w || !h) {
        return;
      }

      flowSvg.setAttribute('viewBox', `0 0 ${w} ${h}`);

      const sec = (id) => document.getElementById(id);
      const intro = sec('intro');
      const about = sec('about');
      const skills = sec('skills');
      const projects = sec('projects');
      const credentials = sec('credentials');
      const contact = sec('contact');

      if (!intro || !about || !skills || !projects || !credentials || !contact) {
        return;
      }

      const knots = [
        // 1. Intro: graceful left-edge arc sweeping down across the hero
        { x: 0.04 * w, y: 0, tx: 0.05 * w, ty: 0.28 * intro.offsetHeight },
        {
          x: 0.14 * w,
          y: intro.offsetTop + 0.56 * intro.offsetHeight,
          tx: 0.04 * w,
          ty: 0.22 * intro.offsetHeight,
        },
        // Seam -> About: enters from top-right
        {
          x: 0.78 * w,
          y: about.offsetTop,
          tx: 0.08 * w,
          ty: 0.24 * about.offsetHeight,
        },
        // 2. About (dark band): subtle ribbon loop sweeping across to left
        {
          x: 0.88 * w,
          y: about.offsetTop + 0.42 * about.offsetHeight,
          tx: -0.06 * w,
          ty: 0.2 * about.offsetHeight,
        },
        {
          x: 0.72 * w,
          y: about.offsetTop + 0.68 * about.offsetHeight,
          tx: -0.07 * w,
          ty: -0.14 * about.offsetHeight,
        },
        {
          x: 0.62 * w,
          y: about.offsetTop + 0.34 * about.offsetHeight,
          tx: -0.09 * w,
          ty: 0.18 * about.offsetHeight,
        },
        // Seam -> Skills: enters on left
        {
          x: 0.16 * w,
          y: skills.offsetTop,
          tx: -0.08 * w,
          ty: 0.22 * skills.offsetHeight,
        },
        // 3. Skills: sinuous S-curve weaving through skills
        {
          x: 0.08 * w,
          y: skills.offsetTop + 0.44 * skills.offsetHeight,
          tx: 0.06 * w,
          ty: 0.22 * skills.offsetHeight,
        },
        {
          x: 0.88 * w,
          y: skills.offsetTop + 0.78 * skills.offsetHeight,
          tx: 0.05 * w,
          ty: 0.16 * skills.offsetHeight,
        },
        // Seam -> Projects: enters on right
        {
          x: 0.78 * w,
          y: projects.offsetTop,
          tx: -0.06 * w,
          ty: 0.22 * projects.offsetHeight,
        },
        // 4. Projects: sweeping ribbon curve behind the project showcase
        {
          x: 0.86 * w,
          y: projects.offsetTop + 0.52 * projects.offsetHeight,
          tx: -0.05 * w,
          ty: 0.24 * projects.offsetHeight,
        },
        // Seam -> Credentials: exits toward left
        {
          x: 0.18 * w,
          y: credentials.offsetTop,
          tx: -0.09 * w,
          ty: 0.2 * credentials.offsetHeight,
        },
        // 5. Credentials: broad arch returning to right
        {
          x: 0.09 * w,
          y: credentials.offsetTop + 0.48 * credentials.offsetHeight,
          tx: 0.07 * w,
          ty: 0.24 * credentials.offsetHeight,
        },
        // Seam -> Contact: enters on right
        {
          x: 0.84 * w,
          y: contact.offsetTop,
          tx: 0.07 * w,
          ty: 0.2 * contact.offsetHeight,
        },
        // 6. Contact: closing swoop to bottom edge
        {
          x: 0.9 * w,
          y: contact.offsetTop + 0.52 * contact.offsetHeight,
          tx: -0.08 * w,
          ty: 0.24 * contact.offsetHeight,
        },
        {
          x: 0.4 * w,
          y: h,
          tx: -0.1 * w,
          ty: 0.14 * contact.offsetHeight,
        },
      ];

      let d = `M ${knots[0].x.toFixed(1)} ${knots[0].y.toFixed(1)}`;
      for (let i = 0; i < knots.length - 1; i += 1) {
        const p0 = knots[i];
        const p1 = knots[i + 1];
        const c1x = (p0.x + p0.tx).toFixed(1);
        const c1y = (p0.y + p0.ty).toFixed(1);
        const c2x = (p1.x - p1.tx).toFixed(1);
        const c2y = (p1.y - p1.ty).toFixed(1);
        d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
      }

      flowPath.setAttribute('d', d);
    };

    const scheduleFlowUpdate = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      rafId = requestAnimationFrame(() => {
        rafId = null;
        buildConnectedPath();
      });
    };

    buildConnectedPath();
    window.addEventListener('resize', scheduleFlowUpdate);

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(scheduleFlowUpdate);
      ro.observe(mainEl);
    }
  }
});
