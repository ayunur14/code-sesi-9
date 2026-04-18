// =============================================
// PORTFOLIO WEBSITE - JAVASCRIPT
// =============================================

// ===== 360 VR CAMERA PROJECT VIEWER =====
document.addEventListener("DOMContentLoaded", function () {
  const projectViewers = document.querySelectorAll(".project-viewer");

  projectViewers.forEach((viewer) => {
    const viewer360 = viewer.querySelector(".viewer-360");
    const controlBtns = viewer.querySelectorAll(".control-btn");
    const rotationIndicator = viewer.querySelector(".rotation-indicator");
    let currentRotation = 0;
    let isDragging = false;
    let startX = 0;
    let autoRotateInterval = null;
    let zoomLevel = 1;
    let isVRMode = false;

    // Mouse drag to rotate 360
    viewer360.addEventListener("mousedown", function (e) {
      isDragging = true;
      startX = e.clientX;
      if (autoRotateInterval) {
        clearInterval(autoRotateInterval);
        autoRotateInterval = null;
        controlBtns[2].classList.remove("active");
      }
    });

    document.addEventListener("mousemove", function (e) {
      if (isDragging) {
        const deltaX = e.clientX - startX;
        const rotationDelta = (deltaX / viewer360.offsetWidth) * 360;
        currentRotation += rotationDelta * 0.5;
        startX = e.clientX;

        // Normalize to 0-360
        currentRotation = ((currentRotation % 360) + 360) % 360;

        viewer360.style.transform = `rotateY(${-currentRotation}deg) scale(${zoomLevel})`;
        rotationIndicator.textContent = Math.round(currentRotation) + "°";
      }
    });

    document.addEventListener("mouseup", function () {
      isDragging = false;
    });

    // Touch support for mobile drag
    viewer360.addEventListener("touchstart", function (e) {
      isDragging = true;
      startX = e.touches[0].clientX;
      if (autoRotateInterval) {
        clearInterval(autoRotateInterval);
        autoRotateInterval = null;
        controlBtns[2].classList.remove("active");
      }
    });

    viewer360.addEventListener("touchmove", function (e) {
      if (isDragging && e.touches[0]) {
        const deltaX = e.touches[0].clientX - startX;
        const rotationDelta = (deltaX / viewer360.offsetWidth) * 360;
        currentRotation += rotationDelta * 0.5;
        startX = e.touches[0].clientX;

        currentRotation = ((currentRotation % 360) + 360) % 360;
        viewer360.style.transform = `rotateY(${-currentRotation}deg) scale(${zoomLevel})`;
        rotationIndicator.textContent = Math.round(currentRotation) + "°";
      }
    });

    viewer360.addEventListener("touchend", function () {
      isDragging = false;
    });

    // Scroll wheel zoom
    viewer.addEventListener("wheel", function (e) {
      e.preventDefault();
      const wheelDelta = e.deltaY > 0 ? -0.1 : 0.1;
      zoomLevel = Math.max(1, Math.min(2.5, zoomLevel + wheelDelta));
      viewer360.style.transform = `rotateY(${-currentRotation}deg) scale(${zoomLevel})`;
    });

    // Zoom In Button
    controlBtns[0].addEventListener("click", function () {
      zoomLevel = Math.min(2.5, zoomLevel + 0.2);
      viewer360.style.transform = `rotateY(${-currentRotation}deg) scale(${zoomLevel})`;
    });

    // Zoom Out Button
    controlBtns[1].addEventListener("click", function () {
      zoomLevel = Math.max(1, zoomLevel - 0.2);
      viewer360.style.transform = `rotateY(${-currentRotation}deg) scale(${zoomLevel})`;
    });

    // Auto Rotate Button
    controlBtns[2].addEventListener("click", function () {
      if (autoRotateInterval) {
        clearInterval(autoRotateInterval);
        autoRotateInterval = null;
        controlBtns[2].classList.remove("active");
      } else {
        controlBtns[2].classList.add("active");
        autoRotateInterval = setInterval(() => {
          currentRotation += 1;
          currentRotation = ((currentRotation % 360) + 360) % 360;
          viewer360.style.transform = `rotateY(${-currentRotation}deg) scale(${zoomLevel})`;
          rotationIndicator.textContent = Math.round(currentRotation) + "°";
        }, 30);
      }
    });

    // VR Mode Button
    controlBtns[3].addEventListener("click", function () {
      isVRMode = !isVRMode;
      controlBtns[3].classList.toggle("active");
      viewer.classList.toggle("vr-active");

      if (isVRMode) {
        // Enable gyroscope if available
        if (
          typeof DeviceOrientationEvent !== "undefined" &&
          typeof DeviceOrientationEvent.requestPermission === "function"
        ) {
          DeviceOrientationEvent.requestPermission()
            .then((permissionState) => {
              if (permissionState === "granted") {
                window.addEventListener("deviceorientation", handleOrientation);
              }
            })
            .catch((error) => {
              console.log("Gyroscope permission denied");
            });
        } else if (typeof DeviceOrientationEvent !== "undefined") {
          window.addEventListener("deviceorientation", handleOrientation);
        }
      } else {
        window.removeEventListener("deviceorientation", handleOrientation);
      }

      function handleOrientation(event) {
        const gamma = event.gamma; // Rotation around Y axis
        if (gamma !== null) {
          currentRotation = (gamma + 90) % 360;
          viewer360.style.transform = `rotateY(${-currentRotation}deg) scale(${zoomLevel})`;
          rotationIndicator.textContent = Math.round(currentRotation) + "°";
        }
      }
    });
  });
});

