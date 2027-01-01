# Profile maintenance

The [GitHub profile](https://github.com/maxinebelle) links to [my portfolio](https://maxinebelle-portfolio.vercel.app/#top). The profile opens on the illustrated book cover and links directly to the website after the opening sequence.

1. Clone [maxinebelle/portfolio](https://github.com/maxinebelle/portfolio) and this repository into sibling directories. Use Node.js 24 and run `npm ci` in the portfolio directory.
2. Edit the biography, projects and tools in `app/content.ts`, awards in `app/recognition.ts` and profile text in `profile.mjs`. Keep the years of Dean’s List recognition separate from the term on each certificate.
3. Use `node scripts/profile-art.mjs` to recreate the illustrated cover, chapter titles and envelope. The artwork embeds the website’s typefaces and licenses and uses the original portrait. Use `node scripts/profile-books.mjs` with the website running on port 3000 and Edge installed to refresh the four open books. Set `TEST_URL` to capture another deployment.
4. Run `npm run profile -- --write` to copy certificate thumbnails and refresh the marked section of the README. Verify links, keyboard navigation, mobile layout and the still previews for reduced motion. Publish the two repositories separately.
