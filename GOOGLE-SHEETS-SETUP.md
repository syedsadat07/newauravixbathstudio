# Send website bookings to Google Sheets

Every **Confirm Booking** on the site adds a row to a Google Sheet. This uses a free Google Apps Script
"web app" attached to your sheet, so no server or paid service is needed. Setup takes about 10 minutes.

## 1. Create the sheet

1. Go to <https://sheets.google.com> and create a blank spreadsheet. Name it, for example, **Auravix Bookings**.
   Use the Google account the studio will manage bookings from.

## 2. Add the script

1. In the sheet, open **Extensions → Apps Script**.
2. Delete everything in `Code.gs`, then paste the whole contents of
   [`google-apps-script/Code.gs`](google-apps-script/Code.gs) from this project.
3. Optional: to get an email for every booking, set `NOTIFY_EMAIL` near the top, e.g. `'studio@yourdomain.com'`.
4. Click **Save** (the disk icon) and name the project **Auravix Bookings**.

## 3. Deploy it as a web app

1. Click **Deploy → New deployment**.
2. Click the gear next to "Select type" and choose **Web app**.
3. Fill in:
   - **Description:** Website bookings
   - **Execute as:** **Me** (your account, so it can write to your sheet)
   - **Who has access:** **Anyone** (so the website's visitors can submit; they cannot see or open the sheet)
4. Click **Deploy**, then **Authorize access** and allow it with your Google account.
   Google may show "Google hasn't verified this app": click **Advanced → Go to Auravix Bookings (unsafe)**.
   That warning appears because it is your own private script, not a published app.
5. Copy the **Web app URL**. It looks like `https://script.google.com/macros/s/AKfy…/exec`.

Check it works: open that URL in your browser. You should see
`{"ok":true,"service":"Auravix bookings","sheet":"Bookings"}`.

## 4. Connect the website

1. Open [`js/main.js`](js/main.js) and find `CONFIG` at the top.
2. Paste the URL into `bookingsEndpoint`:

   ```js
   bookingsEndpoint: 'https://script.google.com/macros/s/AKfy…/exec',
   ```

3. Save, reload the site and make a test booking. A **Bookings** tab appears in your sheet with this header row:

   | Received at | Reference | Slot date | Slot time | Name | Phone | Email | Visit address | Saved pieces | Status | Page |
   |---|---|---|---|---|---|---|---|---|---|---|

   **Status** starts as `New`. Change it to `Called`, `Confirmed` or `Done` as your team follows up.

## How it behaves

- The visitor sees the "Your slot is booked" confirmation **only after the sheet has saved the row**. If the
  sheet can't be reached, the form stays filled in and the visitor is asked to try again or WhatsApp you,
  so no booking is lost silently.
- While `bookingsEndpoint` is empty (as now), bookings show the confirmation but are **not saved anywhere**.
- **Spam:** a hidden "website" field catches most bots, and the script also re-checks the name, phone (+91, 10 digits),
  email and address before saving.
- **Safety:** values that start with `=`, `+`, `-` or `@` are stored as plain text, so nobody can slip a formula into your sheet.

## If you change the script later

Use **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**. That keeps the same URL.
A brand-new deployment gets a new URL, which you would then need to paste into `js/main.js` again.

## Not in this setup

- **Double-booking:** two visitors can still pick the same slot. To block taken slots, the site would also need to
  read the sheet before showing times. This can be added later.
- **Confirmation emails to the customer:** possible from the same script with `MailApp`, if you want it.
