<!--
    PORTFOLIO WEBSITE - QUICK START GUIDE
    Panduan cepat untuk memulai customisasi website Anda
-->

# 🔥 QUICK START - Checklist Kustomisasi

Ikuti checklist ini untuk membuat website portofolio Anda dalam 30 menit!

## ✅ STEP 1: Edit Informasi Dasar (5 menit)

### Di index.html:

- [ ] **Baris 8** - Ubah title di `<title>Portofolio Saya - Web Developer</title>`

  ```html
  <title>Portofolio Nama Anda - Custom Title</title>
  ```

- [ ] **Baris 61** - Ubah nama di navbar

  ```html
  <a href="#home">Nama Anda</a>
  ```

- [ ] **Baris 77-79** - Ubah headline hero section

  ```html
  <h1>
    Hai, Saya <span class="highlight">Frontend Developer / Designer / etc</span>
  </h1>
  <p>Tagline unik Anda</p>
  ```

- [ ] **Baris 88-96** - Ubah deskripsi about

  ```html
  <p>Cerita unik Anda tentang pengalaman dan skills...</p>
  <p>Tambahkan paragraf descriptive lainnya...</p>
  ```

- [ ] **Baris 102-110** - Ubah statistik
  ```html
  <div class="stat">
    <h3>XX+</h3>
    <!-- Ubah angka -->
    <p>Deskripsi stats</p>
  </div>
  ```

---

## ✅ STEP 2: Update Skills (3 menit)

### Di section #skills (Baris 126 ke bawah):

Ganti 6 skill card dengan skill Anda:

```html
<div class="skill-card">
  <div class="skill-icon">
    <i class="fab fa-ICON-NAME"></i>
    <!-- Ganti icon -->
  </div>
  <h3>Skill Name</h3>
  <p>Deskripsi singkat skill Anda</p>
</div>
```

**Font Awesome Icons yang populer:**

- `fa-html5` - HTML
- `fa-css3` - CSS
- `fa-js` - JavaScript
- `fa-react` - React
- `fa-node` - Node.js
- `fa-database` - Database
- `fa-git` - Git
- `fa-python` - Python
- `fa-java` - Java
- `fa-docker` - Docker
- `fa-linux` - Linux
- `fa-windows` - Windows

_Cari icon lain di: https://fontawesome.com/icons_

---

## ✅ STEP 3: Tambah Projects (5 menit)

### Di section #projects:

Update 3 project cards. Setiap card terdiri dari:

```html
<div class="project-card">
  <div class="project-image">
    <div class="image-placeholder">
      <i class="fas fa-image"></i>
    </div>
    <!-- ATAU jika punya gambar: -->
    <!-- <img src="path/to/image.jpg" alt="Project Name" style="width:100%; height:250px; object-fit:cover;"> -->
  </div>
  <div class="project-info">
    <h3>Project Title</h3>
    <p>Deskripsi singkat tentang apa yang project lakukan</p>
    <div class="project-tags">
      <span class="tag">Technology 1</span>
      <span class="tag">Technology 2</span>
      <span class="tag">Technology 3</span>
    </div>
    <a href="https://link-ke-project.com" target="_blank" class="project-link">
      Lihat Proyek ➔
    </a>
  </div>
</div>
```

**Tips:**

- Gunakan project yang paling impressive
- Jelaskan teknologi yang digunakan
- Sertakan link ke GitHub atau live demo

---

## ✅ STEP 4: Update Contact Info (2 menit)

### Di section #contact:

- [ ] **Email** - Baris ~240

  ```html
  <p><a href="mailto:email@anda.com">email@anda.com</a></p>
  ```

- [ ] **Telepon** - Baris ~246

  ```html
  <p><a href="tel:+628XXXXXXXXXX">+62 8XX XXXX XXXX</a></p>
  ```

- [ ] **Lokasi** - Baris ~252

  ```html
  <p>Kota, Negara</p>
  ```

- [ ] **Social Links** - Baris ~256

  ```html
  <a
    href="https://linkedin.com/in/username"
    class="social-link"
    title="LinkedIn">
    <i class="fab fa-linkedin"></i>
  </a>
  <a href="https://github.com/username" class="social-link" title="GitHub">
    <i class="fab fa-github"></i>
  </a>
  <a href="https://twitter.com/username" class="social-link" title="Twitter">
    <i class="fab fa-twitter"></i>
  </a>
  <a
    href="https://instagram.com/username"
    class="social-link"
    title="Instagram">
    <i class="fab fa-instagram"></i>
  </a>
  ```

- [ ] **Footer** - Baris ~282
  ```html
  <p>&copy; 2026 Nama Anda. Semua hak dilindungi.</p>
  ```

---

## ✅ STEP 5: Customize Colors (5 menit) - OPTIONAL

### Di styles.css - Baris 1-14:

```css
:root {
  --primary: #5f27cd; /* Warna utama */
  --secondary: #00d2d3; /* Warna aksen */
  --dark: #1a1a1a;
  --light: #f8f9fa;
  --text: #333;
  --border: #e0e0e0;
  --shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  --shadow-hover: 0 15px 40px rgba(0, 0, 0, 0.15);
}
```

**Rekomendasi Warna:**

1. **Professional Blue**

   - Primary: `#003366`
   - Secondary: `#0099CC`

