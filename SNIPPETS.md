<!--
    PORTFOLIO WEBSITE - CODE SNIPPETS & TIPS
    Koleksi kode-kode berguna yang bisa ditambahkan
-->

# 💻 Code Snippets & Useful Additions

Koleksi code snippets yang bisa Anda copy-paste untuk enhancement website.

---

## 🌙 1. Dark Mode Toggle

### HTML (tambahkan di navbar):

```html
<button class="theme-toggle" id="themeToggle">
  <i class="fas fa-moon"></i>
</button>
```

### CSS (tambahkan di styles.css):

```css
/* Dark Mode Styles */
body.dark-mode {
  --primary: #7b2cbf;
  --secondary: #e91e63;
  --dark: #f8f9fa;
  --light: #1a1a1a;
  --text: #f8f9fa;
}

body.dark-mode .navbar {
  background: #1a1a1a;
  color: #f8f9fa;
}

body.dark-mode .nav-link {
  color: #f8f9fa;
}

body.dark-mode .skill-card,
body.dark-mode .project-card {
  background: #2a2a2a;
  color: #f8f9fa;
}

.theme-toggle {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: var(--primary);
  transition: color 0.3s ease;
}

.theme-toggle:hover {
  color: var(--secondary);
}
```

### JavaScript (tambahkan di script.js):

```javascript
// Dark Mode Toggle
const themeToggle = document.getElementById("themeToggle");
const htmlElement = document.documentElement;

// Check for saved theme preference
const savedTheme = localStorage.getItem("theme") || "light";
if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
}

themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

  // Save preference
  const currentTheme = document.body.classList.contains("dark-mode")
    ? "dark"
    : "light";
  localStorage.setItem("theme", currentTheme);

  // Change icon
  themeToggle.innerHTML =
    currentTheme === "dark"
      ? '<i class="fas fa-sun"></i>'
      : '<i class="fas fa-moon"></i>';
});
```

---

## 📞 2. Live Chat Widget (Tawk.to)

### HTML (tambahkan di akhir `</body>`):

```html
<!--Start of Tawk.to Script-->
<script type="text/javascript">
  var Tawk_API = Tawk_API || {},
    Tawk_LoadStart = new Date();
  (function () {
    var s1 = document.createElement("script"),
      s0 = document.getElementsByTagName("script")[0];
    s1.async = true;
    s1.src = "https://embed.tawk.to/YOUR_PROPERTY_ID/YOUR_WIDGET_ID";
    s1.charset = "UTF-8";
    s1.setAttribute("crossorigin", "*");
    s0.parentNode.insertBefore(s1, s0);
  })();
</script>
<!--End of Tawk.to Script-->
```

_Daftar di: https://www.tawk.to dan dapatkan Property ID_

---

## 🔔 3. Toast Notification dengan Sound

### HTML:

```html
<!-- Audio untuk notification sound -->
<audio
  id="notificationSound"
  src="https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3"></audio>
```

### JavaScript (ganti function showNotification):

```javascript
function showNotification(message, type = "info") {
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.textContent = message;

  const bgColor = {
    success: "#4CAF50",
    error: "#f44336",
    info: "#2196F3",
    warning: "#FF9800",
  };

  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${bgColor[type] || bgColor["info"]};
        color: white;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease;
        font-weight: 500;
        max-width: 300px;
    `;

  document.body.appendChild(notification);

  // Play sound untuk success
  if (type === "success") {
    document.getElementById("notificationSound").play();
  }

  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease";
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 5000);
}
```

---

## 📊 4. Scroll Progress Bar

### HTML (tambahkan di atas navbar atau sebagai child):

```html
<div class="scroll-progress-bar"></div>
```

### CSS:

```css
.scroll-progress-bar {
  position: fixed;
  top: 0;
  left: 0;
  height: 4px;
  background: linear-gradient(90deg, var(--primary), var(--secondary));
  width: 0%;
  z-index: 999;
  transition: width 0.1s ease;
}
```

### JavaScript (tambahkan di script.js):

```javascript
// Scroll Progress Bar
const scrollProgressBar = document.querySelector(".scroll-progress-bar");

window.addEventListener("scroll", function () {
  const scrollPercentage =
    (window.scrollY /
      (document.documentElement.scrollHeight - window.innerHeight)) *
    100;
  scrollProgressBar.style.width = scrollPercentage + "%";
});
```

---

## 🎯 5. Floating Back-to-Top Button

### HTML (tambahkan di akhir body, sebelum script):

```html
<button class="back-to-top" id="backToTop">
  <i class="fas fa-arrow-up"></i>
