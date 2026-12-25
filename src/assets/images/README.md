# Your Personal Photos

Replace the placeholder images in this folder with your own favorite photos together!

## Quickest Way
1. Copy your photos into this folder (`src/assets/images/`).
   Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`.
2. Open `src/config/birthdayConfig.ts`.
3. Import your photos at the top of the file (just like the existing imports):
   ```ts
   import myPhoto1 from '../assets/images/my-photo-1.jpg';
   ```
4. Update the `memories` array in `src/config/birthdayConfig.ts` with your imported image, title, romantic caption, optional date/label, and `aspect` (`'portrait'` or `'landscape'`).

## Tips for Best Results
- Use images under 2 MB each (around 1200–1600px on the longest side) so the page loads quickly on her phone.
- Match the `aspect` setting (`'portrait'` for tall photos, `'landscape'` for wide photos) so nothing gets awkwardly cropped.
- Never forget to remove any unused placeholder `.png` files once you've added your real photos!
