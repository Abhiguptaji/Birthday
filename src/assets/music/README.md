# Background Music

The website ships with a **gentle, built-in music-box lullaby** generated in the browser so it sounds lovely right out of the box (and never autoplays before she taps the button).

## How to Add Your Own Song
1. Put an `.mp3` (or `.m4a` / `.ogg`) audio file in this folder, for example:
   `src/assets/music/our-song.mp3`
2. Open `src/config/birthdayConfig.ts`.
3. Import it at the top:
   ```ts
   import ourSong from '../assets/music/our-song.mp3';
   ```
4. Set `music.audioSrc` to `ourSong` and update `music.title` to the song title!

> **Note:** Remember to only upload audio files you have permission to share privately with her. Keep the file reasonably sized (3–8 MB) for fast mobile loading.
