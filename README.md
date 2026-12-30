# InteractUp — The Opportunity Universe

> **Explore Beyond Boundaries. Discover Your Potential.**

A cinematic, interactive 3D reimagination of **InteractUp** (`https://interactup.in/`) built for the **InteractUp NEXUS – Website Reimagination Challenge**.

## Highlights

- **Cinematic 3D Hero (`React Three Fiber` + `Three.js`)**: Glowing central planet with custom Fresnel atmosphere shader, orbital rings, nebula clouds, twinkling starfield, floating dust, background constellations, and mouse-responsive parallax.
- **Six Interactive Opportunity Planets**: `SPEAK`, `LEAD`, `BUILD`, `EXECUTE`, `CONNECT`, and `EXPLORE` — each with procedural canvas textures, atmosphere glow, hover labels, energy connectors, smooth camera focus, and responsive mobile orbital/grid fallbacks.
- **Personalized Opportunity Finder**: Transparent client-side recommendation algorithm matching goals, interests, and experience level to starting planets.
- **Verified Initiatives & Programmes**: Filterable showcase grounded in InteractUp's official offerings (`Connect Circles`, `30-Second Speaker Booth`, `Blueprint Syndicate`, `University Immersion Programs`, `Live Projects & Field Audits`, `Theatre Group & InspireTalk`, `National Competitions & Nexus`, `Certificate Streak System`).
- **30-Second Speaker Booth**: Interactive impromptu speaking timer with prompt randomizer, live Web Audio API level visualizer, and local browser recording & playback (`MediaRecorder`) — with zero fabricated AI scores.
- **Streak Simulator (Demo)**: Interactive Bronze, Silver, and Gold progression simulator mirroring InteractUp's verified tiered streak concept.
- **Floating UP Guide**: Local rule-based conversational assistant with quick prompts and direct navigation jumps.
- **Partnerships & Contact**: Dedicated College and Corporate partnership sections linking to verified official contact channels (`admin@interactup.net` & `https://interactup.in/`).

## Tech Stack

- React 18 + Vite + TypeScript
- Tailwind CSS
- Framer Motion (`<MotionConfig reducedMotion="user">`)
- Three.js / React Three Fiber / Drei
- Lucide React
- Vercel (deployment target)

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this repository to GitHub (or GitLab / Bitbucket).
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Vercel automatically detects `vercel.json`:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**. SPA routing, asset caching, and security headers are pre-configured via `vercel.json`.

Or deploy directly via CLI:

```bash
npm i -g vercel
vercel --prod
```

## Factual Accuracy Notice

- No fabricated statistics, testimonials, partnerships, or awards are used.
- The **Opportunity Finder** and **UP Assistant** operate locally (rule-based) and do not pretend to call an external LLM.
- The **Speaker Booth** records locally in browser memory only and does not display fake AI confidence scores.
- The **Streak Simulator** is clearly labeled as an interactive demo not connected to an account.
