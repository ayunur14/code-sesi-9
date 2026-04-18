# 👨‍🏫 Panduan Pengajar - 360° VR Camera Viewer (4 Sesi, 6 Jam)

## Ringkasan Kurikulum

| Sesi | Topik                                       | Durasi  | Main Concepts                                |
| ---- | ------------------------------------------- | ------- | -------------------------------------------- |
| 1    | **Intro 3D Transforms & Perspective**       | 1.5 jam | perspective, rotateY, backface-visibility    |
| 2    | **360° Viewer Architecture**                | 1.5 jam | angle-frames, transform-style: preserve-3d   |
| 3    | **Interactive Controls (Drag/Zoom/Rotate)** | 2 jam   | Mouse events, calculations, state management |
| 4    | **Advanced Features & VR Mode**             | 1.5 jam | Gyroscope, performance, optimization         |

---

## 📝 Sesi 1: Intro 3D Transforms & Perspective (1.5 jam)

### Tujuan Pembelajaran

- Siswa memahami konsep CSS 3D transforms
- Siswa dapat membedakan perspective vs transform-style
- Siswa dapat membuat elemen 3D dasar

### Outline Sesi

**Part A: Theory (30 menit)**

1. **Pengantar 3D CSS (10 menit)**

   - Bedakan dengan CSS 2D transforms
   - Gunakan analogi: "CSS 2D adalah gambar datar, 3D adalah ruangan nyata"
   - Show side-by-side comparison:

     ```css
     /* 2D - Hanya X/Y plane */
     transform: translateX(100px) rotateZ(45deg);

     /* 3D - Menambah Z axis */
     transform: translateZ(100px) rotateY(45deg);
     ```

2. **Perspektif & Vanishing Point (10 menit)**

   - Demo visual: perspective membuat child elements terlihat 3D
   - Live demo: tinggi perspective 500px vs 1000px vs 2000px
   - Analogi: "perspective adalah posisi mata observer"

3. **Transform vs Transform-Style (10 menit)**
   - `transform` = Ubah elemen individual
   - `transform-style: preserve-3d` = Pertahankan ruang 3D untuk children
   - Analogi: "Bikin ruangan (preserve-3d) vs furniture individual (transform)"

**Part B: Hands-On Demo (30 menit)**

**Demo 1: Rotating Card Flip (15 menit)**

Code untuk live coding:

```html
<div class="flip-card">
  <div class="card-inner">
    <div class="card-front">DEPAN</div>
    <div class="card-back">BELAKANG</div>
  </div>
</div>
```

```css
.flip-card {
  width: 200px;
  height: 200px;
  perspective: 1000px;
}

.card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.6s;
}

.flip-card:hover .card-inner {
  transform: rotateY(180deg);
}

.card-front,
.card-back {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
}

.card-back {
  transform: rotateY(180deg);
}
```

Instruksi teaching:

1. Show code, ask students: "Apa yang akan terjadi?"
2. Live code, observe hover effect
3. Pause dan explain: `perspective: 1000px` membuat 3D space
4. Explain: `preserve-3d` membuat inner tetap dalam 3D space
5. Show both sides punya `backface-visibility: hidden` jadi hanya 1 terlihat

**Demo 2: Multiple Rotations (15 menit)**

```css
.rotating-element {
  transform: rotateX(45deg) rotateY(45deg) rotateZ(45deg);
}
```

Show effects:

- rotateX = Rotation around horizontal axis
- rotateY = Rotation around vertical axis (left to right)
- rotateZ = Rotation around Z axis (depth axis)

**Part C: Practice Exercises (30 menit)**

**Exercise 1.1: Basic Perspective (10 menit)**

```html
<!-- Siswa membuat 4 kotak dengan perspective berbeda -->
<div style="perspective: 500px">
  <div
    style="transform: rotateY(30deg); background: red; width: 100px; height: 100px;">
    Shallow
  </div>
</div>
<div style="perspective: 1000px">
  <div
    style="transform: rotateY(30deg); background: blue; width: 100px; height: 100px;">
    Medium
  </div>
</div>
<div style="perspective: 2000px">
  <div
    style="transform: rotateY(30deg); background: green; width: 100px; height: 100px;">
    Deep
  </div>
</div>
```

Pertanyaan: "Mana yang terlihat paling ekstrem? Mengapa?"

**Exercise 1.2: 3-Sided Cube (20 menit)**
Buat 3D cube dengan 3 sisi visible:

