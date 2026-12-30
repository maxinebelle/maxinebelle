# Profile maintenance

The public profile uses this repository’s README, cover image and previews. The full website and its source live in [maxinebelle/portfolio](https://github.com/maxinebelle/portfolio).

1. Keep the two repositories in sibling directories. Edit the shared information in `portfolio/app/content.ts` and the profile copy in `portfolio/profile.mjs`.
2. In the portfolio directory, use Node 24 and run `npm run profile`. Run `npm run profile -- --write` to refresh the section between the portfolio markers. Keep other notes outside that section.
3. Refresh the linked media when the design changes. The cover shows the site after the intro. The GIFs show the window, bookshelf, interface designs and instant camera. Keep the first frame readable for visitors with animation disabled.
4. Check the rendered Markdown, contact details and links to the live portfolio. Commit this repository separately to update the profile.
