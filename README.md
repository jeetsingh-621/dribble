# Dribbble Clone - Next.js & Tailwind CSS

A premium, interactive Dribbble landing page clone built with **Next.js 14**, **Tailwind CSS**, and **Framer Motion**. This project features production-level folder structure, smooth animations, and a fully responsive design including a dynamic sticky navigation bar.

## ✨ Features

- **Dynamic Sticky Navbar**: Smooth transition from a full menu to a sticky search-focused layout on scroll.
- **Interactive Hero Section**: High-quality video slider with designer profiles and smooth transitions.
- **Project Grid**: Responsive masonry-like grid displaying high-quality design shots with hover effects.
- **Category Slider**: Horizontal scrolling category navigation for easy browsing.
- **Staggered Animations**: Entrance animations for navigation links and UI elements using Framer Motion.
- **Mobile Responsive**: Custom mobile menu with accordion dropdowns for a seamless experience on all devices.
- **Modern UI/UX**: Premium aesthetic using Dribbble's color palette and typography.

## 🚀 Tech Stack

- **Framework**: [Next.js 14 (App Router)](https://nextjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Remix Icon](https://remixicon.com/)
- **Components**: Functional React Components with Hooks.

## 🛠️ Setup Instructions

### 1. Clone the repository
```bash
git clone <repository-url>
cd dribble
```

### 2. Install dependencies
Make sure you have [Node.js](https://nodejs.org/) installed.
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📂 Project Structure

- `app/`: Next.js App Router files (Layouts, Pages, Globals).
- `components/`:
  - `home/`: Page-specific sections (Hero, ProjectGrid, CategorySlider).
  - `layout/`: Global components (Navbar, Footer, BottomBanner).
  - `ui/`: Reusable UI elements (Button, ScrollToTop).
- `constants/`: Configuration files and static data like `NAV_LINKS`, `PROJECTS`, etc.
- `public/`: Static assets (Videos, Icons).

## 🎨 Customization

Colors and theme variables are managed in `tailwind.config.mjs` and `app/globals.css`. You can easily tweak the `--primary` and `--secondary` colors to match your branding.

---
Built with ❤️ by Antigravity
