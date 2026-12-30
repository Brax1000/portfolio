/**
 * main.js
 * Core UI interactions, 3D Tilt, Typewriter, Filters, and Navigation
 * Developed for Braxten Orline P. Urdelas Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================================
  // 1. TYPEWRITER EFFECT
  // =========================================================================
  const typewriterElement = document.getElementById('typewriter');
  const roles = [
    'BSIT Freshman @ TUP Manila.',
    'Software Engineering Enthusiast.',
    'Curious Algorithmic Problem Solver.',
    'GDGoC TUP Manila Member.',
    'Tactical Game & Systems Programmer.'
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 90;

  function typeWriter() {
    if (!typewriterElement) return;

    const currentRole = roles[roleIndex];
    if (isDeleting) {
      typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 45;
    } else {
      typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 90;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      typingSpeed = 2200; // Pause at end of sentence
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 450; // Pause before typing next
    }

    setTimeout(typeWriter, typingSpeed);
  }
  typeWriter();


  // =========================================================================
  // 2. INTERACTIVE CURSOR GLOW
  // =========================================================================
  const cursorGlow = document.getElementById('cursorGlow');
  if (cursorGlow && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    });
  }


  // =========================================================================
  // 3. 3D TILT EFFECT ON PROJECT CARDS
  // =========================================================================
  const canHoverTilt = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (canHoverTilt) {
    const tiltCards = document.querySelectorAll('.tilt-card');
    tiltCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
      });
    });
  }


  // =========================================================================
  // 3B. INTERACTIVE 3D DEVELOPER ID CARD WITH LANYARD
  // =========================================================================
  const idCardToggle = document.getElementById('idCardToggle');
  const idCardInner = document.getElementById('idCardInner');
  const idLanyardRig = document.getElementById('idLanyardRig');

  if (idCardToggle && idCardInner) {
    const setCardFlipped = (flipped) => {
      idCardInner.classList.toggle('is-flipped', flipped);
      idCardToggle.classList.toggle('is-flipped', flipped);
      idCardToggle.setAttribute('aria-pressed', String(flipped));
      idCardToggle.setAttribute(
        'aria-label',
        flipped
          ? 'Showing career interests on the back of Braxten Orline P. Urdelas developer ID card. Click or press Enter to flip back to the front.'
          : 'Interactive developer ID card for Braxten Orline P. Urdelas. Click or press Enter to flip and view career interests.'
      );
      if (idLanyardRig) {
        idLanyardRig.style.setProperty('--rig-rx', '0deg');
        idLanyardRig.style.setProperty('--rig-ry', '0deg');
      }
    };

    const toggleCardFlip = () => {
      const nextState = !idCardInner.classList.contains('is-flipped');
      setCardFlipped(nextState);
    };

    idCardToggle.addEventListener('click', toggleCardFlip);

    idCardToggle.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleCardFlip();
      }
    });

    // Subtle suspended-rig parallax tilt & specular sheen on desktop fine-pointer devices
    if (canHoverTilt && idLanyardRig) {
      let rafId = null;

      idCardToggle.addEventListener('mousemove', (e) => {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          const rect = idCardToggle.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width;
          const py = (e.clientY - rect.top) / rect.height;

          const rotateY = (px - 0.5) * 11;
          const rotateX = (0.5 - py) * 9;

          idLanyardRig.style.setProperty('--rig-rx', `${rotateX.toFixed(2)}deg`);
          idLanyardRig.style.setProperty('--rig-ry', `${rotateY.toFixed(2)}deg`);
          idCardToggle.style.setProperty('--sheen-x', `${(px * 100).toFixed(1)}%`);
          idCardToggle.style.setProperty('--sheen-y', `${(py * 100).toFixed(1)}%`);
        });
      }, { passive: true });

      idCardToggle.addEventListener('mouseleave', () => {
        if (rafId) cancelAnimationFrame(rafId);
        idLanyardRig.style.setProperty('--rig-rx', '0deg');
        idLanyardRig.style.setProperty('--rig-ry', '0deg');
        idCardToggle.style.setProperty('--sheen-x', '50%');
        idCardToggle.style.setProperty('--sheen-y', '20%');
      });
    }
  }


  // =========================================================================
  // 4. PROJECT CATEGORY FILTERS
  // =========================================================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
    });
  });


  // =========================================================================
  // 5. COPY TO CLIPBOARD WITH TOAST & BUTTON FEEDBACK
  // =========================================================================
  const toastNotification = document.getElementById('toastNotification');
  const toastMessage = document.getElementById('toastMessage');
  let toastTimer;

  function showToast(message) {
    if (!toastNotification || !toastMessage) return;
    toastMessage.textContent = message;
    toastNotification.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastNotification.classList.remove('show');
    }, 2800);
  }

  function copyTextToClipboard(text, callback) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => {
        callback(true);
      }).catch(() => {
        fallbackCopy(text, callback);
      });
    } else {
      fallbackCopy(text, callback);
    }
  }

  function fallbackCopy(text, callback) {
    try {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      const successful = document.execCommand('copy');
      document.body.removeChild(textArea);
      callback(successful);
    } catch (err) {
      callback(false);
    }
  }

  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const textToCopy = btn.getAttribute('data-copy');
      if (!textToCopy) return;

      copyTextToClipboard(textToCopy, (success) => {
        if (success) {
          const originalHTML = btn.innerHTML;
          btn.innerHTML = '<i class="fa-solid fa-check highlight-cyan"></i>';
          btn.classList.add('copied');

          const friendlyLabel = textToCopy.includes('@') 
            ? 'Email copied to clipboard!' 
            : `Copied "${textToCopy}" to clipboard!`;
          showToast(friendlyLabel);

          setTimeout(() => {
            btn.innerHTML = originalHTML;
            btn.classList.remove('copied');
          }, 2000);
        } else {
          showToast('Failed to copy. Please copy manually.');
        }
      });
    });
  });


  // =========================================================================
  // 6. CONTACT FORM SUBMISSION HANDLER
  // =========================================================================
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('formName').value.trim();
      const email = document.getElementById('formEmail').value.trim();
      const subject = document.getElementById('formSubject').value.trim();
      const message = document.getElementById('formMessage').value.trim();

      const mailtoLink = `mailto:braxtenorlineurdelas@gmail.com?subject=${encodeURIComponent(
        `[Portfolio Inquiry] ${subject} - from ${name}`
      )}&body=${encodeURIComponent(
        `Hello Braxten,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n\nSent from your portfolio website.`
      )}`;

      showToast(`Redirecting to your email client...`);
      setTimeout(() => {
        window.location.href = mailtoLink;
      }, 700);
    });
  }


  // =========================================================================
  // 7. MOBILE NAVIGATION MENU TOGGLE
  // =========================================================================
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('open');
      navLinks.classList.toggle('open');
    });

    // Close menu when clicking any nav link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }


  // =========================================================================
  // 8. ACTIVE NAVIGATION SPY (INTERSECTION OBSERVER)
  // =========================================================================
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-25% 0px -65% 0px',
    threshold: 0
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navItems.forEach(item => {
          if (item.getAttribute('href') === `#${id}`) {
            item.classList.add('active');
          } else {
            item.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => navObserver.observe(section));


  // =========================================================================
  // 9. DYNAMIC FOOTER YEAR
  // =========================================================================
  const currentYearSpan = document.getElementById('currentYear');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

});