// ===== 3D SKILL CARDS ROTATION =====
document.addEventListener("DOMContentLoaded", function () {
  const skillCards = document.querySelectorAll(".skill-card");
  const skillGrid = document.querySelector(".skills-grid");

  // Mouse move effect for 3D tilt
  skillCards.forEach((card) => {
    const wrapper = card.closest(".skill-card-wrapper");

    wrapper.addEventListener("mousemove", function (e) {
      const rect = wrapper.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) * 0.1;
      const rotateY = (centerX - x) * 0.1;

      const inner = card.querySelector(".skill-card-inner");
      inner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    wrapper.addEventListener("mouseleave", function () {
      const inner = card.querySelector(".skill-card-inner");
      // Kembali ke posisi normal atau tetap rotated jika di-click
      if (card.classList.contains("rotated")) {
        inner.style.transform = "rotateY(180deg)";
      } else {
        inner.style.transform = "rotateX(0deg) rotateY(0deg)";
      }
    });

    // Click to toggle persistent rotation state
    card.addEventListener("click", function (e) {
      e.stopPropagation();
      const inner = card.querySelector(".skill-card-inner");

      if (card.classList.contains("rotated")) {
        card.classList.remove("rotated");
        inner.style.transform = "rotateX(0deg) rotateY(0deg)";
      } else {
        card.classList.add("rotated");
        inner.style.transform = "rotateY(180deg)";
      }
    });
  });

  // Reset rotation when clicking outside
  document.addEventListener("click", function (e) {
    if (e.target.closest(".skills")) {
      return; // Click inside skills section, do nothing
    }
  });

  // Auto-rotate intro effect when skill section comes into view
  const skillsSection = document.getElementById("skills");
  if (skillsSection) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !skillsSection.dataset.animated) {
            // Trigger brief auto-rotate animation for each card
            setTimeout(() => {
              skillCards.forEach((card, index) => {
                setTimeout(() => {
                  const inner = card.querySelector(".skill-card-inner");
                  inner.style.transition =
                    "transform 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)";
                  inner.style.transform = "rotateY(180deg)";

                  setTimeout(() => {
                    inner.style.transition =
                      "transform 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)";
                    inner.style.transform = "rotateY(0deg)";
                  }, 1000);
                }, index * 150);
              });
            }, 300);
            skillsSection.dataset.animated = "true";
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(skillsSection);
  }
});

// ===== MOBILE MENU TOGGLE =====
document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  // Toggle menu
  menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("active");
    menuToggle.classList.toggle("active");
  });

  // Close menu when a link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      navMenu.classList.remove("active");
      menuToggle.classList.remove("active");
    });
  });
});

