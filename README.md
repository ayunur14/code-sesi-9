# 🎨 Tutorial Website Portofolio Pribadi - Modern & Responsif

Selamat datang! Tutorial ini akan mengajarkan Anda cara membuat website portofolio pribadi yang modern, indah, dan fully responsive.

## 📋 Daftar Isi

1. [Overview Project](#overview-project)
2. [File Structure](#file-structure)
3. [Penjelasan HTML](#penjelasan-html)
4. [Penjelasan CSS](#penjelasan-css)
5. [Penjelasan JavaScript](#penjelasan-javascript)
6. [Cara Menggunakan](#cara-menggunakan)
7. [Tips Kustomisasi](#tips-kustomisasi)
8. [Best Practices](#best-practices)

---

## 🎯 Overview Project

Website ini dibuat menggunakan:

- **HTML5** untuk struktur
- **CSS3** untuk styling modern dengan responsif
- **JavaScript** untuk interaktivitas
- **Font Awesome Icons** untuk ikon menarik

### Fitur Utama:

✅ Navbar yang sticky dan responsive  
✅ Hero section yang menarik dengan gradien  
✅ Section about dengan statistics  
✅ **Skills showcase dengan 3D rotasi interaktif** ✨  
✅ Project portfolio dengan cards  
✅ Contact form dengan validasi  
✅ Mobile menu hamburger  
✅ Smooth scroll navigation  
✅ Animasi scroll  
✅ Social media links  
✅ **CSS 3D Transforms & JavaScript interactivity**

---

## 📁 File Structure

```
portfolio/
├── index.html      # File HTML utama
├── styles.css      # File CSS untuk styling
├── script.js       # File JavaScript untuk interaktivitas
└── README.md       # File dokumentasi (file ini)
```

---

## 📝 Penjelasan HTML

### 1. **Head Section**

```html
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
```

- `charset="UTF-8"`: Mendukung karakter Unicode
- `viewport`: Membuat website responsive di semua device

### 2. **Navbar**

```html
<nav class="navbar">
  <div class="logo">
    <a href="#home">Nama Saya</a>
  </div>
  <button class="menu-toggle"><!-- hamburger menu --></button>
  <ul class="nav-menu">
    <li><a href="#home">Beranda</a></li>
    <li><a href="#about">Tentang</a></li>
    <!-- ... -->
  </ul>
</nav>
```

**Penjelasan:**

- Logo di sebelah kiri sebagai brand
- Menu navigasi dengan anchor links (#home, #about, dll)
- Menu toggle untuk mobile

### 3. **Hero Section**

```html
<section id="home" class="hero">
  <div class="hero-content">
    <h1>Hai, Saya <span class="highlight">Web Developer</span></h1>
    <p>Saya membuat website yang indah dan fungsional</p>
    <a href="#projects" class="btn btn-primary">Lihat Proyek Saya</a>
  </div>
  <div class="hero-image">
    <div class="profile-circle"><!-- Icon profil --></div>
  </div>
</section>
```

**Elemen:**

- Heading h1 dengan destingsi visual (highlight)
- Call to action button
- Animasi float pada circle profile

### 4. **About Section**

```html
<section id="about" class="about">
  <h2 class="section-title">Tentang Saya</h2>
  <div class="about-content">
    <!-- Text content -->
    <!-- Statistics cards -->
  </div>
</section>
```

**Elemen:**

- Section title dengan underline
- Paragraf deskripsi
- Stats cards dengan animasi counter

### 5. **Skills Section (dengan 3D Flip Cards)** ✨

Website ini mempunyai fitur bonus: **3D Skill Cards dengan rotasi interaktif!**

```html
<section id="skills" class="skills">
  <h2 class="section-title">Keahlian Saya</h2>
  <!-- Wrapper dengan perspective 3D -->
  <div class="skills-grid">
    <!-- Setiap skill card memiliki struktur 3D -->
    <div class="skill-card-wrapper">
      <div class="skill-card" data-skill="HTML & CSS">
        <!-- Inner container untuk 3D transform -->
        <div class="skill-card-inner">
          <!-- Front side -->
          <div class="skill-card-front">
            <div class="skill-icon">
              <i class="fab fa-html5"></i>
            </div>
            <h3>HTML & CSS</h3>
            <p class="skill-level">⭐⭐⭐⭐⭐</p>
          </div>
          <!-- Back side dengan gradien -->
          <div class="skill-card-back">
            <p>
              Membuat struktur dan styling website yang responsive dan modern...
            </p>
          </div>
        </div>
      </div>
    </div>
    <!-- 5 skill cards lainnya dengan struktur sama -->
  </div>
</section>
```

**Fitur 3D Interaktif:**

- 🎬 **Hover Effect**: Kartu flip otomatis saat di-hover
- 🖱️ **Mouse Tilt**: Efek 3D tilt mengikuti gerakan mouse
- 🖱️ **Click Toggle**: Klik untuk lock/unlock rotasi
- ✨ **Auto Animation**: Saat halaman load, kartu auto-flip sebagai intro
- 📱 **Fully Responsive**: Bekerja sempurna di mobile, tablet, dan desktop

**Struktur HTML untuk 3D:**

1. `skill-card-wrapper`: Memberikan `perspective` untuk 3D space
2. `skill-card`: Container untuk state (class `.rotated` untuk toggle)
3. `skill-card-inner`: Melakukan transform 3D (rotateY)
4. `skill-card-front`: Sisi depan (background white)
5. `skill-card-back`: Sisi belakang (background gradient)

**Pelajaran untuk Mahasiswa:**

- CSS 3D Transforms (`rotateX`, `rotateY`, `perspective`)
- `transform-style: preserve-3d` untuk 3D space
- `backface-visibility: hidden` untuk hide sisi belakang
- JavaScript mouse events untuk interaktivity
- Event handling (mousemove, mouseleave, click)

### 6. **Projects Section**

```html
<section id="projects" class="projects">
  <div class="project-card">
    <div class="project-image">
      <div class="image-placeholder"><!-- Icon --></div>
    </div>
    <div class="project-info">
      <h3>Judul Project</h3>
      <p>Deskripsi...</p>
      <div class="project-tags">
        <span class="tag">React</span>
        <!-- ... -->
      </div>
    </div>
  </div>
</section>
```

**Fitur Interaktif:**

1. **Drag-to-Rotate 360°**: Drag mouse ke kiri/kanan untuk rotasi viewer
2. **Zoom In/Out**: Scroll mouse wheel atau klik tombol zoom
3. **Auto-Rotate**: Klik button untuk continuous spinning
4. **VR Mode**: Support Gyroscope untuk mobile VR experience
5. **Angle Indicator**: Menampilkan rotation angle real-time (0°-360°)

**Teknologi:**

- **CSS 3D Transforms**: `rotateY()`, `perspective`, `preserve-3d`, `backface-visibility`
- **JavaScript Events**: Mouse drag, wheel zoom, touch support, gyroscope API
- **Mobile Support**: Touch events + DeviceOrientationEvent untuk VR mode

**Pelajaran untuk Mahasiswa:**

- Cara membuat 360° viewer dengan multiple angle-frames
- Mouse tracking untuk drag-to-rotate calculation
- CSS 3D perspective hierarchy dan transform-style
- Event handling dengan multiple interaction modes
- Touch & Gyroscope API untuk mobile VR
- Performance optimization untuk smooth animation

### 7. **Contact Section**

```html
<section id="contact" class="contact">
  <div class="contact-info">
    <!-- Contact items dengan icons -->
  </div>
  <form class="contact-form">
    <input type="text" placeholder="Nama Anda" required />
    <input type="email" placeholder="Email Anda" required />
    <textarea placeholder="Pesan Anda"></textarea>
    <button type="submit" class="btn btn-primary">Kirim Pesan</button>
  </form>
</section>
```

**Elemen:**

- Contact information cards
- Form dengan validasi
- Social media links

---

## 🎨 Penjelasan CSS

### 1. **CSS Variables (Root)**

```css
:root {
  --primary: #5f27cd; /* Warna utama - Purple */
  --secondary: #00d2d3; /* Warna sekunder - Cyan */
  --dark: #1a1a1a; /* Warna gelap */
  --light: #f8f9fa; /* Warna terang */
  --text: #333; /* Warna teks */
  --shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}
```

**Keuntungan:**

- Mudah untuk mengubah tema warna
- Konsistensi warna di seluruh website
- Maintenance lebih mudah

### 2. **Navbar Styling**

```css
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-link::after {
  content: "";
  width: 0;
  height: 2px;
  background: var(--primary);
  transition: width 0.3s ease;
}

.nav-link:hover::after {
  width: 100%;
}
```

**Fitur:**

- `sticky`: Navbar tetap di atas saat scroll
- `::after` pseudo-element: Garis bawah animasi on hover
- `transition`: Animasi smooth

### 3. **Hero Section Gradient**

```css
.hero {
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
  overflow: hidden;
}

.profile-circle {
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}
```

**Efek:**

- Gradien diagonal dari purple ke cyan
- Animasi floating pada profile circle
- Durasi 3 detik dengan timing function ease-in-out

### 4. **CSS 3D Transforms untuk Skills (BONUS!)** ✨

Website ini menggunakan **advanced CSS 3D Transforms** untuk membuat skill cards yang interaktif!

```css
/* Memberikan perspektif 3D */
.skills-grid {
  perspective: 1000px;
}

/* Container dengan perspective */
.skill-card-wrapper {
  perspective: 1200px;
  height: 350px;
}

/* Inner container untuk transform 3D */
.skill-card-inner {
  transition: transform 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  transform-style: preserve-3d; /* PENTING: Aktifkan 3D */
}

/* Kedua sisi card */
.skill-card-front,
.skill-card-back {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden; /* PENTING: Hide sisi belakang */
  -webkit-backface-visibility: hidden;
}

/* Sisi belakang di-rotate 180 derajat */
.skill-card-back {
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  color: white;
  transform: rotateY(180deg);
}

/* Hover effect - flip card */
.skill-card-wrapper:hover .skill-card-inner {
  transform: rotateY(180deg);
}

/* Atau jika di-click - persistent rotation */
.skill-card.rotated .skill-card-inner {
  transform: rotateY(180deg);
}
```

**Konsep Penting:**

- **`perspective`**: Menciptakan "ruang 3D" (semakin kecil = efek lebih dalam)
- **`transform-style: preserve-3d`**: Child elements tetap dalam 3D space
- **`backface-visibility: hidden`**: Sembunyikan sisi belakang saat di-flip
- **`rotateY(180deg)`**: Rotasi 180 derajat di axis Y (flip horizontal)
- **`cubic-bezier(...)`**: Custom easing untuk animasi yang Natural

**Live Demo:**
Buka `index.html` dan hover di atas skill cards untuk lihat efek 3D flip!

### 5. **Grid Layout (Skills & Projects)**

```css
.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  perspective: 1000px; /* Tambahan untuk 3D environment */
}
```

**Penjelasan:**

- `repeat(auto-fit, minmax(300px, 1fr))`:
  - Kolom minimal 300px
  - Otomatis adjust berdasarkan screen width
  - Responsive tanpa media query

### 6. **Hover Effects**

```css
.skill-card-wrapper:hover .skill-card-inner {
  transform: rotateY(180deg); /* 3D flip */
}
```

**Efek:**

- Kartu naik 10px saat hover
- Border berubah ke warna primary
- Shadow lebih terang

### 6. **Responsive Design (Media Queries)**

```css
@media (max-width: 768px) {
  .nav-menu {
    display: none;
  }

  .nav-menu.active {
    display: flex;
    position: absolute;
  }

  .hero .container {
    grid-template-columns: 1fr;
  }
}
```

**Breakpoints:**

- Desktop: 1200px
- Tablet: 768px
- Mobile: 480px

---

## 🔧 Penjelasan JavaScript

### 1. **3D Skill Cards Rotation (BONUS!)** ✨

Fitur advanced untuk membuat skill cards flip dan tilt interaktif!

```javascript
// Mouse Move untuk Tilt Effect
skillCards.forEach((card) => {
  const wrapper = card.closest(".skill-card-wrapper");

  wrapper.addEventListener("mousemove", function (e) {
    // Hitung posisi mouse relatif card
    const rect = wrapper.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Konversi ke rotation angle
    const rotateX = (y - centerY) * 0.1;
    const rotateY = (centerX - x) * 0.1;

    // Apply 3D transform
    const inner = card.querySelector(".skill-card-inner");
    inner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  // Reset saat mouse leave
  wrapper.addEventListener("mouseleave", function () {
    const inner = card.querySelector(".skill-card-inner");
    if (card.classList.contains("rotated")) {
      inner.style.transform = "rotateY(180deg)";
    } else {
      inner.style.transform = "rotateX(0deg) rotateY(0deg)";
    }
  });

  // Click untuk toggle persistent rotation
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
```

**Konsep yang Diajarkan:**

- **`mousemove` event**: Capture gerakan mouse real-time
- **`getBoundingClientRect()`**: Dapatkan posisi elemen
- **Koordinat calculation**: Konversi mouse position ke rotation angle
- **`classList` management**: Track state rotated/non-rotated
- **`stopPropagation()`**: Cegah event bubbling

**Interactive Effects:**

1. 🖱️ Hover di kartu → Mouse tilt effect
2. 🖱️ Gerak mouse di berbagai arah → Kartu tilt mengikuti
3. Click → Toggle permanent rotasi sisi belakang
4. ✨ Auto-flip intro animation saat halaman load

### 2. **Mobile Menu Toggle**

```javascript
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {
  navMenu.classList.toggle("active");
  menuToggle.classList.toggle("active");
});
```

**Fitur:**

- Klik tombol hamburger = toggle class 'active'
- Menu muncul/hilang dengan animasi CSS
- Icon berubah menjadi X saat menu terbuka

### 3. **Smooth Scroll Navigation**

```javascript
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
});
```

**Fitur:**

- Scroll otomatis ke section saat link diklik
- Animasi smooth (bukan langsung jump)
- Bekerja untuk semua anchor links

### 4. **Contact Form Validation**

```javascript
contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const data = {
    name: this.elements[0].value,
    email: this.elements[1].value,
    message: this.elements[3].value,
  };

  if (!data.name || !data.email || !data.message) {
    showNotification("Silakan isi semua field!", "error");
    return;
  }

  if (!isValidEmail(data.email)) {
    showNotification("Email tidak valid!", "error");
    return;
  }

  showNotification("Pesan berhasil dikirim!", "success");
});
```

**Validasi:**

- Required field checking
- Email format validation (regex)
- Notification feedback ke user

### 4. **Intersection Observer (Scroll Animation)**

```javascript
const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
});

document.querySelectorAll(".skill-card").forEach((el) => {
  observer.observe(el);
});
```

**Fitur:**

- Element fade in + slide up saat masuk viewport
- Performance optimal (tidak re-render berulang)
- Natural scroll animation

### 5. **Counter Animation**

```javascript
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
```

**Fitur:**

- Angka counter animasi dari 0 ke target
- Interval 30ms untuk smooth animation
- Trigger saat about section visible

### 6. **Notification System**

```javascript
function showNotification(message, type = "info") {
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.textContent = message;

  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === "success" ? "#4CAF50" : "#f44336"};
        /* ... */
    `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
  }, 5000);
}
```

**Fitur:**

- Toast notification yang muncul di top-right
- Auto disappear setelah 5 detik
- Sliding animation
- Support success/error/info types

---

## 🚀 Cara Menggunakan

### Step 1: Setup Files

1. Buat folder baru bernama `portfolio`
2. Copy/paste 3 file ke dalam folder:
   - index.html
   - styles.css
   - script.js

### Step 2: Edit Konten

Buka `index.html` dan sesuaikan:

```html
<!-- Ubah nama -->
<div class="logo"><a href="#home">Nama Anda</a></div>

<!-- Ubah deskripsi di hero -->
<h1>Hai, Saya <span class="highlight">Profesi Anda</span></h1>

<!-- Update about section -->
<p>Cerita singkat tentang Anda...</p>

<!-- Tambah skills yang relevan -->
<div class="skill-card">
  <div class="skill-icon"><i class="fab fa-..."></i></div>
  <h3>Skill Anda</h3>
  <p>Deskripsi skill...</p>
</div>

<!-- Update contact info -->
<p><a href="mailto:email@anda.com">email@anda.com</a></p>
```

### Step 3: Update Colors (Optional)

Edit di `styles.css`:

```css
:root {
  --primary: #5f27cd; /* Ganti warna utama */
  --secondary: #00d2d3; /* Ganti warna sekunder */
}
```

**Saran warna palettes:**

- Blue: `#0066CC` dan `#00CCFF`
- Green: `#00AA00` dan `#00FF00`
- Pink: `#FF1493` dan `#FF69B4`
- Orange: `#FF6B00` dan `#FFB800`

### Step 4: Add Images

Untuk menambah gambar proyek, ganti:

```html
<!-- Dari: -->
<div class="image-placeholder">
  <i class="fas fa-image"></i>
</div>

<!-- Menjadi: -->
<img src="path/ke/gambar.jpg" alt="Project Name" />
```

### Step 5: Deploy

Pilih salah satu platform:

**Netlify (Gratis & Mudah):**

1. Drag & drop folder ke https://drop.netlify.app
2. Website langsung live dengan domain gratis

**GitHub Pages:**

1. Push ke GitHub repository
2. Enable GitHub Pages di settings
3. Website live di `username.github.io/portfolio`

**Vercel:**

1. Connect GitHub repository
2. Vercel otomatis deploy setiap push
3. Custom domain support

---

## 💡 Tips Kustomisasi

### 1. Tambah Section Baru

```html
<section id="blog" class="blog">
  <div class="container">
    <h2 class="section-title">Blog Posts</h2>
    <div class="blog-grid">
      <!-- blog cards -->
    </div>
  </div>
</section>
```

### 2. Dark Mode Toggle

```javascript
const darkModeToggle = document.getElementById("darkModeToggle");
darkModeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
});
```

CSS:

```css
body.dark-mode {
  background: #1a1a1a;
  color: white;
}
```

### 3. Tambah Lampu Loading

```html
<div class="loader"></div>
```

CSS:

```css
.loader {
  width: 50px;
  height: 50px;
  border: 5px solid #f3f3f3;
  border-top: 5px solid var(--primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
```

### 4. Custom Font

```css
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;500;700&display=swap");

body {
  font-family: "Poppins", sans-serif;
}
```

### 5. Parallax Effect (Advanced)

```javascript
window.addEventListener("scroll", function () {
  const parallax = document.querySelector(".hero-image");
  parallax.style.transform = `translateY(${window.scrollY * 0.5}px)`;
});
```

---

## ✅ Best Practices

### Performance:

- ✅ Gunakan CSS Grid/Flexbox daripada float
- ✅ Minimize CSS/JS files untuk production
- ✅ Lazy load images
- ✅ Use SVG untuk icons
- ✅ Cache dengan service workers

### SEO:

- ✅ Semantic HTML5 tags
- ✅ Meta descriptions
- ✅ Alt text untuk images
- ✅ Structured data (JSON-LD)
- ✅ Mobile-friendly design

### Accessibility:

- ✅ Proper color contrast
- ✅ ARIA labels
- ✅ Keyboard navigation
- ✅ Screen reader friendly
- ✅ Focus indicators

### Security:

- ✅ Validate form inputs
- ✅ HTTPS for production
- ✅ Content Security Policy
- ✅ Protect sensitive data
- ✅ Regular updates

---

## 🎓 Apa yang Telah Anda Pelajari?

✅ HTML5 semantic structure  
✅ Modern CSS3 (grid, flexbox, gradients, animations)  
✅ Vanilla JavaScript (DOM manipulation, events)  
✅ Responsive design (mobile-first approach)  
✅ Form validation  
✅ Animation techniques  
✅ Web performance  
✅ Best practices

---

## 📚 Referensi & Resources

- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS-Tricks](https://css-tricks.com/)
- [Font Awesome Icons](https://fontawesome.com/)
- [Google Fonts](https://fonts.google.com/)
- [Can I Use?](https://caniuse.com/)

---

## 🆘 Troubleshooting

**Q: Font Awesome icons tidak muncul?**
A: Pastikan CDN link di HTML sudah benar:

```html
<link
  rel="stylesheet"
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
```

**Q: Layout berantakan di mobile?**
A: Tambahkan viewport meta tag:

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
```

**Q: Smooth scroll tidak bekerja?**
A: Tambahkan fallback untuk browser lama:

```css
html {
  scroll-behavior: auto; /* fallback */
  scroll-behavior: smooth;
}
```

---

**Selamat! 🎉 Website portofolio Anda siap dipersonalisasi dan di-deploy!**

Untuk pertanyaan lebih lanjut atau request fitur tambahan, silakan buat modifikasi sesuai kebutuhan Anda.

---

_Tutorial ini dibuat untuk Horizon DG 2026 - Happy Coding! 💻_
