## 🎓 Tutorial 3D Skill Cards untuk Kelas

Panduan lengkap menjelaskan efek 3D rotasi interaktif kepada mahasiswa dengan contoh visual.

---

## 📖 Konsep yang Diajarkan

### 1. **CSS 3D Transforms**

```css
/* Mengaktifkan 3D rendering */
perspective: 1200px;
transform-style: preserve-3d;

/* Rotasi 3D */
transform: rotateX(0deg) rotateY(180deg);

/* Menyembunyikan sisi belakang */
backface-visibility: hidden;
```

**Penjelasan untuk Mahasiswa:**

- `perspective`: Menciptakan ruang 3D dengan "depth"
- `preserve-3d`: Mempertahankan positioning 3D untuk child elements
- `rotateY()`: Merotasi kartu di axis Y (horizontal)
- `backface-visibility: hidden`: Menyembunyikan sisi belakang saat di-flip

---

### 2. **HTML Structure untuk 3D Flip Card**

```html
<!-- Wrapper memberikan perspektif -->
<div class="skill-card-wrapper">
  <!-- Parent card untuk state management -->
  <div class="skill-card" data-skill="HTML & CSS">
    <!-- Inner untuk 3D transform -->
    <div class="skill-card-inner">
      <!-- Front face -->
      <div class="skill-card-front">
        <div class="skill-icon">✨</div>
        <h3>HTML & CSS</h3>
        <p class="skill-level">⭐⭐⭐⭐⭐</p>
      </div>
      <!-- Back face -->
      <div class="skill-card-back">
        <p>Deskripsi detail tentang skill...</p>
      </div>
    </div>
  </div>
</div>
```

**Kenapa struktur ini?**

1. `wrapper`: Set perspective untuk seluruh card
2. `.skill-card`: Container untuk state (class `.rotated`)
3. `.skill-card-inner`: Container untuk 3D transform
4. `.skill-card-front/back`: Kedua sisi card

---

### 3. **JavaScript Event Handling**

#### **A. Mouse Move untuk Tilt Effect**

```javascript
wrapper.addEventListener("mousemove", function (e) {
  // Hitung posisi mouse relatif ke kartu
  const rect = wrapper.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  // Hitung centered position
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  // Konversi ke rotation angle
  const rotateX = (y - centerY) * 0.1; // Tilt vertical
  const rotateY = (centerX - x) * 0.1; // Tilt horizontal

  // Apply 3D transform
  inner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});
```

**Bagaimana Cara Kerja:**

1. Capture posisi mouse saat move
2. Kalkulasi jarak dari center kartu
3. Konversi ke rotation angle
4. Apply multiple transforms (rotateX + rotateY)

#### **B. Mouse Leave untuk Reset**

```javascript
wrapper.addEventListener("mouseleave", function () {
  // Jika di-click (rotated), tetap rotated
  if (card.classList.contains("rotated")) {
    inner.style.transform = "rotateY(180deg)";
  } else {
    // Reset ke posisi normal
    inner.style.transform = "rotateX(0deg) rotateY(0deg)";
  }
});
```

#### **C. Click untuk Toggle Persistent Rotation**

```javascript
card.addEventListener("click", function (e) {
  e.stopPropagation();

  if (card.classList.contains("rotated")) {
    // Jika sudah rotated, kembalikan
    card.classList.remove("rotated");
    inner.style.transform = "rotateX(0deg) rotateY(0deg)";
  } else {
    // Jika belum, rotate
    card.classList.add("rotated");
    inner.style.transform = "rotateY(180deg)";
  }
});
```

---

## 🎯 Demonstrasi untuk Kelas

### **Demo 1: Basic 3D Rotation**

Tunjukkan hover effect:

1. Hover di atas kartu
2. Kartu akan flip smooth
3. Lihat beda antara front (white) dan back (gradient)

### **Demo 2: Tilt Effect untuk Kedalaman**

1. Hover sambil gerakkan mouse ke berbagai arah
2. Kartu akan "tilt" mengikuti mouse movement
3. Ini menciptakan ilusi 3D depth

### **Demo 3: Click untuk Lock**

1. Klik kartu untuk "lock" sisi back
2. Klik lagi untuk unlock
3. Tunjukkan bahwa state disimpan di `classList`

### **Demo 4: Auto-Flip Animation**

1. Refresh halaman atau scroll ke skills section
2. Semua kartu akan auto-flip sekali sebagai intro

---

## 💡 Konsep Penting untuk Jelaskan

### **1. Koordinat Sistem 3D**

```
       Y (rotateY)
       ↑
       |
   ←---+--→ (rotateX)
       |
   Z (depth)
```

### **2. Euler Angles vs 3D Transform**

- **rotateX**: Rotasi horizontal (flip atas-bawah)
- **rotateY**: Rotasi vertikal (flip kiri-kanan) ← Digunakan di sini
- **rotateZ**: Rotasi pada axis Z (twist)

### **3. Perbedaan `transform` vs `transition`**

```css
/* Transform: Mengubah positioning 3D */
transform: rotateY(180deg);

/* Transition: Mengatur animasi perubahan */
transition: transform 0.6s cubic-bezier(...);
```

### **4. `preserve-3d` vs `flat`**

```css
.container {
  transform-style: preserve-3d; /* Child elements tetap dalam 3D space */
}

.flat {
  transform-style: flat; /* Child elements di-flatten ke 2D */
}
```

---