```css
.cube {
  width: 200px;
  height: 200px;
  perspective: 1000px;
  position: relative;
  transform-style: preserve-3d;
}

.face {
  position: absolute;
  width: 200px;
  height: 200px;
  opacity: 0.7;
}

.front {
  transform: translateZ(100px);
  background: red;
}
.right {
  transform: rotateY(90deg) translateZ(100px);
  background: blue;
}
.top {
  transform: rotateX(90deg) translateZ(100px);
  background: green;
}
```

### Penilaian Sesi 1

- ✓ Siswa membedakan perspective dan transform-style
- ✓ Dapat menjelaskan backface-visibility
- ✓ Berhasil membuat basic 3D cube

---

## 📝 Sesi 2: 360° Viewer Architecture (1.5 jam)

### Tujuan Pembelajaran

- Siswa memahami konsep angle-frames
- Siswa dapat merancang 360° viewer dengan 8 frames
- Siswa dapat mengerti optical illusion di balik 360 viewer

### Outline Sesi

**Part A: Theory (30 menit)**

1. **Konsep 360 Viewer (10 menit)**

   - Analogi: "Seperti panorama photo yang dibentangkan menjadi kubus"
   - Dalam realitas: 8 frames (45° interval) sudah cukup smooth
   - Live explanation dengan visual:
     ```
     Frame 0°    = Depan (Front)
     Frame 45°   = Depan-Kanan (Front-Right)
     Frame 90°   = Kanan (Right)
     Frame 135°  = Belakang-Kanan (Back-Right)
     Frame 180°  = Belakang (Back)
     Frame 225°  = Belakang-Kiri (Back-Left)
     Frame 270°  = Kiri (Left)
     Frame 315°  = Depan-Kiri (Front-Left)
     ```

2. **Math Behind Rotation (10 menit)**

   - Ketika viewer rotateY(0°), frame 0° terlihat
   - Ketika viewer rotateY(45°), frame 45° terlihat
   - Optical illusion: hanya 1 frame terlihat pd waktu yang sama
   - Rumus: `viewer.rotateY(-angle)` untuk menampilkan frame di angle `angle`

3. **All-Frames-Stack Technique (10 menit)**
   - Semua 8 frames ada di posisi sama (absolute)
   - Tiap frame sudah di-rotate ke sudut masing-masing
   - Hanya 1 yang terlihat berkat perspective
   - Backface visibility menyembunyikan yang menghadap belakang

**Part B: Architecture Demo (30 menit)**

**Demo 1: Static 8-Frame Viewer (15 menit)**

Live code untuk show:

```html
<div class="viewer-360">
  <div class="frame" style="transform: rotateY(0deg)">
    <div style="background: red; width: 200px; height: 200px;">0°</div>
  </div>
  <div class="frame" style="transform: rotateY(45deg)">
    <div style="background: orange; width: 200px; height: 200px;">45°</div>
  </div>
  <!-- ... 6 frame lainnya ... -->
  <div class="frame" style="transform: rotateY(315deg)">
    <div style="background: pink; width: 200px; height: 200px;">315°</div>
  </div>
</div>
```

```css
.viewer-360 {
  width: 200px;
  height: 200px;
  perspective: 1000px;
  position: relative;
}

.frame {
  position: absolute;
  width: 200px;
  height: 200px;
  backface-visibility: hidden;
}
```

Teaching steps:

1. Show semua 8 frames stacked (semua terlihat, overlapping)
2. Add `backface-visibility: hidden`, explain yang belakang hilang
3. Add `perspective`, hanya depan terlihat
4. Add small rotation ke browser, show berbeda frame terlihat

**Demo 2: Manual Rotation (15 menit)**

```javascript
const viewer360 = document.querySelector(".viewer-360");
let currentAngle = 0;

// Tambah button untuk testing
document.querySelector(".rotate-btn").addEventListener("click", () => {
  currentAngle += 45;
  viewer360.style.transform = `rotateY(${-currentAngle}deg)`;
});
```

Show clicking button, frame berubah incrementally.

**Part C: Project Review & Discussion (30 menit)**

Open portfolio project:

1. Inspect project-viewer HTML structure
2. Count frames (8 total)
3. Explain angle calculations
4. Discuss: mengapa ada 8, bukan 16 atau 4?
   - Answer: Balance antara smoothness vs file size/complexity
5. Challenge question: "Berapa frame min untuk terlihat smooth?"
   - Answer: ~4, tapi 8 adalah standar industri

### Penilaian Sesi 2

- ✓ Siswa mengerti konsep angle-frames
- ✓ Dapat menjawab: "Apa yang terjadi ketika viewer.rotateY(90deg)?"
- ✓ Dapat mendesain 360 viewer dengan jumlah frame berbeda

