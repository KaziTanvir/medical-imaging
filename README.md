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
