/* ============================================================
   script.js — Mark A. Carino Portfolio
   Handles: navbar, skill bar animations, scroll effects,
            section fade-ins, hamburger menu, send button
   ============================================================ */


// ============================================================
// 1. NAVBAR — shrink on scroll + mobile hamburger toggle
// ============================================================

const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');

// Shrink navbar background when user scrolls down
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.style.background = 'rgba(10, 10, 10, 0.97)';
  } else {
    navbar.style.background = 'rgba(10, 10, 10, 0.85)';
  }
});

// Toggle mobile nav open/close
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile nav when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});


// ============================================================
// 2. ACTIVE NAV LINK — highlight current section in navbar
// ============================================================

const sections  = document.querySelectorAll('section[id]');
const allLinks  = document.querySelectorAll('.nav-links a');

// Uses IntersectionObserver to detect which section is visible
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Remove active from all links
        allLinks.forEach(l => l.style.color = '');

        // Add active color to the matching link
        const activeLink = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (activeLink) activeLink.style.color = 'var(--blue)';
      }
    });
  },
  { rootMargin: '-40% 0px -40% 0px' }  // triggers when section is in the middle of viewport
);

sections.forEach(section => sectionObserver.observe(section));


// ============================================================
// 3. SKILL BARS — animate width when scrolled into view
// ============================================================

const skillFills = document.querySelectorAll('.skill-fill');
const skillItems = document.querySelectorAll('.skill-item');

// When a skill row enters the viewport, fade it in and animate the bar
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const item = entry.target;
        const fill = item.querySelector('.skill-fill');

        // Fade the skill row in
        item.classList.add('visible');

        // Expand the bar to the percentage stored in data-width
        if (fill) {
          const targetWidth = fill.getAttribute('data-width');
          // Small delay so the fade-in starts first
          setTimeout(() => {
            fill.style.width = targetWidth + '%';
          }, 200);
        }

        // Stop observing once animated (we only want it once)
        skillObserver.unobserve(item);
      }
    });
  },
  { threshold: 0.3 }   // fire when 30% of element is visible
);

skillItems.forEach(item => skillObserver.observe(item));


// ============================================================
// 4. SECTION FADE-IN — generic fade-up on scroll
// ============================================================

// These classes will get a fade-up animation when visible
const fadeTargets = document.querySelectorAll(
  '.about-left, .about-right, .interest-card, .contact-form-wrap, .contact-info'
);

// Add the CSS we need dynamically so JS controls it
fadeTargets.forEach(el => {
  el.style.opacity    = '0';
  el.style.transform  = 'translateY(30px)';
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
});

const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Stagger the delay slightly for each card
        const delay = (entry.target.dataset.delay || 0) + 'ms';
        entry.target.style.transitionDelay = delay;

        entry.target.style.opacity   = '1';
        entry.target.style.transform = 'translateY(0)';
        fadeObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

// Add staggered delays to interest cards
document.querySelectorAll('.interest-card').forEach((card, i) => {
  card.dataset.delay = i * 80;   // 0ms, 80ms, 160ms, 240ms
});

fadeTargets.forEach(el => fadeObserver.observe(el));


// ============================================================
// 5. SEND BUTTON — simple feedback on click
// ============================================================

const sendBtn = document.getElementById('sendBtn');

sendBtn.addEventListener('click', () => {
  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  // Basic check: are all fields filled?
  if (!name || !email || !message) {
    // Shake button to show error
    sendBtn.style.background = '#cc2200';
    sendBtn.textContent = 'Fill all fields!';
    setTimeout(() => {
      sendBtn.style.background = '';
      sendBtn.textContent = 'Send Message';
    }, 2000);
    return;
  }

  // Success state
  sendBtn.textContent = 'Sent! ✓';
  sendBtn.style.background = '#1a8c4e';
  sendBtn.disabled = true;

  // Reset after 3 seconds
  setTimeout(() => {
    sendBtn.textContent = 'Send Message';
    sendBtn.style.background = '';
    sendBtn.disabled = false;
    document.getElementById('name').value    = '';
    document.getElementById('email').value   = '';
    document.getElementById('message').value = '';
  }, 3000);
});


// ============================================================
// 6. SMOOTH SCROLL — offset for fixed navbar height
// ============================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;

    // Get navbar height so we don't hide content behind it
    const navHeight = document.getElementById('navbar').offsetHeight;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;

    window.scrollTo({
      top: targetTop,
      behavior: 'smooth'
    });
  });
});


// ============================================================
// 7. PHOTO PLACEHOLDER LOGIC
//    If a real image loads, hide the placeholder automatically.
//    If the image fails (empty src), show the placeholder.
// ============================================================

document.querySelectorAll('img.hero-photo, img.about-photo, img.interest-photo').forEach(img => {
  const frame       = img.parentElement;
  const placeholder = frame.querySelector('.photo-placeholder');

  if (!placeholder) return;

  if (!img.src || img.src === window.location.href) {
    // No src set — show placeholder, hide img tag
    img.style.display    = 'none';
    placeholder.style.display = 'flex';
  } else {
    // Src is set — hide placeholder when image loads
    img.addEventListener('load', () => {
      placeholder.style.display = 'none';
      img.style.display         = 'block';
    });

    // Show placeholder if image fails to load
    img.addEventListener('error', () => {
      img.style.display         = 'none';
      placeholder.style.display = 'flex';
    });
  }
});