---

## 📝 Sesi 3: Interactive Controls (Drag/Zoom/Rotate) (2 jam)

### Tujuan Pembelajaran

- Siswa memahami mouse event tracking
- Siswa dapat implementasi drag-to-rotate
- Siswa dapat implementasi zoom dan auto-rotate

### Outline Sesi

**Part A: Mouse Event Tracking (30 menit)**

1. **Mouse Events Deep Dive (15 menit)**

```javascript
// Tracking mouse position
document.addEventListener("mousemove", (e) => {
  console.log("X:", e.clientX); // Absolute X
  console.log("Y:", e.clientY); // Absolute Y
});

// Tracking mouse delta (perubahan)
let lastX = 0;
document.addEventListener("mousemove", (e) => {
  const deltaX = e.clientX - lastX;
  console.log("Moved:", deltaX, "pixels");
  lastX = e.clientX;
});
```

Teach:

- `clientX` = Mouse X posisi dalam viewport
- `deltaX` = Perubahan position dari frame sebelumnya
- Velocity = `deltaX / timeDelta`

2. **Coordinate System (15 menit)**

Visual explanation:

```
     -Y (up)
      |
      |
-X ---|--- +X (right)
      |
      |
     +Y (down)

Dalam viewer context:
- +X drag (ke kanan) = Rotasi negatif (melihat belakang)
- -X drag (ke kiri) = Rotasi positif (ke depan)
```

Formula:

```javascript
// Drag 100px ke kanan = mutar ~90° (tergantung container width)
const rotationDelta = (deltaX / containerWidth) * 360;
```

**Part B: Implementation Workshop (1 jam)**

**Step 1: Basic Drag Detection (15 menit)**

```javascript
let isDragging = false;
let startX = 0;

viewer360.addEventListener("mousedown", (e) => {
  isDragging = true;
  startX = e.clientX;
  console.log("Drag started at", startX);
});

document.addEventListener("mouseup", () => {
  isDragging = false;
  console.log("Drag ended");
});

viewer360.addEventListener("mousemove", (e) => {
  if (isDragging) {
    const deltaX = e.clientX - startX;
    console.log("Dragging, delta:", deltaX);
  }
});
```

**Step 2: Convert Drag to Rotation (15 menit)**

```javascript
let currentRotation = 0;
const containerWidth = viewer360.offsetWidth;

document.addEventListener("mousemove", (e) => {
  if (isDragging) {
    const deltaX = e.clientX - startX;

    // Convert pixels to degrees
    // Jika drag full width (e.g., 300px), rotate 360°
    const rotationDelta = (deltaX / containerWidth) * 360;
    const newRotation = currentRotation + rotationDelta;

    // Apply transform
    viewer360.style.transform = `rotateY(${-newRotation}deg)`;
  }
});

document.addEventListener("mouseup", () => {
  isDragging = false;
  currentRotation = newRotation; // Remember position
});
```

Challenge: "Kenapa `-newRotation`?" → Answer key ada di tutorial

**Step 3: Add Zoom Feature (15 menit)**

```javascript
let zoomLevel = 1;

viewer360.addEventListener("wheel", (e) => {
  e.preventDefault();

  // deltaY > 0 = scroll down = zoom out
  // deltaY < 0 = scroll up = zoom in
  const zoomDelta = e.deltaY > 0 ? -0.1 : 0.1;
  zoomLevel = Math.max(1, Math.min(2.5, zoomLevel + zoomDelta));

  // Apply both rotation and zoom
  viewer360.style.transform = `rotateY(${-currentRotation}deg) scale(${zoomLevel})`;
});
```

**Step 4: Add Auto-Rotate (15 menit)**

```javascript
let autoRotateInterval = null;

function startAutoRotate() {
  autoRotateInterval = setInterval(() => {
    currentRotation += 1; // 1° per frame
    viewer360.style.transform = `rotateY(${-currentRotation}deg) scale(${zoomLevel})`;
  }, 30); // Update every 30ms = 33fps
}

function stopAutoRotate() {
  if (autoRotateInterval) {
    clearInterval(autoRotateInterval);
    autoRotateInterval = null;
  }
}

// Button click
autoRotateBtn.addEventListener("click", () => {
  if (autoRotateInterval) {
    stopAutoRotate();
  } else {
    startAutoRotate();
  }
});

// Stop auto-rotate saat user drag
viewer360.addEventListener("mousedown", stopAutoRotate);
```

**Part C: Live Code Review (30 menit)**

Code review pada project portfolio:

