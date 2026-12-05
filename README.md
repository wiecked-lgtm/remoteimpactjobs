# remoteimpactjobs.eu

Static site for "Remote Impact Jobs in Marketing & Communications". No build step.
Vercel: Framework preset "Other", Root Directory `remoteimpactjobs-site`.

## Pages
- `/` start page, `/jobs` all open jobs with filters, `/issues` archive, `/issues/1` single issue, `/about`
- `/impressum`, `/datenschutz`
- Clean URLs and the `/issues/:n` rewrite are set in `vercel.json`.

## Weekly update
`data.js` changes, then run `node gen-issue-pages.js` (builds `issues/<date>.html` for link previews) and commit the new files: add the new issue at the top of `ISSUES` and its jobs to `JOBS`.
Set `radius` (1 to 4, explained at the top of `data.js`) for every new job, it sorts `/jobs` and drives the country filter.
Jobs with a past `deadline` disappear from `/jobs` automatically and show as "Closed" in their issue.

## Sign-up
Replace the block between `<!-- SIGNUP -->` and `<!-- /SIGNUP -->` in `index.html` and `about.html`
with the beehiiv embed once the account is unlocked, and update the Datenschutz page.
