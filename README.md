# Romantic Birthday Surprise Website

A personalized, interactive digital love-story birthday website built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Included Scenes
1. **Magical Welcome Screen** — Starry twilight backdrop, floating petals & hearts, interactive wax-sealed envelope, and `"Open Your Surprise ❤️"` trigger that unlocks optional music.
2. **Birthday Hero** — Glowing typography, optional age/countdown display, illustrated birthday cake, and smooth chapter navigation.
3. **Our Beautiful Memories** — Warm cream scrapbook timeline with matted frames and an accessible click-to-expand photo lightbox (keyboard arrow & `Esc` support).
4. **100 Little Reasons Why I Love You** — Random spotlight reveal plus interactive 3D card-flip keepsake deck.
5. **A Personal Love Letter** — Sealed envelope opening into a textured handwritten letter with a typewriter animation, skip, and replay controls.
6. **Interactive Birthday Cake** — Glowing flickering candles that blow out with rising smoke wisps, sparkle halo, confetti burst, and relight option.
7. **The Final Surprise** — Emotional closing message, wrapped luxury gift box, grand confetti burst, glowing pulsing heart, and replay button.

---

## 1. How to Run Locally

```bash
npm install
npm run dev
```
Open the local URL printed in your terminal (usually `http://localhost:5173`).

To create a production build:
```bash
npm run build
npm run preview
```

> **Windows PowerShell tip:** If `npm` is blocked by execution policy, use `npm.cmd install` and `npm.cmd run dev`.

---

## 2. How to Personalize Everything

Open **`src/config/birthdayConfig.ts`**. Everything lives in one place:

- **Secret passcode:** Change `passcode.code` (currently `'3112'`), `passcode.subtitle`, or set `passcode.enabled: false` to skip the keypad lock.
- **Her name & your name:** Update `herName` and `myName`.
- **Optional age or countdown:** Set `hero.age` (e.g., `23`) or `hero.birthdayDate` (e.g., `'2026-12-25'`). Leave them `null` to keep them hidden.
- **Colors:** Adjust the `colors` object.
- **Love letter:** Edit the `letter.paragraphs` array and `letter.signOff`.
- **Reasons I love you:** Edit or add as many items as you like inside `reasons.items` (even all 100!).
- **Final surprise message:** Edit `finalSurprise`.

---

## 3. How to Add Your Real Photos

1. Copy your photos into **`src/assets/images/`** (`.jpg`, `.png`, `.webp`).
2. Import them at the top of `src/config/birthdayConfig.ts`:
   ```ts
   import myPhoto1 from '../assets/images/my-photo-1.jpg';
   ```
3. Replace each `image` property inside `memories.items` along with your real `title`, `caption`, `story`, and `aspect` (`'portrait'` or `'landscape'`).

---

## 4. How to Add Background Music

Out of the box, the website includes a gentle built-in music-box lullaby generated via the Web Audio API (no autoplay before she clicks).

To use your own favorite song:
1. Place an `.mp3` file in **`src/assets/music/`** (e.g., `our-song.mp3`).
2. Import it at the top of `src/config/birthdayConfig.ts`:
   ```ts
   import ourSong from '../assets/music/our-song.mp3';
   ```
3. Inside `music`, set:
   ```ts
   audioSrc: ourSong,
   title: 'Our Song Title',
   ```

---

## 5. How to Deploy Online & Share the Link

Because this app has **zero backend requirements**, you can host it free in under 2 minutes:

- **Vercel:** Push this folder to GitHub, import the repo at https://vercel.com, and click **Deploy** (auto-detects Vite).
- **Netlify:** Run `npm run build`, then drag and drop the `dist/` folder onto https://app.netlify.com/drop.
- **GitHub Pages:** Set `base` in `vite.config.ts` if deploying under a subpath, run `npm run build`, and publish `dist/`.

Once deployed, send her the link — it is designed mobile-first so it opens beautifully on her phone!