## 🔧 Cara Memodifikasi untuk Pembelajaran

### **Latihan 1: Ubah Durasi Animasi**

```css
.skill-card-inner {
  transition: transform 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  /* Ubah 0.6s ke 1s, 0.3s, dst */
}
```

**Tanya mahasiswa:** "Apa perbedaannya? Manakah yang lebih smooth?"

### **Latihan 2: Ubah Easing Function**

```css
transition: transform 0.6s ease; /* Smooth */
transition: transform 0.6s linear; /* Constant speed */
transition: transform 0.6s ease-in; /* Slow start */
transition: transform 0.6s ease-out; /* Slow end */
transition: transform 0.6s cubic-bezier(...); /* Custom */
```

### **Latihan 3: Tambah Multiple Sides**

```html
<!-- Buat 6-sided die dengan 6+ transforms -->
<div class="skill-card-inner">
  <div class="face front">Front</div>
  <div class="face back">Back</div>
  <div class="face right">Right</div>
  <div class="face left">Left</div>
</div>
```

### **Latihan 4: Mouse Position Tracking**

Buat mini visualizer untuk menunjukkan kalkulasi:

```javascript
console.log(`Mouse: (${x}, ${y})`);
console.log(`Center: (${centerX}, ${centerY})`);
console.log(`Rotation: rotateX(${rotateX}deg) rotateY(${rotateY}deg)`);
```

---

## 📊 Pseudo Code Untuk Dipelajari Mahasiswa

```
INIT:
  1. Select all skill cards
  2. Add event listeners

ON MOUSE MOVE:
  1. Get mouse position (x, y)
  2. Get card center position
  3. Calculate angle from center:
     rotateX = (y - centerY) * multiplier
     rotateY = (centerX - x) * multiplier
  4. Apply transform to card

ON MOUSE LEAVE:
  1. IF card is rotated (locked):
       Keep showing back side
     ELSE:
       Reset to front side

ON CLICK:
  1. Toggle Class "rotated"
  2. IF rotated:
       Show back with rotateY(180deg)
     ELSE:
       Show front with rotateY(0deg)

ON PAGE LOAD:
  1. Wait for skills section to be visible
  2. For each card:
       Animate flip (0deg → 180deg → 0deg)
       With staggered timing
```

---

## 🎬 Performance Tips untuk Diajarkan

### **1. GPU Acceleration**

```css
.skill-card-inner {
  /* Ini memicu GPU acceleration */
  will-change: transform;
  transform: translateZ(0); /* Force 3D context */
}
```

### **2. Debouncing Mouse Events** (Advanced)

```javascript
// Banyak mousemove events bisa memperlambat
// Gunakan requestAnimationFrame untuk optimal
function onMouseMove(e) {
  requestAnimationFrame(() => {
    // Update transform
  });
}
```

### **3. Remove Event Listeners yang Tidak Digunakan**

```javascript
card.removeEventListener("mousemove", handler);
// Penting untuk cleanup saat card dihapus
```

---

## 📝 Pertanyaan untuk Diskusi Kelas

1. **"Apa perbedaan `rotateY(180deg)` dengan `scaleX(-1)`?"**

   - Jawab: rotateY menciptakan 3D flip, scaleX hanya mirror horizontal

2. **"Kenapa perlu `backface-visibility: hidden`?"**

   - Jawab: Agar sisi belakang tidak terlihat saat di-flip (selain ketika rotated 180deg)

3. **"Bagaimana cara membuat rotasi multiple sides (cube)?"**

   - Jawab: Gunakan 4 faces, masing-masing dengan transform berbeda

4. **"Apa keuntungan `transform` vs `top/left` positioning?"**

   - Jawab: Transform di-GPU accelerate, lebih smooth, tidak trigger layout reflow

5. **"Bagaimana mobile experience? Apakah perlu touch events?"**
   - Jawab: Bisa tambah `touchstart/touchmove` untuk mobile interactivity

---

## 🚀 Challenge untuk Mahasiswa

### **Level 1: Basic**

Ubahlah warna back side menjadi warna berbeda (bukan gradient)

### **Level 2: Intermediate**

Tambahkan `rotateZ` untuk twist effect saat mouse di corner

### **Level 3: Advanced**

Buat 6-sided cube dengan 6 skill cards, rotasi di 3 axis

### **Level 4: Expert**

Implementasi touch events untuk mobile dan gyroscope untuk device rotation

---

## ✅ Checklist untuk Diajarkan

- [ ] Konsep perspektif 3D
- [ ] CSS 3D transforms (rotateX, rotateY, rotateZ)
- [ ] `transform-style: preserve-3d`
- [ ] `backface-visibility`
- [ ] JavaScript event handling (mousemove, click, mouseleave)
- [ ] Koordinat sistem dan angle calculations
- [ ] Transition vs Transform
- [ ] Responsive design untuk 3D elements
- [ ] Performance optimization

---

## 📚 Bonus: Advanced Topics

### **Selanjutnya dipelajari:**

1. **WebGL** untuk 3D graphics kompleks
2. **Three.js** untuk 3D scenes advanced
3. **Animation Frames** untuk smooth 60fps animations
4. **Accelerometer API** untuk device-based 3D tilt
5. **Canvas 3D** untuk custom 3D rendering

---

_Ini adalah contoh praktis gimana JavaScript, CSS, dan HTML bersama-sama menciptakan user experience yang engaging dan educational!_ 🎓✨
