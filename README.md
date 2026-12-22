# Rajagiri Quick Access

One page of links to the portals used by the Department of Computer Science, Rajagiri College of Social Sciences. Made by RLabZ.

- `index.html`: portal directory. To add or change a portal, edit the `floors` list near the end of the file.
- `details.html`: RLabZ projects, read live from the project sheet.
- `documents.html`: links into the department Google Site, which needs a college sign-in. Never add direct Drive links, since this repository is public.
- `assets/`: styles, RLabZ logo and font. The college logo loads from rajagiri.edu.

Plain HTML, CSS and JavaScript, with no build step. GitHub Pages serves the `main` branch.

## Academic calendar

`calendar.html` reads `assets/calendar-data.js`. When the calendar sheet changes, download it as .xlsx and run:

    pip install openpyxl
    python tools/update_calendar.py "ACADEMIC CALENDAR 2026-27.xlsx"

The script also lists day counts that repeat or skip. Commit the updated data file, and raise the `?v=` number on its script tag in `calendar.html`.
