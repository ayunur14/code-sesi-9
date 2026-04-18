# 🎬 Tutorial 360° VR Camera Viewer - Untuk Pembelajaran

## Pengenalan

Tutorial ini mengajarkan cara membuat **360-degree VR Camera viewer** yang interaktif. Fitur ini memungkinkan pengguna untuk:

- ✅ Drag mouse untuk rotasi 360°
- ✅ Scroll untuk zoom in/out
- ✅ Auto-rotate otomatis
- ✅ VR Mode dengan Gyroscope support (mobile)

---

## 📚 Konsep Dasar

### 1. **3D Perspective & Transform**

```css
.project-viewer {
  perspective: 1000px;
}

.viewer-360 {
  transform-style: preserve-3d;
  transform: rotateY(0deg);
}
```

**Penjelasan:**

- `perspective: 1000px` = Menciptakan ruang 3D untuk elemen anak
- `transform-style: preserve-3d` = Anak-element mempertahankan ruang 3D
- `rotateY(angle)` = Merotasi sekitar Y axis (vertikal)

### 2. **Backface Visibility untuk Hidden Frames**

```css
.angle-frame {
  backface-visibility: hidden;
  position: absolute;
  width: 100%;
  height: 100%;
}
```

**Penjelasan:**

- Setiap frame adalah "wajah" dari kubus 360°
- Hanya 1 frame yang terlihat pada waktu yang sama
- Frame yang menghadap belakang disembunyikan dengan `backface-visibility: hidden`

---

## 🎨 Struktur HTML

Ketiga project cards memiliki struktur yang sama:

```html
<div class="project-viewer" data-project="ecommerce">
  <!-- Container 360 dengan 8 angle frames -->
  <div class="viewer-360">
    <!-- Frame 0° (depan) -->
    <div class="angle-frame" style="transform: rotateY(0deg)">
      <div class="frame-content"><!-- Icon/Content --></div>
    </div>

    <!-- Frame 45° -->
    <div class="angle-frame" style="transform: rotateY(45deg)">
      <div class="frame-content"><!-- Icon/Content --></div>
    </div>

    <!-- Frame 90° (kanan) -->
    <div class="angle-frame" style="transform: rotateY(90deg)">
      <div class="frame-content"><!-- Icon/Content --></div>
    </div>

    <!-- ... total 8 frames (45° intervals) ... -->
  </div>

  <!-- Control Buttons -->
  <div class="viewer-controls">
    <button class="control-btn zoom-in">+</button>
    <button class="control-btn zoom-out">-</button>
    <button class="control-btn auto-rotate">⟳</button>
    <button class="control-btn vr-mode">🥽</button>
  </div>

  <!-- Display Current Rotation -->
  <div class="rotation-indicator">0°</div>
</div>
```

**Poin Penting:**

- 8 frames = Sudut 45° interval (0°, 45°, 90°, 135°, 180°, 225°, 270°, 315°)
- Setiap frame memiliki `rotateY(angle)` preset
- JavaScript mengubah sudut rotasi viewer untuk menampilkan frame yang tepat

---

## ⚙️ JavaScript Deep Dive

### Sistem Rotasi Dasar

```javascript
let currentRotation = 0;

// Ketika user drag mouse
viewer360.addEventListener("mousedown", (e) => {
  // Catat posisi X awal
  startX = e.clientX;
});

document.addEventListener("mousemove", (e) => {
  if (isDragging) {
    // Hitung perubahan position (deltaX)
    const deltaX = e.clientX - startX;

    // Konversi pixel ke derajat rotasi
    const rotationDelta = (deltaX / viewer360.offsetWidth) * 360;
    currentRotation += rotationDelta * 0.5;

    // Update transform
    viewer360.style.transform = `rotateY(${-currentRotation}deg)`;
    rotationIndicator.textContent = Math.round(currentRotation) + "°";
  }
});
```

**Mengapa `-currentRotation`?**

- Rotasi negatif membuat effect lebih intuitif saat drag
- Drag kanan → Rotasi kiri (melihat belakang)
- Drag kiri → Rotasi kanan (melihat depan)

### Zoom dengan Scale

