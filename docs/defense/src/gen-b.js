// Molar & Co. defense deck, "Product stage" direction. All slide text is taken from the paper (G2_Molar&Co.docx).
const fs = require('fs');
const path = require('path');
const OUT = process.argv[2];
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pad = (n) => String(n).padStart(2, '0');

// ---------- paper content ----------
const TITLE = 'A Web-Based Appointment Scheduling and Attendance Tracking System';
const TITLE_HI = 'for a Small Dental Clinic';
const NAMES = ['Ethan Dreiz Baltazar', 'Leeian Zedric B. Gusto', 'Ludivic Rhiane Intes', 'Wayne Salvan Leal'];
const SOP = [ // [lead, highlighted tail] — verbatim questions, Section 1.2
  ['How can the system automate and centralize multi-channel appointment bookings', 'to replace manual logbook tracking?'],
  ['How can the system provide up-to-date visibility into dentist schedules', 'to prevent double bookings and schedule gaps?'],
  ['How can patient records and appointment histories be digitized', 'to eliminate data duplication and loss?'],
  ['How can automated reminders and notifications be implemented', 'to reduce missed patient appointments?'],
  ['How can the system track and generate reports on patient no-shows and attendance patterns', 'for better operational decision-making?'],
];
const SECT = [ // Section 3.4.x titles
  'Centralized Appointment Records', 'Up-to-Date Visibility of Dentist Schedules', 'Digitized Patient Records and Appointment Histories',
  'Automated Reminders and Notifications', 'Attendance Tracking and Reports',
];
const OBJ = [ // Section 1.3, verbatim
  'To build a centralized appointment management module that consolidates booking requests from the web form, a Facebook Messenger booking bot, and the phone call and walk-in entries encoded by staff into one system.',
  'To create a schedule dashboard that reads the database on every page load and refreshes itself every 30 seconds, so that it shows the current availability, working hours, and chair assignments of the dentists and refuses booking collisions.',
  'To implement a secure patient record module that centralizes patient appointment histories, and contact details to ensure data consistency and prevent record loss.',
  'To integrate an automated notification engine capable of sending appointment confirmations and reminders to patients by email and Facebook Messenger.',
  'To generate attendance reports from logged appointment statuses (attended, cancelled, no-show) to help management address patient no-show rates.',
];
const LIT = [ // Chapter 2, verbatim or near-verbatim fragments
  { hero: '83.3', unit: '%', cap: 'Messenger is the main chat channel of Filipino patients, used by 83.3% of adults aged 18 and above at the end of 2025.', src: 'Kemp, 2025',
    tri: [['Walk-ins, phone, WhatsApp', 'Small clinics took bookings through these channels, which made scheduling difficult (Azhar & Abd Warif, 2023; Sutjiadi et al., 2025)'],
      ['Telephone', 'Even where online booking exists, patients keep using the telephone (Atherton et al., 2024)'],
      ['Pasig City', 'A dental clinic still depended on manual, offline processes (Elicanal et al., 2025)']],
    so: 'This supports one record for all bookings, whichever channel they arrive through.' },
  { hero: '48.7', unit: 'min', cap: 'Dental appointments are long, averaging 48.7 minutes against 17.4 for primary care.', src: 'Alabdulkarim et al., 2022',
    tri: [['52.0%', 'of surveyed patients at an Indonesian dental clinic rated waiting time as poor (Rahman et al., 2026)'],
      ['Conflict checks', 'Conflict-checking rules can reject overlapping slots in a dental scheduling system (Sunata & Wibowo, 2026)'],
      ['FGM Track', 'Uses rule-based scheduling to prevent double booking (Arguelles et al., 2025)']],
    so: 'This informs the dashboard and the rule that refuses overlapping bookings.' },
  { hero: '2012', unit: '', cap: 'The Data Privacy Act of 2012 requires the consent of the data subject and treats health information as sensitive personal information.', src: 'Data Privacy Act, 2012',
    tri: [['Paper records', 'are hard to view and keep complete (Ho et al., 2024)'],
      ['Record-keeping', 'Dentists rated it as poor whether files were paper or digital (Baqai et al., 2023)'],
      ['Web-based record', 'Hashes passwords and restricts access by role (Khoo & Ramli, 2023)']],
    so: 'This supports one structured patient record behind a login.' },
  { hero: '76.8', unit: '%', cap: 'A reminder sent through a messaging app raised attendance to 76.8% against 56.4% without one.', src: 'Low et al., 2021',
    tri: [['9.14% to 54.9%', 'Reported no-show rates (Alqahtani & Alawaji, 2023; Ogordi & Edetanlen, 2023)'],
      ['16.1% to 12.9%', 'Failure to attend after automatic SMS reminders at a dental school (Au et al., 2023)'],
      ['Forgetfulness', 'is a common reason (Khries & Salaymeh, 2024; Sarı et al., 2025)']],
    so: 'This informs the day-before reminder sent by email and Messenger.' },
  { hero: null, quote: 'The status of every appointment was stored and could be counted.', cap: 'Studies that report no-show rates share one condition.', src: 'Alqahtani & Alawaji, 2023; Goswami et al., 2025',
    tri: [['Dashboard', 'A dashboard of patient-management data was followed by a fall in overdue patients (Afshari et al., 2024)'],
      ['Wisdom Dental', 'Combines online booking and reports for a clinic in Pasig City (Elicanal et al., 2025)'],
      ['Recurring modules', 'Booking, a schedule view, patient records, notifications, and reports']],
    so: 'This is why the system logs a status on every appointment and builds its reports from those records.' },
];
const FR = { // Table 3.1, verbatim
  FR1: 'The system shall provide an online booking request form that needs no patient account and records the service, the dentist or any available dentist, the date, the time slot, the full name, contact number, email address, and birthdate of the patient, an optional note, and a consent checkbox.',
  FR2: 'The system shall save each online request with the status pending, hold the requested slot, and allow the staff to confirm or decline the request. The patient shall be told by email, and on Messenger when linked, if the request is declined.',
  FR3: 'The system shall allow the staff to book an appointment received by phone call, chat message, or walk-in, shall accept chat bookings through a Facebook Messenger booking bot that sends the patient a signed, single-use link to the online request form, and shall record the channel of every appointment as online, phone, chat, or walk-in.',
  FR4: 'The system shall allow the staff to reschedule an appointment by closing the old appointment and creating a new one linked to it, so that the history is kept, and shall tell the patient of the new time by email and, when linked to Messenger, on Messenger.',
  FR5: 'The system shall allow the staff to add, edit, and view the dentists, their working days and hours, the services and their durations, and the chairs.',
  FR6: 'The system shall display the daily schedule of each dentist and each chair, read from the database each time the dashboard loads.',
  FR7: 'The system shall compute the open slots of a dentist from the working hours, the service duration, and the appointments already recorded, at the time the slots are requested. Open slots shall never be stored.',
  FR8: 'The system shall reject a booking that overlaps another appointment of the same dentist or the same chair, falls outside the working hours of the dentist, or is set in the past, and shall repeat this check when the staff confirm a pending request.',
  FR9: 'The system shall keep one record per patient with the name, contact number, email address, and birthdate, and shall match an online request to an existing patient by contact number.',
  FR10: 'The system shall display the history of each patient, listing the appointments and the services received, with an optional dentist note for each visit.',
  FR11: 'The system shall require the staff to log in with an email address and a password stored in hashed form, and shall show patient data only after login.',
  FR12: 'The system shall send a confirmation email to the patient, and a Messenger message when the patient is linked to Messenger, when the staff confirm a booking request.',
  FR13: 'The system shall send one reminder email, and a Messenger message when the patient is linked to Messenger, on the day before each appointment whose status is scheduled, through a scheduled job that runs without staff action, and shall record the time the reminder was sent.',
  FR14: 'The system shall record one status on every appointment: pending, scheduled, attended, cancelled, declined, or no-show.',
  FR15: 'The system shall compute the attendance totals per month, per dentist, and per service from the appointment records at the time a report is requested.',
  FR16: 'The system shall list the patients whose number of no-shows reaches a threshold that the staff can set.',
};
const FR_BY = [['FR1', 'FR2', 'FR3', 'FR4'], ['FR5', 'FR6', 'FR7', 'FR8'], ['FR9', 'FR10', 'FR11'], ['FR12', 'FR13'], ['FR14', 'FR15', 'FR16']];
const PROOF = [ // Appendix B figures
  [['live-book.png', 'Figure B.2 Online Booking Request Form'], ['msg-chat.png', 'Figure B.15 Messenger Booking Conversation'], ['06-requests.png', 'Figure B.6 Pending Online Requests']],
  [['02-dashboard-dentist.png', 'Figure B.1 Schedule Dashboard'], ['02b-dashboard-chair.png', 'Figure B.5 Schedule Dashboard by Chair']],
  [['03-patient-record.png', 'Figure B.3 Patient Record Page'], ['03b-patients-list.png', 'Figure B.11 Patient List']],
  [['08-request-detail.png', 'Figure B.7 Pending Request with Chair Picker, Confirm, and Decline'], ['msg-confirm.png', 'Figure B.15 Messenger confirmation'], ['email-confirm.png', 'Confirmation email sent by the system']],
  [['04-reports.png', 'Figure B.12 Attendance Reports, October 2026'], ['10-appointments-list.png', 'Figure B.9 All Appointments with Channel and Status Filters']],
];
const CONC = [ // Section 4.2, verbatim per objective
  'Online forms, Messenger bot, phone, and walk-in bookings that are held in one appointment record that shows each booking’s channel.',
  'The dashboard shows current availability, working hours, and chair assignments, and overlap rules reject collisions when saving.',
  'Each patient has one record, behind a staff login, with contact details and appointment history, so that duplicates are prevented.',
  'Confirmations, reminders, and change notices go out by email and Messenger, and reminders need no staff action.',
  'Statuses are logged, and reports show attendance totals and repeated no-shows for follow-up.',
];
const REC = [ // Section 4.3, verbatim
  'Pilot the system in a small dental clinic and measure double bookings, missed appointments, and booking time before and after use.',
  'Evaluate usability with staff, dentists, and patients using a standard instrument such as the System Usability Scale, and revise the screens accordingly.',
  'Have the system independently security-reviewed, including penetration testing, before it handles real patient data, and prepare the clinic’s privacy policy and data retention practice under the Data Privacy Act of 2012.',
  'Add separate access roles for receptionists, dentists, and administrators; the prototype has one staff role.',
  'Replace the 30-second refresh with live push updates so a booking by another user appears at once.',
];

