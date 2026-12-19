# NeedleSafe-JO

Bilingual (Arabic/English) educational Progressive Web App for nursing students, based on the uploaded Nursing Research proposal: *Knowledge of Needle Stick Injury Prevention and Management Among Nursing Students at Al-Zaytoonah University of Jordan*.

## Included
- Prevention guide covering safe sharps handling, no recapping, and disposal.
- Post-exposure response education: first aid, prompt supervisor notification, formal reporting, and urgent medical assessment.
- HBV, HCV and HIV learning cards.
- Practice knowledge quizzes: 10 prevention questions and 8 post-incident management questions, scored separately.
- Draft anonymous research questionnaire structure aligned to proposal sections A–D.
- Local browser storage for practice scores and an optional survey draft; JSON export and local deletion.
- PWA manifest, service worker, and app icons for offline use after first load.

## Important research limitation
The uploaded proposal describes the questionnaire structure and number of scored items, but does not provide the final exact validated question wording or answer key. Therefore, the quiz items in this prototype are explicitly educational practice examples and are NOT a validated research instrument. The research survey intentionally leaves the exact 10 prevention and 8 management knowledge items to be inserted after review and approval by the research team and relevant university bodies. Do not collect real participant data until ethics and institutional approval, consent wording, data handling, and the final instrument are approved.

## Storage
This build currently uses browser Local Storage only. A cloud database is NOT connected: GitHub Pages is static hosting and cannot securely store submissions by itself. Cloud sync requires an approved backend (for example, Firebase) plus project credentials, access rules, retention policy, and privacy review. Do not put privileged service credentials in this repository.

## Publish on GitHub Pages
1. Create a GitHub repository named `NeedleSafe-JO`.
2. Upload the contents of this ZIP (not the containing folder) to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select **main** and **/(root)**, then Save.
6. Wait for GitHub Pages to publish the site. Open the URL shown in Pages settings.
7. Test the site on a phone. Add it to the home screen if desired.

## Files
- `index.html` — app interface and styles
- `app.js` — bilingual navigation, quizzes, local data and export
- `manifest.json` — PWA configuration
- `sw.js` — offline caching
- `icons/` — app icons