// ===== SMOOTH SCROLL NAVIGATION =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ===== CONTACT FORM HANDLING =====
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(this);
    const data = {
      name: formData.get("name") || this.elements[0].value,
      email: formData.get("email") || this.elements[1].value,
      subject: formData.get("subject") || this.elements[2].value,
      message: formData.get("message") || this.elements[3].value,
    };

    // Validate form
    if (!data.name || !data.email || !data.message) {
      showNotification("Silakan isi semua field yang diperlukan!", "error");
      return;
    }

    // Validate email
    if (!isValidEmail(data.email)) {
      showNotification("Email tidak valid!", "error");
      return;
    }

    // Simulate sending form (in production, send to server)
    console.log("Form submitted:", data);
    showNotification(
      "Pesan berhasil dikirim! Terima kasih telah menghubungi saya.",
      "success"
    );

    // Reset form
    this.reset();
  });
}

// ===== EMAIL VALIDATION =====
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = "info") {
  // Create notification element
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.textContent = message;

  // Add styles inline
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${
          type === "success"
            ? "#4CAF50"
            : type === "error"
            ? "#f44336"
            : "#2196F3"
        };
        color: white;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;

  document.body.appendChild(notification);

  // Remove after 5 seconds
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease";
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 5000);
}

// ===== ADD ANIMATIONS KEYFRAMES =====
const style = document.createElement("style");
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== SCROLL ANIMATION FOR ELEMENTS =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll(".skill-card, .project-card, .stat").forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(20px)";
  el.style.transition = "all 0.6s ease";
  observer.observe(el);
});

// ===== ACTIVE NAV LINK INDICATOR =====
window.addEventListener("scroll", function () {
  let current = "";
  const sections = document.querySelectorAll("section");

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// ===== NAVBAR BACKGROUND ON SCROLL =====
const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", function () {
  if (window.scrollY > 50) {
    navbar.style.boxShadow = "0 5px 20px rgba(0, 0, 0, 0.1)";
  } else {
    navbar.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.05)";
  }
});

// ===== COUNTER ANIMATION =====
function animateCounters() {
  const stats = document.querySelectorAll(".stat h3");

  stats.forEach((stat) => {
    const target = parseInt(stat.textContent);
    const increment = target / 50;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        stat.textContent = target + "+";
        clearInterval(timer);
      } else {
        stat.textContent = Math.floor(current) + "+";
      }
    }, 30);
  });
}

// Trigger counter animation when about section is visible
const aboutSection = document.getElementById("about");
if (aboutSection) {
  const aboutObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
          animateCounters();
          entry.target.dataset.animated = "true";
          aboutObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  aboutObserver.observe(aboutSection);
}

// ===== FORM INPUT STYLING =====
document.querySelectorAll("input, textarea").forEach((input) => {
  input.addEventListener("focus", function () {
    this.style.backgroundColor = "#f9f9f9";
  });

  input.addEventListener("blur", function () {
    this.style.backgroundColor = "white";
  });
});

// ===== PRINT/DEBUGGING INFO =====
console.log("Portfolio website loaded successfully!");
console.log("Website features:");
console.log("- Responsive mobile menu");
console.log("- Smooth scroll navigation");
console.log("- Contact form with validation");
console.log("- Scroll animations");
console.log("- Counter animations");

// ===== CUSTOM CURSOR =====
const cursor = document.getElementById("cursor");
let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

document.addEventListener("mousemove", function (e) {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function updateCursor() {
  cursorX += (mouseX - cursorX) * 0.1;
  cursorY += (mouseY - cursorY) * 0.1;

  cursor.style.left = cursorX - 10 + "px";
  cursor.style.top = cursorY - 10 + "px";

  requestAnimationFrame(updateCursor);
}

updateCursor();

// Add hover effects for interactive elements
const interactiveElements = document.querySelectorAll(
  "a, button, .btn, .skill-card, .project-card, .control-btn"
);

interactiveElements.forEach((element) => {
  element.addEventListener("mouseenter", function () {
    cursor.style.transform = "rotate(45deg) scale(1.5)";
    cursor.style.boxShadow = "0 0 20px rgba(255, 107, 157, 0.8)";
  });

  element.addEventListener("mouseleave", function () {
    cursor.style.transform = "rotate(45deg) scale(1)";
    cursor.style.boxShadow = "0 0 10px rgba(255, 107, 157, 0.5)";
  });
});
