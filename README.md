# For You ♥

A romantic single-page gift site built with **Vue 3 + Vite**.

## Make it yours

Everything you'd want to change lives in one file: **`src/content.js`**.
Edit the names, the letter, the reasons, the timeline, and the "since" date — no other code needs touching.

```js
partnerName: 'My Love',     // shown in the hero
sinceDate: '2023-02-14',    // the day you met / your anniversary
```

## Run it

```bash
npm install
npm run dev      # local preview at http://localhost:5173
```

## Share it

```bash
npm run build    # outputs a static site to dist/
```

Drop the `dist/` folder onto Netlify, Vercel, GitHub Pages, or any static host.

## What's inside

- Animated floating hearts background
- Hero with staggered reveal
- A live "days of us" counter (from `sinceDate`)
- A love letter card
- "Reasons I love you" grid
- "Our story" timeline
- A closing message with a beating heart

Respects `prefers-reduced-motion`.
