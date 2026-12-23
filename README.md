# YAAD / 2027 — React + Three.js memory journey

An interactive New Year 2027 memory-lane experience built with Vite, React, Three.js, React Three Fiber and Drei.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production bundle, run `npm run build`.

## What's included

- Seven chapters: rooftop welcome, lockdown gaming, hostel chai/Maggi, group chats, cricket finals, college friends and the 2027 finale.
- An original procedural anime-style guide character (not Anya or another existing copyrighted character).
- The guide gently floats and blinks, tracks mouse/touch pointer movement, reacts when tapped/clicked, and changes gestures for each chapter transition.
- Drag/orbit scene controls, chapter tabs, previous/next controls and keyboard arrow navigation.
- Optional synthesized UI sound, mute control, clickable scene objects and a memory wall saved in browser localStorage.
- Responsive layout for desktop and mobile.

## Character interactions

Move the mouse or drag/touch around the guide to make the head and body follow your pointer. Tap/click the character for a playful reaction. The guide uses a different idle/arm pose in each chapter. This is procedural 3D geometry, so no external model download is required.

## Notes

This is a stylized prototype, not a deployed public website. The environments are procedural 3D scenes and can be expanded with licensed assets, richer animation, voice acting and production testing. No copyrighted character model is included.

## Publish for free with GitHub Pages

This repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml`.

1. Create a **public** repository on GitHub (for example, `yaad-2027`).
2. Upload the *contents* of this project folder to the repository root. Include the hidden `.github` folder and its `workflows/deploy.yml` file.
3. Commit the files to the `main` branch.
4. In the repository, open **Settings → Pages**. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. Open the **Actions** tab and wait for **Deploy YAAD 2027 to GitHub Pages** to finish successfully.
6. Your website URL will be `https://YOUR-GITHUB-USERNAME.github.io/REPOSITORY-NAME/`.

Every new push to `main` automatically rebuilds and republishes the website. No Vercel account is needed.
