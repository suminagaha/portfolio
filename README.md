# Sumins Gaha — Developer Portfolio

Personal portfolio website for **Sumins Gaha**, an aspiring full-stack web developer (BSc CSIT, Nepal) focused on MERN stack development.

Built with **React 19 · Vite 7 · Tailwind CSS 4 · Framer Motion · EmailJS**.

## Features

- Dark theme by default, with a light/dark toggle that remembers your choice
- Sticky navigation with smooth scrolling, active-section highlighting and a mobile menu
- Hero, About, Skills, Projects, Education and Contact sections, plus footer
- Project filtering (MERN, PHP & MySQL, E-commerce, Systems & Portals) and an accessible project details modal
- Contact form with validation, loading/success/error states, a spam honeypot, and EmailJS delivery
- Resume download, SEO metadata, Open Graph image, favicon set and structured data
- Keyboard accessible (skip link, focus styles, focus trap in the modal, Escape to close)
- Respects "reduce motion" system settings
- Placeholder links show as "coming soon" instead of broken links

## Project structure

```
portfolio/
├── public/
│   ├── images/
│   │   ├── projects/            # project screenshots (placeholders for now)
│   │   ├── profile-placeholder.svg
│   │   └── og-image.png         # social share preview
│   ├── resume.pdf               # placeholder — replace with your resume
│   ├── favicon.ico / favicon.svg / apple-touch-icon.png
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── ui/                  # Button, Section, Reveal, SocialLinks
│   │   ├── projects/            # ProjectCard, ProjectModal, ProjectImage, TechTag, StatusBadge
│   │   ├── Navbar.jsx  Hero.jsx  About.jsx  Skills.jsx  Projects.jsx
│   │   ├── Education.jsx  Contact.jsx  Footer.jsx  ThemeToggle.jsx  ErrorBoundary.jsx
│   ├── context/ThemeContext.jsx # theme state + persistence
│   ├── data/
│   │   ├── site.js              # ← YOUR personal info, links, education
│   │   ├── projects.js          # ← project content and links
│   │   └── skills.js            # ← skills and icons
│   ├── hooks/                   # useActiveSection, useLockBodyScroll
│   ├── utils/placeholders.js    # lists missing info in the dev console
│   ├── App.jsx  main.jsx  index.css (design system)
├── .env.example
├── index.html                   # SEO metadata
├── package.json
└── vite.config.js
```

Almost all content lives in `src/data/` — you rarely need to touch components to update the site.

## Running the project (Windows, VS Code, PowerShell)

**Requirements:** Node.js **20.19 or newer** (the LTS version from <https://nodejs.org> is recommended) and Git.

1. Unzip the project and open the `portfolio` folder in VS Code (**File → Open Folder…**).
2. Open the terminal: **Terminal → New Terminal** (it opens PowerShell by default).
3. Check Node is installed:
   ```powershell
   node -v
   npm -v
   ```
4. Install dependencies:
   ```powershell
   npm install
   ```
   > If PowerShell says *"running scripts is disabled on this system"*, run this once and then retry:
   > ```powershell
   > Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
   > ```
5. Create your environment file for the contact form:
   ```powershell
   Copy-Item .env.example .env
   ```
   Then open `.env` and paste your EmailJS values (see below). The site works without them — the form just shows a friendly "not connected yet" message.
6. Start the development server:
   ```powershell
   npm run dev
   ```
   Open the link it prints (usually <http://localhost:5173>). Edits reload instantly. Press `Ctrl + C` to stop.
7. Build and preview the production version:
   ```powershell
   npm run build
   npm run preview
   ```

While `npm run dev` is running, open the browser console (F12) to see a list of placeholder items you still need to replace.

## Setting up the contact form (EmailJS)

1. Create a free account at <https://www.emailjs.com>.
2. **Email Services → Add New Service** → connect your Gmail (or other) account. Copy the **Service ID**.
3. **Email Templates → Create New Template**. Use these variables in the template:
   - Subject: `New portfolio message: {{subject}}`
   - Content: `From: {{name}} ({{email}})` and `{{message}}`
   - In the template's **Reply To** field put `{{reply_to}}` so you can reply directly.
   Copy the **Template ID**.
4. **Account → General** → copy your **Public Key**.
5. Put all three values in `.env`, then restart `npm run dev`.
6. In EmailJS **Account → Security**, add your deployed domain to the allowed origins to prevent misuse.

> The EmailJS public key is designed to be used in the browser, but keeping it in `.env` means it isn't committed to GitHub and you can change it without editing code.

## Deployment

### Push to GitHub

```powershell
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```

`.env` is ignored by Git, so your keys stay private.

### Vercel (recommended)

1. Sign in at <https://vercel.com> with GitHub → **Add New → Project** → import the repository.
2. Vercel detects Vite automatically (build command `npm run build`, output directory `dist`).
3. Under **Environment Variables** add `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY`.
4. Click **Deploy**. Every push to `main` redeploys automatically.

### Netlify

1. <https://app.netlify.com> → **Add new site → Import an existing project** → choose the repository.
2. Build command: `npm run build` · Publish directory: `dist`.
3. **Site configuration → Environment variables** → add the same three `VITE_EMAILJS_*` variables.
4. Deploy.

After deploying, update the commented `canonical` and `og:url` tags in `index.html` with your real URL.

## Replacement checklist

| What | Where |
| --- | --- |
| Email address | `src/data/site.js` → `profile.email` |
| GitHub profile URL | `src/data/site.js` → `socials.github` |
| LinkedIn profile URL | `src/data/site.js` → `socials.linkedin` |
| Profile photo (square, ≥ 800×800, JPG/WebP) | add to `public/images/`, update `profile.image` in `src/data/site.js` |
| Resume | replace `public/resume.pdf` (keep the file name) |
| College name | `src/data/site.js` → `education[0].institution` |
| Education status (e.g. year/semester) | `src/data/site.js` → `education[0].status` |
| Study period (optional) | `src/data/site.js` → `education[0].period` |
| Project GitHub links (×4) | `src/data/projects.js` → `github` |
| Project live demo links (×4) | `src/data/projects.js` → `demo` |
| Project screenshots (16:10, e.g. 1600×1000) | `public/images/projects/`, update `image` paths |
| MyClistel technologies | `src/data/projects.js` → `tech` for `myclistel` |
| RewardCart status | remove `status`/`statusNote` once it is finished and tested |
| EmailJS keys | `.env` locally + hosting dashboard |
| Deployed URL | `index.html` → `canonical` and `og:url` |
| Social preview image (optional) | `public/images/og-image.png` (1200×630) |

Placeholders are written in `[SQUARE BRACKETS]` or as `null` so they're easy to search for.
