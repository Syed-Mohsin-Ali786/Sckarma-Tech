# Ckarma Tech — Refined UI/UX Blueprint
**Project Type:** Single-Page Professional IT Agency Website  
**Design Philosophy:** Corporate Trust · Premium · Minimalist Friction  

---

## ✅ Final Page Sections (In Scroll Order)

| # | Section | Status |
|---|---------|--------|
| 1 | Sticky Navigation Header | ✅ Keep |
| 2 | Hero Section | ✅ Keep |
| 3 | Tech Stack Trust Bar | ✅ Keep (refined) |
| 4 | Core Services Grid | ✅ Keep (updated) |
| 5 | Featured Case Studies | ✅ Keep (real projects) |
| 6 | Company Photo Grid | ✅ Keep (real photos) |
| 7 | FAQ Section | ✅ Added |
| 8 | Contact Form + Info | ✅ Keep (enhanced) |
| 9 | Footer | ✅ Keep |

> **Removed:** Calendar/Booking Widget (not needed)

---

## 1. Visual Identity & UI Style Guide

### Color Palette
| Role | Color | Hex |
|------|-------|-----|
| Background (Primary) | Pure White | `#FFFFFF` |
| Background (Alternate Sections) | Light Gray Tint | `#F8FAFC` |
| Headers & Primary Text | Deep Navy Blue | `#0A192F` |
| Body Copy | Slate Gray | `#4A5568` |
| CTA / Accent | Royal Blue | `#0066FF` |
| Borders | Soft Gray | `#E2E8F0` |

### Typography
- **Headlines (H1–H3):** Plus Jakarta Sans — Extra Bold / Bold
- **Body Text:** Inter — Regular / Medium (`15px–16px`)
- **Button Text:** Plus Jakarta Sans — SemiBold

### Component Styling
- **Border Radius:** `12px` on all cards, buttons, inputs, and image containers
- **Card Shadow:** `box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05)`
- **Hover Transition:** `transition: all 0.3s ease`

---

## 2. Section-by-Section Specification

---

### Section 1 — Sticky Navigation Header

- **Position:** Fixed top, `z-index: 1000`, white background with subtle bottom border
- **Left:** Ckarma Tech logo (typographic or icon mark)
- **Center Links:** `Services` · `Work` · `Team` · `FAQ` — all smooth-scroll anchors
- **Right:** "Get in Touch" — Royal Blue outline button → scrolls to `#contact`

---

### Section 2 — Hero Section

- **Min Height:** `85vh`, vertically centered content
- **H1 Headline:**
  > "We build the software that scales your business."
- **Subheadline:**
  > "High-performance web apps, mobile experiences, and UI/UX design tailored to your growth."
- **Primary CTA Button:** Solid Royal Blue · Label: **"Book a Consultation"** · scrolls to `#contact`
- **Optional:** Subtle animated background (floating geometric shapes or grid mesh)

---

### Section 3 — Tech Stack Trust Bar

**Frontend Technologies:**
- HTML5 · CSS3 · JavaScript · React · Next.js

**Backend Technologies:**
- Node.js · Express.js · MongoDB · PostgreSQL

**Display:** Horizontal scrolling row of grayscale tech logos with names beneath. Full-width banner, light gray background (`#F8FAFC`).

---

### Section 4 — Core Services Grid (`#services`)

**Layout:** 2×2 grid (4 cards)

| Card | Service | Description |
|------|---------|-------------|
| 1 | Web Development | Scalable, high-performance websites and web apps built with modern frameworks. |
| 2 | Mobile App Development | Cross-platform and native mobile experiences engineered for real-world users. |
| 3 | UI/UX Design | User-centered interfaces that are both beautiful and conversion-optimized. |
| 4 | Graphic Design | Brand visuals, marketing assets, and digital design that make an impact. |

**Card Style:** White background · `12px` border radius · light icon (Royal Blue tint) · subtle hover lift shadow

---

### Section 5 — Featured Case Studies (`#work`)

