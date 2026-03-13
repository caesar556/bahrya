# Bahrya — Next.js App

## Overview
A Next.js 16 application with React 19, Tailwind CSS v4, and TypeScript, running on Replit.

## Stack
- **Framework**: Next.js 16 (App Router)
- **UI**: React 19 + Tailwind CSS v4
- **Language**: TypeScript
- **Package Manager**: pnpm

## Running the App
The app runs via the "Start application" workflow using:
```
pnpm run dev
```
This starts the Next.js dev server on port 5000 (required for Replit's webview).

## Project Structure
- `app/` — Next.js App Router pages and layouts
- `public/` — Static assets
- `next.config.ts` — Next.js configuration
- `postcss.config.mjs` — PostCSS / Tailwind configuration

## Replit Configuration
- Dev server runs on `0.0.0.0:5000` for Replit preview compatibility
- Package manager: pnpm (lockfile: `pnpm-lock.yaml`)