2. **Vibrant Purple**

   - Primary: `#7B2CBF`
   - Secondary: `#C77DFF`

3. **Modern Green**

   - Primary: `#06A77D`
   - Secondary: `#00D9A3`

4. **Bold Orange**

   - Primary: `#FF6B35`
   - Secondary: `#FFB703`

5. **Elegant Pink**
   - Primary: `#D946EF`
   - Secondary: `#EC4899`

---

## ✅ STEP 6: Test & Preview

Buka file di browser:

1. Klik kanan di `index.html`
2. Pilih "Open with" → Browser bawaan/Chrome/Firefox
3. Atau ketik di address bar: `file:///D:/Horizon/DG%202026%20Pagi/code%20sesi%209/index.html`

**Test Checklist:**

- [ ] Navbar responsif di mobile
- [ ] Menu hamburger berfungsi
- [ ] Semua link navigation bekerja
- [ ] Form dapat diisi dan submit
- [ ] Animasi smooth scroll jalan
- [ ] Hover effects terlihat
- [ ] Mobile view bagus (buka DevTools: F12)

---

## ✅ STEP 7: Deploy ke Internet (5 menit)

### Option A: NETLIFY (Paling Mudah)

1. Buka https://drop.netlify.app
2. Drag & drop folder `code sesi 9` ke web tersebut
3. Tunggu upload selesai
4. Copy link yang diberikan
5. Website Anda sudah live! 🎉

### Option B: GITHUB PAGES

1. Buat akun GitHub (jika belum punya)
2. Buat repository baru `username.github.io`
3. Upload ketiga file (index.html, styles.css, script.js)
4. Website otomatis live di `https://username.github.io`

### Option C: VERCEL

1. Buka https://vercel.com
2. Click "Deploy" → Upload project folder
3. Connect GitHub repository
4. Vercel auto-deploy setiap update
5. Custom domain tersedia

---

## 🎨 Bonus: Advanced Customizations

### 1. Tambah Custom Font

Di `<head>` index.html, tambahkan sebelum `<link rel="stylesheet" href="styles.css">`:

```html
<link
  href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap"
  rel="stylesheet" />
```

Kemudian di styles.css, ubah body:

```css
body {
  font-family: "Poppins", sans-serif;
}
```

### 2. Tambah Favicon

Download favicon dari https://favicon.io atau buat custom.

Letakkan di folder yang sama, kemudian tambahkan di `<head>`:

```html
<link rel="icon" type="image/x-icon" href="favicon.ico" />
```

### 3. Animasi Page Load

Di script.js, tambahkan di awal:

```javascript
window.addEventListener("load", function () {
  document.body.style.opacity = "0";
  setTimeout(() => {
    document.body.style.transition = "opacity 0.5s ease";
    document.body.style.opacity = "1";
  }, 100);
});
```

### 4. WhatsApp Contact Button

Di section contact, tambahkan:

```html
<a
  href="https://wa.me/YOUR_NUMBER?text=Halo%20saya%20tertarik%20dengan%20layanan%20Anda"
  target="_blank"
  class="whatsapp-btn">
  <i class="fab fa-whatsapp"></i> Hubungi via WhatsApp
</a>
```

CSS:

```css
.whatsapp-btn {
  display: inline-block;
  background: #25d366;
  color: white;
  padding: 12px 25px;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  margin-top: 1rem;
  transition: all 0.3s ease;
}

.whatsapp-btn:hover {
  background: #20ba5a;
  transform: translateY(-2px);
}
```

---

## 🆘 Troubleshooting Cepat

| Problem                         | Solusi                                                                                                   |
| ------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Font Awesome icons tidak muncul | Pastikan CDN link di HTML sudah ada dan internet terhubung                                               |
| Layout berantakan di mobile     | Pastikan viewport meta tag ada: `<meta name="viewport" content="width=device-width, initial-scale=1.0">` |
| Form tidak berfungsi            | Periksa browser console (F12) untuk error messages                                                       |
| Warna tidak berubah             | Clear browser cache (Ctrl+Shift+Del) atau buka di incognito                                              |
| Animasi terasa lambat           | Kurangi jumlah elemen dengan animasi simultan                                                            |

---

## 📱 Responsive Testing

Gunakan DevTools untuk test responsive (F12):

1. **Mobile (375px)**: iPhone SE
2. **Tablet (768px)**: iPad
3. **Desktop (1200px)**: Standard monitor
4. **Large (1920px)**: Desktop monitor

---

## ✨ Tips Menambah Kesan Profesional

1. **Use Real Content** - Jangan gunakan placeholder dummy text panjang
2. **High Quality Pictures** - Gunakan screenshot project yang jelas
3. **Consistent Branding** - Warna, font, spacing yang konsisten
4. **Call-to-Action Jelas** - Tombol "Hubungi" harus prominent
5. **Fast Loading** - Compress images sebelum upload
6. **Mobile First** - Test di mobile dulu sebelum desktop

---

**Status: ✅ SIAP UNTUK LAUNCH!**

Kalau sudah selesai semua langkah di atas, website Anda sudah siap untuk showcase sebagai portfolio! 🚀

---

_Dibuat untuk Horizon DG 2026 Pagi - Semoga sukses! 💪_
