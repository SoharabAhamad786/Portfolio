# Soharab Ahamad — 3D Animated Portfolio

A stunning 3D animated portfolio built with React, Three.js, and Framer Motion.

## 🚀 Quick Start

### Prerequisites
- Node.js v16+ installed
- VS Code

### Installation & Running

```bash
# 1. Navigate to the project folder
cd soharab-portfolio

# 2. Install dependencies (takes ~2-3 minutes)
npm install

# 3. Start the development server
npm start
```

The portfolio opens automatically at **http://localhost:3000**

---

## ✨ Features

- **3D Animated Hero** — Interactive Three.js sphere with orbiting particles, rings, and a star field
- **Custom Cursor** — Glowing dot cursor with a smooth trailing ring
- **Smooth Scrolling** — Framer Motion scroll-triggered animations throughout
- **Typing Effect** — Animated role typewriter in the hero section
- **Interactive Projects** — Expandable project cards with tech stacks
- **Skill Bars** — Animated progress bars for all skill categories
- **Timeline Experience** — Vertical timeline for work history
- **Contact Section** — Copy-to-clipboard for email & phone
- **Responsive Design** — Works on mobile, tablet, and desktop

## 📁 Project Structure

```
soharab-portfolio/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Scene3D.js      # Three.js 3D scene
│   │   ├── Navbar.js       # Navigation bar
│   │   ├── Hero.js         # Landing section
│   │   ├── About.js        # About & Education
│   │   ├── Skills.js       # Skills & Certifications
│   │   ├── Projects.js     # Project showcase
│   │   ├── Experience.js   # Work experience
│   │   └── Contact.js      # Contact & links
│   ├── App.js              # Root component
│   └── index.js            # Entry point
└── package.json
```

## 🎨 Tech Stack

- **React 18** — UI framework
- **Three.js + @react-three/fiber** — 3D rendering
- **@react-three/drei** — Three.js helpers
- **Framer Motion** — Animations
- **Google Fonts** — Syne + DM Mono typography

## 🛠 Customization

Edit `src/components/` files to update content. All data is inline in each component for easy editing.
