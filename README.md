# Sankarayougi Srivastewar — Cybersecurity & AI Portfolio

Modern personal portfolio built with **React**, **TypeScript**, **Vite**, and **Firebase** (Firestore & Storage rules included).

## Tech Stack
- **Frontend:** React 19, TypeScript, Vite, Lucide Icons
- **Backend / Rules:** Firebase (`sunny-portfolio-999` — display name: `SUNNY`)
- **Security Rules:** `firestore.rules`, `storage.rules`

## Getting Started

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
```

## Adding Photos
Drop your images into `public/photos/` using the filenames listed in [`public/photos/README.md`](public/photos/README.md).

## Firebase Setup (Do NOT deploy until ready)
1. Copy `.env.example` to `.env.local`.
2. Fill in the web app keys from the [SUNNY Firebase Console](https://console.firebase.google.com/project/sunny-portfolio-999/settings/general).
3. Security rules are already written in `firestore.rules` and `storage.rules`.
4. Hosting config is ready in `firebase.json` (SPA rewrite + security headers).
