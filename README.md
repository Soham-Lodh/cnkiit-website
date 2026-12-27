# Coding Ninjas KIIT Chapter

Run `npm ci` and `npm run dev` locally. Run `npm run lint` and `npm run build` before release. Install Chromium once with `npx playwright install chromium` and run `npm test`. The tests start the production build on port 3100. Set `CHROMIUM_PATH` to use an installed browser.

## Updating the chapter

Edit [src/content/site.js](src/content/site.js). Add image files under `public/` and reference them with a leading slash. Redeploy after an edit.

### Public folder layout

All images are WebP. Keep each new file in the folder for its role:

- `public/<year>/` holds that year's roster portraits, for example `public/2025/` and `public/2026/`. To add a year, make a new folder such as `public/2027/`, add the portraits there, then add a matching `rosters[2027]` entry in `site.js` and set `currentYear`. Name files with the domain prefix (`WEB_`, `ML_`, `APP_`, `CYBER_`, `DESIGN_`, `CP_`, `CLOUD_`, `MARKETING_`, `ADMIN_`, `CONTENT_`) and use underscores instead of spaces.
- `public/events/` holds event banners, album covers and chapter photos.
- `public/hero/` holds the hero backdrop, reveal artwork and banner.
- `public/brand/` holds logos and social icons.
- `public/people/` holds shared profiles such as the faculty mentor.
- `public/design/` holds artwork and poster source images.
- `public/fonts/` holds font files.

- **Events** use only a name and an ordered image list. Add a record such as `{ name: "Workshop", images: ["/workshop/room.jpg", "/workshop/team.jpg"] }`. The gallery displays the complete list. The cover starts with the first image and cycles through the rest. Use names with unique URL slugs. Changing a name also changes its URL and sitemap entry. Put new albums first and set `featuredEventCount` to control the homepage selection.
- **Site content** includes page titles, navigation, metadata, social links, contact email, recruitment, photos and FAQs. The hero uses `brand.backdrop` initially, and `brand.hover` (the vermilion artwork) for the hover brush trail and the scroll reveal. The lettering in Wordmark.js is custom artwork.
- **People** start with the shared `mentor`. Each year in `rosters` has a `leadership` array of individual profiles and a `domains` array of books. Set `currentYear` to change the default directory, homepage emblems and About teams. Domain titles identify deep links. Each domain's icon selects its emblem. Each member gets a portrait page and a bio page. Leave `bio` blank until the member provides an introduction. The contact and bio links use the visitor’s email app.
- **Motion** follows `autoplayMs` in milliseconds. Each visible sequence gets a fresh interval after manual interaction or returning to view, and none have pause buttons. Reduced motion disables automatic advancement.

## Design system and motion

The interface follows Apple Human Interface Guidelines: a clear hierarchy, one set of color, radius and easing tokens, visible feedback for every action, glass materials, direct manipulation and full reduced-motion support. Tokens live in `src/app/globals.css`. Entry screen, reveal system and home blocks live in `src/app/premium.css`.

- **Entry screen** (`SiteIntro.js`) plays once per browser tab (`sessionStorage` key `cn-intro-v1`). It never blocks input or focus. The inline boot script in `layout.js` adds `intro-seen` before first paint, and `js` so reveal styles only apply when scripts run. Change the key to show it again.
- **Scroll reveal**: add `data-reveal` to a block for a fade-up, or `data-reveal="left"`, `"right"`, `"scale"` or `"clip"` for other directions. Add `data-stagger` to a parent to reveal its children in order. Add `data-count` to a number to count it up when it enters view; keep the final value as its text. `template.js` runs one observer per page and keeps the server-rendered value as the fallback.
- **Card light**: add `spot` to a card to get the pointer spotlight; `SiteFx.js` updates `--mx` and `--my` with one shared listener on desktop pointers.
- **Scroll progress** is drawn by `ScrollProgress.js` at the top of the viewport. The domain explorer has previous and next buttons beside the index bars; the hero brush reveal and the auto-moving cards and books work as before.
- **Do not add reveal attributes to album photos or book cards.** Their bounding boxes are measured during loading and tests.
