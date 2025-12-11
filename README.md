# Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Modern Design**: Clean, professional UI with smooth animations
- **Responsive**: Fully responsive design that works on all devices
- **Static Generation**: Optimized for performance with Next.js static export
- **TypeScript**: Type-safe codebase for better development experience
- **Tailwind CSS**: Utility-first CSS framework for rapid styling

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3001](http://localhost:3001) in your browser.

### Building for Production

To create a production build:

```bash
npm run build
```

This will generate a static export in the `out` directory that can be deployed to any static hosting service.

## Project Structure

```
portfolio/
├── app/                 # Next.js app directory
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page
│   └── globals.css     # Global styles
├── components/         # React components
│   ├── Navigation.tsx
│   ├── Hero.tsx
│   ├── ProfessionalSummary.tsx
│   ├── TechnicalSkills.tsx
│   ├── ProfessionalExperience.tsx
│   ├── ProjectHighlights.tsx
│   └── Education.tsx
├── data/              # Data files
│   └── resume.ts      # Resume data
└── public/            # Static assets
```

## Customization

To update your resume information, edit the `data/resume.ts` file. All sections are easily customizable through this data structure.

## Deployment

The portfolio can be deployed to:
- Vercel (recommended for Next.js)
- Netlify
- GitHub Pages
- Any static hosting service

Simply run `npm run build` and deploy the `out` directory.