</button>
```

### CSS:

```css
.back-to-top {
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 50px;
  height: 50px;
  background: var(--primary);
  color: white;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.2rem;
  display: none;
  align-items: center;
  justify-content: center;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  z-index: 999;
  transition: all 0.3s ease;
}

.back-to-top:hover {
  background: var(--secondary);
  transform: translateY(-5px);
}

.back-to-top.show {
  display: flex;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
```

### JavaScript:

```javascript
// Back to Top Button
const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    backToTopBtn.classList.add("show");
  } else {
    backToTopBtn.classList.remove("show");
  }
});

backToTopBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
```

---

## 🖼️ 6. Modal/Lightbox untuk Images

### HTML (tambahkan di project card):

```html
<img
  src="image.jpg"
  alt="Project"
  class="project-image-clickable"
  data-modal="modal-1" />

<!-- Modal -->
<div id="modal-1" class="modal">
  <div class="modal-content">
    <span class="close">&times;</span>
    <img src="image.jpg" alt="Project" />
  </div>
</div>
```

### CSS:

```css
.modal {
  display: none;
  position: fixed;
  z-index: 1;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.9);
}

.modal-content {
  margin: 5% auto;
  max-width: 800px;
  position: relative;
}

.modal-content img {
  width: 100%;
  border-radius: 10px;
}

.close {
  position: absolute;
  right: 20px;
  top: 10px;
  color: white;
  font-size: 2rem;
  cursor: pointer;
}

.close:hover {
  color: var(--secondary);
}
```

### JavaScript:

```javascript
// Modal/Lightbox
document.querySelectorAll(".project-image-clickable").forEach((img) => {
  img.addEventListener("click", function () {
    const modalId = this.getAttribute("data-modal");
    document.getElementById(modalId).style.display = "block";
  });
});

document.querySelectorAll(".close").forEach((closeBtn) => {
  closeBtn.addEventListener("click", function () {
    this.closest(".modal").style.display = "none";
  });
});

window.addEventListener("click", function (event) {
  if (event.target.classList.contains("modal")) {
    event.target.style.display = "none";
  }
});
```

---

## 📝 7. Copy Email to Clipboard

### HTML (modifikasi contact email):

```html
<div class="contact-item">
  <i class="fas fa-envelope"></i>
  <div>
    <h4>Email</h4>
    <p>
      <span class="copy-email" data-email="email@example.com">
        email@example.com
        <i class="fas fa-copy" style="margin-left: 10px; cursor: pointer;"></i>
      </span>
    </p>
  </div>
</div>
```

### JavaScript:

```javascript
// Copy Email
document.querySelectorAll(".copy-email").forEach((el) => {
  el.addEventListener("click", function () {
    const email = this.getAttribute("data-email");
    navigator.clipboard.writeText(email).then(() => {
      showNotification("Email copied to clipboard!", "success");
    });
  });
});
```

---

## ⏱️ 8. Auto-Typing Effect (Hero Title)

### HTML (modify hero h1):

```html
<h1>Hai, Saya <span class="highlight" id="typewriter">Web Developer</span></h1>
```

### CSS:

```css
.typewriter {
  overflow: hidden;
  border-right: 3px solid white;
  white-space: nowrap;
  animation: typewriter 3s steps(20, end) forwards, blink 0.7s infinite 3s;
}

@keyframes typewriter {
  from {
    width: 0;
  }
  to {
    width: 100%;
  }
}

@keyframes blink {
  0%,
  49% {
    border-right-color: white;
  }
  50%,
  100% {
    border-right-color: transparent;
  }
}
```

### JavaScript:

```javascript
// Typewriter Effect
const typewriterEl = document.getElementById("typewriter");
const textArray = [
  "Web Developer",
  "UI/UX Designer",
  "Full Stack Developer",
  "Problem Solver",
];
let textIndex = 0;

function typewriterEffect() {
  if (textIndex < textArray.length) {
    typewriterEl.textContent = textArray[textIndex];
    typewriterEl.style.animation = "none";
    setTimeout(() => {
      typewriterEl.style.animation =
        "typewriter 2s steps(20, end) forwards, blink 0.7s infinite 2s";
      textIndex++;
      setTimeout(typewriterEffect, 5000); // Ganti text setiap 5 detik
    }, 100);
  }
}

