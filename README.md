# EventOn-finalproject
# EventOn

EventOn is an interactive event-mapping web page for festivals, fairs, conferences, markets, and community events. Attendees can find vendors, food trucks, booths, restrooms, stages, and parking on a venue map, and see schedules and announcements in one place.

## Features

- **Interactive venue map:** Tap any pin to see its position, booth number, hours, phone number, and menu.
- **Search:** Find vendors by name, product, food type, or booth number.
- **Category filters:** Show only Food, Vendor, Service, Stage, or Parking locations.
- **Favorites:** Save vendors with the heart icon and filter to your saved list.
- **Schedule:** Browse events by day, and jump to an event's location on the map.
- **Announcements:** Show important updates at the top of the page, and dismiss them when read.
- **Accessibility:** Accessible locations are tagged, and an accessibility section explains step-free routes, accessible restrooms, quiet areas, and real-time updates.
- **Responsive design:** Works on phones, tablets, and desktops.

## Problem It Solves

Printed maps and basic vendor lists are hard to update and hard to use at large venues. EventOn gives attendees a searchable map and gives organizers one place to keep vendor details current.

## Project Structure

```
.
├── index.html   # The entire site: HTML, CSS, and JavaScript
└── README.md    # This file
```

Everything is in `index.html`, so no build step or extra installs are needed.

## How to View It

**Online:** Open the live site link above.

**Locally:** Download or clone the repo, then open `index.html` in any modern web browser.

## Deploying with GitHub Pages

1. Commit `index.html` and `README.md` to the root of the repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to *Deploy from a branch*.
4. Choose the `main` branch and the `/ (root)` folder, then click **Save**.
5. Wait a minute or two, then open the URL GitHub shows.

## Customizing the Event

All event data lives in the JavaScript near the bottom of `index.html`:

- **`places`**: the list of vendors, food trucks, booths, services, stages, and parking. Each entry includes a name, group, products, hours, phone, description, menu, accessibility flag, and map coordinates (`x`, `y`).
- **`days`**: the schedule, grouped by day.
- **`announcements`**: the update messages shown at the top of the page.

To add a vendor, copy one entry in `places`, give it a unique `id`, and set its `x` and `y` values to place it on the map (the map is 800 × 460). The sample names, prices, and phone numbers are placeholders, so replace them with real details before the event.

## Future Ideas

- Real-time updates when vendor locations or hours change
- Organizer tools for uploading a custom venue map
- Walking directions between locations
- Accessibility routes shown directly on the map

## Credits

Built as part of a Foundations of Web Development class project.
