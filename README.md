# Mark A. Mounir — contact card and work portfolio

Two pages, two QR codes:

| QR code | Opens | What people see |
|---|---|---|
| `assets/images/qr-contact.svg` | https://markadelmounirgad.github.io/ | The contact card only: Save Contact, Email, LinkedIn |
| `assets/images/qr-work.svg` | https://markadelmounirgad.github.io/work | The same contact card, then **My work** in five tabs: Healthcare, Multi-country, Training, Innovations, Writing |

Both QR codes have `.png` versions for Word documents. Put the work QR on your CV.

## Editing

- **Contact card** (both pages): edit `contact.json`. The `display` switches turn buttons and sections on or off.
- **Work tabs**: edit the `WORK` list at the top of `work.js`. Each tab has a title, a one-line summary, four headline numbers and a "More detail" section.
- The interactive screens (HIV cascade, programme cycle, training switcher, site-visit tracker, time-saved calculator, numbers-to-report generator, writing samples) are further down in `work.js`. They use sample data on purpose.

## Contact file

`Mark_Adel.vcf` is what **Save Contact** downloads. Update it if your phone, email or title changes.

## Business card

| File | Use |
|---|---|
| `print/Mark_Mounir_business_card.pdf` | One card, 85 × 55 mm, front and back. Send to a print shop |
| `print/Mark_Mounir_business_cards_A4.pdf` | 10 cards per A4 sheet with crop marks. Print double-sided, flip on long edge, at 100% / actual size |
| `print/card-faces.js` | Card text. After editing, open `print/card.html` in Chrome → Print → Save as PDF |

## Analytics

Google Analytics 4 (`G-Y64QEYK6LR`) is in the page head. The work page also records which tabs and demos visitors open (`work_tab`, `work_tool_view` and similar events).