```javascript
viewer.addEventListener("wheel", (e) => {
  e.preventDefault();

  // Scroll up = zoom in (+), scroll down = zoom out (-)
  const wheelDelta = e.deltaY > 0 ? -0.1 : 0.1;
  zoomLevel = Math.max(1, Math.min(2.5, zoomLevel + wheelDelta));

  // Terapkan zoom dengan scale
  viewer360.style.transform = `rotateY(${-currentRotation}deg) scale(${zoomLevel})`;
});
```

### Normalisasi Sudut (0-360°)

```javascript
// Agar nilai tetap antara 0-360
currentRotation = ((currentRotation % 360) + 360) % 360;
```

Contoh:

- 450° → (450 % 360 + 360) % 360 = 90°
- -45° → (-45 % 360 + 360) % 360 = 315°

### Auto-Rotate Animation

```javascript
let autoRotateInterval = null;

controlBtns[2].addEventListener("click", () => {
  if (autoRotateInterval) {
    clearInterval(autoRotateInterval);
    autoRotateInterval = null;
  } else {
    autoRotateInterval = setInterval(() => {
      currentRotation += 1; // Increment 1° setiap 30ms
      viewer360.style.transform = `rotateY(${-currentRotation}deg)`;
    }, 30);
  }
});
```

Kecepatan: 1° per 30ms = 33.3°/detik ≈ 360°/11 detik ✓

### Gyroscope untuk Mobile VR

```javascript
if (typeof DeviceOrientationEvent !== \"undefined\") {
  window.addEventListener(\"deviceorientation\", (event) => {
    const gamma = event.gamma; // Rotation around Y axis (-90 to 90)

    // Konversi ke 0-360 range
    currentRotation = (gamma + 90) % 360;
    viewer360.style.transform = `rotateY(${-currentRotation}deg)`;
  });
}
```

**Catatan:** Memerlukan permission grant dari pengguna di Safari/iOS.

---

## 🎯 Interaksi yang Didukung

| Interaksi       | Desktop       | Mobile         | Deskripsi            |
| --------------- | ------------- | -------------- | -------------------- |
| **Drag**        | Mouse drag    | Touch drag     | Rotasi 360° manual   |
| **Zoom**        | Mouse wheel   | Pinch (future) | Scale 1x hingga 2.5x |
| **Auto-rotate** | Click button  | Click button   | Continuous 360° spin |
| **VR Mode**     | Display shift | Gyroscope      | Immersive viewing    |

---

## 🔧 Kustomisasi

### Mengubah Jumlah Frames

Untuk lebih smooth, tambah frames dengan interval lebih kecil:

```html
<!-- Dari 8 frames (45°) menjadi 16 frames (22.5°) -->
<div class="angle-frame" style="transform: rotateY(0deg)">...</div>
<div class="angle-frame" style="transform: rotateY(22.5deg)">...</div>
<div class="angle-frame" style="transform: rotateY(45deg)">...</div>
<!-- ... dst ... -->
```

### Mengubah Kecepatan Auto-Rotate

```javascript
// Default: 33°/detik (360° dalam 11 detik)
// Untuk lebih cepat:
autoRotateInterval = setInterval(() => {
  currentRotation += 2; // 2° per 30ms = 66°/detik
}, 30);
```

### Mengubah Range Zoom

```javascript
// Default: 1x hingga 2.5x
zoomLevel = Math.max(1, Math.min(3, zoomLevel + wheelDelta)); // Ubah 2.5 jadi 3
```

---

## 🐛 Troubleshooting

**Q: Frames tidak ter-align dengan benar saat rotasi**
A: Pastikan setiap angle-frame memiliki `transform: rotateY(n*45deg)` yang tepat

**Q: Zoom membuat frame blur**
A: Gunakan CSS `image-rendering: crisp-edges` pada content

**Q: Gyroscope tidak bekerja di iPhone**
A: Perlu HTTPS dan explicit permission grant dari user

**Q: Performa lambat saat rotate**
A: Kurangi jumlah frame atau gunakan `will-change: transform`

---

## 📋 Pseudo Code