// ---------- slide builders ----------
const slides = [];
const add = (cls, html, section, notes = '') => slides.push({ cls, html, section, notes });
const eb = (t) => `<p class="eb">${esc(t)}</p>`;
const screen = (f, cls = '') => `<img class="scr ${cls}" src="assets/${f}" alt="">`;

// 1 Title
add('title', `${eb('Capstone Defense · Pamantasan ng Lungsod ng Maynila')}
  <img class="logo" src="assets/molar-co-lockup-dark.png" alt="Molar &amp; Co.">
  <h1>${esc(TITLE)} <span>${esc(TITLE_HI)}</span></h1>
  <p class="names">${NAMES.map(esc).join(' · ')}</p>
  ${screen('02-dashboard-dentist.png', 'hero')}`, 'Opening');
// 2 Video
add('video', `${eb('System overview')}
  <div class="vid"><video src="assets/overview.mp4" controls preload="metadata"></video>
  <div class="ph"><span class="play"></span><p>Overview video</p><small>Save the /brag export as docs/defense/assets/overview.mp4</small></div></div>`, 'Opening');
// 3 SOPs
add('list', `${eb('Chapter 1 · Statement of the Problem')}
  <h2>This study aims to develop a web-based appointment scheduling and attendance tracking system for small dental clinics.</h2>
  <ol class="nums">${SOP.map((s, i) => `<li><b>${pad(i + 1)}</b><span>${esc(s[0])} ${esc(s[1])}</span></li>`).join('')}</ol>`, 'Opening');
