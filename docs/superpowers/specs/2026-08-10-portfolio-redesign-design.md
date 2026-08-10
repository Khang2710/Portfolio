# Portfolio Redesign Design Document

- **Date**: 2026-08-10
- **Target Audience**: Recruiters, Tech Leads, Engineering Managers
- **Design Theme**: Slate Monochrome & Precision Lines (Clean Minimalist & Professional)

---

## 1. Overview & Goals

Redesign the personal portfolio website into a sleek, recruiter-focused, clean minimalist web application.
The primary goal is to allow recruiters and tech leaders to quickly evaluate core engineering skills, project achievements, technical highlights, and easily download the resume or reach out.

---

## 2. Design System & Visual Tokens

### Color Palette
- **Primary Background**: `#090d16` (Deep Slate)
- **Card Background**: `#111827` (Charcoal Slate)
- **Glass Panel**: `rgba(17, 24, 39, 0.7)` with `backdrop-filter: blur(12px)`
- **Accent Accent Color**: `#38bdf8` (Sky Blue - subtle highlights and active states)
- **Primary Text**: `#f8fafc` (Slate 50)
- **Secondary Text**: `#94a3b8` (Slate 400)
- **Hairline Borders**: `1px solid rgba(255, 255, 255, 0.08)`

### Typography & Spacing
- **Font Family**: `Inter`, system-ui, sans-serif
- **Headings**: Clear font hierarchy with high contrast and balanced letter spacing
- **Layout**: Max-width `1200px` container with generous vertical whitespace (`padding: 6rem 0`)

---

## 3. Architecture & Component Breakdown

The frontend application resides in `frontend/src/` with a modular component-driven architecture:

```
frontend/src/
├── components/
│   ├── Header/             # Sticky glass navbar with status indicator & drawer
│   ├── Hero/               # Headline, role badge, CV download & 1-click email copy
│   ├── About/              # Overview & Categorized Tech Stack badges
│   ├── Projects/           # Interactive Project showcase with category filter
│   ├── Timeline/           # Experience & Education vertical timeline
│   ├── Contact/            # Minimalist glass form & direct connection links
│   ├── Footer/             # Clean footer & back-to-top button
│   └── index.ts            # Centralized barrel exports
├── types/
│   └── index.ts            # Centralized TypeScript models
├── styles/
│   ├── index.css          # Design system CSS variables & resets
│   └── App.css
└── App.tsx
```

### Component Details

#### 1. Header
- Sticky Glass Navbar (`backdrop-filter: blur(12px)`).
- Logo with active status dot (`Available for work`).
- Navigation items (`#home`, `#about`, `#skills`, `#projects`, `#experience`, `#contact`).
- Resume Download button and social links (GitHub, LinkedIn).
- Mobile Drawer for small screens.

#### 2. Hero
- Role Badge: `Full-Stack Developer` / `Software Engineer`.
- Large typography headline & subtext.
- Action Buttons: `Download Resume (PDF)`, `Get In Touch`.
- **1-Click Copy Email** button with Toast Notification feedback.

#### 3. About & Categorized Tech Stack
- Personal narrative focused on problem solving and full-stack capabilities.
- Categorized skill cards:
  - **Frontend**: React, TypeScript, Next.js, HTML5/CSS3.
  - **Backend**: Node.js, Express, PostgreSQL, REST APIs.
  - **Tools & DevOps**: Git, Vite, pnpm, Vercel.

#### 4. Projects Showcase (Filtered Grid)
- Filter Bar with categories: `All`, `React`, `Full-Stack`, `Node.js`.
- Project Cards featuring:
  - High quality project preview image with hover zoom.
  - Technical Key Highlights (e.g. *Optimized LCP by 40%*, *Real-time WebSockets*).
  - Tech tag pills.
  - Links to GitHub repo and Live Demo.

#### 5. Experience & Education Timeline
- Vertical timeline component with clean line markers.
- Displays education milestones, certifications, and work/project milestones.

#### 6. Contact & Footer
- Minimalist glass contact form.
- Direct contact methods: Email, Discord, LinkedIn, GitHub.
- Back-to-top smooth scroll button.

---

## 4. TypeScript Models (`frontend/src/types/index.ts`)

```typescript
export interface NavLink {
  name: string;
  href: string;
}

export interface SkillCategory {
  title: string;
  skills: { name: string; icon: string; level?: string }[];
}

export interface Project {
  id: string;
  title: string;
  desc: string;
  highlights: string[];
  tech: string[];
  github: string;
  demo: string;
  image: string;
  category: 'all' | 'react' | 'fullstack' | 'node';
}

export interface TimelineItem {
  period: string;
  role: string;
  organization: string;
  desc: string;
  type: 'work' | 'education';
}
```

---

## 5. Verification Plan

1. **Build Verification**: Run `npm run build` in `frontend/` to confirm zero TypeScript compilation or bundle errors.
2. **Lint Verification**: Run `npm run lint` in `frontend/` to confirm zero ESLint warnings/errors.
3. **Responsive & UI Check**: Verify responsive layout on mobile, tablet, and desktop viewports.