1. Open script.js, showcase 360 VR code
2. Walk through drag implementation
3. Highlight key differences dengan student implementations
4. Discuss performance: "Mengapa `setInterval(fn, 30)` bukan `0`?"

### Penilaian Sesi 3

- ✓ Dapat menjelaskan mouse event tracking
- ✓ Implementasi drag-to-rotate working
- ✓ Implementasi zoom dan auto-rotate working
- ✓ Understand coordinate system dan negative rotation

---

## 📝 Sesi 4: Advanced & Optimization (1.5 jam)

### Tujuan Pembelajaran

- Siswa memahami DeviceOrientation API
- Siswa dapat implementasi gyroscope VR mode
- Siswa tahu optimization techniques
- Siswa dapat deploy dan demo

### Outline Sesi

**Part A: Gyroscope & Mobile VR (30 menit)**

1. **DeviceOrientationEvent API (15 menit)**

```javascript
// Check support
if (typeof DeviceOrientationEvent !== "undefined") {
  console.log("Device Orientation supported");
}

// Request permission (iOS 13+)
if (typeof DeviceOrientationEvent.requestPermission === "function") {
  DeviceOrientationEvent.requestPermission()
    .then((permissionState) => {
      if (permissionState === "granted") {
        // Permission granted, add listener
        window.addEventListener("deviceorientation", handleOrientation);
      }
    })
    .catch((error) => console.error("Permission denied"));
}

function handleOrientation(event) {
  const alpha = event.alpha; // Z rotation (0-360)
  const beta = event.beta; // X rotation (-180 to 180)
  const gamma = event.gamma; // Y rotation (-90 to 90)

  console.log("Orientation:", { alpha, beta, gamma });
}
```

Key points:

- `gamma` adalah nilai yang kita gunakan untuk rotasi 360°
- `-90 to 90` range → perlu map ke `0-360`
- iOS memerlukan HTTPS + permission

2. **Browser Compatibility (15 menit)**

Tabel compatibility:

```
| Browser | Support | Permission | Notes |
|---------|---------|-----------|-------|
| Chrome Android | ✓ | Auto | Works di HTTP |
| Firefox Android | ✓ | Auto | Works |
| Safari iOS | ✓ | Manual | Needs requestPermission |
| Edge | ✓ | Varies | Recent versions |
| Internet Explorer | ✗ | N/A | Not supported |
```

Teaching point: "Always check for support!"

**Part B: Performance Optimization (30 menit)**

1. **CSS Performance (15 menit)**

BAD:

```css
.viewer-360 {
  transform: rotateY(var(--angle)) scale(var(--zoom));
  /* Browser recalculate on every frame */
}
```

GOOD:

```css
.viewer-360 {
  transform: rotateY(var(--angle)) scale(var(--zoom));
  will-change: transform;
  /* Tell browser ini akan sering berubah */
}
```

BETTER:

```css
.viewer-360 {
  transform: rotateY(var(--angle)) scale(var(--zoom));
  will-change: transform;
  backface-visibility: hidden;
  /* Hint GPU untuk optimization */
}
```

2. **JavaScript Performance (15 menit)**

BAD - Reflow untuk setiap pixel drag:

```javascript
document.addEventListener("mousemove", (e) => {
  // DOM manipulation setiap kali
  viewer360.style.transform = `rotateY(${angle}deg)`;
});
```

GOOD - Throttle/Debounce:

```javascript
let throttleTimer = null;

document.addEventListener("mousemove", (e) => {
  if (!throttleTimer) {
    throttleTimer = setTimeout(() => {
      viewer360.style.transform = `rotateY(${angle}deg)`;
      throttleTimer = null;
    }, 16); // Update max 60fps
  }
});
```

BEST - RequestAnimationFrame:

```javascript
let isAnimationScheduled = false;

document.addEventListener("mousemove", (e) => {
  if (!isAnimationScheduled) {
    requestAnimationFrame(() => {
      viewer360.style.transform = `rotateY(${angle}deg)`;
      isAnimationScheduled = false;
    });
    isAnimationScheduled = true;
  }
});
```

**Part C: Testing & Deployment (30 menit)**

1. **Testing Checklist (15 menit)**

```
Desktop Testing:
- [ ] Drag left/right works
- [ ] Scroll zoom works
- [ ] Auto-rotate works
- [ ] VR button toggles class
- [ ] Rotation indicator updates

Mobile Testing:
- [ ] Touch drag works
- [ ] Gyroscope permission works
- [ ] Rotation indicator visible
- [ ] Buttons accessible
- [ ] No console errors

Cross-browser:
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Mobile Safari
```

