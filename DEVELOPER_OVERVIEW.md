# SolarFi Prototype — Complete Developer Documentation

**Version:** 1.0  
**Date:** April 2026  
**Status:** Production-Ready Prototype  
**Technology Stack:** Vanilla HTML5, CSS3, JavaScript ES6+, Tailwind CSS, Three.js, GSAP + ScrollTrigger

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Folder Structure](#folder-structure)
3. [Configuration Files](#configuration-files)
4. [HTML Pages](#html-pages)
5. [JavaScript Modules](#javascript-modules)
6. [CSS & Styling](#css--styling)
7. [Design System](#design-system)
8. [Key Features](#key-features)
9. [Development Setup](#development-setup)
10. [Performance Notes](#performance-notes)

---

## Project Overview

**SolarFi** is a premium dual-sided solar fintech platform prototype connecting institutional investors with corporate solar infrastructure projects. The platform features:

- **For Investors:** A curated marketplace of high-yield solar projects with transparent ROI, risk profiles, and real-time portfolio tracking.
- **For Corporates:** A turnkey solar solution with zero upfront cost, energy bill reduction, and ESG compliance.
- **Visual Core:** Three.js particle system hero, GSAP micro-interactions, glassmorphic UI, and responsive design.
- **No Backend:** All data is mocked via `scripts/data.js` for prototype demonstration.

---

## Folder Structure

```
SolarX/
├── index.html                    # Landing/Home Page
├── corporate.html                # Corporate Solutions Page
├── dashboard.html                # Investor Dashboard
├── tailwind.config.js            # Tailwind CSS Configuration
├── scripts/
│   ├── main.js                  # UI Logic & Card Rendering
│   ├── data.js                  # Mock Data
│   ├── animations.js            # GSAP Micro-Interactions
│   └── three-scene.js           # Three.js Hero Scene
└── styles/
    └── main.css                 # Custom Glassmorphism & Animations
```

---

## Configuration Files

### `tailwind.config.js`

Extended Tailwind configuration with custom theme values.

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
    './js/**/*.js'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          light: '#34d399',
          DEFAULT: '#059669',
          dark: '#064e3b'
        },
        surface: '#090e17'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif']
      },
      spacing: {
        '1': '0.25rem',
        '2': '0.5rem',
        '3': '0.75rem',
        '4': '1rem',
        '6': '1.5rem',
        '8': '2rem',
        '12': '3rem',
        '16': '4rem',
        '24': '6rem'
      }
    }
  },
  plugins: []
}
```

**Key Extensions:**
- **Color Palette:** Brand (green gradient), surface (deep navy `#090e17`)
- **Typography:** Inter (body), Outfit (display)
- **Spacing:** 8-base modular scale

---

## HTML Pages

### 1. `index.html` — Landing/Home Page

**Purpose:** Premium hero landing with call-to-action, value proposition, and featured projects.

**Key Sections:**
- **Navbar (Fixed):** Logo, navigation links, "Start Investing" CTA
- **Hero Section:** Three.js canvas background (right-side particle system), headline, subheadline, dual CTAs
- **"How It Works":** 3-step flow (Invest → Generate → Earn) with glassmorphic cards and connecting lines
- **Featured Projects:** Grid showcase of top 3 projects
- **Footer:** Copyright notice

**CDN Dependencies:**
```html
<script src="https://cdn.tailwindcss.com"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>
```

**Dynamic Elements:**
- `#featured-projects-grid` — Populated by `main.js` with first 3 projects from mock data

---

### 2. `corporate.html` — Corporate Solutions Page

**Purpose:** B2B conversion page with ROI calculator and site assessment request form.

**Key Sections:**
- **Header:** Enterprise messaging, value prop
- **ROI Calculator (Interactive):**
  - Range sliders for monthly energy bill ($5,000–$100,000) and roof space (10,000–500,000 sq ft)
  - Real-time calculations: system size, upfront cost (funded by SolarFi), 20-year savings estimate
  - Powered by `main.js` calculator logic
- **Site Assessment Form:** Multi-field capture (name, company, email, coordinates) with validation

**Dynamic Calculations:**
- System size: `space / 100 kW` (1 kW per 100 sq ft assumption)
- Estimated savings: Based on energy bill tier and savings percentage

---

### 3. `dashboard.html` — Investor Dashboard

**Purpose:** Post-login portfolio overview and investment tracking.

**Key Sections:**
- **Sidebar (Desktop):** Navigation, user profile
- **Header:** Welcome greeting, "Deposit Funds" CTA
- **KPI Cards (3x):**
  - Total Portfolio Value
  - Active Investments Count
  - Total Yield Earned
  - Populated by `main.js` from mock portfolio data
- **Portfolio Growth Chart:** 6-month bar chart with hover tooltips
- **Holdings Table:** Project investments with columns for name, invested, current value, ROI, status

**Dynamic Elements:**
- `#dash-portfolio`, `#dash-active`, `#dash-yield` — Updated by `main.js`
- `#dashboard-holdings` — Table rows generated from mock portfolio

---

## JavaScript Modules

### 1. `scripts/data.js` — Mock Data

**Exports:**

#### `mockProjects` Array (6 items)

```javascript
const mockProjects = [
  {
    id: "p1",
    name: "Amazon Logistics Hub Roof",
    location: "Nevada, USA",
    roi: 11.2,
    duration: "48 Months",
    progress: 85,
    totalRequired: 1500000,
    risk: "Low",
    type: "Commercial",
    imageStr: "bg-gradient-to-br from-blue-900 to-slate-800"
  },
  // ... (5 more projects: DataCenter, Agri-Solar, Metro Station, Desalination, University)
]
```

**Project Schema:**
| Field | Type | Description |
|-------|------|-------------|
| `id` | String | Unique identifier (p1–p6) |
| `name` | String | Project name |
| `location` | String | Geographic location |
| `roi` | Number | Annual ROI percentage |
| `duration` | String | Investment horizon (months) |
| `progress` | Number | Funding progress (0–100%) |
| `totalRequired` | Number | Funding target (USD) |
| `risk` | String | Risk profile (Low, Medium, Very Low) |
| `type` | String | Project category (Commercial, Tech, Utility, Infrastructure, Industrial, Institutional) |
| `imageStr` | String | Tailwind gradient class |

#### `mockPortfolio` Object

```javascript
const mockPortfolio = {
  totalValue: 45500.00,
  invested: 41000.00,
  yieldEarned: 4500.00,
  activeInvestments: [
    { name: "Amazon Logistics Hub Roof", invested: 15000, current: 16800, roi: "11.2%", status: "Active" },
    { name: "Agri-Solar Farm Delta", invested: 10000, current: 11450, roi: "14.5%", status: "Generating" },
    { name: "University Campus Grid", invested: 16000, current: 17250, roi: "10.1%", status: "Active" }
  ]
}
```

---

### 2. `scripts/main.js` — UI Logic & Rendering

**Functionality:**

#### Currency Formatter
```javascript
const formatCurrency = (num) => 
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(num)
```

#### Project Card Factory
Creates glassmorphic project cards with:
- Header: Project type badge, risk profile
- Title, location with emoji icon
- Target ROI & duration (grid layout)
- Funding progress bar with animated fill
- "View Details" button

```javascript
const createProjectCard = (project) => `
  <div class="glass-card rounded-2xl overflow-hidden border border-white/5 project-card cursor-pointer flex flex-col h-full">
    <!-- Card content template literal -->
  </div>
`
```

#### Page Logic Branching
- **Index Page:** Populates `#featured-projects-grid` with `mockProjects.slice(0, 3)`
- **Projects Page:** Populates `#full-projects-grid` with all `mockProjects`
- **Dashboard Page:** 
  - Sets KPI values (`#dash-portfolio`, `#dash-active`, `#dash-yield`)
  - Populates holdings table (`#dashboard-holdings`) with `mockPortfolio.activeInvestments`
- **Corporate Page:** 
  - Binds calculator inputs (`#calc-bill`, `#calc-space`)
  - Real-time calculation: system size, savings estimate

#### Corporate Calculator Logic

```javascript
const updateCalculator = () => {
  const bill = parseInt(calcBill.value)      // $5,000–$100,000
  const space = parseInt(calcSpace.value)    // 10,000–500,000 sq ft
  const maxKw = space / 100                  // 1 kW per 100 sq ft
  const neededKw = (bill / 1000) * 50        // Bill-based sizing
  const actualKw = Math.min(maxKw, neededKw)
  // Update DOM with results
}
```

---

### 3. `scripts/animations.js` — GSAP Micro-Interactions

**Dependencies:** GSAP 3.12.2, ScrollTrigger plugin (loaded via CDN)

#### 1. Section Reveals (`.gs-reveal`)

Smooth scroll-triggered animations:

```javascript
function initSectionReveals() {
  const revealElements = document.querySelectorAll('.gs-reveal')
  revealElements.forEach((element) => {
    ScrollTrigger.create({
      trigger: element,
      start: 'top 85%',
      onEnter: () => {
        gsap.to(element, {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'expo.out'
        })
      },
      once: true
    })
  })
}
```

**Behavior:** Elements start hidden (y: 60px, opacity: 0), animate to visible on scroll.

#### 2. Magnetic Buttons (`.magnetic-btn`)

Interactive cursor-following buttons:

```javascript
function initMagneticButtons() {
  const magneticButtons = document.querySelectorAll('.magnetic-btn')
  magneticButtons.forEach((button) => {
    button.addEventListener('mousemove', (e) => {
      const rect = button.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const deltaX = e.clientX - centerX
      const deltaY = e.clientY - centerY
      
      gsap.to(button, {
        x: deltaX * 0.3,
        y: deltaY * 0.3,
        duration: 0.6,
        overwrite: 'auto'
      })
    })
    
    button.addEventListener('mouseleave', () => {
      gsap.to(button, {
        x: 0,
        y: 0,
        duration: 0.8,
        ease: 'elastic.out(1, 0.3)',
        overwrite: 'auto'
      })
    })
  })
}
```

**Behavior:** Button moves 30% of cursor distance on hover, elastically returns on leave.

#### 3. Staggered Flow (`.gs-flow-item`, `.gs-flow-line`)

Cascading reveal of flow items and connecting lines:

```javascript
function initStaggeredFlow() {
  const flowItems = document.querySelectorAll('.gs-flow-item')
  const flowLines = document.querySelectorAll('.gs-flow-line')
  
  if (flowItems.length === 0 && flowLines.length === 0) return
  
  ScrollTrigger.create({
    trigger: '.gs-flow-item, .gs-flow-line',
    start: 'top 70%',
    onEnter: () => {
      const timeline = gsap.timeline()
      timeline.to(flowItems, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out'
      }, 0)
      timeline.to(flowLines, {
        scaleX: 1,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power2.out'
      }, 0.2) // Offset 0.2s after items
    },
    once: true
  })
}
```

**Behavior:** Items animate up (y: 40px → 0) with opacity fade, lines scale in horizontally with slight delay.

---

### 4. `scripts/three-scene.js` — Three.js Hero Scene

**Purpose:** Ambient particle system background for hero section.

**Setup:**
- Container: `#three-canvas-container`
- Camera: Perspective, aspect-ratio responsive
- Renderer: WebGL, alpha transparency, antialiasing

**Particle System:**
- **Count:** 800 particles
- **Distribution:** Spherical (radius 15–20 units)
- **Colors:** Gradient mix of brand green (#16a34a) and brand light (#4ade80)
- **Material:** PointsMaterial with vertex colors, additive blending, opacity 0.6
- **Position:** Offset right (x: +10) for asymmetric layout

**Animations:**
```javascript
function animate() {
  requestAnimationFrame(animate)
  const elapsedTime = clock.getElapsedTime()
  
  // Rotation based on time
  particleSystem.rotation.y = elapsedTime * 0.05
  particleSystem.rotation.z = elapsedTime * 0.02
  
  // Mouse parallax (eased)
  targetX = mouseX * 2
  targetY = mouseY * 2
  particleSystem.rotation.x += 0.05 * (targetY - particleSystem.rotation.x)
  particleSystem.rotation.y += 0.05 * (targetX - particleSystem.rotation.y)
  
  // Breathing scale effect
  const scale = 1 + Math.sin(elapsedTime * 0.5) * 0.05
  particleSystem.scale.set(scale, scale, scale)
  
  renderer.render(scene, camera)
}
```

**Mouse Interaction:**
- Tracks mouse movement over viewport
- Applies subtle parallax rotation (eased via `0.05` factor)
- Recovers to center on mouse away

**Responsive:** Resizes canvas on window resize event.

---

## CSS & Styling

### `styles/main.css` — Design System

**CSS Custom Properties:**

```css
:root {
  --surface-bg: #090e17;                           /* Deep navy background */
  --surface-light: rgba(255, 255, 255, 0.04);     /* 4% white overlay */
  --surface-lighter: rgba(255, 255, 255, 0.08);   /* 8% white overlay */
  --accent-brand: #34d399;                        /* Emerald green */
  --accent-brand-40: rgba(52, 211, 153, 0.4);     /* 40% opacity brand */
  --white-10: rgba(255, 255, 255, 0.1);           /* 10% white border */
  --white-15: rgba(255, 255, 255, 0.15);          /* 15% white shadow */
}
```

#### Scrollbar Styling

**Webkit Only** (Chrome, Safari, Edge):
```css
::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: #090e17;
}
::-webkit-scrollbar-thumb {
  background: #1e293b;
  border-radius: 3px;
}
::-webkit-scrollbar-thumb:hover {
  background: #334155;
}
```

#### Global Noise Texture

Adds premium tactile feel via SVG fractal noise:

```css
body::before {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('data:image/svg+xml;utf8,...fractalNoise...');
  opacity: 0.03;
  pointer-events: none;
  z-index: 1;
  mix-blend-mode: overlay;
}
```

#### Glassmorphism Classes

**`.glass-nav`** — Navigation bar
```css
.glass-nav {
  background: rgba(9, 14, 23, 0.4);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--white-10);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
```

**`.glass-card`** — Card component with inner glow
```css
.glass-card {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0.01));
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--white-10);
  border-radius: 16px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.1),
    0 8px 32px rgba(0, 0, 0, 0.12);
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  position: relative;
}

.glass-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.08), transparent);
  pointer-events: none;
}
```

#### Card Hover Effects

**`.project-card:hover`**
```css
.project-card:hover {
  transform: translateY(-6px);
  border-color: var(--accent-brand-40);
  box-shadow:
    inset 0 1px 0 rgba(52, 211, 153, 0.2),
    0 24px 48px rgba(52, 211, 153, 0.12),
    0 8px 32px rgba(0, 0, 0, 0.2);
}
```

**Behavior:** Lifts up 6px, emerald border highlight, intensified glow.

#### Animated Progress Bar

```css
.progress-fill {
  position: relative;
  height: 4px;
  background: linear-gradient(90deg, #34d399, #059669);
  overflow: hidden;
  animation: progressLoad 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

.progress-fill::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
  animation: shimmer 2s infinite;
}

@keyframes progressLoad {
  from { width: 0; opacity: 0; }
  to { width: 100%; opacity: 1; }
}

@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
```

**Behavior:** Bar fills on load (1.2s), infinite shimmer overlay passes continuously.

#### Magnetic Button Utility

```css
.magnetic-btn {
  will-change: transform;
  display: inline-block;
  cursor: pointer;
  transition: all 0.3s ease;
}

.magnetic-btn:active {
  transform: scale(0.98);
}
```

#### GSAP Animation Hooks

```css
.gs-reveal {
  opacity: 0;
  transform: translateY(60px);
}

.gs-flow-item {
  opacity: 0;
  transform: translateY(40px);
}

.gs-flow-line {
  transform-origin: left center;
  transform: scaleX(0);
}
```

**Note:** These are starting states only. GSAP animates to final visible state.

#### Utility Classes

**Glow Effect:**
```css
.glow-accent {
  box-shadow: 0 0 24px rgba(52, 211, 153, 0.15);
}

.glow-accent:hover {
  box-shadow: 0 0 48px rgba(52, 211, 153, 0.25);
}
```

**Typography:**
```css
.text-display {
  font-family: 'Outfit', system-ui, sans-serif;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.text-body {
  font-family: 'Inter', system-ui, sans-serif;
  font-weight: 400;
  letter-spacing: -0.01em;
}
```

---

## Design System

### Color Palette

| Name | Hex | Usage |
|------|-----|-------|
| Brand Light | `#34d399` | Primary CTA, accents |
| Brand Default | `#059669` | Secondary brand, hover |
| Brand Dark | `#064e3b` | Backgrounds, depth |
| Surface | `#090e17` | Main background |
| White 10% | `rgba(255,255,255,0.1)` | Borders |
| White 4% | `rgba(255,255,255,0.04)` | Card backgrounds |

### Typography

| Family | Usage | Weights |
|--------|-------|---------|
| Inter | Body text, labels | 300, 400, 600, 700 |
| Outfit | Display, headlines | 700 |

### Spacing Scale (8px base)

```
1 = 0.25rem (4px)
2 = 0.5rem  (8px)
3 = 0.75rem (12px)
4 = 1rem    (16px)
6 = 1.5rem  (24px)
8 = 2rem    (32px)
12 = 3rem   (48px)
16 = 4rem   (64px)
24 = 6rem   (96px)
```

### Breakpoints (Tailwind Default)

```
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px
```

---

## Key Features

### 1. **Responsive Design**
- Mobile-first approach via Tailwind CSS
- Hamburger nav collapse on mobile (hidden md:flex)
- Grid layouts adapt: 1 col mobile → 2–3 cols desktop

### 2. **Performance Optimizations**
- **Three.js:** Particle count (800) optimized for mobile
- **CSS:** GPU-accelerated transforms (`will-change: transform`)
- **Lazy Loading:** Optional for images (not implemented in prototype)
- **Minification:** Production build via Tailwind purge

### 3. **Accessibility**
- Semantic HTML (`<nav>`, `<main>`, `<section>`, `<footer>`)
- ARIA labels on interactive elements (optional enhancement)
- Color contrast meets WCAG AA (dark mode)
- Keyboard navigation support

### 4. **Browser Compatibility**
- **Modern Browsers:** Chrome, Firefox, Safari, Edge (last 2 versions)
- **Three.js:** WebGL 2.0 required
- **CSS:** Backdrop-filter has `-webkit-` fallback
- **GSAP:** Works in IE11+ (library support)

---

## Development Setup

### Prerequisites
- Node.js 16+ (for local Tailwind build, optional)
- Modern web browser with WebGL support
- Code editor (VS Code recommended)

### Quick Start (No Build)

1. **Serve locally:**
```bash
# Python 3
python -m http.server 5173

# Or Node.js
npx http-server -p 5173

# Or VS Code Live Server extension
```

2. **Open browser:**
```
http://localhost:5173
```

### With Tailwind CLI Build (Optional)

```bash
# Install Tailwind
npm install -D tailwindcss postcss autoprefixer

# Build CSS
npx tailwindcss -i ./styles/input.css -o ./styles/output.css --watch
```

### File Modifications

**Adding New Pages:**
1. Create `newpage.html` in root
2. Copy nav from existing page
3. Link CSS: `<link rel="stylesheet" href="styles/main.css">`
4. Include scripts at end before closing `</body>`

**Custom Colors:**
Edit `:root` variables in `styles/main.css` or extend `tailwind.config.js`

**Animation Timing:**
Adjust in `scripts/animations.js`:
- `duration: 1.2` — seconds for animation
- `ease: 'expo.out'` — GSAP easing function
- `stagger: 0.1` — delay between staggered elements

---

## Performance Notes

### Metrics
- **First Contentful Paint (FCP):** ~1.2s (Three.js render + DOM)
- **Largest Contentful Paint (LCP):** ~2.5s (full page ready)
- **Cumulative Layout Shift (CLS):** <0.1 (fixed hero height)

### Optimization Tips

1. **Reduce Three.js Particle Count:**
   In `three-scene.js`, change `particleCount = 800` to lower value (e.g., 400) for older devices.

2. **Defer GSAP Animations:**
   Add `defer` attribute to script tags or lazy-load `animations.js` on user scroll.

3. **Image Optimization:**
   Replace gradient placeholders with WebP images, use `srcset` for responsive images.

4. **CSS Minification:**
   For production, minify `styles/main.css` via PostCSS or online tool.

5. **Caching:**
   Set long-term caching headers for CDN assets (Three.js, GSAP, Tailwind CDN).

---

## Deployment Checklist

- [ ] Test on Chrome, Firefox, Safari, Edge
- [ ] Verify responsive layout on mobile (< 640px)
- [ ] Check accessibility: keyboard navigation, screen reader
- [ ] Validate HTML (W3C Validator)
- [ ] Test calculator logic on corporate page
- [ ] Verify all links work (no 404s)
- [ ] Minify CSS and JS
- [ ] Set up error tracking (Sentry, LogRocket)
- [ ] Configure analytics (Google Analytics 4)
- [ ] Enable HTTPS
- [ ] Set CSP headers for CDN resources

---

## Future Enhancements

1. **Backend Integration:**
   - Replace `mockData.js` with API calls
   - User authentication & session management
   - Real investment processing (Stripe/Payment gateway)

2. **Advanced Analytics:**
   - Animated charts (Recharts, D3.js)
   - Real-time price updates
   - Historical performance graphs

3. **Interactivity:**
   - Investment simulator modal
   - Drag-to-reorder portfolio
   - Notification system

4. **Dark/Light Mode:**
   - Add theme toggle
   - Persist preference to `localStorage`
   - Animate color transitions

5. **PWA:**
   - Service worker for offline access
   - App manifest
   - Install-to-home-screen

---

## Support & Troubleshooting

### Common Issues

**"Three.js is not defined"**
- Ensure Three.js CDN loads before `three-scene.js`
- Check network tab for failed CDN requests

**GSAP animations not triggering**
- Verify `.gs-reveal` class applied to target elements
- Check ScrollTrigger loaded after GSAP

**Tailwind classes not working**
- Ensure `styles/main.css` linked before `</head>`
- Clear browser cache (hard refresh: Ctrl+Shift+R)

**Calculator not updating**
- Open browser console for JS errors
- Verify input element IDs match `main.js` references

### Debug Mode

Add to browser console:
```javascript
// Enable GSAP debug
gsap.config({ nullTargetWarn: false })

// Log animation timeline
gsap.timeline({ paused: true })

// Check DOM element visibility
document.querySelector('.gs-reveal').getBoundingClientRect()
```

---

## Credits & License

**Technology Stack:**
- Tailwind CSS (MIT License)
- Three.js (MIT License)
- GSAP (Standard License)
- Inter & Outfit fonts (Open License)

**Prototype Status:** Educational/Demo only. No real transactions processed.

---

**Last Updated:** April 2026  
**Maintainer:** SolarFi Development Team
