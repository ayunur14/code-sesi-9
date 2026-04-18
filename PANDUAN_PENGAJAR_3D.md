## 🎓 PANDUAN PENGAJAR - Menggunakan 3D Skills untuk Kelas

Panduan lengkap untuk menggunakan fitur 3D skill cards dalam mengajar mahasiswa tentang Web Development.

---

## 📚 Tujuan Pembelajaran

Dengan menggunakan 3D skill cards ini, mahasiswa akan belajar:

✅ **CSS 3D Transforms** - `perspective`, `preserve-3d`, `rotateY`  
✅ **JavaScript Event Handling** - `mousemove`, `mouseleave`, `click`  
✅ **DOM Manipulation** - `getBoundingClientRect()`, `classList`  
✅ **Coordination System** - Kalkulasi mouse position relatif elemen  
✅ **Responsive Design** - Adaptive height untuk berbagai device  
✅ **Performance** - GPU acceleration, smooth animations

---

## 🎬 Rencana Pembelajaran (4 Sesi)

### **Sesi 1: Introduction to CSS 3D (1.5 jam)**

**Objectives:**

- Pahami konsep perspektif 3D
- Belajar CSS 3D properties
- Implementasi basic 3D card

**Activities:**

1. **Theory (20 menit)**

   - Tunjukkan demo DEMO_3D_INTERAKTIF.html
   - Jelaskan 3D coordinate system (X, Y, Z axis)
   - Tunjukkan perbedaan perspective vs flat

2. **Hands-On (50 menit)**

   - Buat 3D cube sederhana dari scratch
   - Tutorial: Ubah perspective value dan lihat hasilnya
   - Challenge: Buat 6-sided cube

3. **Practice (20 menit)**
   - Modifikasi existing skill cards
   - Ubah perspektif value (1000px → 800px → 500px)
   - Lihat perbedaan efek visual

---

### **Sesi 2: 3D Flip Animation (1.5 jam)**

**Objectives:**

- Implementasi CSS 3D flip
- Pahami `preserve-3d` dan `backface-visibility`
- Trigger animasi dengan hover

**Activities:**

1. **Theory (15 menit)**

   - Jelaskan `transform-style: preserve-3d`
   - Jelaskan `backface-visibility: hidden`
   - Demo: Show vs Hide backface

2. **Hands-On (60 menit)**

   ```html
   <!-- Step 1: Buat wrapper dengan perspective -->
   <div style="perspective: 1000px;">
     <!-- Step 2: Buat inner dengan preserve-3d -->
     <div style="transform-style: preserve-3d;">
       <!-- Step 3: Front face -->
       <div style="backface-visibility: hidden;">Front</div>
       <!-- Step 4: Back face (rotated 180deg) -->
       <div style="transform: rotateY(180deg); backface-visibility: hidden;">
         Back
       </div>
     </div>
   </div>
   ```

   - Guide mereka step-by-step
   - Setiap step, tunjukkan hasil live
   - Trigger dengan hover CSS

3. **Challenge (15 menit)**
   - Implementasi flip dengan easing functions berbeda
   - Compare: `ease` vs `linear` vs `cubic-bezier()`
   - Tanya: "Easing mana yang paling smooth?"

---

### **Sesi 3: JavaScript Event Handling (2 jam)**

**Objectives:**

- Mouse event handling (`mousemove`, `click`, `mouseleave`)
- Kalkulasi mouse position
- Apply 3D transform via JavaScript

**Activities:**

1. **Theory (20 menit)**

   - Event flow: bubbling vs capturing
   - `addEventListener` syntax
   - `getBoundingClientRect()` untuk position

