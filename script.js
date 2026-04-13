// ======== NAVBAR SCROLL & MOBILE MENU ========
const navbar = document.getElementById("navbar");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const scrollBtn = document.getElementById("scrollToTop");

window.addEventListener("scroll", () => {
  // Navbar background
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // Scroll to top button visibility
  if (window.scrollY > 500) {
    scrollBtn.classList.add("show");
  } else {
    scrollBtn.classList.remove("show");
  }
});

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  const icon = menuToggle.querySelector("i");
  if (navLinks.classList.contains("active")) {
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-times");
  } else {
    icon.classList.remove("fa-times");
    icon.classList.add("fa-bars");
  }
});

// Close mobile menu when clicking a link
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    const icon = menuToggle.querySelector("i");
    icon.classList.remove("fa-times");
    icon.classList.add("fa-bars");
  });
});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ======== TYPING EFFECT ========
const typingTextElement = document.querySelector(".typing-text");
const words = [
  "Computer Skills",
  "Programming",
  "Advanced Excel",
  "Tally Prime",
];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

// Create typing cursor element dynamically
const cursor = document.createElement("span");
cursor.classList.add("typing-cursor");
typingTextElement.parentNode.insertBefore(
  cursor,
  typingTextElement.nextSibling,
);

function typeEffect() {
  const currentWord = words[wordIndex];

  if (isDeleting) {
    typingTextElement.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingTextElement.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }

  let typeSpeed = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === currentWord.length) {
    // Pause at end of word
    isDeleting = true;
    typeSpeed = 2000;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    typeSpeed = 500; // Pause before new word
  }

  setTimeout(typeEffect, typeSpeed);
}
// Start typing effect
setTimeout(typeEffect, 1000);

// ======== INTERSECTION OBSERVER FOR ANIMATIONS ========
const observerOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -50px 0px",
};

const fadeObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show-el");
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll(".hidden-el").forEach((el) => {
  fadeObserver.observe(el);
});

// ======== STATS COUNTER ANIMATION ========
const counters = document.querySelectorAll(".counter");
let hasCounted = false;

const counterObserver = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting && !hasCounted) {
      hasCounted = true;
      counters.forEach((counter) => {
        const updateCount = () => {
          const target = +counter.getAttribute("data-target");
          const count = +counter.innerText;

          // Calculate increment rate
          const inc = target / 50;

          if (count < target) {
            counter.innerText = Math.ceil(count + inc);
            setTimeout(updateCount, 40);
          } else {
            counter.innerText = target + (target > 50 ? "+" : ""); // Append '+' for big numbers
          }
        };
        updateCount();
      });
    }
  },
  { threshold: 0.5 },
);

const statsSection = document.getElementById("stats");
if (statsSection) {
  counterObserver.observe(statsSection);
}

// ======== FAQ ACCORDION ========
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");
  question.addEventListener("click", () => {
    // Close other open items
    faqItems.forEach((otherItem) => {
      if (otherItem !== item && otherItem.classList.contains("active")) {
        otherItem.classList.remove("active");
      }
    });
    // Toggle current item
    item.classList.toggle("active");
  });
});

// ======== ENROLLMENT FORM VALIDATION ========
const courseForm = document.getElementById("courseForm");
const formSuccess = document.getElementById("formSuccess");

if (courseForm) {
  courseForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Basic Client-side validation is already handled via HTML required and pattern attributes.
    // Once those pass, prevent default and show success message to simulate submission.

    const submitBtn = courseForm.querySelector(".submit-btn");
    const originalText = submitBtn.innerHTML;

    // Show loading state
    submitBtn.innerHTML =
      '<i class="fas fa-spinner fa-spin"></i> Submitting...';
    submitBtn.disabled = true;

    // Simulate API Call delay
    setTimeout(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;

      // Show Success Message
      formSuccess.style.display = "block";

      // Reset Form fields
      courseForm.reset();

      // Hide success message after 5 seconds
      setTimeout(() => {
        formSuccess.style.display = "none";
      }, 5000);
    }, 1500);
  });
}
