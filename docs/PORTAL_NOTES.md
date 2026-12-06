# Edubate Portal — Read-Only Exploration Notes (2026-12-05)

> Strictly read-only: forms were opened to read their fields and then cancelled. Nothing was created, edited or deleted. No live room was joined (joining could record attendance).
> All names, emails and staging identifiers seen in the portal are deliberately **not** recorded here. Screenshots in `assets/portal/` are masked (logo replaced with the Edubate tile, personal data blurred). Features outside the SaaS-LMS positioning in CLAUDE.md are intentionally omitted.

## 1. Shell & visual language
- **Layout**: slim white rounded left rail (logo on top, user avatar initials, icon-only nav, profile + sign-out at the bottom) beside a pale blue-grey canvas (`~#EEF3F9`). Content sits in white rounded cards with thin slate borders.
- **Type & colour**: page titles in bold royal blue (`~#1D4ED8`), body in slate; primary buttons solid blue with white text, secondary buttons white with blue outline. Status pills: green (Open / Enrolled / On time), amber (Assessment / partly delivered), red (Expired / Ended · nothing delivered), blue (Scheduled / Open).
- **Page header pattern**: Title + one-line description on the left, actions on the right (e.g. `Export`, `Create New User`, `Bulk Students`).
- **KPI strip pattern**: row of small cards with an icon, an uppercase label and a big number (e.g. Classrooms / Live / Behind plan / Students / Avg progress / Templates).
- **Sidebar routes (admin)**: Dashboard, My tasks, Users, Content moderation, Registration management, Institutes, Certificate templates, Courses (group), Competitions, Classrooms, Discussions, Admissions, Profile.

## 2. Dashboard (`/dashboard`) — `assets/portal/dashboard.webp`
- Greeting: "Good afternoon, {name}" + date + "N tasks waiting for you".
- Plan-limit chips: "At the limit: 10 of 10 users", "Near the limit: 90 of 100 live classrooms", "● 1 online", `My tasks · 4` button.
- KPI cards with sparkline + delta pill: **Users**, **Live classrooms**, **Sessions held**, **Attendance**, **Lessons completed**, **Assignments**.
- "Change over time" (Month / Week / Day): Users vs Signed in, Sessions held vs Learners attended, Attendance (share of offered seats taken), Learning, Assignments (Submitted vs Passed), AI video minutes vs plan limit.
- Lower widgets: Today and upcoming (schedule), Needs your action (photo approvals, assessment calls, login drop alerts), Classroom health (ahead / delayed / stuck / overdue), Plan usage per role, People and admissions (pipeline bars), Compute this month.

## 3. Users → Create user (`/users`) — `assets/portal/create-user.webp`
- Users page: "Manage roles and access for teachers and students." Actions: **Export**, **Create New User**, **Bulk Students**. Role tabs with counts: All users / Teachers / Students / Moderators (+ "More roles"). Filters: search "Name, username, email or mobile…", All institutes, All grades.
- Table columns: **User** (name, grade | institute | parent), **Role**, **Username**, **Created**, **Onboarding** (Onboarded / Onboarding pending), actions.
- **Create user** dialog ("Add a new member to the platform."), two panels:
  - **Role & Access** — Account Type* tiles: Student, Teacher (shows `FULL` when seats are used up), Moderator, Operation Manager, Content Manager, Sales Manager. Seat line, e.g. "Student seats — No seat limit". **Institute*** (Select Institute), **Grade*** (Select grade), **Temporary Password** (optional).
  - **Identity & Contact** — First Name* (e.g. John), Last Name* (e.g. Doe), Date of Birth*, Gender* (MALE / FEMALE …), Parent Name (optional).
  - Footer: `Cancel` · `Create User`.

