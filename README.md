# MEM Capstone Program

A lightweight demo website featuring an ROI Calculator for support automation savings.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **TailwindCSS**
- **Deploy-ready for Vercel**

## Features

- Landing page with hero section
- Interactive ROI Calculator with instant results
- Floating chat widget for conversational ROI calculation
- API routes for ROI calculation and lead capture
- Mobile-first responsive design
- Accessible and keyboard-friendly

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) in your browser (default port is 3001).

## Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/your-link/30min
```

## Build

```bash
npm run build
```

## Deploy to Vercel

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)

2. Import your repository to Vercel:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your Git repository

3. Add environment variables:
   - In the Vercel project settings, add `NEXT_PUBLIC_CALENDLY_URL` with your Calendly link

4. Deploy:
   - Vercel will automatically deploy on every push to your main branch
   - Or click "Deploy" to deploy immediately

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── roi/
│   │   │   └── route.ts          # ROI calculation API
│   │   └── leads/
│   │       └── route.ts          # Lead capture API (stub)
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Landing page
├── components/
│   ├── Hero.tsx                  # Hero section
│   ├── ROICard.tsx               # ROI calculator card
│   └── ChatWidget.tsx            # Floating chat widget
├── lib/
│   └── roi.ts                    # Shared ROI calculation function
└── README.md
```

## Acceptance Criteria

✅ Landing renders Hero + ROICard; clicking "Calculate my savings" scrolls to ROICard  
✅ ROICard computes in-page without reload and shows 2 KPIs immediately  
✅ `/api/roi` returns clamped, rounded integers for both KPIs  
✅ ChatWidget collects inputs, calls `/api/roi`, and shows the same KPIs plus two CTAs  
✅ "Book a demo" uses `process.env.NEXT_PUBLIC_CALENDLY_URL`  
✅ "Email me my summary" posts to `/api/leads` and shows success toast  
✅ Mobile-friendly layout works at ≤ 390px width  
✅ No external brand assets; neutral design (navy/gray/white)

## License

MIT
