# Rohit — DevOps & Cloud Infrastructure Engineer Portfolio

Premium, futuristic 3D portfolio built with React, Vite, TypeScript, Tailwind CSS, React Three Fiber, Framer Motion & GSAP.

## Features

- Immersive 3D hero with rotating planet, particles, floating tech icons
- Glassmorphism UI, dark futuristic theme
- Typing role animation, scroll reveals, micro-interactions
- Fully responsive (mobile / tablet / desktop)
- SEO meta tags, accessibility & reduced-motion support
- Sections: About, Skills, Projects, Experience, Certifications, Learning, Contact

## Quick Start

```bash
cd devops-portfolio
npm install
npm run dev
```

Open http://localhost:5173

## Build for Production

```bash
npm run build
npm run preview   # optional local preview of dist/
```

Deploy the contents of the `dist/` folder to:
- Vercel / Netlify / Cloudflare Pages (drag & drop or connect repo)
- AWS S3 + CloudFront
- GitHub Pages
- Any static host

## Customization

1. **Personal links** — Update email, LinkedIn, GitHub in `src/components/Contact.tsx` and `Footer.tsx`
2. **Resume** — Place `resume.pdf` in `public/` (button already points to `/resume.pdf`)
3. **Contact form** — Currently a client-side demo. Wire `handleSubmit` in `Contact.tsx` to Formspree, EmailJS, or your backend.
4. **Colors / branding** — Theme tokens live in `src/index.css` under `@theme`

## Tech Stack

- React 19 + Vite + TypeScript
- Tailwind CSS v4
- Three.js + React Three Fiber + Drei
- Framer Motion
- Lucide Icons

## Project Structure

```
src/
  components/
    3d/          # Planet, Particles, FloatingIcons, HeroScene
    Navbar.tsx
    Hero.tsx
    About.tsx
    Skills.tsx
    Projects.tsx
    Experience.tsx
    Certifications.tsx
    Learning.tsx
    Contact.tsx
    Footer.tsx
  lib/utils.ts
  App.tsx
  index.css
  main.tsx
```

Built for deployment as a single static site.
