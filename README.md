# Medical imaging reference | Complete four-phase source project

Static multipage educational application: HTML5, CSS3, vanilla JavaScript, inline SVG and canvas. No build tool or backend. All nine pages work with relative paths; `.nojekyll` supports static GitHub Pages publishing.

## Run

Extract the ZIP, enter this folder, run `python3 -m http.server 8000`, then open http://localhost:8000 in a browser. See [deployment instructions](audit/DEPLOYMENT.md) for GitHub Pages.

## Included

- Command center and electromagnetic/acoustic spectrum explorer.
- X-ray, CT, MRI, ultrasound, PET/SPECT pages with physics simulations, 16 worked equations, applications, safety, artifacts and clinical image source slots.
- Five-family comparison matrix and simulated DICOM grayscale display workstation with three synthetic pixel phantoms (not a DICOM parser).
- 26 questions (10 fictional scenarios), 26 recall cards, local quiz/flashcard tracking, retry, export, resume, deletion.
- Searchable glossary (132 terms), bibliography (27 IDs), claim-to-source register (476 grouped statements) and 5 clinical image provenance records. All filters run locally; glossary and source cards remain readable without JavaScript.

## Audit and limitations

[Accuracy checklist](audit/ACCURACY_CHECKLIST.md), [claim register](audit/claim-register.csv), [source register](audit/source-register.csv), [glossary CSV](audit/glossary.csv), [image register](audit/image-attribution.csv), and [final test report](FINAL_TEST_REPORT.txt).

Source access and claim mapping are not independent clinical validation. Broad references and indexed records require further passage-level verification; 6 entries have targeted content checks. Radiopaedia direct access could not be established. The clinical images are link-only, not bundled; original author and rights details are recorded. Local scan preview accepts image files, not DICOM objects, and does not upload them. Do not publish patient data or protected records. Quiz storage is browser/origin-specific and can be lost if storage is cleared. No live GitHub deployment was performed. For education, not patient care, diagnosis, radiation-dose estimation or protocol selection.

## Expanded atlas

Open `atlas.html` or follow the homepage gateway. 285 named techniques across nine domain pages, with filters, local per-page comparison and CSV exports. Additional references: `atlas-sources.html`. Existing physics labs, quiz and glossary are unchanged. No installation required. Run `python3 -m http.server 8000` in the project root. For an existing GitHub repository, copy the expanded files into its working tree (preserve `.git`), then `git add .`, `git commit -m "Expand imaging atlas"`, `git push origin main`.

## Light and dark themes

Use the Light/Dark button in the top bar on any of the 20 pages. Dark is the default. The selected theme is stored locally under `medical-imaging.theme.v1` and is independent of quiz progress. If local storage is unavailable, the toggle still works on the current page but the preference may not persist. Medical image canvases and scientific diagram panels retain their original dark display colors. No clinical content or original JavaScript modules were changed.

## v3 detailed edition

Open `atlas.html`, search a technique, then click **Read detailed page**. The `techniques/` directory contains 285 standalone HTML lessons with both themes. Preserve this directory when deploying. Run `python3 -m http.server 8000` from the project root. New references and scope limitations are in `audit/detail-sources.csv`, `audit/detail-techniques.csv` and `audit/DETAIL_SCOPE.md`.
