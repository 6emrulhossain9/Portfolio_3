# ⌨️ Cybersecurity, Cloud & Web Engineering Portfolio (v3.0)

> A retro-modern personal portfolio for **Md. Emrul Hossain** combining crisp pixel-terminal typography, a live simulated security audit log, and an interactive **84-key 75% 3D mechanical keyboard** built with Three.js.

![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-0.187-000000?style=flat-square&logo=threedotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-12-FF4154?style=flat-square)

---

## Preview

<p align="center">
  <img src="docs/preview.png" alt="Portfolio v3.0 hero with simulated audit log and exploding 3D keycaps" width="100%" />
</p>

<p align="center">
  <img src="docs/keyboard.png" alt="Interactive 84-key 75% 3D mechanical skills keyboard" width="100%" />
</p>

---

## Features

- **Interactive 84-Key 3D Skills Keyboard** — Custom procedural 75% mechanical keyboard (`KeyboardStage3D.tsx`, `lib/three/keyboard-geometry.ts`, `lib/three/keycap-icons.ts`) featuring *Explode 4 Layers*, *Scatter Wave*, tactile hover audio, real keyboard typing response, and single-click 3D keycap inspection (`Keycap3DPreview.tsx` & `KeyStageModal.tsx`).
- **Simulated Security Audit Hero** — Animated `audit.log` terminal demonstrating recon, OWASP, crypto, cloud, and reporting workflows with replay control.
- **Pixel-Terminal Design System** — Paired `Jersey 25`, `Plus Jakarta Sans`, and `JetBrains Mono` typography with light/dark theme switching (`FloatingControls.tsx`).
- **Complete Portfolio Sections** — Skills Matrix, Focus Areas, Projects Showcase, Experience, Track Record, Recognition, Education, and Contact Footer.
- **Choreography & Utility Tests** — Dedicated test suites for keyboard choreography and portfolio helpers (`lib/keyboard-choreography.test.ts`, `lib/portfolio-utils.test.ts`).

## Project Structure

```text
.
├── app/
│   ├── apple-icon.tsx
│   ├── globals.css
│   ├── icon.svg
│   ├── layout.tsx      # Fonts, viewport & SEO metadata
│   └── page.tsx
├── components/         # Hero, KeyboardStage3D, Keycap3DPreview, Projects, Skills, FocusAreas, Experience, Education, Contact
├── docs/
│   ├── preview.png     # Hero screenshot
│   └── keyboard.png    # 3D mechanical keyboard screenshot
├── hooks/
└── lib/
    ├── three/          # Procedural 3D keyboard geometry, keycap icons & scene utilities
    ├── keyboard-choreography.ts
    ├── portfolio-data.ts
    └── portfolio-utils.ts
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## Author

**Md. Emrul Hossain** — [@6emrulhossain9](https://github.com/6emrulhossain9)
