# SolCloud Backend Starter

This is the first backend milestone for SolCloud-Remote.

## What it does
- `GET /health` confirms that the API process is running.
- `GET /api/status` returns a starter status showing that no Android host is connected.

## Important
This is only a basic API starter. It does not create a cloud Android device, stream a screen, control a phone, or run Roblox.

## Run locally (Node.js 18+)
```bash
npm start
```
Then open:
- http://localhost:3000/health
- http://localhost:3000/api/status

## Deployment
Deploy this folder to a Node.js hosting service that supports running `npm start`.
The GitHub Pages site is static hosting and cannot run this Node.js server itself.
