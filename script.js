/* ============================================================
   AFRISYNERGY TECHNOLOGY — script.js
   ============================================================ */

/* ─── NAV: SHRINK ON SCROLL ─── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* ─── MOBILE HAMBURGER MENU ─── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

function closeMobile() {
  mobileMenu.classList.remove('open');
}

/* ─── SCROLL REVEAL ANIMATION ─── */
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.1 });

reveals.forEach(el => revealObserver.observe(el));

/* ─── INDUSTRY TABS ─── */
const industryItems   = document.querySelectorAll('.industry-item');
const industryDetails = document.querySelectorAll('.industry-detail');

industryItems.forEach(item => {
  item.addEventListener('click', () => {
    // Remove active from all
    industryItems.forEach(i => i.classList.remove('active'));
    industryDetails.forEach(d => d.classList.remove('active'));

    // Activate clicked item
    item.classList.add('active');
    const target = item.dataset.target;
    const detail = document.getElementById('detail-' + target);
    if (detail) detail.classList.add('active');
  });
});

// CONTACT FORM — opens the visitor's email application
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const formData = new FormData(contactForm);

    const firstName = formData.get("firstName");
    const lastName = formData.get("lastName");
    const email = formData.get("email");
    const phone = formData.get("phone") || "Not provided";
    const organisation = formData.get("organisation") || "Not provided";
    const service = formData.get("service") || "Not specified";
    const message = formData.get("message");

    const subject = encodeURIComponent(
      `Website Enquiry - ${firstName} ${lastName}`
    );

    const body = encodeURIComponent(
      `New enquiry from the Afrisynergy Technology website\n\n` +
      `Name: ${firstName} ${lastName}\n` +
      `Email: ${email}\n` +
      `Phone: ${phone}\n` +
      `Organisation: ${organisation}\n` +
      `Service of Interest: ${service}\n\n` +
      `Message:\n${message}`
    );

    window.location.href =
      `mailto:afrisynergy1@gmail.com?subject=${subject}&body=${body}`;
  });
}

/* ─── ANIMATED STAT COUNTERS ─── */
function animateCounter(el, target, suffix = '') {
  let current  = 0;
  const step   = target / 60;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target + suffix;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current) + suffix;
    }
  }, 16);
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-num');
      if (nums[0]) animateCounter(nums[0], 12, '+');
      if (nums[1]) animateCounter(nums[1],  8, '+');
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statObserver.observe(heroStats);