// 4 Objectives
add('list', `${eb('Chapter 1 · Objectives of the Study')}
  <h2>The general objective of this study is to develop a web-based appointment scheduling and attendance tracking system for small dental clinics.</h2>
  <ol class="nums small objs">${OBJ.map((o, i) => `<li><b>${pad(i + 1)}</b><span>${esc(o)}</span></li>`).join('')}</ol>`, 'Opening');
// 5 Discussion
add('divider', `<p class="tag">Chapter 3 · Methods and Tools</p>
  <h1>This section explains how each question in the statement of the problem is answered <span>through the development of the system.</span></h1>`, 'Discussion');

SOP.forEach((s, i) => {
  const sec = `SOP ${i + 1}`;
  add('divider', `<p class="tag">Problem ${pad(i + 1)}</p><h1>${esc(s[0])} <span>${esc(s[1])}</span></h1>`, sec);
  add('objective', `${eb(`Objective ${pad(i + 1)} · ${SECT[i]}`)}<p class="obj">${esc(OBJ[i])}</p>`, sec);
  const L = LIT[i];
  add('lit', `${eb(`Objective ${pad(i + 1)} · Related Literature`)}
    ${L.hero ? `<div class="num">${esc(L.hero)}<small>${esc(L.unit)}</small></div>` : `<div class="quote">${esc(L.quote)}</div>`}
    <p class="cap">${esc(L.cap)}</p><p class="src">${esc(L.src)}</p>
    <div class="tri">${L.tri.map(([h, t]) => `<div><b>${esc(h)}</b><span>${esc(t)}</span></div>`).join('')}</div>
    <p class="so">${esc(L.so)}</p>`, sec);
  const pages = FR_BY[i].join('').length && FR_BY[i].map((k) => FR[k]).join('').length > 900
    ? [FR_BY[i].slice(0, 2), FR_BY[i].slice(2)] : [FR_BY[i]];
  pages.forEach((frs) => add('reqs', `${eb(`Objective ${pad(i + 1)} · Functional Requirements`)}<h2>${esc(SECT[i])}</h2>
    <div class="frs n${frs.length}">${frs.map((k) => `<div><b>${k}</b><p>${esc(FR[k])}</p></div>`).join('')}</div>`, sec));
  const P = PROOF[i];
  add(`proof n${P.length}`, `${eb(`Objective ${pad(i + 1)} · Proof`)}<h2>${esc(SECT[i])}</h2>
    <div class="stage">${P.map(([f, c], k) => `<figure class="f${k}">${f ? `<img class="scr" src="assets/${f}" alt="${esc(c)}">` : `<div class="hole">${esc(c)}</div>`}<figcaption>${esc(c)}</figcaption></figure>`).join('')}</div>`, sec, 'Swap in a screen recording here if preferred.');
});

