# Mark A. Mounir — interactive profile

Live at **https://markadelmounirgad.github.io/**

The page people reach from the QR code on my CV and business card. The first screen is a contact card with one-tap **Save contact**. Below it are interactive sections: impact numbers, a capabilities explorer, a career timeline, and case-study slides with a full-screen **Present** mode.

## Editing the content

Everything on the page comes from **`profile.json`**. Edit it on GitHub (pencil icon), commit, and the site updates in about a minute.

- Items marked `"sample": true` are **example content**. They show a red "Sample" tag on the site. Replace the text with real details, then delete the `"sample": true` line.
- Hide any section by setting `"show": false`.
- Show or hide the phone and WhatsApp buttons with `showPhone` / `showWhatsApp` under `contact`.
- Add a photo to a case study by uploading it to `assets/images/` and setting `"image": "assets/images/your-file.jpg"`.

## CV

Upload the PDF as `assets/files/Mark_Adel_CV.pdf`. The CV section appears automatically once the file exists.

## Contact file

`Mark_Adel.vcf` is what **Save contact** downloads. If your phone, email or title changes, update it as well as `profile.json`.

## QR code and business card

| File | Use |
|---|---|
| `assets/images/qr-profile.svg` / `.png` | QR code for your CV (the SVG stays sharp at any size) |
| `print/Mark_Mounir_business_card.pdf` | Ready-made single card, 85 × 55 mm, front + back, for a print shop |
| `print/Mark_Mounir_business_cards_A4.pdf` | Ready-made A4 sheet, 10 cards per side with crop marks |
| `print/card.html` | Single card, 85 × 55 mm, front + back: open https://markadelmounirgad.github.io/print/card.html in Chrome, Print → Save as PDF, send to a print shop |
| `print/card-sheet.html` | 10 cards per A4 sheet with crop marks. Print double-sided, flip on long edge, at **100% / actual size** |
| `print/card-faces.js` | The text on the card. Edit here if your details change |

The QR code points to the site's address, not to fixed contact details. Change the site and every printed card stays up to date.

## Analytics

Google Analytics 4 (`G-Y64QEYK6LR`) records page views plus clicks on Save contact, Email, LinkedIn, capabilities, stories, Present and Share. View the reports at analytics.google.com. To turn tracking off, clear `measurementId` in `profile.json`.

## Files

```
index.html   page structure
style.css    design
script.js    renders profile.json and runs the interactions
profile.json all content
assets/      photo, QR code, CV
print/       business card
```
