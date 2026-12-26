# Coding Ninjas KIIT Chapter

Run `npm ci` and `npm run dev` locally. Run `npm run lint` and `npm run build` before release. Install Chromium once with `npx playwright install chromium` and run `npm test`. The tests start the production build on port 3100. Set `CHROMIUM_PATH` to use an installed browser.

## Updating the chapter

Edit [src/content/site.js](src/content/site.js). Add image files under `public/` and reference them with a leading slash. Redeploy after an edit.

- **Events** have only a unique title and an ordered array of image paths. Put new albums first. The first image is the cover. The first three events appear on the homepage. The event URL and sitemap entry come from the title, so changing a title changes the link. The initial galleries use the existing landscape and portrait event artwork.
- **Brand and chapter content** includes the paired hero artwork, social links, email, recruitment, copy, photo gallery and FAQs. Use aligned 16:9 images for the two hero layers. The opening mask uses `backdrop` and the hidden point cloud uses `ninja`. The custom letterforms in `Wordmark.js` are artwork for the chapter name.
- **Rosters** are grouped by year and book. Put leadership first and each domain after it. Each book contains members in reading order. Use a member’s own text in their `bio` field. Leave it empty until provided. A missing photo uses the member’s initial. Update `currentYear` to change the default shelf. The homepage explorer reads the same roster, links to the corresponding book, and uses each domain’s icon to choose a particle shape.
- The contact and bio links use the visitor’s email app. Review introductions before adding them to the content file. No personal draft is saved automatically.
