"""Turn the academic calendar workbook into assets/calendar-data.js.

Usage:  pip install openpyxl
        python tools/update_calendar.py "ACADEMIC CALENDAR 2026-27.xlsx"

Expects the sheets "UG" and "PG" with the same columns as the 2026-27 workbook.
"""
import json, pathlib, re, sys
import openpyxl

CLASSES = {
    'UG': {'I': ('bca1', 'BCA', 'First year'), 'G': ('bca2', 'BCA', 'Second year'), 'E': ('bca3', 'BCA', 'Third year'),
           'J': ('bsc1', 'BSc', 'First year'), 'H': ('bsc2', 'BSc', 'Second year'), 'F': ('bsc3', 'BSc', 'Third year'),
           'M': ('imca1', 'IMCA', 'First year'), 'L': ('imca2', 'IMCA', 'Second year'), 'K': ('imca3', 'IMCA', 'Third year')},
    'PG': {'G': ('mca1', 'MCA', 'First year'), 'E': ('mca2', 'MCA', 'Second year'),
           'H': ('msc1', 'MSc', 'First year'), 'F': ('msc2', 'MSc', 'Second year')},
}
# Entries in the General column that are not holidays
NOT_HOLIDAY = re.compile(r'training|online|acca|celebration|thomas', re.I)
TIDY = {'ACCA exams are happending at Labs.': 'ACCA exams in the labs', 'online': 'Online class', 'Online Class': 'Online class',
        'Training by Placement Cell BCS ,BSC and IMCA S5': 'Placement Cell training (BCA, BSc and IMCA S5)',
        'St. Thomas Day/Deeksharambham': 'St. Thomas Day / Deeksharambam', 'Deeksharambham': 'Deeksharambam',
        'YOGA': 'Yoga', 'Training by placement': 'Placement training', 'Final Result': 'Final result'}

def split(text):
    """'Day 48 CAE 1' -> (48, 'CAE 1')"""
    t = re.sub(r'\s+', ' ', str(text)).strip()
    m = re.search(r'\bDa?y ?(\d+)', t)
    day = int(m.group(1)) if m else None
    if m: t = t[:m.start()] + ' ' + t[m.end():]
    t = re.sub(r'\s+', ' ', t).strip(' -&')
    if re.fullmatch(r'\([^()]*\)', t): t = t[1:-1]
    t = t.replace('Unversity', 'University')
    t = re.sub(r'^CAE ?(\d)$', r'CAE \1', t)
    t = re.sub(r'^ESE ?-? ?(\d(?:/\d)?) ?-? ?(?=\S)', r'ESE \1: ', t)
    t = re.sub(r'^ESE ?-? ?(\d)$', r'ESE \1', t)
    t = re.sub(r'^ESE ?- ?(?=[A-Z])|^ESE (?=MDC)', 'ESE: ', t)
    t = re.sub(r'last working day', 'Last working day', t, flags=re.I)
    return day, TIDY.get(t, t)

def kind(t): return 'exam' if re.match(r'(CAE|ESE|Viva)', t) else 'event'

def main(path):
    wb = openpyxl.load_workbook(path, data_only=True)
    out, warn = {'classes': [], 'days': {}}, []
    for sheet, cols in CLASSES.items():
        ws = wb[sheet]
        fill = {}
        for m in ws.merged_cells.ranges:
            if m.min_row > 4:
                for r in range(m.min_row, m.max_row + 1):
                    for c in range(m.min_col, m.max_col + 1): fill[r, c] = ws.cell(m.min_row, m.min_col).value
        get = lambda r, col: fill.get((r, openpyxl.utils.column_index_from_string(col)), ws[f'{col}{r}'].value)
        dates = [(r, ws.cell(r, 2).value) for r in range(5, ws.max_row + 1) if hasattr(ws.cell(r, 2).value, 'year')]
        for (r, d), (_, e) in zip(dates, dates[1:]):
            if (e - d).days != 1: warn.append(f'{sheet} dates jump from {d:%d %b} to {e:%d %b}')
        for r, d in dates:
            if str(ws.cell(r, 3).value).strip() != f'{d:%A}': warn.append(f'{sheet} {d:%d %b}: weekday says {ws.cell(r, 3).value}')
        for col, (cid, course, year) in cols.items():
            out['classes'].append([cid, course, year])
            days, prev = {}, None
            for r, d in dates:
                items = []
                g = get(r, 'D')
                if g and str(g).strip():
                    t = re.sub(r'\s+', ' ', str(g)).strip()
                    items.append(['event' if NOT_HOLIDAY.search(t) else 'holiday', TIDY.get(t, t)])
                day, v = None, get(r, col)
                if v is not None and str(v).strip():
                    day, t = split(v)
                    if t and not any(t in i[1] for i in items): items.append([kind(t), t])
                if day is not None:
                    if prev and day != prev + 1 and day != 1: warn.append(f'{course} {year}, {d:%d %b}: Day {day} follows Day {prev}')
                    prev = day
                if day or items: days[f'{d:%Y-%m-%d}'] = [day, items]
            out['days'][cid] = days
    target = pathlib.Path(__file__).resolve().parent.parent / 'assets' / 'calendar-data.js'
    target.write_text('/* Made by tools/update_calendar.py from the academic calendar workbook. */\nwindow.CALENDAR=' + json.dumps(out, separators=(',', ':'), ensure_ascii=False) + ';\n', encoding='utf-8')
    print('Saved', target.name, target.stat().st_size, 'bytes')
    print('\n'.join(['Check these in the sheet:'] + warn) if warn else 'No problems found.')

if __name__ == '__main__': main(sys.argv[1])