2. **Deployment Tips (15 menit)**

```
1. Use HTTPS untuk gyroscope
   - Dev: http://localhost:3000 (auto works)
   - Prod: https://example.com (required)

2. Add feature detection
   - Check DeviceOrientationEvent support
   - Fallback ke mouse-only mode

3. Performance monitoring
   - Check FPS saat drag/rotate
   - Monitor memory usage

4. Analytics
   - Track feature usage: drag vs gyro
   - Monitor VR mode adoption
```

### Penilaian Sesi 4

- ✓ Understand DeviceOrientation API
- ✓ Know permission handling untuk iOS
- ✓ Dapat mengoptimize performance
- ✓ Deployment ready checklist

---

## 📊 Assignment Ideas

### Assignment 1: Simple 360 Viewer

**Level:** Beginner  
**Duration:** 1-2 jam  
**Deliverable:** HTML + CSS + basic JS

1. Buat 4 frames (N, E, S, W)
2. Implement drag-to-rotate
3. Update angle display

### Assignment 2: Enhanced Viewer

**Level:** Intermediate  
**Duration:** 3-4 jam  
**Deliverable:** Full 8-frame viewer dengan zoom + auto-rotate

1. Implement 8 frames dengan gradient backgrounds
2. Add zoom feature dengan mouse wheel
3. Add auto-rotate dengan button toggle
4. Add indicator showing current angle

### Assignment 3: Custom Content 360

**Level:** Advanced  
**Duration:** 5-6 jam  
**Deliverable:** 360 viewer dengan custom content (bukan icons)

1. Buat 8 screenshots atau images sebagai frames
2. Implement semua interactive features
3. Add mobile touch support
4. Optimize performance

### Assignment 4: Full VR Experience

**Level:** Expert  
**Duration:** 8+ jam  
**Deliverable:** Full-featured 360 VR dengan gyroscope

1. All dari Assignment 3
2. Add gyroscope support dengan permission handling
3. Add fullscreen VR mode
4. Test di Android + iOS devices
5. Add fallbacks untuk unsupported browsers

---

## 🔍 Assessment Rubric

| Kriteria                   | Excellent (A)                                   | Good (B)                     | Fair (C)                   | Poor (D)                  |
| -------------------------- | ----------------------------------------------- | ---------------------------- | -------------------------- | ------------------------- |
| **360 Architecture** (30%) | 8 frames perfect angles, all transforms correct | 8 frames, minor angle issues | 4-6 frames, some issues    | <4 frames or major errors |
| **Drag-to-Rotate** (20%)   | Smooth, intuitive, correct direction            | Works but slightly jerky     | Works but counterintuitive | Doesn't work properly     |
| **Zoom Feature** (20%)     | Smooth scale 1x-2.5x, no visual bugs            | Works but has jitter         | Works but limited range    | Doesn't work              |
| **Auto-Rotate** (15%)      | Smooth continuous rotation, correct speed       | Works but speed issues       | Works intermittently       | Doesn't work              |
| **Code Quality** (15%)     | Clean, documented, optimized                    | Readable, some comments      | Works but messy            | Hard to understand        |

**Total:** 100 points

- A: 90-100 | B: 80-89 | C: 70-79 | D: 60-69 | F: <60

---

## 🛠️ Teaching Tips

1. **Use Live Coding**

   - Code live, involve students
   - Debug issues together
   - Shows realistic development process

2. **Interactive Demos**

   - Show drag effect with console.log
   - Increment angle by 5° manually
   - Exaggerate effects untuk clarity

3. **Challenge Questions**

   - "Mengapa `-currentRotation`?"
   - "Apa yang terjadi jika scale > 3?"
   - "Berapa frame minimum?"

4. **Connect to Real World**

   - Google Street View
   - Product 360 viewers di e-commerce
   - VR media experiences

5. **Peer Review**
   - Students review each other's code
   - Discuss different approaches
   - Learn from each other

---

## 📚 Additional Resources

### Dokumentasi Resmi

- [MDN: CSS 3D Transforms](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Transforms)
- [W3C: Device Orientation](https://w3c.github.io/deviceorientation/)

### Tools & Libraries

- [Three.js](https://threejs.org/) - Advanced 3D
- [Babylon.js](https://www.babylonjs.com/) - Game engine
- [Panorama.js](https://github.com/Malphily/panorama) - 360 viewer library

### Student Resources

- [Can I Use](https://caniuse.com/) - Compatibility checker
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/) - Debugging
- [Performance API](https://developer.mozilla.org/en-US/docs/Web/API/Performance) - Profiling