## 4. Classrooms → Create Classroom (`/classrooms`) — `classrooms-list.webp`, `wiz1-*.webp`, `wiz2-classroom.webp`, `walkthrough-classroom.mp4`
- List page: "Manage classroom cohorts, staffing, schedules and course delivery." KPI strip: Classrooms 179, Live 90, Behind plan 58, Students 377, Avg progress 43%, Templates 6. Filters: search, All institutes, "Teacher, moderator or student"; **Board / List** toggle.
- List columns: **Progress** (ring %), **Course**, **Students**, **Starts**, **Status** (Open / Ended · nothing delivered / Completed · partly delivered + On time), view action.
- **Classrooms · Setup** wizard — "Pick a delivery template, then set the classroom, schedule and people. Nothing is created until the review step." Usage bars: "Classroom 2 of 100 used", "Class operation 143 of 1000 used".
  1. **Template** (Delivery flow) — "Choose classroom flow". Selecting a template shows its properties:

     | Template | Delivery | Session | Staffing | Video | Schedule | Release | Progress |
     |---|---|---|---|---|---|---|---|
     | Live Group Class | Instructor Led | Group | Teacher And Moderator | Teacher and students | Pre Scheduled Operations | On Class Start | Classroom Level |
     | Live Private Class | Instructor Led | Private | Teacher Only | Teacher and students | Pre Scheduled Operations | On Class Start | Classroom Level |
     | Flexible Live Group Class | Instructor Led | Group | Moderator Required, Teacher Optional | Teacher and students | Pre Scheduled Operations | On Class Start | Classroom Level |
     | Live Webinar | Instructor Led | Group | Single Staff Host | Teacher and students | Pre Scheduled Operations | On Class Start | None |
     | Self-paced Scheduled Course | Self Paced | Group | None | No VC | Lesson Release Schedule | By Lesson Schedule | Student Course Level |
     | Self-paced Open Course | Self Paced | Group | None | No VC | Open Access | Open Access | Student Course Level |

  2. **Classroom** (Name, institute, course) — Institute (select), Classroom Name ("Batch name"), Published Course (select), Course Certificate Template (select + Preview) — "Learners who complete the course get this certificate."
  3. **Schedule** (Sessions, release, video) · 4. **People** (Teacher, moderator, students) · 5. **Review** (Confirm and create) — locked until step 2 is valid; not opened (read-only).
  - Footer: "Step n of 5", `Previous`, `Next: {step}`; header button `Create Classroom` enabled only at Review.
- **Classroom detail**: title + status pill, subtitle "Institute · Template · Course"; actions **Discussion**, **Analytics**, **Change Staff**, **Create Extra Class**. KPI strip: Progress, Sessions (n done · n scheduled), Next session, Students, Assignments. Panels: **Students** (n enrolled, `Enroll Students`, All / Low attendance, per-learner attended/total like `3/11`), **Sessions** (All / Upcoming / Completed, List / Calendar; columns When, Session · Plan e.g. "Session 5 · Lesson 2 / Video 2 · 1/6 attended", Teacher · Moderator, Status), **Setup** (Teacher, Moderator, Course, Institute, certificate template, "Class type details").

## 5. AI course materials (`/courses/material-generation`) — `material-board.webp`, `course-builder.webp`
- Board columns: **Needs attention**, **In progress**, **Ready to review**, **Blueprint saved** (Board / Table, Refresh). KPIs: Courses, Lessons, Planned videos. Cards show "n lessons · n videos", progress "x / y" and "n awaiting review".
- **Course materials** creator — 3 steps: 1 Course details (What to teach, to whom, and how) → 2 Review blueprint → 3 Generate videos.
  - Modes: **Describe the course** / **From documents**; sample-brief picker with `Use`.
  - What to teach: Course topic*, Subject*, Grades*, Target audience*, What learners will be able to do*, Final learner outcome*.
  - How it is made: Language (English (India)), Difficulty (Beginner), Lessons, Videos / lesson, Video length (4 minutes), Narration voice (with play preview), Slide design (Organization slide design), Additional instructions.
  - Assignments after each video (Written …), "Homework at the end of each lesson", summary "9 videos · 36 min", **Auto-approve video plans**, `Generate blueprint`.

## 6. Admissions (`/admissions`) — `admissions.webp` (rows blurred)
- "Everyone who started registering through a classroom's portal link, from first visit to enrolment." Actions: Export CSV, Refresh, Create admission.
- Stage counters: **All leads**, **New**, **Awaiting payment**, **Paid · Assessment** (with ₹ amount), **Enrolled**, **Lost / Expired**.
- Columns: Lead (name + email), Classroom, Stage, Source, Assignee, Open task (e.g. "Assess {lead}"), Started.

## 7. Competitions (`/competitions`)
- "Create, publish and monitor quiz competitions." Counters: Competitions, Live, Upcoming, Finished, Draft. Cards: status pill, title, "15 questions · 20 min · 150 coins", end date (coins are presented on the website as **EduCoins**).

## 8. Assets saved
| File | Content |
|---|---|
| `dashboard.webp` | Admin dashboard (greeting name replaced) |
| `classrooms-list.webp` | Classrooms list |
| `wiz1-template.webp`, `wiz1-selected.webp`, `wiz2-classroom.webp` | Create Classroom wizard steps 1–2 |
| `create-user.webp` | Create user dialog (empty) |
| `course-builder.webp` | AI course materials — course details |
| `material-board.webp` | Material generation board (card titles blurred) |
| `admissions.webp` | Admissions pipeline (lead rows blurred) |
| `walkthrough-classroom.mp4` | Classroom list → template → selected template → classroom details |
| `walkthrough-tour.mp4` | Dashboard → classrooms → AI course builder → materials board → admissions |

Older pre-2x PNG screenshots were deleted on 2026-12-05; only the 2x WebP files above are used.

## Re-capture (2026-12-05)
All screenshots re-captured read-only at true 2x (800×531 viewport, four 2x tiles stitched to 1600×1062, WebP). Masking was applied in the local DOM before capture (logo → Edubate mark; names, course rows and certificate names blurred or neutralised). Nothing in the portal was created, edited or deleted.
