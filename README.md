# Romantic Birthday Surprise Website

A personalized, interactive digital love-story birthday website built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Included Scenes
1. **Secret Passcode Gate** — 4-digit keypad unlock (`passcodeHash` SHA-256 digest stored instead of plain text). *Note: A frontend-only passcode screen is a romantic keepsake gate, not secure authentication.*
2. **Magical Welcome Envelope** — Starry twilight sky, floating petals & hearts, wax-sealed envelope, and synchronous tap-to-play audio.
3. **Birthday Hero** — Glowing typography, optional age/countdown display, illustrated birthday cake medallion.
4. **Our Story Timeline** — Vertical romantic timeline featuring your real dates (`31 Dec 2022`, `25 Feb 2023`, `2 May`, `Today`).
5. **Our Polaroid Scrapbook** — Heirloom Date Polaroid cards (no stock photos!) with a native `<dialog>` lightbox, mobile touch swipe, and optional real-photo slots.
6. **100 Little Reasons Why I Love You** — Random spotlight reveal + iOS-safe 3D card-flip keepsake deck.
7. **A Personal Love Letter** — Wax-sealed envelope opening into gold-filigree parchment with typewriter text, optional soft typewriter chime SFX, skip, and replay.
8. **Interactive Birthday Cake** — 5 flickering candles, `"Make a Wish ✨"`, smoke wisps, confetti burst, and relight option.
9. **Hidden Gift Surprise** — Animated ribbon gift box whose lid opens to reveal a glowing heart, heartfelt message, and optional favorite photo slot.
10. **Cinematic Finale** — Sequenced 7-step finale: dims sky → glowing stars → floating hearts → personal message → large `"I Love You ❤️"` → grand confetti burst → final wish & replay.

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
