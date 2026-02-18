# Techzium — AI-Powered Customer Care Platform

> Transforming telecom customer service for the Gulf region with intelligent automation, real-time analytics, and zero wait times.

![React](https://img.shields.io/badge/React-18-blue?logo=react) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?logo=tailwindcss) ![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)

---

## 🚀 Overview

Techzium is a modern web application showcasing an AI-powered customer care solution built for telecom operators. The platform enables customers to book appointments, get instant AI assistance, track wait times, and manage all telecom services from a single interface.

## ✨ Features

- **Smart Booking** — Book branch visits instantly with real-time availability
- **AI Assistant** — 24/7 conversational assistant for account queries and troubleshooting
- **Live Wait Times** — Real-time branch queue tracking and route optimization
- **Service Catalog** — SIM cards, bill payments, plan upgrades, internet setup, device repair & more
- **Responsive Design** — Fully optimized for mobile, tablet, and desktop
- **Animated UI** — Smooth animations powered by Framer Motion

## 📄 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page with hero, services overview, AI section, journey, and CTA |
| About | `/about` | Company info, mission, vision, core values, and leadership team |
| Services | `/services` | Detailed breakdown of all telecom services with features and pricing |
| Contact | `/contact` | Book a demo form and contact information |

## 🛠️ Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS + custom design tokens (HSL color system)
- **Components:** shadcn/ui
- **Animations:** Framer Motion
- **Routing:** React Router v6
- **State Management:** TanStack React Query

## 🎨 Design System

The project uses a teal/dark navy palette with CSS custom properties for theming:

- `--primary` — Teal accent (`168 80% 32%`)
- `--dark-surface` — Dark navy (`210 40% 11%`)
- `--teal-glow` / `--teal-muted` — Gradient and muted teal tones
- Custom utility classes: `gradient-teal`, `gradient-dark`, `glass-card`, `dark-card`
- Font: **Plus Jakarta Sans**

## 📦 Getting Started

```bash
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to project directory
cd <YOUR_PROJECT_NAME>

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:8080`.

## 📁 Project Structure

```
src/
├── assets/          # Images and static assets
├── components/
│   ├── ui/          # shadcn/ui components
│   ├── Navbar.tsx   # Sticky navigation header
│   ├── Footer.tsx   # Site-wide footer
│   ├── HeroSection.tsx
│   ├── ChallengeSection.tsx
│   ├── ServicesSection.tsx
│   ├── AISection.tsx
│   ├── JourneySection.tsx
│   └── CTASection.tsx
├── pages/
│   ├── Index.tsx    # Home page
│   ├── About.tsx    # About page
│   ├── Services.tsx # Services detail page
│   ├── Contact.tsx  # Contact / Book Demo page
│   └── NotFound.tsx # 404 page
├── hooks/           # Custom React hooks
├── lib/             # Utility functions
├── App.tsx          # Root component with routing
├── main.tsx         # Entry point
└── index.css        # Global styles & design tokens
```

## 🌍 Deployment

Deploy via [Lovable](https://lovable.dev) by clicking **Share → Publish**, or self-host using the Vite build:

```bash
npm run build
```

Output will be in the `dist/` folder, ready for any static hosting provider.

## 📬 Contact

- **Email:** hello@techzium.com
- **Location:** Doha, Qatar
- **Pilot:** Muscat, Oman

---

Built with ❤️ by Techzium