```
FUNCTION initializeViewer(viewer):
  SET currentRotation = 0
  SET zoomLevel = 1

  ON mousedown:
    SET isDragging = true
    SAVE startX = mouse.x

  ON mousemove:
    IF isDragging:
      deltaX = mouse.x - startX
      rotationDelta = (deltaX / width) * 360
      currentRotation += rotationDelta * 0.5
      UPDATE transform = rotateY(-currentRotation) scale(zoomLevel)

  ON scroll (wheel):
    IF deltaY > 0:    // Scroll down
      zoomLevel -= 0.1
    ELSE:             // Scroll up
      zoomLevel += 0.1
    CLAMP zoomLevel between 1 and 2.5
    UPDATE transform

  ON auto-rotate-button click:
    IF autoRotating:
      STOP auto-rotate
    ELSE:
      START setInterval(every 30ms):
        currentRotation += 1
        UPDATE transform

  ON vr-mode-button click:
    IF hasGyroscopePermission:
      ENABLE deviceorientation listener
      ON deviceorientation:
        currentRotation = device.gamma + 90
        UPDATE transform
```

---

## ✅ Level Challenges

### Level 1: Basic (Pemula)

**Tujuan:** Memahami struktur HTML 360°

1. Buat 4 frames dengan sudut 0°, 90°, 180°, 270° (kuadran)
2. Tambahkan background color berbeda untuk setiap frame
3. Coba manual rotate dengan mengubah style.transform di console

**Kode Starter:**

```html
<div class="viewer-360">
  <div class="angle-frame" style="transform: rotateY(0deg)">
    <div style="background: red; width: 100%; height: 100%;">Front</div>
  </div>
  <!-- ... 3 frame lainnya ... -->
</div>
```

### Level 2: Intermediate (Menengah)

**Tujuan:** Implementasi drag-to-rotate dasar

1. Tambahkan mousedown dan mousemove listener
2. Hitung deltaX dan konversi ke derajat
3. Update viewer360.style.transform setiap mouse move

**Hint:**

```javascript
const deltaX = e.clientX - startX;
const rotation = (deltaX / 300) * 360; // Asumsi width = 300px
viewer360.style.transform = `rotateY(${rotation}deg)`;
```

### Level 3: Advanced (Lanjutan)

**Tujuan:** Full feature dengan zoom + auto-rotate

1. Implementasi zoom dengan mouse wheel
2. Tambahkan control buttons (zoom in/out/auto-rotate)
3. Tampilkan rotation indicator (0°, 45°, etc)

**Hint:**

```javascript
viewer.addEventListener("wheel", (e) => {
  e.preventDefault();
  zoomLevel += e.deltaY > 0 ? -0.1 : 0.1;
  viewer360.style.transform = `rotateY(${rotation}deg) scale(${zoomLevel})`;
});
```

### Level 4: Expert (Ahli)

**Tujuan:** VR Mode dengan Gyroscope + Optimization

1. Request DeviceOrientationEvent permission
2. Konversi event.gamma ke angle
3. Add performance optimization (will-change, requestAnimationFrame)
4. Tangani edge cases (landscape/portrait, permission denial)

**Hint:**

```javascript
window.addEventListener(
  "deviceorientation",
  (event) => {
    rotationDelta = Math.round((event.gamma + 90) * 100) / 100;
    applyTransform();
  },
  false
);
```

---

## 🎓 Learning Outcomes

Setelah menyelesaikan tutorial ini, siswa mampu:

✅ Memahami CSS 3D transforms dan perspective
✅ Membuat 360° viewer dari angle frames
✅ Implement drag-to-rotate dengan mouse tracking
✅ Add zoom functionality dengan scale transform
✅ Create control UI dengan active state management
✅ Integrate gyroscope untuk mobile VR experience
✅ Optimize performance dengan CSS dan JavaScript
✅ Handle edge cases dan browser compatibility

---

## 📖 Referensi

- [MDN: CSS Transforms](https://developer.mozilla.org/en-US/docs/Web/CSS/transform)
- [MDN: Device Orientation](https://developer.mozilla.org/en-US/docs/Web/API/DeviceOrientationEvent)
- [W3C: Device Orientation Spec](https://w3c.github.io/deviceorientation/)
- [CSS 3D Perspective Guide](https://www.w3schools.com/css/css3_3dtransforms.asp)
