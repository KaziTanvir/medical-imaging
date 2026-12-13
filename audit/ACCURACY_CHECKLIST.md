# Accuracy and release checklist

Audit date: 2026-12-13. This is a source-mapping and software release audit, not medical certification.

## Evidence checks

- [x] Stable references 1–26 maintained; standard PS3.1 added as 27.
- [x] NIBIB replacement URLs for references 2, 3 and 5 opened successfully. Ref 19 now uses verified PubMed metadata instead of the inaccessible publisher link.
- [x] 27 sources recorded with organization, title, URL, topic, access status and check date. 19 directly opened; 7 indexed (including official documents/metadata); 1 independently corroborated directory only (Radiopaedia).
- [x] DICOM PS3.3 C.11.2 LINEAR windowing and width=1 special case checked against standard.
- [x] ACR Head Trauma variant 3 and Right Upper Quadrant Pain variant 2 checked via indexed ACR narrative. MRI traumatic axonal injury explanation checked against indexed NCBI chapter.
- [x] Claim register includes 476 statement groups across inherited modality content, selected home claims, dynamic spectrum/comparator records, quiz explanations and 132 new glossary definitions. Multi-clause statements are grouped. Existing or contextual citations are traceable; they are not equivalent to exact source passages.
- [ ] Independent radiologist and medical physicist verification of every statement, figure, formula and clinical scenario; review direct source passages for all textbook-level mappings, confirm guideline currency and local context.
- [ ] Direct retrieval of all indexed records; Radiopaedia direct access remains unavailable to the audit tool.

## Image and privacy checks

- [x] Five original Commons file pages opened; credit and source-declared rights recorded separately.
- [x] No clinical image binaries or patient identifiers intentionally bundled; synthetic images labeled as teaching phantoms.
- [ ] Prior to adding images: inspect pixel content, remove identifiers and embedded metadata, confirm consent, applicable law and license; add actual image-specific attribution and verify anatomical labels. A public-domain copyright designation does not grant patient consent.
- [x] No medical uploads to an external service, no clinical dose estimator, no real DICOM parser, no clinical advice or implant clearance.

## Before public release

- [ ] Complete independent medical review before presenting as authoritative teaching or clinical reference.
- [ ] Verify every local page and control on the hosted GitHub Pages site; test study persistence by reloading a real page and reopening the browser.
- [ ] Never commit identifiable patient material, credentials, private datasets or API keys. Use fictional cases and de-identified, appropriately licensed teaching assets only.

See FINAL_TEST_REPORT.txt for tests performed on this build, and the CSV registers for evidence traceability. Source statuses reflect the audit date, not a guarantee of future availability.
