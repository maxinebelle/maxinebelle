# Profile maintenance

The public [GitHub profile](https://github.com/maxinebelle) links to [my portfolio](https://maxinebelle-portfolio.vercel.app/#top). The project source and README generator live in [maxinebelle/portfolio](https://github.com/maxinebelle/portfolio).

1. Clone the two repositories into sibling directories. Use Node.js 24 and run `npm ci` in the portfolio directory.
2. Edit the biography, projects and tools in `app/content.ts`, awards in `app/recognition.ts` and profile text in `profile.mjs`. Keep the years of Dean’s List recognition separate from the term printed on the certificate.
3. Run `node scripts/profile-art.mjs` to recreate the shortcut artwork, conversation and tools panel. With the local website running on port 3000 and Edge installed, run `node scripts/profile-cover.mjs` to capture the animated cover and its still image. A different server can be selected with `TEST_URL`.
4. Run `npm run profile -- --write` in the portfolio directory to copy certificate thumbnails and refresh the marked section of this README. Review and commit the profile changes in this repository. The media files use relative paths so the main profile remains visible independently of the website.
5. The [calendar workflow](.github/workflows/calendar.yml) renders public GitHub contribution counts daily and on manual dispatch. Only the generated calendar is pushed to the `readme-activity` branch. The illustration counts all contributions reported in the calendar, including activity beyond commits.
