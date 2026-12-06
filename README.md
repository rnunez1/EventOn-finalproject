# EventOn

EventOn is an interactive event-mapping web page for festivals, fairs, conferences, markets,
and community events. Attendees can find vendors, food trucks, booths, restrooms, stages, and
parking on a venue map, and see schedules and announcements in one place.

## Features

* **Interactive venue map:** Tap any pin to see its position, booth number, hours, phone number, and menu.
* **Search:** Find vendors by name, product, food type, or booth number.
* **Category filters:** Show only Food, Vendor, Service, Stage, or Parking locations.
* **Favorites:** Save vendors with the heart icon and filter to your saved list. Saved vendors
  persist in the browser, so they survive a page refresh.
* **Schedule:** Browse events by day in a sortable-looking data table, and jump straight to an
  event's location on the map.
* **Announcements:** Show important updates at the top of the page, and dismiss them when read.
* **Contact form:** Attendees, vendors, and organizers can send an inquiry. The form uses HTML5
  input types and built-in validation, and submits to a hosted form service.
* **Accessibility:** Accessible locations are tagged, map pins are reachable by keyboard, every
  form control has an associated label, and an accessibility section explains step-free routes,
  accessible restrooms, quiet areas, and real-time updates.
* **Responsive design:** Works on phones, tablets, and desktops.
* **Print stylesheet:** Printing the page produces a clean take-with-you copy of the schedule
  and vendor list, with navigation and form controls removed.

## Problem It Solves

Printed maps and basic vendor lists are hard to update and hard to use at large venues. EventOn
gives attendees a searchable map and gives organizers one place to keep vendor details current.

## Project Structure

```
.
├── index.html   # Page structure and content
├── styles.css   # All screen styling
├── print.css    # Print-only styling (linked with media="print")
├── script.js    # Map, search, filters, favorites, schedule, announcements
└── README.md    # This file
```

No build step and no installs are needed. The HTML, CSS, and JavaScript are kept in separate
files so each one stays readable and can be worked on independently.

## How to View It

**Online:** Open the live site link above.

**Locally:** Download or clone the repo. Because the page loads `styles.css` and `script.js` as
separate files, serve the folder rather than double-clicking the HTML:

```
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploying with GitHub Pages

1. Commit all files to the root of the repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose the `main` branch and the `/ (root)` folder, then click **Save**.
5. Wait a minute or two, then open the URL GitHub shows.

## Customizing the Event

All event data lives at the top of `script.js`:

* `places` — the vendors, food trucks, booths, services, stages, and parking. Each entry has a
  name, group, products, hours, phone, description, menu, accessibility flag, and map
  coordinates (`x`, `y`).
* `days` — the schedule, grouped by day. Each event carries a `placeId` that links it to an
  entry in `places`, which is what the **Map** button uses.
* `announcements` — the update messages shown at the top of the schedule section.

To add a vendor, copy one entry in `places`, give it a unique `id`, and set its `x` and `y`
values to place it on the map (the map is 800 × 460). To put an event on the schedule, add it to
`days` and set its `placeId` to the `id` of the matching place.

The sample names, prices, and phone numbers are placeholders, so replace them with real details
before the event.

## Form Submissions

The contact form posts to a hosted form service. Replace the `action` on the `<form id="inquiry">`
element in `index.html` with your own endpoint so messages reach the right inbox.

## Future Ideas

* Real-time updates when vendor locations or hours change
* Organizer tools for uploading a custom venue map
* Walking directions between locations
* Accessibility routes shown directly on the map

## Credits

Built as part of a Foundations of Web Development class project.
