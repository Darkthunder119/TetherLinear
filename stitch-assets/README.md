# Tether Ticket Management System - Stitch Assets

**Project ID:** 16805676257011609983  
**Design System:** Tether Design System (assets/32606244033e403da36aaede9878d674)  
**Device Type:** Desktop  
**Last Updated:** 2026-06-20

---

## Design System Overview

### Brand Philosophy
The design system is anchored in the principles of **reliability, efficiency, and seamless collaboration**. It's engineered for a high-performance SaaS environment where clarity drives productivity.

**Aesthetic:** Modern Corporate Minimalism – functional density without sacrificing white space, with "calm authority" that's enterprise-ready yet agile.

### Color Palette
- **Primary:** Tether Blue (#2563EB) – for key actions and progress indicators
- **Deep Navy:** #0F172A – navigation and primary headings
- **Slate:** #64748B – secondary text and icons
- **Semantic Colors:**
  - Green: Completion
  - Amber: Active progress/pending
  - Red: Blockers/high-priority alerts
- **Surface:** Subtle off-white/cool grey (#F8FAFC) background

### Typography
- **Font Family:** Inter (all interface elements)
- **Sizes:**
  - Headline XL: 36px, 700 weight, -0.02em spacing
  - Headline LG: 24px, 600 weight, -0.01em spacing
  - Body LG: 16px, 400 weight
  - Body MD: 14px, 400 weight
  - Label MD: 12px, 600 weight, 0.01em spacing
  - Monospace: JetBrains Mono (12px, for ticket IDs/metadata)

### Layout & Spacing
- **Grid:** 12-column on desktop (1440px max-width), 24px gutters
- **Mobile:** Single column, 16px margins
- **Baseline Grid:** 4px – all padding/margins/heights must be multiples of 4
- **Spacing Models:**
  - Dashboards: 12px internal padding (high-density)
  - Info pages: 24px+ internal padding (spacious)

### Elevation & Depth
1. **Level 0 (Background):** #F8FAFC
2. **Level 1 (Cards/Sidebar):** White with 1px border (#E2E8F0), 2px blur shadow @ 5% opacity
3. **Level 2 (Popovers/Dropdowns):** White with 12px blur shadow @ 10% opacity
4. **Active State:** Inset shadow for buttons, Tether Blue glow (2px spread) for focused inputs

### Component Specs
- **Buttons:** 
  - Primary: Tether Blue with white text
  - Secondary: Slate-outline
  - Large: 40px height | Small: 32px height
- **Status Badges:** Pill-shaped, light tint of semantic color, full-opacity text
- **Cards:** 1px border (#E2E8F0), transitions to 2px Tether Blue left-border on hover
- **Input Fields:** 14px font, Tether Blue border on focus with outer glow
- **Progress Bars:** 4px height, gray-200 track, semantic color fill
- **Charts:** Clean stroke-based, low-opacity fills (5-10%)

### Shape Language
**Soft (Level 1)** roundness:
- Standard (4px): Buttons, inputs, badges
- Large (8px): Cards, containers, modals
- Extra Large (12px): Large sections, hero widgets
- Pill: Status badges/tags only

---

## Screens

### 1. Sprint Dashboard
- **ID:** 26498c6d016845d991bf0b9a9bb6dc1c
- **Dimensions:** 2560 × 2182px
- **Files:**
  - `sprint-dashboard/screenshot.png` – Visual preview
  - `sprint-dashboard/code.html` – Complete HTML/CSS code

### 2. Kanban Board
- **ID:** 95f854f6819549f3911717a3c25a1724
- **Dimensions:** 2560 × 2048px
- **Files:**
  - `kanban-board/screenshot.png` – Visual preview
  - `kanban-board/code.html` – Complete HTML/CSS code

### 3. Login & Pricing
- **ID:** 5846298f803344b0a34e05ee39643fdd
- **Dimensions:** 2560 × 4104px
- **Files:**
  - `login-pricing/screenshot.png` – Visual preview
  - `login-pricing/code.html` – Complete HTML/CSS code

### 4. Profile Settings
- **ID:** c4c752d9ae334e34ad03c480bc246171
- **Dimensions:** 2560 × 2656px
- **Files:**
  - `profile-settings/screenshot.png` – Visual preview
  - `profile-settings/code.html` – Complete HTML/CSS code

### 5. Add New Task
- **ID:** 639170676da441b4b2237e92a618d0e0
- **Dimensions:** 2560 × 2830px
- **Files:**
  - `add-task/screenshot.png` – Visual preview
  - `add-task/code.html` – Complete HTML/CSS code

---

## File Structure

```
stitch-assets/
├── README.md (this file)
├── sprint-dashboard/
│   ├── code.html
│   └── screenshot.png
├── kanban-board/
│   ├── code.html
│   └── screenshot.png
├── login-pricing/
│   ├── code.html
│   └── screenshot.png
├── profile-settings/
│   ├── code.html
│   └── screenshot.png
└── add-task/
    ├── code.html
    └── screenshot.png
```

---

## Named Colors

### Semantic Colors
- **Primary:** #004AC6, #2563EB (container), #B4C5FF (inverse)
- **Secondary:** #565E74, #DAE2FD (container)
- **Tertiary:** #46566C, #5E6E85 (container)
- **Error:** #BA1A1A, #FFDAD6 (container)

### Surface Colors
- **Surface:** #FAF8FF
- **Surface Dim:** #D9D9E5
- **Surface Container:** #EDEDF9
- **Surface Container High:** #E7E7F3
- **Surface Variant:** #E1E2ED
- **Outline:** #737686
- **Outline Variant:** #C3C6D7

### Text Colors
- **On Surface:** #191B23
- **On Surface Variant:** #434655
- **Inverse Surface:** #2E3039
- **Inverse On Surface:** #F0F0FB

---

## Usage Notes

- All HTML files are self-contained and can be viewed directly in a browser
- Images are high-resolution screenshots for reference and design handoff
- Typography and color values should be extracted from the design system tokens (see above)
- Components should follow the 4px baseline grid for consistent spacing
- All interactions preserve the "calm authority" aesthetic through subtle transitions and clear visual hierarchy
