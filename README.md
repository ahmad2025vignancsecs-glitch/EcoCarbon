<p align="center">
  <img src="https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=white&style=for-the-badge" />
  <img src="https://img.shields.io/badge/Vite-6.3.5-646CFF?logo=vite&logoColor=white&style=for-the-badge" />
  <img src="https://img.shields.io/badge/TailwindCSS-4.1-06B6D4?logo=tailwindcss&logoColor=white&style=for-the-badge" />
  <img src="https://img.shields.io/badge/TypeScript-React-3178C6?logo=typescript&logoColor=white&style=for-the-badge" />
</p>

# 🌿 EcoCarbon Grid

> **Pioneering India's First Carbon-Negative Grid** — An integrated mobility solution designed for **SIH 2025** that combines roadside pollution purification (EcoReflect) with vehicle-based carbon capture (CarbonLoop) to create a truly circular carbon economy.

---

## 🎯 Overview

**EcoCarbon Grid** is a smart-city dashboard application that provides real-time monitoring and management of urban air quality, carbon capture infrastructure, and pollution data. The platform aims to:

- **Reduce urban air pollution by 40%** through distributed roadside and vehicle infrastructure
- **Capture 100,000 tons of CO₂ annually** via a network of IoT-enabled carbon capture hubs
- **Convert captured carbon into synthetic fuels**, lowering net carbon footprint of transportation
- **Provide real-time data** for city planners, health authorities, and citizens

---

## 🚀 Features

### 📊 Dashboard
Real-time overview of air quality metrics including:
- **AQI (Air Quality Index)** with live status indicators
- **Gas-level stats** — NOx, CO₂, PM2.5, SO₂ with trend indicators
- **Pollution trend charts** — interactive area & line charts (AQI Index, NOx Levels)
- **Carbon Capture Hub status** — node fill levels, active/idle/warning states, and logistics management

### 🗺️ Pollution Map
Interactive geographic visualization of pollution data across monitored regions.

### 🚗 Vehicle Carbon Capture
Interface for managing and monitoring vehicl-based carbon capture (CarbonLoop) systems.

### ⚡ Workflow
Process management and automation for carbon capture operations and maintenance workflows.

### ℹ️ About
Details on the EcoCarbon vision, mission, environmental impact, smart-city integration, and scalability.

---

## 🛠️ Tech Stack

| Layer            | Technology                                                     |
| ---------------- | -------------------------------------------------------------- |
| **Framework**    | React 18.3 + TypeScript                                       |
| **Build Tool**   | Vite 6.3                                                       |
| **Styling**      | Tailwind CSS 4.1                                               |
| **Routing**      | React Router 7                                                 |
| **Charts**       | Recharts                                                       |
| **Animations**   | Framer Motion                                                  |
| **UI Primitives**| Radix UI (Accordion, Dialog, Dropdown, Tabs, Tooltip, etc.)    |
| **Icons**        | Lucide React                                                   |
| **Drag & Drop**  | React DnD                                                      |

---

## 📁 Project Structure

```
EcoCarbon/
├── index.html                  # Entry HTML
├── vite.config.ts              # Vite configuration (React + Tailwind plugins)
├── package.json
├── postcss.config.mjs
│
├── src/
│   ├── main.tsx                # App bootstrap & root render
│   ├── styles/
│   │   ├── index.css           # Global styles entry
│   │   ├── tailwind.css        # Tailwind directives
│   │   ├── theme.css           # Design tokens & CSS custom properties
│   │   └── fonts.css           # Font-face declarations
│   │
│   └── app/
│       ├── App.tsx             # Root component with RouterProvider
│       ├── routes.tsx          # Route definitions (5 pages)
│       ├── utils.ts            # Utility functions (cn helper)
│       ├── layouts/
│       │   └── MainLayout.tsx  # Sidebar + header + responsive shell
│       ├── pages/
│       │   ├── Dashboard.tsx   # Main analytics dashboard
│       │   ├── Map.tsx         # Pollution map view
│       │   ├── VehicleCapture.tsx  # Carbon capture management
│       │   ├── Workflow.tsx    # Workflow automation
│       │   └── About.tsx       # Project vision & mission
│       └── components/
│           ├── ui/             # 48 reusable Radix-based UI components
│           └── figma/          # Figma-synced component(s)
│
├── guidelines/
│   └── Guidelines.md           # Development guidelines
└── ATTRIBUTIONS.md             # Licenses & credits
```

---

## ⚡ Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd EcoCarbon

# Install dependencies
npm install
```

### Development

```bash
# Start the dev server (default: http://localhost:5173)
npm run dev
```

### Production Build

```bash
# Create an optimized production bundle
npm run build
```

---

## 🖥️ UI Highlights

- **Dark theme** with a sleek slate/navy palette (`#0f172a`, `#1e293b`)
- **Collapsible sidebar** navigation with tooltip labels when collapsed
- **Mobile-responsive** bottom navigation bar for small screens
- **Live connectivity** status indicator in the header
- **Animated transitions** via Framer Motion on page loads and interactive elements
- **Gradient accents** (green → blue) reinforcing the eco-friendly brand identity

---

## 📜 Attributions

- UI components adapted from [shadcn/ui](https://ui.shadcn.com/) — MIT License
- Photos sourced from [Unsplash](https://unsplash.com) — Unsplash License
- Original Figma design: [EcoCarbon on Figma](https://www.figma.com/design/mkp1ydHRsuq82jFjWdk4wg/EcoCarbon)

---

## 👥 Team

**EcoVisionaries** — Built for Smart India Hackathon (SIH) 2025

---

<p align="center">
  <i>Transforming our roads from pollution sources into air-cleaning assets. 🌍</i>
</p>