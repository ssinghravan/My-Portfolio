/* Typing Effect */
const roles = [
  "Frontend Developer",
  "Full-Stack Developer",
  "B.Tech Student"
];

let typeIndex = 0;
let charIndex = 0;

function typingEffect() {
  const typing = document.getElementById("typing");
  if (!typing) return;

  if (charIndex < roles[typeIndex].length) {
    typing.textContent = roles[typeIndex].substring(0, charIndex + 1);
    charIndex++;
  } else {
    setTimeout(() => {
      charIndex = 0;
      typeIndex = (typeIndex + 1) % roles.length;
    }, 1000);
  }

  setTimeout(typingEffect, 120);
}
typingEffect();

/* Scroll Fade Animation */
const fadeElems = document.querySelectorAll(".fade");

function revealOnScroll() {
  fadeElems.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 120) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }
  });
}
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

/* Cursor Glow */
const glow = document.querySelector(".cursor-glow");
document.addEventListener("mousemove", (e) => {
  if (!glow) return;
  glow.style.left = e.clientX - 90 + "px";
  glow.style.top = e.clientY - 90 + "px";
});

/* Theme Switcher: Black 🌑 ↔ Neon Green 🟢 */
/* Theme Switcher: Black 🌑 ↔ Neon Green 🟢 */
const themeBtn = document.getElementById("theme-toggle");
let isGreen = false;

function applyTheme() {
  if (isGreen) {
    document.body.classList.remove("theme-black");
    document.body.classList.add("theme-green");
    themeBtn.textContent = "🟢";
  } else {
    document.body.classList.remove("theme-green");
    document.body.classList.add("theme-black");
    themeBtn.textContent = "🌑";
  }
}

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    isGreen = !isGreen;
    applyTheme();
  });
}

applyTheme();


/* Ripple Effect */
document.querySelectorAll(".ripple").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    const rect = this.getBoundingClientRect();
    const ripple = document.createElement("span");
    ripple.classList.add("ripple-effect");
    ripple.style.left = e.clientX - rect.left + "px";
    ripple.style.top = e.clientY - rect.top + "px";
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

/* 3D Tilt Effect */
const tiltCards = document.querySelectorAll(".tilt-card");

tiltCards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x - rect.width / 2) / rect.width) * 14;
    const rotateX = -((y - rect.height / 2) / rect.height) * 14;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0deg) rotateY(0deg)";
  });
});

/* Animated Counters */
let countersStarted = false;
const counters = document.querySelectorAll(".counter-number");
const aboutBox = document.getElementById("about-box");

function startCounters() {
  if (countersStarted || counters.length === 0 || !aboutBox) return;
  countersStarted = true;

  counters.forEach((counter) => {
    const target = parseInt(counter.dataset.target, 10) || 0;
    let current = 0;
    const duration = 1500;
    const startTime = performance.now();

    function updateCounter(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      current = Math.floor(progress * target);
      counter.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target;
      }
    }

    requestAnimationFrame(updateCounter);
  });
}

function checkCounters() {
  if (!aboutBox) return;
  const rect = aboutBox.getBoundingClientRect();
  if (rect.top < window.innerHeight - 120) {
    startCounters();
  }
}

window.addEventListener("scroll", checkCounters);
checkCounters();

/* Contact Form Submit */
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
    contactForm.reset();
  });
}
