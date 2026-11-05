/**
 * Portfolio Interactive Controller
 * B.Tech in Computer Science & Engineering
 * Design System: Classic Scholastic Palette & Professional Typography
 */

document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------------------------------
  // 1. Theme Switcher (Oxford Navy Dark / Academic Ivory Light)
  // --------------------------------------------------------------------------
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = document.getElementById('theme-icon');
  const rootHtml = document.documentElement;

  // Retrieve saved preference or default to dark
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  setTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = rootHtml.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
      showToast(`Switched to ${newTheme === 'dark' ? 'Classic Oxford Navy' : 'Academic Ivory Parchment'} theme`, 'info');
    });
  }

  function setTheme(theme) {
    rootHtml.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
    if (themeIcon) {
      themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
  }

  // --------------------------------------------------------------------------
  // 2. Typewriter Effect in Hero Section
  // --------------------------------------------------------------------------
  const typewriterTarget = document.getElementById('typewriter-text');
  const roles = [
    "Aspiring Distributed Systems Engineer",
    "B.Tech in Computer Science & Engineering",
    "Algorithmic Problem Solver (LeetCode Knight)",
    "High-Throughput Systems Craftsman",
    "Dean's Merit List Scholar (CGPA: 9.38)"
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingDelay = 80;

  function typeEffect() {
    if (!typewriterTarget) return;

    const currentRole = roles[roleIndex];
    if (isDeleting) {
      typewriterTarget.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingDelay = 40;
    } else {
      typewriterTarget.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingDelay = 90;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typingDelay = 1800; // Pause at end of word
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingDelay = 400; // Pause before typing new word
    }

    setTimeout(typeEffect, typingDelay);
  }

  typeEffect();

  // --------------------------------------------------------------------------
  // 3. Hero Card Tabs (Profile.json / Coursework.h / Pillars.rs)
  // --------------------------------------------------------------------------
  const terminalTabButtons = document.querySelectorAll('.terminal-tab-btn');
  terminalTabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      terminalTabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const targetTabId = btn.getAttribute('data-tab');
      const allTabs = document.querySelectorAll('.terminal-body');
      allTabs.forEach(tab => {
        tab.style.display = tab.id === targetTabId ? 'block' : 'none';
      });
    });
  });

  // --------------------------------------------------------------------------
  // 4. Skills Category Filtering
  // --------------------------------------------------------------------------
  const skillFilterBtns = document.querySelectorAll('#skills-filter-tabs .filter-tab-btn');
  const skillCards = document.querySelectorAll('.skill-category-card');

  skillFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      skillFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      skillCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // --------------------------------------------------------------------------
  // 5. Featured Projects Filtering
  // --------------------------------------------------------------------------
  const projectFilterBtns = document.querySelectorAll('#project-filter-tabs .filter-tab-btn');
  const projectCards = document.querySelectorAll('.project-card');

  projectFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      projectFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // --------------------------------------------------------------------------
  // 6. Project Architecture Details Modal
  // --------------------------------------------------------------------------
  const projectModal = document.getElementById('project-modal');
  const projectModalContent = document.getElementById('project-modal-content');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  const openProjectButtons = document.querySelectorAll('.open-project-modal-btn');
  openProjectButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const projectId = btn.getAttribute('data-project-id');
      const projectData = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.projects) 
        ? window.PORTFOLIO_DATA.projects.find(p => p.id === projectId)
        : null;

      if (projectData && projectModal && projectModalContent) {
        populateProjectModal(projectData);
        projectModal.classList.add('active');
        projectModal.setAttribute('aria-hidden', 'false');
      }
    });
  });

  function populateProjectModal(p) {
    const challengesHtml = p.challenges.map(c => `<li>${c}</li>`).join('');
    const techTagsHtml = p.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('');

    projectModalContent.innerHTML = `
      <div style="border-bottom: 1px solid var(--border-gold); padding-bottom: 1.5rem; margin-bottom: 1.5rem;">
        <span class="badge-academic font-mono" style="margin-bottom: 0.6rem;">${p.category}</span>
        <h2 class="font-editorial" style="font-size: 2.2rem; margin-bottom: 0.4rem;">${p.title}</h2>
        <p class="font-mono" style="color: var(--accent-gold); font-size: 0.9rem;">${p.metrics}</p>
      </div>

      <div style="margin-bottom: 1.5rem; border-radius: var(--radius-sm); overflow: hidden; border: 1px solid var(--border-subtle); max-height: 280px; background: #070D1E;">
        <img src="${p.image}" alt="${p.title}" style="width: 100%; height: 280px; object-fit: cover;">
      </div>

      <div style="margin-bottom: 1.5rem;">
        <h3 class="font-display-crest" style="font-size: 1.1rem; color: var(--accent-gold); margin-bottom: 0.6rem; letter-spacing: 0.05em;">ARCHITECTURAL OVERVIEW</h3>
        <p style="font-size: 0.95rem; line-height: 1.7; color: var(--text-secondary);">${p.summary}</p>
      </div>

      <div style="margin-bottom: 1.5rem;">
        <h3 class="font-display-crest" style="font-size: 1.1rem; color: var(--accent-gold); margin-bottom: 0.6rem; letter-spacing: 0.05em;">ENGINEERING CHALLENGES &amp; SOLUTIONS</h3>
        <ul class="edu-highlights" style="border: none; padding-top: 0;">
          ${challengesHtml}
        </ul>
      </div>

      <div style="margin-bottom: 1.8rem;">
        <h4 style="font-family: var(--font-body); font-size: 0.85rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 0.6rem;">TECHNOLOGY STACK</h4>
        <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
          ${techTagsHtml}
        </div>
      </div>

      <div style="display: flex; gap: 1rem; border-top: 1px solid var(--border-subtle); padding-top: 1.2rem;">
        <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="font-size: 0.85rem;">
          <span>VIEW GITHUB REPO</span> ↗
        </a>
        <button class="btn btn-outline" onclick="document.getElementById('project-modal').classList.remove('active')">
          <span>CLOSE SPECIFICATION</span>
        </button>
      </div>
    `;
  }

  if (modalCloseBtn && projectModal) {
    modalCloseBtn.addEventListener('click', () => {
      projectModal.classList.remove('active');
      projectModal.setAttribute('aria-hidden', 'true');
    });
  }

  // --------------------------------------------------------------------------
  // 7. Resume / CV Modal
  // --------------------------------------------------------------------------
  const openResumeBtn = document.getElementById('open-resume-btn');
  const resumeModal = document.getElementById('resume-modal');
  const resumeModalCloseBtn = document.getElementById('resume-modal-close-btn');

  if (openResumeBtn && resumeModal) {
    openResumeBtn.addEventListener('click', () => {
      resumeModal.classList.add('active');
      resumeModal.setAttribute('aria-hidden', 'false');
    });
  }

  if (resumeModalCloseBtn && resumeModal) {
    resumeModalCloseBtn.addEventListener('click', () => {
      resumeModal.classList.remove('active');
      resumeModal.setAttribute('aria-hidden', 'true');
    });
  }

  // Close modals on clicking backdrop
  window.addEventListener('click', (e) => {
    if (e.target === projectModal) {
      projectModal.classList.remove('active');
      projectModal.setAttribute('aria-hidden', 'true');
    }
    if (e.target === resumeModal) {
      resumeModal.classList.remove('active');
      resumeModal.setAttribute('aria-hidden', 'true');
    }
  });

  // Close on Escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (projectModal) projectModal.classList.remove('active');
      if (resumeModal) resumeModal.classList.remove('active');
    }
  });

  // --------------------------------------------------------------------------
  // 8. Interactive UNIX Developer Terminal
  // --------------------------------------------------------------------------
  const terminalInput = document.getElementById('terminal-input');
  const terminalHistory = document.getElementById('terminal-history');
  const terminalScreen = document.getElementById('terminal-screen');
  const quickCmdPills = document.querySelectorAll('.quick-cmd-pill');

  let commandHistoryStack = [];
  let historyIndex = -1;

  if (terminalInput && terminalHistory) {
    terminalInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const cmd = terminalInput.value.trim();
        if (cmd) {
          executeTerminalCommand(cmd);
          commandHistoryStack.push(cmd);
          historyIndex = commandHistoryStack.length;
        }
        terminalInput.value = '';
      } else if (e.key === 'ArrowUp') {
        if (commandHistoryStack.length > 0 && historyIndex > 0) {
          historyIndex--;
          terminalInput.value = commandHistoryStack[historyIndex];
        }
      } else if (e.key === 'ArrowDown') {
        if (historyIndex < commandHistoryStack.length - 1) {
          historyIndex++;
          terminalInput.value = commandHistoryStack[historyIndex];
        } else {
          historyIndex = commandHistoryStack.length;
          terminalInput.value = '';
        }
      }
    });
  }

  quickCmdPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const cmd = pill.getAttribute('data-cmd');
      if (cmd) {
        executeTerminalCommand(cmd);
      }
    });
  });

  function executeTerminalCommand(rawCmd) {
    const cmd = rawCmd.toLowerCase();
    const cmdEntry = document.createElement('div');
    cmdEntry.className = 'terminal-output';

    let output = '';
    const commands = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.terminalCommands) 
      ? window.PORTFOLIO_DATA.terminalCommands 
      : {
        help: "Commands: about, edu, skills, projects, exp, stats, contact, clear, sudo hire",
        about: "Aarav V. Sharma | B.Tech CSE Class of 2026. Focus: Distributed Systems.",
        clear: "CLEAR"
      };

    if (cmd === 'clear') {
      terminalHistory.innerHTML = '';
      return;
    }

    if (commands[cmd]) {
      output = commands[cmd];
    } else {
      output = `bash: command not found: ${rawCmd}. Type 'help' for available commands.`;
    }

    cmdEntry.innerHTML = `
      <div><span class="prompt-prefix">guest@portfolio:~$</span> <span class="cmd-text">${escapeHtml(rawCmd)}</span></div>
      <div class="ans-text">${escapeHtml(output)}</div>
    `;

    terminalHistory.appendChild(cmdEntry);

    // Auto-scroll terminal screen to bottom
    if (terminalScreen) {
      terminalScreen.scrollTop = terminalScreen.scrollHeight;
    }
  }

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // --------------------------------------------------------------------------
  // 9. Contact Form Dispatch
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const subject = document.getElementById('contact-subject').value.trim();

      if (!name || !email) {
        showToast('Please complete all required fields.', 'error');
        return;
      }

      showToast(`Thank you, ${name}! Your communication has been dispatched to Aarav.`, 'success');
      contactForm.reset();
    });
  }

  // --------------------------------------------------------------------------
  // 10. Toast Notification System
  // --------------------------------------------------------------------------
  function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    const icon = type === 'success' ? '✓' : type === 'error' ? '⚠' : 'ℹ';
    const color = type === 'success' ? 'var(--accent-emerald)' : type === 'error' ? 'var(--accent-crimson)' : 'var(--accent-gold)';

    toast.innerHTML = `
      <span style="color: ${color}; font-weight: bold; font-family: var(--font-mono);">${icon}</span>
      <span>${escapeHtml(message)}</span>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  // --------------------------------------------------------------------------
  // 11. Sticky Header & Back-to-Top Button
  // --------------------------------------------------------------------------
  const siteHeader = document.getElementById('site-header');
  const backToTopBtn = document.getElementById('back-to-top-btn');

  window.addEventListener('scroll', () => {
    if (siteHeader) {
      if (window.scrollY > 40) {
        siteHeader.classList.add('scrolled');
      } else {
        siteHeader.classList.remove('scrolled');
      }
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --------------------------------------------------------------------------
  // 12. Mobile Menu Navigation
  // --------------------------------------------------------------------------
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
      });
    });
  }

  // Active Link Highlight on Scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const navItem = document.querySelector(`.nav-menu a[href*="${sectionId}"]`);

      if (navItem) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navItem.classList.add('active');
        } else {
          navItem.classList.remove('active');
        }
      }
    });
  });
});
