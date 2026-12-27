# Eriksson Architecture

A React and TypeScript website built with Vite and Tailwind CSS.

## Run locally

Install Node.js 22.12 or newer. From the project folder that contains `package.json`, `vite.config.ts`, and `src`, run:

```sh
npm install
npm run dev
```

Open the **Local** URL printed by Vite. A standalone copy typically uses `http://localhost:5173`; a copy with Figma Make preview configuration defaults to port `8443`.

If npm reports `Missing script: "dev"`, check that your copy includes this project's root `package.json`, not just the `src` folder. The `.figma` folder is optional for local development.

## Build and preview

```sh
npm run build
npm run preview
```

The contact form is a frontend demo. It does not send or store messages.