2. **Live Coding (70 menit)**

   **Step 1: Basic Click Handler**

   ```javascript
   card.addEventListener("click", () => {
     card.classList.toggle("rotated");
   });
   ```

   - Tunjukkan console.log untuk debug
   - Test di browser

   **Step 2: Mouse Move Event**

   ```javascript
   wrapper.addEventListener("mousemove", (e) => {
     console.log(`Mouse at: (${e.clientX}, ${e.clientY})`);
   });
   ```

   - Lihat mouse coordinates di console
   - Jelaskan `getBoundingClientRect()`

   **Step 3: Calculate Rotation**

   ```javascript
   const rect = wrapper.getBoundingClientRect();
   const x = e.clientX - rect.left;
   const y = e.clientY - rect.top;
   const centerX = rect.width / 2;
   const centerY = rect.height / 2;
   const rotateX = (y - centerY) * 0.1;
   const rotateY = (centerX - x) * 0.1;
   ```

   - Jelaskan setiap kalkulasi
   - Experiment dengan multiplier (0.1 → 0.2 → 0.5)

   **Step 4: Apply Transform**

   ```javascript
   inner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
   ```

3. **Practice (30 menit)**
   - Mahasiswa implement sendiri
   - Debug bersama saat ada error
   - Optimize performa

---

### **Sesi 4: Advanced & Optimization (2 jam)**

**Objectives:**

- Kombinasikan semuanya
- Optimize performance
- Deploy & showcase

**Activities:**

1. **Recap (15 menit)**

   - Review materi sesi 1-3
   - Q&A session

2. **Optimization (45 menit)**

   ```javascript
   // Add will-change untuk GPU acceleration
   card.style.willChange = "transform";

   // Use requestAnimationFrame untuk smooth 60fps
   window.addEventListener("mousemove", function onMove(e) {
     requestAnimationFrame(() => {
       // Update transform
     });
   });
   ```

   - Ukur FPS dengan DevTools
   - Comparison: with & without optimization
   - Discuss: Mobile performance

3. **Extension (30 menit)**

   - Tambah features:
     - Touch events untuk mobile
     - Gyroscope untuk device tilt
     - Multiple sides (cube)
     - Sound effects

4. **Showcase (30 menit)**
   - Mahasiswa present portfolio mereka
   - Explain implementation
   - Discuss improvements

---

## 🛠️ Setup Untuk Kelas

### **Before Class:**

- [ ] Test semua file di berbagai browser (Chrome, Firefox, Safari)
- [ ] Siapkan DEMO_3D_INTERAKTIF.html untuk live demo
- [ ] Buat copy dari index.html untuk starter template
- [ ] Setup projector/screen untuk live coding

### **During Class:**

- [ ] Open browser DevTools (F12)
- [ ] Show Console untuk logging
- [ ] Show Elements untuk inspect styles
- [ ] Use live server untuk hot reload (VS Code extension)

### **After Class:**

- [ ] Collect mahasiswa code untuk review
- [ ] Provide feedback on implementation
- [ ] Share recording jika possible

---

## 📝 Assignment Ideas

### **Assignment 1: Modify Existing Cards (Difficulty: Easy)**

```
Ubah warna, icon, dan text pada skill cards
Experiment dengan perspektif dan multiplicar tilt
Duration: 30 menit
```

### **Assignment 2: Buat Custom 3D Cards (Difficulty: Medium)**

```
Buat portfolio 3D cards untuk project showcase
Front: Project thumbnail
Back: Project description + link
Add click counter untuk track yang sering di-click
Duration: 2 jam
```

### **Assignment 3: Responsive Mobile Version (Difficulty: Medium)**

```
Implement touch events untuk mobile
Make cards flip pada touch/tap
Adjust height untuk mobile view
Duration: 1.5 jam
```

### **Assignment 4: Advanced Features (Difficulty: Hard)**

```
Implementasi 6-sided cube dengan skills
Add keyboard controls (arrow keys untuk rotate)
Add sound effects dengan Audio API
Add physics simulation untuk momentum
Duration: 3-4 jam
```

---

## 🎯 Learning Outcomes Checklist

Setelah menyelesaikan pembelajaran, mahasiswa harus bisa:

- [ ] **Understand:** Konsep perspective dan 3D dalam CSS
- [ ] **Apply:** Membuat 3D flip card dari scratch
- [ ] **Analyze:** Mengidentifikasi bottleneck performance
- [ ] **Create:** Membuat interactive 3D experience
- [ ] **Evaluate:** Membandingkan berbagai approach
- [ ] **Optimize:** Improve performa dengan GPU acceleration

---

## 💡 Tips Mengajar

### **Tip 1: Gunakan Visual Analogies**

