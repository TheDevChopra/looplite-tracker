# LoopLite ⚡️

A premium, minimalist habit tracker designed for absolute focus and consistency. Built with Next.js 15, Tailwind CSS, and Framer Motion.

![LoopLite Showcase](./public/og-image.png)

## Overview

LoopLite is a study in precision UI engineering. We stripped away the social features, the complex tagging systems, and the cluttered charts found in traditional habit trackers. What's left is a beautifully refined, high-performance progressive web app (PWA) that respects your privacy and your time.

### Features

- **Precision Tracking**: Mark your loops complete with a satisfying, tactile spring animation.
- **Streak Mechanics**: Visual indicators for your current and longest streaks.
- **100% Private**: Your data never leaves your device. Everything is securely stored in your browser's local storage.
- **PWA Ready**: Install LoopLite directly to your home screen. It works entirely offline with zero latency.
- **Keyboard Navigation**: Press `N` for a new loop, `A` to view archives, and `1`/`2` to switch views.
- **365-Day Consistency Map**: A beautiful GitHub-style activity graph for each habit.
- **Apple-Grade UI**: Micro-interactions, dynamic skeletons, animated empty states, and subpixel-perfect typography.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS (with custom tokens)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **PWA**: `next-pwa`

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deployment

LoopLite is optimized for Vercel deployment. Ensure you run the build command to generate the production service worker:

```bash
npm run build
```

## Privacy & Offline Use

LoopLite functions completely offline. If you clear your browser cache, your data will be permanently deleted. There is no cloud sync, meaning your habits are entirely your own.
