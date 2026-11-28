# Bianca Bruce · Portfolio

Responsive one-page portfolio, built with HTML, CSS and JavaScript. No install step, tracking or third-party runtime dependencies.

## Contents

- Filterable design, presentation and certificate collections
- Accessible project dialogs with keyboard Escape support
- Data-driven professional timeline
- Original cobalt folded-form hero and interactive perspective study
- Mobile layout and reduced-motion support
- LinkedIn contact link
- [Walkthrough video shortlist](docs/walkthrough-sources.md)

## Content status

The user supplied https://www.linkedin.com/in/bianca-bruce-b94019112?originalSubdomain=au. On 29 November 2026 the public lookup failed and the browser redirected to a LinkedIn sign-in/join page. No work experience, education, credentials, portrait or biography could be verified. Search results for other people with the same name were excluded. There are no invented employers or achievements. Empty collections are explicitly labelled coming soon.

To complete the portfolio, provide a LinkedIn PDF export or résumé, portrait, project images, presentations, certificates and approved business email. Edit `data/profile.js`:

```js
experience: [{ dates: 'CONFIRMED DATE RANGE', role: 'CONFIRMED ROLE', company: 'CONFIRMED EMPLOYER', description: 'APPROVED SUMMARY' }],
projects: [{ title: 'PROJECT TITLE', category: 'design', description: 'CONTEXT, ROLE, PROCESS AND OUTCOME' }]
```

Categories: `design`, `presentation`, `certificate`. Strings are inserted with textContent. The static site does not send email, accept uploads, scrape LinkedIn or automatically sync connections. Do not put database tokens or other secrets in this public repository. A future Turso integration needs a separate authenticated backend; GitHub Pages cannot safely hold a database token in client JavaScript.

## Run

Serve the repository with `python3 -m http.server 8000` and visit localhost:8000. JavaScript syntax checks: `node --check app.js` and `node --check data/profile.js`.

## GitHub Pages

Use Settings → Pages → Deploy from a branch → main → /(root). Relative asset paths work at the repository Pages subpath. No Jekyll build is needed (`.nojekyll`).

## Media

All currently displayed imagery is original CSS geometry, not a stock model or a fabricated portrait. Stock clips have been sourced but are not downloaded or embedded. See the shortlist for rights, dimensions and integration steps.