// UI
add('gallery', `${eb('Appendix B · Screens of the System')}<h2>User interface</h2>
  <div class="gal">${[
    ['01b-book-form-desktop.png', 'Figure B.2 Online Booking Request Form'], ['09b-setup-services.png', 'Clinic Setup: Services'],
    ['07-new-booking.png', 'Figure B.10 Staff New Booking Page'], ['08b-appointment-scheduled.png', 'Figure B.8 Scheduled Appointment with Cancel and Reschedule'],
    ['05-login.png', 'Figure B.4 Staff Login Page'], ['09-setup-dentists.png', 'Figure B.13 Clinic Setup: Dentists and Working Hours'],
  ].map(([f, c], k) => `<figure class="g${k}"><img class="scr" src="assets/${f}" alt=""><figcaption>${esc(c)}</figcaption></figure>`).join('')}</div>`, 'UI/UX');
// Conclusion
add('list', `${eb('Chapter 4 · Conclusion')}
  <h2>The study concludes that the general objective was met.</h2>
  <ol class="nums small">${CONC.map((t, i) => `<li><b>${pad(i + 1)}</b><span><em>Objective ${i + 1} was met.</em> ${esc(t)}</span></li>`).join('')}</ol>`, 'Closing');
add('list', `${eb('Chapter 4 · Recommendations')}
  <h2>The following are recommended to the clinic and future researchers.</h2>
  <ol class="nums small">${REC.map((t, i) => `<li><b>${pad(i + 1)}</b><span>${esc(t)}</span></li>`).join('')}</ol>`, 'Closing');