- Perspective seperti "mata kamera" melihat 3D space
- `preserve-3d` seperti "box" yang tetap 3D
- `backface-visibility` seperti "kertas dua sisi"

### **Tip 2: Live Coding > Slides**

- Coder live di depan kelas
- Setiap kali ada change, tunjukkan hasil
- Ajak mahasiswa predict hasil sebelum execute

### **Tip 3: Debug Together**

- Gunakan DevTools intensively
- Show console.log output
- Explain error messages

### **Tip 4: Community Learning**

- Encourage peer review
- Mahasiswa saling bantu
- Share solution di class Slack/Discord

### **Tip 5: Progressive Complexity**

- Start dari simple (basic flip)
- Add complexity step-by-step
- Don't overwhelm dengan semuanya sekaligus

---

## 🔍 Common Mistakes & Solutions

### **Mistake 1: Backface Visibility Tidak Bekerja**

```
Problem: Back face masih terlihat saat di-flip
Solution:
  1. Pastikan child element di-position: absolute
  2. Check if perspective sudah di-set
  3. Add -webkit-backface-visibility untuk Safari
```

### **Mistake 2: Smooth Transition Tidak Kerja di Mobile**

```
Problem: Animation terasa patah-patah
Solution:
  1. Add will-change: transform
  2. Reduce animation complexity
  3. Use requestAnimationFrame
  4. Test dengan actual device, bukan browser emulation
```

### **Mistake 3: Kalkulasi Mouse Position Salah**

```
Problem: Card tilt tidak sesuai mouse direction
Solution:
  1. Console.log() coordinate untuk debug
  2. Visualize center point: add debug element
  3. Check multiplier value (0.1 mungkin terlalu kecil)
  4. Draw axis di paper untuk understand coordinate system
```

### **Mistake 4: Performance Masalah**

```
Problem: Janky animation saat mousemove
Solution:
  1. Add throttling/debouncing
  2. Use requestAnimationFrame
  3. Reduce shadow complexity
  4. Profile dengan Chrome DevTools (Performance tab)
```

---

## 📊 Assessment Rubric

### **3D Implementation (40 points)**

- [ ] Correct perspective setup (10 pts)
- [ ] Proper transform-style use (10 pts)
- [ ] Smooth animation (10 pts)
- [ ] Both front & back visible correctly (10 pts)

### **JavaScript Interaction (30 points)**

- [ ] Mouse move handler (10 pts)
- [ ] Click toggle functionality (10 pts)
- [ ] Correct angle calculation (10 pts)

### **Code Quality (20 points)**

- [ ] Clean, readable code (10 pts)
- [ ] Proper comments (5 pts)
- [ ] Performance optimization (5 pts)

### **Bonus (up to 10 points)**

- [ ] Mobile support (+3 pts)
- [ ] Sound effects (+3 pts)
- [ ] Advanced features (+4 pts)

---

## 📚 Reference Materials untuk Mahasiswa

**Beri link ke:**

- MDN: [CSS 3D Transforms](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Transforms/Using_CSS_transforms)
- MDN: [EventListener](https://developer.mozilla.org/en-US/docs/Web/API/EventListener)
- MDN: [getBoundingClientRect()](https://developer.mozilla.org/en-US/docs/Web/API/Element/getBoundingClientRect)
- File: `TUTORIAL_3D_UNTUK_KELAS.md` - penjelasan detail
- Demo: `DEMO_3D_INTERAKTIF.html` - interactive examples

---

## 🎓 Advanced Topics untuk Next Level

Setelah master ini, teach:

1. **WebGL** untuk full 3D graphics
2. **Three.js** library untuk complex 3D scenes
3. **Canvas API** untuk custom rendering
4. **Device Orientation API** untuk gyroscope
5. **Web Animations API** untuk advanced control

---

## 🚀 Expected Outcomes

Setelah sesi ini, mahasiswa akan:

- ✅ Understand CSS 3D transforms deeply
- ✅ Comfortable dengan JavaScript events
- ✅ Able to create interactive experiences
- ✅ Know performance optimization
- ✅ Ready untuk learn advanced 3D libraries

---

_Good luck teach! 🎉 Make it fun and engaging!_ 🚀
