# Profile maintenance

The profile starts with the [portfolio landing page](https://maxinebelle-portfolio.vercel.app/#top). Each animation links to the matching section, project or email address. The full interactions run on the website.

1. Clone [maxinebelle/portfolio](https://github.com/maxinebelle/portfolio) and this repository into sibling directories. Run the commands below in the portfolio directory using Node.js 24 and Microsoft Edge.
2. Run `npm ci`, `npm run build` and `npm start`. In a second terminal, run `node scripts/profile-cover.mjs` to refresh the cover and `node scripts/profile-preview.mjs` for the other scenes. Set `TEST_URL` to use a different server.
3. To update just one animation and its still, pass its name to the preview script. For example, `node scripts/profile-preview.mjs work` records the bookshelf. The other scenes are `about`, `roomar`, `journal`, `contact`, `about-mobile` and `contact-mobile`. The scrolling interests strip is a standalone SVG with a reduced motion setting.
4. Edit the profile text in `profile.mjs`, site content in `app/content.ts` and awards in `app/recognition.ts`. Keep the Dean’s List years separate from the semester on the certificate. Run `npm run profile -- --write` to copy certificate thumbnails and refresh the marked section of the README.
5. Check the links, mobile layout, expandable sections and still previews for reduced motion. Publish the two repositories separately and verify the [public profile](https://github.com/maxinebelle).
