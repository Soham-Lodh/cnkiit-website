# Coding Ninjas KIIT Chapter

Next.js App Router site for the KIIT student chapter. Run `npm ci` and `npm run dev` for local development. Fonts and chapter artwork are served locally.

## Before a release

Run `npm run lint`, then `npm run build`. Install the test browser once with `npx playwright install chromium` and run `npm test`. The tests start the production build on port 3100. Set `CHROMIUM_PATH` to use a local Chromium executable.

## Maintaining chapter content

- Update `src/components/data/eventsData.js` for the home cards, event list, individual pages, and sitemap. Keep slugs stable for old links. Set `registerLink` to the live registration URL while an event is open. Set it to `null` to archive the event and remove the registration button.
- Rosters live in `src/components/data/memberData2025.js` and `memberData2026.js`. Register new years in `memberDataCombined.js` and update `currentYear`. Add descriptions for new domains on the About page. Store photos under `public`.
- Update recruitment status and the application destination in `src/app/join/page.js`. Both old recruitment URLs redirect here.
- The contact page opens a mail draft or copies it locally. It does not transmit or store messages. Keep the recipient address and social links in `src/components/data/chapter.js`.
