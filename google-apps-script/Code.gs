/**
 * Auravix Bath Studio: bookings -> Google Sheets
 * ------------------------------------------------------------------
 * Paste this into Extensions -> Apps Script of your Google Sheet, then deploy it as a
 * Web app (see GOOGLE-SHEETS-SETUP.md). Each "Confirm Booking" on the website adds one row
 * to the "Bookings" tab. Optionally emails you about every new booking.
 */

const SHEET_NAME = 'Bookings';
// Optional: put your email here to get an email for every booking (e.g. 'studio@yourdomain.com'). Leave '' to turn off.
const NOTIFY_EMAIL = '';

const HEADERS = [
  'Received at', 'Reference', 'Slot date', 'Slot time', 'Name', 'Phone', 'Email',
  'Visit address', 'Saved pieces', 'Status', 'Page',
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000); // one write at a time, so two bookings never land on the same row
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // Spam trap: the website has a hidden "website" field that people never fill in, but bots do.
    if (data.website) return reply({ ok: true });

    // Contact form messages go to their own tab
    if (data.type === 'contact') return saveMessage(data);

    const problem = validate(data);
    if (problem) return reply({ ok: false, error: problem });

    const sheet = getSheet();
    sheet.appendRow([
      new Date(),
      clean(data.ref, 20),
      clean(data.date, 40),
      clean(data.time, 40),
      clean(data.name, 120),
      clean(data.phone, 20),
      clean(data.email, 160),
      clean(data.address, 400),
      clean((data.pieces || []).join(', '), 500),
      'New',
      clean(data.page, 300),
    ]);
    // appendRow resets the timestamp to Google's default format; keep the table's format
    sheet.getRange(sheet.getLastRow(), 1).setNumberFormat('dd mmm yyyy, h:mm am/pm');

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        subject: `New booking ${data.ref}: ${data.date}, ${data.time}`,
        body: [
          `Reference: ${data.ref}`,
          `Slot: ${data.date}, ${data.time}`,
          `Name: ${data.name}`,
          `Phone: ${data.phone}`,
          `Email: ${data.email}`,
          `Address: ${data.address}`,
          `Saved pieces: ${(data.pieces || []).join(', ') || 'none'}`,
        ].join('\n'),
      });
    }
    return reply({ ok: true, ref: data.ref });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/* ---------- Contact form messages -> "Messages" tab ---------- */

const MESSAGES_SHEET = 'Messages';
const MESSAGE_HEADERS = ['Received at', 'Name', 'Phone', 'Email', 'Interested in', 'Message', 'Status', 'Page'];

function saveMessage(d) {
  if (String(d.name || '').trim().length < 2) return reply({ ok: false, error: 'Missing name' });
  if (!/^\+91 ?[6-9]\d{4} ?\d{5}$/.test(String(d.phone || ''))) return reply({ ok: false, error: 'Invalid phone' });
  const email = String(d.email || '').trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return reply({ ok: false, error: 'Invalid email' });
  if (String(d.message || '').trim().length < 10) return reply({ ok: false, error: 'Message too short' });

  const book = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = book.getSheetByName(MESSAGES_SHEET) || book.insertSheet(MESSAGES_SHEET);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(MESSAGE_HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, MESSAGE_HEADERS.length).setFontWeight('bold').setBackground('#15110d').setFontColor('#e4c9a2');
    sheet.setColumnWidths(1, MESSAGE_HEADERS.length, 170);
    sheet.setColumnWidth(6, 380);
  }
  sheet.appendRow([
    new Date(),
    clean(d.name, 120),
    clean(d.phone, 20),
    clean(email, 160),
    clean(d.topic, 60),
    clean(d.message, 2000),
    'New',
    clean(d.page, 300),
  ]);
  const row = sheet.getLastRow();
  sheet.getRange(row, 1).setNumberFormat('dd mmm yyyy, h:mm am/pm');
  sheet.getRange(row, 6).setWrap(true);

  if (NOTIFY_EMAIL) {
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      subject: `New message from ${d.name} (${d.topic || 'website'})`,
      body: `Name: ${d.name}\nPhone: ${d.phone}\nEmail: ${email || '-'}\nInterested in: ${d.topic || '-'}\n\n${d.message}`,
    });
  }
  return reply({ ok: true });
}

/** Visiting the web-app URL in a browser shows this, which is a handy check that the deployment works. */
function doGet() {
  return reply({ ok: true, service: 'Auravix bookings', sheet: SHEET_NAME });
}

function getSheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#f3e7d6');
    sheet.setColumnWidths(1, HEADERS.length, 160);
  }
  return sheet;
}

function validate(d) {
  if (!d || typeof d !== 'object') return 'Bad request';
  if (!/^AVX-[A-Z0-9]{4,10}$/.test(String(d.ref || ''))) return 'Missing reference';
  if (String(d.name || '').trim().length < 2) return 'Missing name';
  if (!/^\+91 ?[6-9]\d{4} ?\d{5}$/.test(String(d.phone || ''))) return 'Invalid phone';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(d.email || '').trim())) return 'Invalid email';
  if (String(d.address || '').trim().length < 8) return 'Missing address';
  if (!d.date || !d.time) return 'Missing slot';
  return '';
}

/**
 * Trim, cap the length and neutralise spreadsheet formulas: a value starting with = + - @
 * would otherwise run as a formula when someone opens the sheet.
 */
function clean(value, max) {
  let s = String(value == null ? '' : value).trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
