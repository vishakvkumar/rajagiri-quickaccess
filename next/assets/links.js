/* Portals and documents shown on the site. To add or change one, edit these lists. */
/* Group, then: name, description, link, extra search words */
window.PORTALS=[
 ['Study',[
  ['Moodle LMS','Course material and assignments','https://lms.rajagiri.edu/login/index.php','notes submit homework class'],
  ['Answer Sheet Portal','Answer sheets, now on RAISE','https://raise.rajagiri.edu/','exam marks paper results'],
  ['Mentrix','Mentoring and guidance','https://mentrix.rajagiri.edu','mentor']]],
 ['Attendance',[
  ['MyPunch','Attendance punch records','https://mypunch.rajagiri.edu/login_page/?next=/','present absent time'],
  ['OD Tracker','On-duty requests and status','https://odtracker.rajagiri.edu/','duty leave attendance']]],
 ['College',[
  ['Fedena','Student records and fees','https://fedena.rajagiri.edu/','payment pay fee'],
  ['Campus Connect','Notices and campus network','http://connect.rajagiri.edu/','wifi internet news'],
  ['College website','rajagiri.edu','https://rajagiri.edu','rcss admissions home']]],
 ['Department',[
  ['Academic calendar','Exams, holidays and class days','calendar.html','exam dates schedule cae ese holiday'],
  ['Documents','Timetables, plans and reports','documents.html','time table syllabus semester form'],
  ['RLabZ projects','Projects built at the lab','details.html','apps software']]]
];
/* Each document opens a section of the department Google Site, which needs a college sign-in.
   Do not add direct Google Drive links: this page is public.
   Group, then: title, note, page, section id from "Copy heading link" on the Google Site */
window.DOCSITE='https://sites.google.com/rajagiri.edu/computer-science-department/';
window.DOCS=[
 ['Timetables',[
  ['Timetable 2025-26','Even semester','home','so0gyzofqp49'],
  ['Timetable 2025-26','Odd semester','home','5nyax8pf328p']]],
 ['Semester plans',[
  ['Semester plans 2026-27','Odd semester, all classes','academic-resources','rp5qwjt6ifeg'],
  ['Semester plans 2025-26','Even semester, all classes','academic-resources','bx63erobgyde'],
  ['Semester plans 2025-26','Odd semester, all classes','academic-resources','hoh2qmg6691t']]],
 ['Plans by class, 2025-26 odd semester',[
  ['BCA 1st year','Semester 1 plan','academic-resources','k8xrl9ds5vpm'],
  ['BCA 2nd year','Semester 3 plan','academic-resources','h02rmdbldreo'],
  ['BSc CS 1st year','Semester 1 plan','academic-resources','nix8fapcgpfl'],
  ['BSc CS 2nd year','Semester 3 plan','academic-resources','7vt6hhtlfc6y'],
  ['IMCA 1st year','Semester 1 plan','academic-resources','eh7v5a5s03oe'],
  ['IMCA 2nd year','Semester plan','academic-resources','8qjcxzj5swhq'],
  ['MCA 1st year','Semester 1 plan','academic-resources','79q6jrfq2y7f'],
  ['MCA 2nd year','Semester 3 plan','academic-resources','p45ariud4s5q'],
  ['MSc CS 1st year','Semester 1 plan','academic-resources','3v8eouez5a0q'],
  ['MSc CS 2nd year','Semester 3 plan','academic-resources','191fza1yk4vu']]],
 ['Reports and department pages',[
  ['Department activity log','All events','events','ax91dg8bxn7s'],
  ['FDP on Agentic AI','Two-day programme report','events','pa90xpbasuje'],
  ['Conclave 2025','Report','events','odfqv67dwk76'],
  ['Academic calendar 2025-26','Last year','academic-resources','q4ch4p2qe4bq'],
  ['Department activities','Department site','department-activities'],
  ['C Star','Department site','c-star'],
  ['Faculty','Department site','faculty'],
  ['Notice board','Department site','home','jrkkunur43h7']]]
];
window.esc=s=>String(s??'').trim().replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
window.attr=u=>`href="${u}"${u.startsWith('http')?' target="_blank" rel="noopener"':''}`;
window.docUrl=d=>DOCSITE+d[2]+(d[3]?'#h.'+d[3]:'');
