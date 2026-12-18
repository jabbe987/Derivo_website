# Derivo Website

This repository contains the Derivo marketing site.

## Getting started

- Install dependencies: `npm install`
- Start dev server: `npm run dev`
- Build: `npm run build`
- Preview build: `npm run preview`

### Local development on Windows

Double-click `start-local.cmd` in the project root. It installs dependencies if
`node_modules` is missing, then starts the local server. Node.js and npm must be
installed.

Alternatively, open PowerShell in the project root and run `npm.cmd run dev -- --host 127.0.0.1`
(run `npm.cmd ci` first if dependencies are not installed).

Open the address printed in the terminal, normally http://127.0.0.1:8080/.
If that port is occupied, Vite uses the next available port. Keep the terminal
open while working and press Ctrl+C to stop the server.

## Project structure

- `src/` React app
- `public/` static assets

## Deployment

Deploy the `dist/` output from `npm run build` to your hosting provider.
