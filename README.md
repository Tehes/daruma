# Daruma – A Digital Goal Reminder

Daruma is a minimalist web app that turns a simple goal-setting ritual into a digital experience.
The app runs directly in the browser at [ttps://tehes.github.io/daruma/](https://tehes.github.io/daruma/).

## What a Daruma is

A Daruma is a Japanese wish doll. You set a goal, paint in one eye to mark the start, and fill the second eye when the goal is achieved.
The ritual turns intention into commitment by making the goal visible.

## What this app does

Create your own virtual Daruma, write down your wish or goal, paint the first eye, and return to complete the second eye when you succeed.
You can change the Daruma color and temporarily hide the wish if you want it to stay private on screen.

Unlike a physical Daruma, the digital version allows the goal text to be edited, hidden, and stored locally in the browser.

## Privacy

The app runs entirely in your browser.
There are no accounts and no server-side storage for your wish, eye state, or color; all of this is stored locally via browser localStorage.

Anonymous usage statistics are collected via Umami Analytics, but no personal data or the text you enter is collected.

## Tech stack

- Static site: HTML, CSS, and vanilla JavaScript
- SVG assets for the Daruma and UI icons
- Browser localStorage for persistence
- Web Share API when available

## Favicons and app icons

- `icons/favicon.svg` uses a simplified red Daruma for browser tabs and bookmarks.
  Check it at 16×16 and 32×32 pixels on light and dark backgrounds.
- `icons/app-icon.svg` keeps the full Daruma on an opaque cream background that fills the square.
  Keep the doll inside the centered circle measuring 80% of the icon width. The OS applies the mask.
- Export `icons/192x192.png` and `icons/512x512.png` directly from `app-icon.svg`.
  The 192×192 PNG doubles as the Apple touch icon and uses the default manifest purpose of `any`.
  The app SVG and 512×512 PNG use `any maskable`.

## License and usage

This project is source-available, not open source.

You may view and modify the code for personal, educational, and non-commercial purposes.

If you publicly redistribute this project or a modified version of it, you must:

- link to the original project repository
- include a visible attribution to the original project and author, where technically and contextually appropriate
- clearly mark your version as modified and unofficial

Commercial use, paid hosting, resale, and misleading rebranding are not allowed without prior written permission.