- **Layout:** 2 large alternating split-row cards (image left/right, content opposite)
- **Each Card Contains:**
  - Project screenshot / mockup image
  - Project name & category tag
  - 1–2 line result metric (e.g., *"Reduced order processing time by 40%"*)
  - "View Project" link (optional)
- **Note:** Use real project assets — screenshots, mockups, or live URLs

---

### Section 6 — Company Photo Grid (`#team`)

- **Layout:** 2×2 grid
- **Image Style:** `border-radius: 12px` · `overflow: hidden`
- **Hover Animation:**
```css
.gallery-img {
  transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1);
  overflow: hidden;
  border-radius: 12px;
}
.gallery-img:hover img {
  transform: scale(1.05);
}
```

**Photo Slots:**
1. Leadership / Founders
2. Engineering Team / Workspace
3. Team Brainstorming / Collaboration
4. Client Meeting / Presentation

> ✅ Real photos will be provided by the client.

---

### Section 7 — FAQ Section (`#faq`)

- **Layout:** Centered single-column accordion
- **Style:** Each question expands on click with smooth height animation
- **Suggested Questions to include:**
  1. What services does Ckarma Tech offer?
  2. How do I start a project with you?
  3. What is your typical project timeline?
  4. Do you work with international clients?
  5. What technologies do you specialize in?
  6. How do you handle project communication and updates?

**Accordion CSS Behavior:**
```css
.faq-answer {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.35s ease;
}
.faq-item.active .faq-answer {
  max-height: 300px;
}
```

---

### Section 8 — Contact Form + Company Info (`#contact`)

**Layout:** Two-column split
- **Left Column — Company Info:**
  - 📧 Email: `contact@ckarmatech.com` *(replace with real)*
  - 📞 Phone: `+92-XXX-XXXXXXX` *(replace with real)*
  - 📍 Location (optional)
  - Social media icons (LinkedIn, GitHub, etc.)

- **Right Column — Contact Form:**

| Field | Type | Required |
|-------|------|----------|
| Full Name | Text input | ✅ |
| Business Email | Email input | ✅ |
| Phone Number | Tel input | Optional |
| Project Description | Textarea | ✅ |

- **Submit Button:** Solid Royal Blue · Label: **"Submit Request"** · `scale(1.02)` hover effect

- **Email Delivery:** On form submission, message is sent directly to the company email via:
  - **Option A (Recommended):** EmailJS (free, no backend needed)
  - **Option B:** Backend API endpoint using Nodemailer + Express

---

### Section 9 — Footer

- **Left:** Ckarma Tech logo + tagline
- **Center:** Quick nav links (Services, Work, FAQ, Contact)
- **Right:** Social icons
- **Bottom Bar:** `© 2025 Ckarma Tech. All rights reserved.`
- **Background:** Deep Navy (`#0A192F`) · White text

---

## 3. Technical Implementation Checklist

- [ ] Set `scroll-behavior: smooth` globally in CSS
- [ ] Add `loading="lazy"` on all images (especially photo grid)
- [ ] Use semantic HTML: `<header>`, `<main>`, `<section id="">`, `<footer>`
- [ ] Validate WCAG AA color contrast compliance
- [ ] Configure EmailJS or Nodemailer for contact form email delivery
- [ ] Add basic form validation (required fields, email format check)
- [ ] Optimize all images (WebP format preferred, max 200KB each)
- [ ] Test smooth-scroll anchor links across all nav items
- [ ] Make fully responsive for mobile (`768px` and below breakpoints)

---

## 4. What Was Removed & Why

| Removed | Reason |
|---------|--------|
| Calendly / Booking Calendar | Not needed — contact form preferred |
| IT Consulting & Strategy (service) | Replaced with Graphic Design per client |
| Custom Software Development (service) | Merged into Web Development |
| Cloud & Infrastructure (service) | Not part of Ckarma Tech's current offering |
| Stock photos in team section | Client has real photos ready |

---

*Blueprint version: 2.0 — Refined based on client Q&A session*