const end = (sec) => add('end', `<img class="logo" src="assets/molar-co-lockup-dark.png" alt="Molar &amp; Co."><h1>Thank you</h1>
  <p class="names">${NAMES.map(esc).join(' · ')}</p>`, sec);
end('Closing');

// Backup: Chapter 3
add('divider', `<p class="tag">Backup · Chapter 3</p><h1>Methodology</h1>`, 'Backup', 'Use only if time allows or the panel asks.');
const fig = (k, cap, f, lead) => add('fig', `${eb(k)}<h2>${esc(cap)}</h2>${lead ? `<p class="lead">${esc(lead)}</p>` : ''}<div class="board"><img src="assets/${f}" alt="${esc(cap)}"></div>`, 'Backup');
fig('Section 2.6 · Software Development Life Cycle', 'Figure 2.3 Agile SDLC Model (adapted from Beck et al., 2001)', 'fig5.png', 'The system is developed using an adapted Agile model, in which the work is divided into short iterations that each end with an output that is reviewed before the next iteration begins.');
fig('Section 2.4 · Theoretical Framework', 'Figure 2.1 Theoretical Framework of the Study (adapted from Codd, 1970)', 'fig3.png', 'This study is anchored on the Relational Model of Data developed by Edgar F. Codd (1970).');
fig('Section 2.5 · Conceptual Framework', 'Figure 2.2 Conceptual Framework of the Study', 'fig4.png', 'Figure 2.2 presents the conceptual framework of the study using the Input-Process-Output (IPO) model.');
fig('Section 3.2 · System Architecture', 'Figure 3.1 Three-Tier Architecture of the System', 'fig6.png', 'The system follows a three-tier architecture, which keeps the pages shown to the user, the program logic that applies the rules, and the stored data in three separate layers.');
fig('Section 3.3 · System Requirements', 'Figure 3.2 Use Case Diagram of the System', 'fig7.png');
fig('Section 3.4.1 · Centralized Appointment Records', 'Figure 3.3 Entity Relationship Diagram of the System', 'fig8.png');
fig('Section 3.4.2 · Up-to-Date Visibility of Dentist Schedules', 'Figure 3.4 Context Diagram of the System', 'fig9.png', 'The context diagram treats the whole system as a single process that exchanges data with the patient, the clinic staff, and the Meta Messenger Platform.');
fig('Section 3.4.2 · Up-to-Date Visibility of Dentist Schedules', 'Figure 3.5 Level 0 Data Flow Diagram of the System', 'fig10.png');
fig('Section 3.4.3 · Digitized Patient Records', 'Figure 3.6 System Flowchart', 'fig11.png', 'The flowchart follows a booking from the request to its final status.');
end('Backup');

const css = fs.readFileSync(path.join(__dirname, 'deck-b.css'), 'utf8');
const js = fs.readFileSync(path.join(__dirname, 'deck.js'), 'utf8');
const ASSETS = path.join(path.dirname(OUT), 'assets');
const inline = (html) => html.replace(/src="assets\/([^"]+\.(png|jpe?g))"/g, (m, f, ext) =>
  `src="data:image/${ext === 'png' ? 'png' : 'jpeg'};base64,${fs.readFileSync(path.join(ASSETS, f)).toString('base64')}"`);
fs.writeFileSync(OUT, inline(`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Molar &amp; Co. Defense</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,700;1,400&family=Jost:wght@400;500;600&display=swap" rel="stylesheet">
<style>${css}</style></head><body>
<div id="stage">${slides.map((s, i) => `<section class="slide ${s.cls}" data-section="${esc(s.section)}" data-notes="${esc(s.notes)}" aria-label="Slide ${i + 1}">${s.html}<footer><span>Molar &amp; Co.</span><span>${i + 1}</span></footer></section>`).join('\n')}</div>
<div id="hud"><div id="bar"></div><span id="sec"></span><span id="count"></span></div>
<script>${js}</script></body></html>`));
console.log('slides', slides.length);
