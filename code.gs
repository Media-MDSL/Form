// Marine Electronics & Safety Roadshow 2027: RSVP receiver
//
// SETUP
// 1. Create a new Google Sheet for the roadshow RSVPs and copy its ID from the URL:
//    https://docs.google.com/spreadsheets/d/<THIS_PART_IS_THE_ID>/edit
// 2. Paste the ID below and make sure the tab is named exactly "Sheet1".
// 3. Deploy > New deployment > type: Web app
//      Execute as: Me
//      Who has access: Anyone
// 4. Copy the Web App URL into SCRIPT_URL in index.js.
// After changing this code later, use Deploy > Manage deployments > Edit > New version.

const SHEET_ID = 'PASTE_YOUR_ROADSHOW_GOOGLE_SHEET_ID_HERE';
const SHEET_NAME = 'Sheet1';

// Stops a cell starting with = + - @ from being run as a formula
function safe(v) {
  v = String(v || '').trim();
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function doPost(e) {
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);

  const p = e.parameter || {};
  const name = safe(p.name);
  const company = safe(p.company);
  const title = safe(p.title);
  const email = safe(p.email);
  const phone = safe(p.phone);
  const linkedin = safe(p.linkedin);
  const attending = String(p.attending || '').trim();
  const attendees = attending === 'Yes' ? parseInt(p.attendees, 10) : 0;
  const notes = safe(p.notes);

  // Same required fields as the form
  if (!name || !company || !title || !email || !phone || (attending !== 'Yes' && attending !== 'No') || (attending === 'Yes' && !(attendees >= 1))) {
    return ContentService.createTextOutput('error: missing required field');
  }

  // Add a header row the first time
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Timestamp', 'Full Name', 'Company', 'Job Title', 'Email', 'Phone/Whatsapp', 'LinkedIn', 'Attending?', 'Number Attending', 'Notes']);
  }

  sheet.appendRow([new Date(), name, company, title, email, phone, linkedin, attending === 'Yes' ? 'Yes' : "Can't attend", attendees, notes]);

  return ContentService.createTextOutput('success');
}

// Open the Web App URL in a browser to confirm it is deployed (shows this text).
function doGet() {
  return ContentService.createTextOutput('RSVP endpoint is live.');
}
