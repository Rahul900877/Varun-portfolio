# Varun Gummadi — Developer Portfolio

A modern, dark-themed, glassmorphic personal portfolio built with **pure HTML5, CSS3, and vanilla JavaScript** — no frameworks, no build step.

## How to run it

You don't need to install anything.

1. Unzip the project.
2. Open `index.html` directly in your browser, **or** for the best experience (so relative paths and download links behave exactly like a real deployment), serve it locally:

   ```bash
   # Python 3
   cd portfolio
   python3 -m http.server 5500
   # then visit http://localhost:5500
   ```

   ```bash
   # Or with the VS Code "Live Server" extension
   Right-click index.html → "Open with Live Server"
   ```

## Project structure

```
portfolio/
│── index.html          → single-page site (all sections, anchor-linked nav)
├── css/
│     style.css         → design tokens, layout, components, animations
│     responsive.css    → tablet & mobile breakpoints
├── js/
│     script.js         → loader, cursor, particles, nav, typing effect,
│                          counters, skill bars, timeline reveal, project
│                          filter, form validation, back-to-top, scroll spy
├── images/
│     profile.jpg        → profile photo (extracted from the uploaded resume)
│     project1.svg       → project card artwork (placeholder graphic)
│     project2.svg       → project card artwork (placeholder graphic)
│     icons/              → (empty, reserved for any extra icon assets)
└── assets/
      resume.pdf          → the resume file linked by the "Download Resume" buttons
```

## What's real vs. placeholder

Everything in **About, Skills, Experience, and Education** is pulled directly from the resume you uploaded. A few sections had no matching content in the resume, so they're included as clearly-labeled placeholders, ready for you to fill in:

- **Certifications** — no certificates were listed, so three placeholder cards are included.
- **Achievements** — summarized from resume bullet points (pipeline delivery, escalation ownership, mentoring) rather than invented.
- **Second project card** — only one project ("Employee Management System") was described in the resume; the second card is an empty template for your next build.
- **Skill percentages** — the resume lists skills but not proficiency numbers, so bar percentages are reasonable estimates. Adjust `data-percent` in `index.html` and the matching text to taste.
- **Location** — the resume didn't state a city, so "Karnataka, India" is used as a placeholder based on the listed institutions. Update the `.value` text next to "Location" in both the About and Contact sections.
- **Social links** (GitHub/LinkedIn) — point to placeholder `https://github.com/` and `https://linkedin.com/` URLs. Replace `href` values in the header, hero, and footer with your real profile URLs.
- **Contact form** — fully validated client-side (name, email format, message length) but does **not** send email yet, since that requires a backend or a form service. Wire it up to something like Formspree, EmailJS, or your own API by editing the `fetch`/submit logic inside `initContactForm()` in `js/script.js`.
- **Map** — a styled placeholder block; swap in a real Google Maps embed `<iframe>` if you want a live map.

## Customizing

- **Colors** — all defined as CSS variables at the top of `css/style.css` under `:root`. Change `--accent-sky` / `--accent-indigo` to re-theme instantly.
- **Fonts** — Space Grotesk (headings), Inter (body), JetBrains Mono (labels/code accents), loaded from Google Fonts in `index.html`.
- **Typing roles** — edit the `roles` array inside `initTypingEffect()` in `js/script.js`.
- **Resume file** — replace `assets/resume.pdf` with your latest PDF (keep the same filename, or update the `href` in the "Download Resume" buttons).

## Features included

Dark theme · glassmorphism · animated gradient/particle background · mouse glow · custom cursor · sticky navbar with scroll-spy · mobile menu · scroll progress bar · loading screen · typing animation · animated counters · tabbed & animated skill bars · scroll-reveal timeline for experience & education · filterable project grid · validated contact form · back-to-top button · fully responsive (desktop → mobile, no horizontal scroll) · semantic HTML · reduced-motion support · visible keyboard focus states.

## Browser support

Works in all modern evergreen browsers (Chrome, Edge, Firefox, Safari). No build tools, no dependencies, no `node_modules`.
