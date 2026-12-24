# Department of Computer Science, Rajagiri College of Social Sciences

Portals, academic dates and documents on one site. Built by RLabZ.

- `index.html`: portals, search, and the next exams and holidays.
- `calendar.html`: exam comparison for every class, dates for one class, and holidays.
- `documents.html`: links into the department Google Site, which needs a college sign-in.
- `details.html`: RLabZ projects, read live from the project sheet.
- `assets/links.js`: the portal and document lists. Edit this file to add or change a link. Never add direct Drive links, since this repository is public.

Plain HTML, CSS and JavaScript, with no build step. GitHub Pages serves the `main` branch. After changing a file in `assets`, raise the `?v=` number where the pages load it.

## Academic calendar

When the calendar sheet changes, download it as .xlsx and run:

    pip install openpyxl
    python tools/update_calendar.py "ACADEMIC CALENDAR 2026-27.xlsx"

The script updates `assets/calendar-data.js` and lists day counts that repeat or skip.