typewriterEffect();
```

---

## 📊 9. Experience Timeline

### HTML:

```html
<section id="timeline" class="timeline">
  <div class="container">
    <h2 class="section-title">Pengalaman Kerja</h2>
    <div class="timeline-content">
      <div class="timeline-item">
        <div class="timeline-marker"></div>
        <div class="timeline-content-item">
          <h3>Senior Developer</h3>
          <p class="timeline-date">2023 - Present</p>
          <p>Deskripsi pekerjaan Anda...</p>
        </div>
      </div>
      <div class="timeline-item">
        <div class="timeline-marker"></div>
        <div class="timeline-content-item">
          <h3>Junior Developer</h3>
          <p class="timeline-date">2021 - 2023</p>
          <p>Deskripsi pekerjaan Anda...</p>
        </div>
      </div>
    </div>
  </div>
</section>
```

### CSS:

```css
.timeline-content {
  position: relative;
  padding: 20px 0;
}

.timeline-content::before {
  content: "";
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 2px;
  background: var(--primary);
  transform: translateX(-50%);
}

.timeline-item {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-bottom: 3rem;
  position: relative;
}

.timeline-item:nth-child(even) {
  direction: rtl;
}

.timeline-marker {
  position: absolute;
  left: 50%;
  top: 30px;
  width: 20px;
  height: 20px;
  background: white;
  border: 3px solid var(--primary);
  border-radius: 50%;
  transform: translateX(-50%);
  z-index: 1;
}

.timeline-content-item {
  background: var(--light);
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
}

.timeline-date {
  color: var(--primary);
  font-weight: 600;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
}

@media (max-width: 768px) {
  .timeline-content::before {
    left: 10px;
  }

  .timeline-item {
    grid-template-columns: 1fr;
    direction: ltr !important;
  }

  .timeline-marker {
    left: 10px;
  }
}
```

---

## 🍪 10. Cookie Consent Banner

### HTML (tambahkan sebelum `</body>`):

```html
<div id="cookieConsent" class="cookie-banner">
  <div class="cookie-content">
    <p>🍪 Kami menggunakan cookies untuk meningkatkan pengalaman Anda.</p>
    <div class="cookie-buttons">
      <button id="acceptCookies" class="btn btn-primary">Terima</button>
      <button id="rejectCookies" class="btn-secondary">Tolak</button>
    </div>
  </div>
</div>
```

### CSS:

```css
.cookie-banner {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #1a1a1a;
  color: white;
  padding: 1.5rem;
  z-index: 999;
  box-shadow: 0 -5px 15px rgba(0, 0, 0, 0.2);
  display: flex;
  justify-content: center;
  animation: slideUp 0.3s ease;
}

.cookie-content {
  max-width: 1200px;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2rem;
}

.cookie-buttons {
  display: flex;
  gap: 1rem;
}

.btn-secondary {
  padding: 10px 20px;
  background: transparent;
  color: white;
  border: 1px solid white;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-secondary:hover {
  background: white;
  color: var(--primary);
}

.cookie-banner.hidden {
  display: none;
}
```

### JavaScript:

```javascript
// Cookie Consent
const cookieBanner = document.getElementById("cookieConsent");
const acceptBtn = document.getElementById("acceptCookies");
const rejectBtn = document.getElementById("rejectCookies");

// Check if user already made choice
if (localStorage.getItem("cookieConsent")) {
  cookieBanner.classList.add("hidden");
}

acceptBtn.addEventListener("click", () => {
  localStorage.setItem("cookieConsent", "accepted");
  cookieBanner.classList.add("hidden");
  showNotification("Terima kasih! Preferences Anda telah disimpan.", "success");
});

rejectBtn.addEventListener("click", () => {
  localStorage.setItem("cookieConsent", "rejected");
  cookieBanner.classList.add("hidden");
});
```

---

## 🚀 Bonus: Google Analytics Integration

### HTML (tambahkan di `<head>`):

```html
<!-- Google Analytics -->
<script
  async
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    dataLayer.push(arguments);
  }
  gtag("js", new Date());

  gtag("config", "GA_MEASUREMENT_ID");
</script>
```

_Ganti `GA_MEASUREMENT_ID` dengan measurement ID Anda dari Google Analytics_

---

## 🎓 Tips Menggunakan Snippets Ini

1. **Copy-Paste dengan Hati-Hati**: Pastikan indentation dan struktur tetap benar
2. **Test Setelah Menambah**: Buka browser dan cek tidak ada error
3. **Customize Sesuai Kebutuhan**: Ubah warna, teks, dan fungsionalitas
4. **Console Check**: Buka DevTools (F12) untuk lihat error messages
5. **Mobile Test**: Selalu test di mobile setelah menambah fitur baru

---

**Happy Coding! 🎉**

_Masih belum puas? Buka MDN Web Docs (https://developer.mozilla.org/) untuk unlimited resources!_
