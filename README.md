# Hilton Garden Inn Bishkek Akhunbaeva — Static Website

A responsive, front-end-only website concept using the supplied hotel exterior photographs.

## Run locally
1. Extract the ZIP archive.
2. Open `index.html` in a modern browser.

No Node.js, build tools, database, backend, or installation is required.

## Files
- `index.html` — page structure and content
- `styles.css` — responsive styling
- `script.js` — mobile navigation, date validation, and booking handoff
- `i18n.js` - Russian translation and the EN/RU switch (add `?lang=ru` to a link to open Russian)
- `assets/` — supplied hotel exterior photographs and the logo mark (a hand-drawn approximation; replace with the approved brand file)

## Booking
The booking interface validates dates locally and opens Hilton.com with the hotel code, dates and number of adults in the link (see `BOOKING_URL` and `HOTEL_CODE` in `script.js`). It does not collect or store guest information and does not process reservations.

## Content and brand note
This is an independent design concept, not an official Hilton website. The visual identity, logo treatment, copy, and use of Hilton marks must be reviewed and approved by Hilton/the property before publication. Replace or adjust brand assets as required by the current brand standards.

## Photography
Hotel, food and travel photographs come from the property's own "High Resolution" photo set. Web-sized copies are in `assets/photos/` (800px and 1600px wide). Photographs showing recognisable people are not used; get their consent before adding any.

## Before publishing
- Obtain written brand and property approval.
- Confirm current hotel facts, contact details, policies, and copy with the property.
- Confirm usage rights for the photographs and check the room descriptions.
- Test the booking link on Hilton.com and confirm the official booking URL and any required tracking/attribution.
- The map is embedded from OpenStreetMap and the fonts load from Google; mention both in the privacy notice.
- Add a privacy/cookie notice if analytics or other tracking is introduced.
- Test on target browsers and devices.
