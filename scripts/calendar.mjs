import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

// Receive only the contribution calendar. No repository, author or event details.
const { weeks, totalContributions } = JSON.parse(readFileSync(0, "utf8"));
const days = weeks.flatMap(({ contributionDays }, week) =>
  contributionDays.map((d) => ({ ...d, week })),
);
// GitHub aligns the first week to Sunday, so there can be extra days.
assert(days.length >= 365 && days.length <= 373);
assert(
  days.every(
    (d) =>
      Number.isInteger(d.contributionCount) &&
      d.contributionCount >= 0 &&
      /^\d{4}-\d\d-\d\d$/.test(d.date) &&
      Number.isInteger(d.weekday) &&
      d.weekday >= 0 &&
      d.weekday <= 6,
  ),
);
assert.equal(
  totalContributions,
  days.reduce((sum, d) => sum + d.contributionCount, 0),
);

const active = days.filter((d) => d.contributionCount > 0);
const peak = Math.max(0, ...active.map((d) => d.contributionCount));
const date = (s, options) =>
  new Date(s).toLocaleDateString("en-US", { timeZone: "UTC", ...options });
const month = (d) => date(d.date, { month: "short" });
const first = days[0],
  last = days.at(-1);
const period = [first, last]
  .map((d) => date(d.date, { month: "short", day: "numeric", year: "numeric" }))
  .join(" – ");
const x = (d) => 124 + 17 * d.week - 11 * d.weekday,
  y = (d) => 227 - 1.55 * d.week + 13 * d.weekday;
const place = (d) => "translate(" + x(d) + " " + y(d).toFixed(2) + ")";
const ground = days
  .map((d) => '<use xlink:href="#plot" transform="' + place(d) + '"/>')
  .join("\n");
const towers = active
  .sort((a, b) => y(a) - y(b))
  .map((d) => {
    const count = d.contributionCount;
    const h = Math.round(
      (70 * Math.log1p(count)) / Math.log1p(Math.max(6, peak)),
    );
    const roof = count === peak ? "#edc68e" : "#96b4a7",
      left = count === peak ? "#aa6738" : "#356052",
      right = count === peak ? "#804329" : "#1c423a";
    const lines = Array.from(
      { length: Math.floor((h - 3) / 7) },
      (_, i) =>
        '<path d="M-8 ' +
        (9 - 7 * i) +
        'l13 -1.2 8 -10" stroke="#f7ead2" stroke-width="1.8" opacity=".72" fill="none"/>',
    ).join("");
    return `<g transform="${place(d)}"><title>${d.date} · ${count}</title><g class="tower" style="animation-delay:${d.week * 19}ms">
 <path fill="${left}" d="M-10 12l15 -1.4v-${h}l-15 1.4z"/>
 <path fill="${right}" d="M5 10.6l10 -12v-${h}l-10 12z"/>
 ${lines}<path fill="${roof}" transform="translate(0 -${h})" d="M0 0l15 -1.4 -10 12 -15 1.4z"/>
 </g></g>`;
  })
  .join("\n");
const months = days
  .filter((d) => d.date.endsWith("-01"))
  .slice(-12)
  .map(
    (d) =>
      '<text x="' +
      (x({ ...d, weekday: 6 }) - 6) +
      '" y="' +
      (y({ ...d, weekday: 6 }) + 40) +
      '">' +
      month(d) +
      "</text>",
  )
  .join("\n");
console.log(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1080" height="426" viewBox="0 0 1080 426" role="img" aria-labelledby="title">
<title id="title">${totalContributions} GitHub contributions across ${active.length} active days · ${period}</title>
<style>
text {font:20px system-ui,sans-serif;fill:#51473e}
.title {font:46px Georgia,serif;fill:#252c27}
.small {font-size:17px;letter-spacing:2px}
@media(prefers-reduced-motion:no-preference){
.tower{animation:rise .9s cubic-bezier(.22,.8,.23,1) backwards}
@keyframes rise {from{transform:scaleY(.15);opacity:.1}}
}
</style>
<rect width="1080" height="426" rx="16" fill="#f4f1eb"/>
<text x="44" y="48" class="small">GITHUB　/　@MAXINEBELLE</text>
<text x="44" y="102" class="title">${totalContributions} contributions</text>
<text x="1034" y="48" text-anchor="end">${period}</text>
<defs><path id="plot" d="M0 0l15 -1.4 -10 12 -15 1.4z" fill="#dbd8cb"/></defs>
${ground}
${towers}
${months}
<path d="M44 369H1036" stroke="#cbc4b8"/>
<circle cx="52" cy="397" r="7" fill="#386255"/>
<text x="72" y="404">${active.length} active days</text>
<circle cx="407" cy="397" r="7" fill="#ab6635"/>
<text x="427" y="404">Most in one day · ${peak}</text>
<text x="1036" y="404" text-anchor="end">One tile per day</text>
</svg>`);
