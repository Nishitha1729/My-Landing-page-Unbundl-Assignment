// Mobile Menu Toggle
const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector(".nav-menu");

menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("open");
  navMenu.classList.toggle("show");
});

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll(".nav-menu a");
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menuBtn.classList.remove("open");
    navMenu.classList.remove("show");
  });
});

// Close mobile menu when clicking outside
document.addEventListener("click", (e) => {
  if (!menuBtn.contains(e.target) && !navMenu.contains(e.target)) {
    menuBtn.classList.remove("open");
    navMenu.classList.remove("show");
  }
});

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  });
});

// Back to Top Button
const backToTopBtn = document.querySelector(".back-to-top");

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    backToTopBtn.classList.add("show");
  } else {
    backToTopBtn.classList.remove("show");
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// Add active class to navigation on scroll
const sections = document.querySelectorAll("section[id]");

function highlightNavigation() {
  const scrollPosition = window.pageYOffset;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");

    if (
      scrollPosition >= sectionTop &&
      scrollPosition < sectionTop + sectionHeight
    ) {
      document.querySelectorAll(".nav-menu a").forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active");
        }
      });
    }
  });
}

window.addEventListener("scroll", highlightNavigation);

// Animate elements on scroll (fade in effect)
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe all cards and sections
document
  .querySelectorAll(".feature-card, .testimonial-card, .pricing-card")
  .forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(card);
  });

// Button click handlers (placeholder - replace with actual functionality)
document.querySelectorAll(".btn").forEach((button) => {
  button.addEventListener("click", (e) => {
    // Prevent default only if it's not a link
    if (!button.closest("a")) {
      e.preventDefault();
      console.log("Button clicked:", button.textContent);
      // Add your button functionality here
      // For example: show a modal, navigate to a page, submit a form, etc.
    }
  });
});

// Form validation (if you add a contact form)
// Example function - uncomment and modify as needed
/*
function validateForm(form) {
    const email = form.querySelector('input[type="email"]');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(email.value)) {
        alert('Please enter a valid email address');
        return false;
    }
    
    return true;
}
*/

// Add loading state to buttons
function addLoadingState(button) {
  const originalText = button.textContent;
  button.textContent = "Loading...";
  button.disabled = true;

  // Simulate async operation - replace with actual API call
  setTimeout(() => {
    button.textContent = originalText;
    button.disabled = false;
  }, 2000);
}

// Responsive navigation - add shadow on scroll
const header = document.querySelector(".header");
let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 50) {
    header.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
  } else {
    header.style.boxShadow = "none";
  }

  lastScroll = currentScroll;
});

// Preload images (optional - improve performance)
function preloadImages() {
  const images = document.querySelectorAll("img[data-src]");

  images.forEach((img) => {
    const src = img.getAttribute("data-src");
    if (src) {
      const newImg = new Image();
      newImg.src = src;
      newImg.onload = () => {
        img.src = src;
        img.removeAttribute("data-src");
      };
    }
  });
}

// Call preloadImages when DOM is fully loaded
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", preloadImages);
} else {
  preloadImages();
}

// Log page load time (for performance monitoring)
window.addEventListener("load", () => {
  const loadTime =
    performance.timing.domContentLoadedEventEnd -
    performance.timing.navigationStart;
  console.log(`Page loaded in ${loadTime}ms`);
});

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".appointment-form");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // prevent actual submit for demonstration

    const formData = new FormData(form);
    const data = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      captcha: formData.get("captcha"),
      agree: formData.get("agree") === "on",
    };

    console.log("Form Data:", data);
    alert("Thank you! Your request has been submitted.");

    // TODO: send data to server (via fetch / AJAX) or proceed as needed.
  });
});

// (Optional) — No special JS needed for static layout.
// But you can add simple behavior, e.g. smooth scroll when CTA clicked.

document.addEventListener("DOMContentLoaded", () => {
  const cta = document.querySelector(".main-cta");
  if (cta) {
    cta.addEventListener("click", (e) => {
      e.preventDefault();
      const formSection = document.getElementById("booking-form");
      if (formSection) {
        formSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".consult-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault(); // prevent default for demo
    const name = form.name.value;
    const phone = form.phone.value;
    const agree = form.agree.checked;
    if (!agree) {
      alert("Please agree to the terms.");
      return;
    }
    console.log("Booking Request:", { name, phone });
    alert("Thank you! Your consultation request has been submitted.");
    form.reset();
  });

  const buyBtn = document.querySelector(".buy-now-btn");
  buyBtn.addEventListener("click", () => {
    alert("Thank you for choosing the plan! Redirecting to payment (demo).");
    // You can integrate real payment / redirect logic here.
  });
});
