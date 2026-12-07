# Marine Electronics & Safety Roadshow 2027: RSVP form
RSVP form for the Multidigital roadshow (April 2027, venue to be confirmed). Header follows the flyer design.

Collects: full name, company name, job title, email, phone/WhatsApp, LinkedIn URL (optional), number attending (including the person RSVPing), whether they will attend (yes / sorry I can't attend), and an "anything we should know" note. Fields marked with a red asterisk are required. If someone picks "can't attend", number attending is skipped and saved as 0.

## Go-live checklist
1. Create a NEW Google Sheet for the roadshow RSVPs. Copy its ID into `SHEET_ID` in `code.gs`.
2. Paste `code.gs` into Extensions > Apps Script, then Deploy > New deployment > Web app (Execute as: Me, Access: Anyone).
3. Paste the Web App URL into `SCRIPT_URL` at the top of `index.js` (placeholder for now, so the form shows "not connected" until you do).
4. Push all files to the GitHub repo that hosts the form. The flyer QR points to https://media-mdsl.github.io/Form/, so host the form at that address or regenerate the QR.
5. Submit a test RSVP and confirm the row appears in the sheet.

## Updating details later
- Date / venue: edit the pill at the bottom of the header in `index.html`, and the line in `more.html`.
- Thank-you page flyer: replace `roadshow_flyer.png`.
