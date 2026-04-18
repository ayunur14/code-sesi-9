## ⚡ QUICK REFERENCE - CSS 3D Transforms Cheat Sheet

Print this dan paste di dekat monitor Anda! 📌

---

## 🎨 CSS 3D Properties

| Property              | Values                 | What it does                      |
| --------------------- | ---------------------- | --------------------------------- |
| `perspective`         | `1000px`, `800px`, etc | Set 3D viewing distance           |
| `transform-style`     | `preserve-3d`, `flat`  | Keep children in 3D space         |
| `backface-visibility` | `hidden`, `visible`    | Hide/show back when rotated       |
| `rotateX()`           | `0deg - 360deg`        | Rotate around X axis (horizontal) |
| `rotateY()`           | `0deg - 360deg`        | Rotate around Y axis (vertical)   |
| `rotateZ()`           | `0deg - 360deg`        | Rotate around Z axis (twist)      |

---

## 💻 Basic 3D Flip Card Code

### **HTML Structure**

```html
<div class="wrapper">
  <!-- perspective go here -->
  <div class="card">
    <!-- container -->
    <div class="card-inner">
      <!-- transform go here -->
      <div class="card-front">
        <!-- front side -->
        <div class="card-back"><!-- back side --></div>
      </div>
    </div>
  </div>
</div>
```

### **CSS - Must Have**

```css
.wrapper {
  perspective: 1000px; /* REQUIRED */
}

.card-inner {
  transform-style: preserve-3d; /* REQUIRED */
  transition: transform 0.6s;
}

.card-inner:hover {
  transform: rotateY(180deg);
}

.card-front,
.card-back {
  backface-visibility: hidden; /* REQUIRED */
  position: absolute;
}

.card-back {
  transform: rotateY(180deg); /* Position 180deg */
}
```

---

## 🖱️ JavaScript for Interactivity

### **1. Mouse Tilt Effect**

```javascript
wrapper.addEventListener("mousemove", (e) => {
  const rect = wrapper.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const rotateX = (y - centerY) * 0.1;
  const rotateY = (centerX - x) * 0.1;

  inner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});
```

### **2. Click to Toggle**

```javascript
card.addEventListener('click', () => {
  card.classList.toggle('rotated');
});

// CSS
.card.rotated .inner {
  transform: rotateY(180deg);
}
```

### **3. Mouse Leave Reset**

```javascript
wrapper.addEventListener("mouseleave", () => {
  inner.style.transform = "rotateX(0) rotateY(0)";
});
```

---

## 🎬 Animation Easing Functions

| Easing                                   | Feel           | Use Case                 |
| ---------------------------------------- | -------------- | ------------------------ |
| `ease`                                   | Smooth         | Default, most animations |
| `linear`                                 | Constant speed | Continuous rotation      |
| `ease-in`                                | Slow start     | Drama effect             |
| `ease-out`                               | Slow end       | Gentle landing           |
| `cubic-bezier(0.68, -0.55, 0.265, 1.55)` | Bounce         | Flip cards               |

---

## 📱 Responsive Sizes

| Device         | Perspective | Card Height |
| -------------- | ----------- | ----------- |
| Desktop        | 1200px      | 350px       |
| Tablet (768px) | 1000px      | 300px       |
| Mobile (480px) | 800px       | 250px       |

---

## 🔧 Debugging Tips

**Problem: Back face shows when flipped**
→ Add `backface-visibility: hidden` to BOTH faces

**Problem: No 3D effect**
→ Check: `perspective`, `transform-style: preserve-3d`, `position: absolute`

**Problem: Janky animation**
→ Add `will-change: transform`

**Problem: Parent overflow hides card**
→ Add `overflow: visible` to parent

---

## ⚙️ Performance Tricks

```css
/* GPU Acceleration */
will-change: transform;
transform: translateZ(0);
backface-visibility: hidden;
```

```javascript
// Smooth 60fps
requestAnimationFrame(() => {
  inner.style.transform = `rotateY(${angle}deg)`;
});
```

---

## 🎯 Common Angles

| Rotation | Effect                        |
| -------- | ----------------------------- |
| `0deg`   | Front face visible            |
| `90deg`  | Card "edge-on"                |
| `180deg` | Back face visible             |
| `270deg` | Card "edge-on" (other side)   |
| `360deg` | Full rotation = back to front |

---

## 💡 Remember!

✅ 3 layers needed: **wrapper** → **inner** → **front/back**  
✅ `perspective` on **wrapper**  
✅ `preserve-3d` on **inner**  
✅ `backface-visibility: hidden` on **front & back**  
✅ Back face needs `transform: rotateY(180deg)`

---

## 🔗 Coordinate System

```
         Y (rotateY)
         ↑
         |
    ←----+---→ (rotateX)
         |
      Z-depth
```

- `rotateX`: Flip top-to-bottom
- `rotateY`: Flip left-to-right ← Used for card flip
- `rotateZ`: Twist/spin

---

## 📚 Files Reference

| File                         | Purpose                       |
| ---------------------------- | ----------------------------- |
| `index.html`                 | Main portfolio with 3D skills |
| `styles.css`                 | All 3D CSS code               |
| `script.js`                  | 3D JavaScript handlers        |
| `TUTORIAL_3D_UNTUK_KELAS.md` | Detailed explanations         |
| `DEMO_3D_INTERAKTIF.html`    | Interactive examples          |
| `PANDUAN_PENGAJAR_3D.md`     | Teacher guide                 |

---

## 🚀 Now You're Ready!

Go build amazing 3D experiences! 💪✨
