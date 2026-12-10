# Rituraj — Personal Portfolio

Personal portfolio website for **Rituraj (Ritu Raj Sanjay)**, built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization Checklist

### 1. Photo (`/public/rituraj.jpg`)
- Your portrait is located at `public/rituraj.jpg`.
- To replace it, drop a new image at `public/rituraj.jpg` (a portrait or transparent cut-out works best for the grayscale + violet glow + particle assembly effect).
- If the file is missing, the hero gracefully renders a clean placeholder silhouette.

### 2. Resume (`/public/resume.pdf`)
- Place your PDF resume at `public/resume.pdf`.
- Once added, the **Resume** section will automatically show a live embedded PDF preview and enable the **Download Resume** and **Open in New Tab** buttons.
- Until `public/resume.pdf` is present, a friendly `"Resume coming soon"` state is displayed.

### 3. Editing Content Data Files
All main content is centralized in typed files under `data/`:
- `data/projects.ts` — Edit or add projects (remember to add tech tags for **Keyvora** where `// TODO: add tech tags` is marked).
- `data/skills.ts` — Edit the 6 skill marquee rows and their direction (`"left"` / `"right"`).
- `data/journey.ts` — Edit your timeline milestones.

### 4. Contact Form (Formspree)
The contact form submits to Formspree when `NEXT_PUBLIC_FORMSPREE_ID` is configured.
1. Create a `.env.local` file in the project root (see `.env.local.example`):
   ```env
   NEXT_PUBLIC_FORMSPREE_ID=your_formspree_form_id
   ```
2. If `NEXT_PUBLIC_FORMSPREE_ID` is not set, submitting the form automatically falls back to opening a pre-filled `mailto:riturajsanjay53@gmail.com` draft so it always works.

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com/).
3. Add `NEXT_PUBLIC_FORMSPREE_ID` under **Project Settings → Environment Variables** (optional).
4. Click **Deploy**.
