# PeerTutor RP – C304 CA1

PeerTutor RP is a React web app where Republic Polytechnic juniors book help from seniors who did well in a module. Peer tutors manage their free times and sessions, and RP staff approve tutors and keep module and CA dates up to date.

- **GitHub repository:** https://github.com/hponedepar/PEER_TUTORING_2.0 (lecturer added as collaborator: _yes / no_)
- **Module:** C304 Cloud App Development · CA1 (frontend prototype). The backend comes in CA2.

## 1. Problem statement

At RP, juniors who are stuck on a module usually ask for help in group chats or through friends of friends. This causes problems:

- Juniors don't know which seniors actually scored well in a module, or who is free to help.
- Times are arranged through scattered messages, so sessions get missed or double-booked.
- Nobody tracks whether a session happened, or whether the help was good.
- Help is most needed just before a CA, but nobody plans around CA dates.

**Our solution:** one web app where juniors find a checked tutor, book a free time before their CA, chat with the tutor, and rate the session. Tutors manage their times and requests in one dashboard, and staff check tutors' grades before they can be booked.

**Domain:** service booking and appointment management.

## 2. Target users and their needs

| User | Needs |
| --- | --- |
| **Junior student** | Find a senior who scored well in a specific module. Book a time that is before their CA. Message the tutor. See, cancel and rate their sessions. |
| **Peer tutor** (senior student) | Apply with their module grades. Add, edit and remove free times. Accept requests, then mark sessions done or no-show. |
| **RP staff** | Check tutor applications before students can book them. Keep the module list and CA dates correct, so juniors can plan around them. |

**Why a web app:** students and staff already use laptops and phones on campus, so a browser app needs no install. All three roles share the same live data (slots, sessions, CA dates), which only works with a shared server, and that comes in CA2 (Node backend and database).

## 3. Run it

```bash
npm install
npm start
```

It opens at http://localhost:3000.

**Demo logins** (password for all: `password123`)

| Role | Log in with | Good for testing |
| --- | --- | --- |
| Student | `25012345` (Aisha Tan) | Booking, Messages, My Sessions (has completed sessions to rate), Calendar |
| Student | `25056789` (Jamie Lim) | A second student |
| Tutor | `24011111` (Marcus Ong) | Tutor Dashboard (has requests and confirmed sessions) |
| Tutor | `22012345` (Alex Tan) | An approved tutor with reviews |
| Pending tutor | `23045678` (Nur Aisyah) | Pending notice on the Tutor Dashboard |
| Staff | `staff@rp.edu.sg` (Ms Lee) | Staff Panel |

Data is mock data in `src/data/mockData.js`, so every change resets when the page is refreshed.

## 4. Team distribution

| Member | Name / Student ID | Part | Pages and components they own |
| --- | --- | --- | --- |
| 1 | Min Thu Kha / 25040239 | Registration and tutor approval | `RegisterPage`, `LoginPage`, `BrowsePage` (Find a Tutor), `ProfilePage`, `StaffTutorsTab`, `Stars`, `Header` (login), `seedData.js`, User table |
| 2 | Lin Htut Win / 25038212 | Booking, reminders and chat | `BookPage`, `MessagesPage`, `SlotPicker`, `CaHint`, `ChatBox`, `ConversationList`, Message table |
| 3 | Khaing Khant Zaw / 25038301 | Sessions, ratings and calendar | `MySessionsPage`, `CalendarPage`, `SessionCard`, `ReviewForm`, `StarInput`, `CalendarGrid`, `DayAgenda`, Home page numbers, Review table |
| 4 | Hpone Depar / 25037384 | Tutor Dashboard and Staff Panel | `TutorDashboardPage`, `AdminPage`, `SlotForm`, `CaDateManager`, `ModuleManager`, `Tabs`, `TutorSessionCard`, Module / Assessment / Slot tables |

Shared by everyone: `App.js` (each member's state and handlers are in a commented section), `index.css` (design system), `Toast`, `StatusBadge`, `Avatar`, `EmptyState`, `Footer`, `HomePage`.

**GitHub Insights:** commits per member on `main` ([Insights → Contributors](https://github.com/hponedepar/PEER_TUTORING_2.0/graphs/contributors), merge commits not counted).

| GitHub account | Member |
| --- | --- |
| `minthukha02` | 1 – Min Thu Kha |
| `linhtutwin2711` | 2 – Lin Htut Win |
| `Leon-a11y-alt` | 3 – Khaing Khant Zaw |
| `hponedepar` | 4 – Hpone Depar (repo owner, also merged all branches) |
| `claude` | AI co-author line on some commits (see AI use acknowledgement) |

![Commits over time](docs/screenshots/insights-contributors-overview.jpg)
![Commits per member](docs/screenshots/insights-contributors-members.jpg)

## 5. Features

| Page | Who | What they can do | Member |
| --- | --- | --- | --- |
| Home | Everyone | Live numbers (verified tutors, modules, open slots, completed sessions), "Upcoming CAs" strip, "How it works" steps, Find a tutor button | 3 (numbers), 1 (button) |
| Register | Logged out | Sign up as a student or tutor, with field-by-field validation; tutors add modules with grades (B+ or better) | 1 |
| Log in | Logged out | Log in with student ID or email; one error message for wrong details | 1 |
| Find a Tutor | Everyone | Search, filter by module, sort, "A grades only", result count, "No tutors match" empty state | 1 |
| Profile | Everyone | Tutor's modules, grades, rating and reviews; edit own bio; Pending / Rejected notice | 1 |
| Booking | Students | Pick a tutor, module and free time; "Before CA" hint; clash check; topic and notes; email / SMS reminder choice | 2 |
| Messages | Logged in | Chat list with unread counts, chat window, nav badge with unread messages | 2 |
| My Sessions | Students | Upcoming / Completed / Cancelled tabs; cancel with a reason; rate a completed session (1–5 stars + comment) | 3 |
| Calendar | Logged in | Month view of sessions, open slots and CA dates; show/hide each type; click a day for its agenda | 3 |
| Tutor Dashboard | Tutors | Add / edit / remove free times; accept requests; mark sessions Done or No-show | 4 |
| Staff Panel | Staff | Approve / reject tutors (Member 1's tab); add / edit / remove CA dates and modules | 4 (+1) |

**Feedback the user sees:** toast messages after every action, error messages under forms, empty states ("Nothing here yet", "No tutors match", "No upcoming sessions"), status badges (Requested, Accepted, Completed, Cancelled, No-show), and "Staff only" / "Log in" locks on pages the user can't open.

## 6. What's inside

```
public/index.html          loads the fonts (Bricolage Grotesque + Bangers)
src/index.css              the whole design system: colours, buttons, cards, forms...
src/App.js                 page switching + shared state + every member's handlers
src/components/
  Header.js                logo, nav (from the `pages` list in App.js), login name, Log out (1)
  Footer.js, Toast.js, StatusBadge.js, Avatar.js, EmptyState.js     shared
  Stars.js                 star rating display                                   (1)
  StaffTutorsTab.js        Staff Panel > Tutors tab: approve / reject / revoke   (1)
  SlotPicker.js            a tutor's time slots as buttons; taken ones greyed    (2)
  CaHint.js                how the chosen slot lines up with the next CA         (2)
  ConversationList.js      left column of Messages                               (2)
  ChatBox.js               right column of Messages                              (2)
  SessionCard.js           one session as the student sees it                    (3)
  ReviewForm.js            rate a completed session                              (3)
  StarInput.js             clickable 1-5 stars                                   (3)
  CalendarGrid.js          month grid                                            (3)
  DayAgenda.js             the clicked day's events                              (3)
  Tabs.js                  reusable tab bar                                      (4)
  SlotForm.js              add / edit form + list of the tutor's free times      (4)
  TutorSessionCard.js      one session as the tutor sees it                      (4)
  CaDateManager.js         add / edit / remove CA dates                          (4)
  ModuleManager.js         add / edit / remove modules                           (4)
src/data/
  mockData.js              shared tables: users, modules, CA dates, slots, sessions, reviews, messages
  seedData.js              grades, diplomas, moduleLabel, averageRating          (1)
  helpers.js               formatDate, daysBetween, getUser, getModule           (4)
src/pages/
  HomePage.js              hero, live numbers, upcoming CAs, steps
  RegisterPage.js, LoginPage.js, BrowsePage.js, ProfilePage.js                    (1)
  BookPage.js, MessagesPage.js                                                    (2)
  MySessionsPage.js, CalendarPage.js                                              (3)
  TutorDashboardPage.js, AdminPage.js                                             (4)
docs/
  member4-tutor-dashboard-staff-panel.md   Member 4's detailed notes
```

## 7. Navigation

### How moving between pages works

The app has no page URLs (React Router is optional for CA1). `App.js` keeps a `page` state, for example `useState("home")`.

1. Clicking a link in the top nav bar calls `navigate(id)`, which runs `setPage(id)`.
2. An `if / else if` in `App.js` shows the matching page component.
3. The nav list is built from who is logged in, so each role only sees its own pages. Each page also checks the role itself and shows a lock if the wrong user opens it.

Inside a page, tabs work the same way: the page keeps an `activeTab` state, and clicking a tab calls `setActiveTab(id)`.

```
page state ──► "home"       → HomePage
               "browse"     → BrowsePage          (Find a Tutor)
               "profile"    → ProfilePage
               "register"   → RegisterPage        (logged out)
               "login"      → LoginPage           (logged out)
               "book"       → BookPage            (students)
               "mySessions" → MySessionsPage      (students)
               "calendar"   → CalendarPage        (logged in)
               "messages"   → MessagesPage        (logged in)
               "dashboard"  → TutorDashboardPage  (tutors)
               "admin"      → AdminPage           (staff)
```

### Page map

```
Top nav bar (always visible; links depend on who is logged in)
│
├── Home                          everyone
├── Find a Tutor ──► Profile      everyone
├── Booking                       students
├── My Sessions                   students    tabs: Upcoming · Completed · Cancelled
├── Calendar                      logged in   sessions, open slots, CA dates
├── Messages                      logged in   chat list + chat window
├── My Profile                    logged in
├── Tutor Dashboard               tutors      tabs: My free times · Student's request · Confirmed sessions
├── Staff Panel                   staff       tabs: Tutors · CA dates · Modules
└── Register · Log in             logged out
```

### Main user flows

**1. Becoming a tutor (Members 1 and 4)**
Register as a tutor with module grades → status **Pending** → staff open **Staff Panel → Tutors** and approve → the tutor appears in **Find a Tutor**. If rejected, the tutor sees the reason and can apply again.

**2. Booking a session (Members 1, 2, 4 and 3)**
1. A student searches **Find a Tutor**, then opens **Booking**.
2. They pick a tutor, module and free time. The page warns if the time is after the module's CA, or clashes with another of their sessions.
3. The request appears on the tutor's **Tutor Dashboard → Student's request**, with the student's name, module, date and time.
4. The tutor clicks **✅ Accept**. The session shows as Accepted in the student's **My Sessions** and on the **Calendar**.
5. After the session, the tutor clicks **✅ Done** or **Student didn't come**.
6. The student rates the completed session in **My Sessions → Completed**. The tutor's stars on Find a Tutor and their Profile update.

**3. Talking to a tutor (Member 2)**
**Messages** → pick a chat → type and send. Unread messages show as a red badge in the nav.

**4. Planning around CAs (Members 4 and 3)**
Staff add or edit a CA date in **Staff Panel → CA dates**. It shows up straight away on the **Calendar**, on the Home page's "Upcoming CAs", and in the Booking page's "Before CA" hint.

## 8. Component tree

```
App  (state: page, toast, users, currentUserId, viewedUserId, modules, assessments,
      slots, sessions, reviews, messages, selectedTutorId, selectedChatId)
├── Header                                   nav, login name, Log out
├── Toast
├── HomePage
├── RegisterPage                             (1)
├── LoginPage                                (1)
├── BrowsePage                               (1)
│   ├── Avatar · Stars · EmptyState
├── ProfilePage                              (1)
│   ├── Avatar · Stars · EmptyState
├── BookPage                                 (2)
│   ├── Avatar · SlotPicker · CaHint · EmptyState
├── MessagesPage                             (2)
│   ├── ConversationList ── Avatar
│   └── ChatBox ── Avatar
├── MySessionsPage                           (3)
│   ├── Tabs · EmptyState
│   ├── SessionCard ×n ── Avatar · StatusBadge
│   └── ReviewForm ── StarInput
├── CalendarPage                             (3)
│   ├── CalendarGrid
│   └── DayAgenda ── EmptyState
├── TutorDashboardPage                       (4)
│   ├── Tabs
│   ├── SlotForm
│   └── TutorSessionCard ×n
├── AdminPage  (Staff Panel)                 (4)
│   ├── Tabs
│   ├── StaffTutorsTab ── Avatar · EmptyState   (1)
│   ├── CaDateManager
│   └── ModuleManager
├── EmptyState                               locks: "Log in" / "Staff only" / "Tutors only"
└── Footer
```

Each part's section below shows its own tree with the state inside each component.

## 9. Mock data and planned backend entities

All tables are in `src/data/mockData.js`. In CA2 each one becomes a database table behind the API.

| Entity (table) | Key fields | Links | Owner |
| --- | --- | --- | --- |
| User (`users`) | `id`, `name`, `email`, `studentId`, `password`, `role` (student / tutor / staff), `status`, `rejectReason`, `bio`, `modules` | – | 1 |
| TutorModule (`tutor_modules`) | `userId`, `moduleCode`, `grade` | → users, modules | 1 |
| Module (`modules`) | `code` (PK), `name` | – | 4 |
| Assessment (`assessments`) | `id`, `moduleCode`, `title`, `date` | → modules | 4 |
| Slot (`slots`) | `id`, `tutorId`, `date`, `startTime`, `endTime`, `isBooked` | → users (tutor) | 4 |
| Session (`sessions`) | `id`, `studentId`, `tutorId`, `slotId`, `moduleCode`, `topic`, `notes`, `status`, `cancelReason`, `reminders` | → users, slots, modules | 3 (2 creates, 4 changes status) |
| Review (`reviews`) | `id`, `sessionId`, `tutorId`, `studentId`, `rating` (1–5), `comment`, `createdAt` | → sessions, users | 3 |
| Message (`messages`) | `id`, `fromId`, `toId`, `text`, `timeLabel`, `read` | → users | 2 |

Session status: `Requested` → `Accepted` → `Completed` / `No-show`, or `Cancelled` at any time before.

## 10. Planned API endpoints (CA2) – summary

| Part | Endpoints |
| --- | --- |
| 1 | `POST /api/login`, `POST /api/users`, `GET /api/tutors`, `GET/PATCH /api/users/:id`, `GET /api/staff/tutors`, `PATCH /api/staff/tutors/:id/status`, `POST /api/tutors/:id/reapply` |
| 2 | `POST /api/sessions`, `GET /api/messages`, `POST /api/messages`, `PATCH /api/messages/read`, `POST /api/reminders` (n8n), `POST /api/chatbot/messages` (Botpress) |
| 3 | `GET /api/sessions/mine`, `PATCH /api/sessions/:id/status` (cancel), `GET /api/reviews`, `POST /api/reviews` |
| 4 | `PATCH /api/sessions/:id/status`, `GET /api/tutors/:id/slots`, `POST/PUT/DELETE /api/slots`, `GET/POST/PUT/DELETE /api/modules`, `GET/POST/PUT/DELETE /api/assessments` |

Full tables (method, path, purpose, body, response) are in each part's section below. In CA2 the server will check the login token and the user's role on every route, and repeat all the form validation.

## 11. Design rules

- **Fonts:** Bricolage Grotesque for all text. Bangers (`--font-comic`) only for "pop" moments: stickers, big numbers, step numbers.
- **Colours:** use the CSS variables in `:root` of `index.css` (`--ink`, `--paper`, `--accent`, `--yellow`, `--lime`, `--sky`...), not new hex values.
- **Comic look:** thick ink outlines (`--line`), offset shadows (`--pop`, `--pop-sm`), halftone dots (`--dots`), yellow caption boxes.
- Reuse existing classes (`.card`, `.btn`, `.field`, `.page-head`...) before writing new CSS. New styles go in a clearly commented section of `index.css`.

## 12. Screenshots

Current frontend state (demo logins from §3). All images are in `docs/screenshots/`.

**Home (shared)**

![Home](docs/screenshots/00-home.jpg)

**Member 1 – Min Thu Kha: registration, login, profiles, tutor approval**

| Find a Tutor | Register |
| --- | --- |
| ![Find a Tutor](docs/screenshots/m1-find-a-tutor.jpg) | ![Register](docs/screenshots/m1-register.jpg) |
| **Log in** | **My Profile** |
| ![Log in](docs/screenshots/m1-login.jpg) | ![Profile](docs/screenshots/m1-profile.jpg) |
| **Staff Panel – Tutors tab** | |
| ![Staff Panel Tutors](docs/screenshots/m1-staff-tutors.jpg) | |

**Member 2 – Lin Htut Win: booking and messages**

| Booking | Messages |
| --- | --- |
| ![Booking](docs/screenshots/m2-booking.jpg) | ![Messages](docs/screenshots/m2-messages.jpg) |

**Member 3 – Khaing Khant Zaw: my sessions, reviews and calendar**

| My Sessions | Review form (validation) |
| --- | --- |
| ![My Sessions](docs/screenshots/m3-my-sessions.jpg) | ![Review form](docs/screenshots/m3-review-form.jpg) |
| **Calendar** | |
| ![Calendar](docs/screenshots/m3-calendar.jpg) | |

**Member 4 – Hpone Depar: tutor dashboard and staff panel**

| Tutor Dashboard – free times | Tutor Dashboard – requests |
| --- | --- |
| ![Tutor Dashboard](docs/screenshots/m4-tutor-dashboard.jpg) | ![Tutor requests](docs/screenshots/m4-tutor-requests.jpg) |
| **Staff Panel – CA dates** | **Staff Panel – Modules** |
| ![CA dates](docs/screenshots/m4-staff-ca-dates.jpg) | ![Modules](docs/screenshots/m4-staff-modules.jpg) |

---

## Part 1: Registration & tutor approval (Member 1: Min Thu Kha, 25040239)

### What it covers
Students and tutors register and log in. Only staff can open the Staff Panel, and only tutors can open the Tutor Dashboard. New tutors wait as **Pending** until staff approve them. Approved tutors appear in **Find a Tutor**, and anyone can open a tutor's **Profile**.

**User needs this solves**
- Juniors need to find a senior who scored well in a specific module.
- Staff need to check tutors before students can book them, so only qualified tutors are listed.
- Tutors need to know whether their application is pending, approved or rejected (and why).

### Features
| Page / component | Features |
|---|---|
| Register | Choose Student or Tutor. Validates name, 8-digit student ID (the box only accepts digits), `@myrp.edu.sg` email, no duplicate ID or email, password (at least 8 characters), diploma and year. Tutors add modules with grades (at least B+, no duplicates) and a 20 to 300 character bio. Agree checkbox. Errors show per field with a count at the top. Success message. |
| Log in | Log in with student ID or email (not case-sensitive) and password. One general error message for a wrong ID/email or password. Log out button in the header. Nav shows Register + Log in when logged out, My Profile when logged in, Tutor Dashboard for tutors and Staff Panel for staff. |
| Find a Tutor | Shows approved tutors only. Search by name or module, filter by module, sort (top rated, name, best grade), "A grades only" checkbox, result count, "No tutors match" empty state with Clear filters. |
| Profile | Avatar, Verified sticker or status badge, rating, modules with grades, bio, reviews. Own profile: edit bio (with live character count), Pending notice, or the rejection reason with an "Apply again" button. Not registered: "Register now" empty state. |
| Staff Panel → Tutors tab (`AdminPage` → `StaffTutorsTab`) | Opens first when staff log in. Only staff see the nav link, and the page itself shows a "Staff only" lock for anyone else. Filter by Pending, Approved, Rejected or All (with counts). Approve, Reject (reason required), Revoke. Click a name to open the profile. The "Applications to check" stat and the nav badge count Pending tutors. |
| Tutor Dashboard status notice (`TutorDashboardPage`) | A Pending tutor sees a waiting notice. A Rejected tutor sees the staff's reason and an "Apply again from My Profile" button. |
| Feedback messages (`Toast`, shared) | A message after register, log in, log out, approve/reject and saving a bio. It stays until the user clicks × or moves to another page. |

### Page / navigation flow
```
Log in ──(student/tutor)──► My Profile     Log in ──(staff)──► Staff Panel (Tutors tab)     Log out ──► Home
Tutor ──► Tutor Dashboard [Pending / Rejected notice until approved]

Register ──(student)──────────────► My Profile ──► Find a Tutor ──► Tutor Profile
    │
    └──(tutor)──► My Profile [Pending]
                        │
     Staff Panel → Tutors tab ──Approve──► tutor appears in Find a Tutor
                        │
                        └──Reject (reason)──► My Profile [Rejected + reason] ──Apply again──► Pending
```
Navigation is a state-based page switch in `App.js` (`page` state + `if / else` choosing the page component). React Router can replace this in CA2.

### Component tree (Part 1)
```
App  (state: users, currentUserId, viewedUserId, page, toast)
├── Header / Footer / Toast            (shared)
├── RegisterPage                       (state: role, name, studentId, email, password, diploma, year,
│                                              moduleRows, bio, agree, submitted)
├── LoginPage                          (state: idOrEmail, password, error)
├── BrowsePage                         (state: search, moduleCode, sortBy, topGradeOnly)
│   ├── Avatar
│   ├── Stars
│   └── EmptyState
├── ProfilePage                        (state: editing, bioDraft, bioError)
│   ├── Avatar
│   ├── Stars
│   └── EmptyState
├── TutorDashboardPage                 (owned by member 4; Part 1 adds the Pending/Rejected notice)
└── AdminPage  (Staff Panel)           (owned by member 4; state: activeTab)
    └── StaffTutorsTab                 (Tutors tab; state: filter, rejectingId, reason, reasonError)
        ├── Avatar
        └── EmptyState
```

### React concepts used (all from C304 lessons)
| Concept | Where |
|---|---|
| Function components, one per file, `export default` / `import` | every Part 1 file |
| Props, destructuring, default values | `Avatar` (`size = "md"`), `EmptyState` (`icon = "📭"`), `showToast(message, type = "success")` |
| `useState`, setter callback (`prev => ...`) | `App.js` (`setUsers((prevUsers) => [...prevUsers, newUser])`), `RegisterPage` module rows |
| Controlled inputs, `onChange`, `onSubmit` + `preventDefault()` | `RegisterPage`, `LoginPage`, `ProfilePage` (bio), `BrowsePage` filters |
| Lists with `map()` and `key` | tutor cards, module tags, dropdown options, reviews |
| `filter()` / `reduce()` | Find a Tutor filters, tutor counts, `averageRating()` |
| Conditional rendering (`if`, ternary, `&&`) | page switch in `App.js`, error messages, empty states, status notices |
| Lifting state up + functions passed as props | `users` lives in `App`; pages call `onRegister`, `onLogin`, `onUpdateUser`, `onSetTutorStatus` |
| Derived state (no extra `useState`) | `currentUser`, nav list, `tutorProfiles`, Find a Tutor results, error count |
| Fragments `<> </>` | `ProfilePage` right-hand card |

### Files
| File | Role |
|---|---|
| `src/App.js` (Part 1 sections) | Shared `users` and `currentUserId` state, nav list based on who is logged in, `login`, `logout`, `registerUser`, `updateUser`, `setTutorStatus`, `openProfile`, feedback messages (`showToast` / `closeToast`), Staff Panel and Tutor Dashboard guards, and `tutorProfiles` built from the tutor users |
| `src/pages/LoginPage.js` | Log in form |
| `src/components/Header.js` | Nav links, logged-in name and Log out button |
| `src/components/Toast.js` | Feedback message with a × button |
| `src/data/mockData.js` (User table) | Mock users (`initialUsers`), shared with the team |
| `src/data/seedData.js` | Grades, diplomas, avatar colours, and helpers (`averageRating`, `meetsMinGrade`, `moduleLabel`) |
| `src/pages/RegisterPage.js` | Registration form and validation |
| `src/pages/BrowsePage.js` | Find a Tutor |
| `src/pages/ProfilePage.js` | Profile |
| `src/components/StaffTutorsTab.js` | Tutor approval tab, shown inside the team's Staff Panel (`AdminPage.js`) |
| `src/pages/TutorDashboardPage.js` (status notice) | Pending / Rejected notice for the logged-in tutor |
| `src/components/Stars.js` | Reusable star rating |
| `docs/member1-lesson-compliance.md` | What was changed so Part 1 only uses patterns taught in C304 |

### Mock data and planned backend entities
Users live in `initialUsers` in `src/data/mockData.js` and reset on refresh (no backend in CA1). Tutor profiles (`tutorProfiles` in `App.js`) are built from the tutor users, so a tutor's status is stored in one place only.
Demo logins (password `password123`): student `25056789`, tutor `22012345`, tutor with sessions `24011111`, pending tutor `23045678`, staff `staff@rp.edu.sg`.

**User** (planned table `users`)
| Field | Type | Notes |
|---|---|---|
| id | string | primary key, e.g. `u7` |
| name | string | |
| email | string | unique, ends in `@myrp.edu.sg` |
| studentId | string | unique, 8 digits (empty for staff) |
| password | string | plain text in CA1 mock data only; hashed in CA2 |
| diploma | string | |
| year | number | 1 to 3 |
| role | string | `student`, `tutor` or `staff` |
| status | string | tutors: `Pending`, `Approved`, `Rejected` |
| rejectReason | string | set when rejected |
| bio | string | |
| color | string | avatar colour |
| joined | date | |

**TutorModule** (planned table `tutor_modules`, stored as `user.modules` in CA1)
| Field | Type | Notes |
|---|---|---|
| userId | string | foreign key → users |
| moduleCode | string | foreign key → modules |
| grade | string | at least B+ |

**Module** (planned table `modules`, managed in the Staff Panel Modules tab): `code` (primary key), `name`.

**Review**: shown from `user.reviews` on Find a Tutor and Profile. When a student rates a session in My Sessions (Part 3), the review is saved in the `reviews` list **and** copied onto the tutor, so the stars update. In CA2 it will be one `reviews` table (see Part 3).

### Planned API endpoints (CA2)
| Method | Path | Purpose | Request body | Response |
|---|---|---|---|---|
| POST | `/api/login` | Log in | `{ idOrEmail, password }` | `200` + user and session token; `401` wrong ID/email or password |
| POST | `/api/users` | Register a student or tutor | `{ role, name, studentId, email, password, diploma, year, modules?, bio? }` | `201` + created user (tutors get `status: "Pending"`); `400` validation errors; `409` duplicate ID or email |
| GET | `/api/tutors` | List approved tutors for Find a Tutor | query: `?search=&module=&sort=&minGrade=` | `200` + array of tutors |
| GET | `/api/users/:id` | Get one profile | none | `200` + user with modules and reviews; `404` |
| PATCH | `/api/users/:id` | Edit own profile (bio) | `{ bio }` | `200` + updated user |
| GET | `/api/staff/tutors` | Staff list of tutors by status | query: `?status=Pending` | `200` + array of tutors |
| PATCH | `/api/staff/tutors/:id/status` | Approve, reject or revoke a tutor | `{ status: "Approved" \| "Rejected", reason? }` | `200` + updated tutor; `400` if rejecting without a reason |
| POST | `/api/tutors/:id/reapply` | Rejected tutor applies again | none | `200` + tutor with `status: "Pending"` |

In CA1 the login and staff check happen in the browser only. In CA2 the server will check the login token and the `staff` role on every staff route (a hidden link is not real security), and will repeat all validation done in the form.

### Individual contribution (Member 1)
- **Created:** Register page, Log in page (with Log out and a staff-only Staff Panel), Find a Tutor page, Profile page, Staff Panel Tutors tab (`StaffTutorsTab`, inside the team's `AdminPage`), Pending/Rejected notice in the Tutor Dashboard, `Stars` component, user mock data and `seedData.js`, and the Part 1 state and handlers in `App.js`.
- **Code explanation (video):** the approval flow: a tutor registers (`registerUser` in `App.js` sets `status: "Pending"`), staff approve or reject in `StaffTutorsTab`, which calls `onSetTutorStatus`, and `setTutorStatus` in `App.js` updates the `users` state with `map()` so Find a Tutor, the Profile notice and the Tutor Dashboard all update at once.
- **Improvements after feedback/testing:**
  1. **Only use what C304 teaches.** On review, Part 1 used a few things not covered in the lessons (`useEffect` and `setTimeout` in the toast, `?.` and `??`, regular expressions, `new Set`, one big form object in state). I rewrote them with taught patterns: one `useState` per input (like L11's `description` and `quantity`), `filter` / `map` instead of `find` / `some`, `if / else` instead of `?.`, and setter callbacks (`prev => ...`) from L09. This makes every line something I can explain from the lessons. Full list: [docs/member1-lesson-compliance.md](docs/member1-lesson-compliance.md).
  2. **Feedback messages no longer vanish on a timer.** The old toast hid itself after 3.5 seconds, so a slow reader could miss "Application sent". It now stays until the user clicks × or changes page.
  3. **Errors only appear after the first submit**, then update live as the user types, so users are not shown red before they have typed anything.
  4. **Comments in every Part 1 file** explain each section, so teammates (and CA2 backend work) can follow the code.
- **Commit / file reference:**
  - [`00d5a44`](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/00d5a44) Add Part 1 (Register, Log in, Find a Tutor, Profile, Tutors tab)
  - [`76d6f19`](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/76d6f19) Merge Part 1 into the Tutor Dashboard and Staff Panel
  - [`41478ee`](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/41478ee) Align Part 1 code with C304 lessons and add comments
---

## Part 2: Booking, reminders & chat (Member 2: Lin Htut Win, 25038212)


### What it covers
Students book a tutor's free time and choose reminders. Students and tutors message each other.

### Features
| Page / component | Features |
|---|---|
| Booking (`BookPage`) | Choose a tutor, module and free time (`SlotPicker`; taken slots are greyed out). "Before CA" flag on slots before the module's next CA, and a `CaHint` warning if the chosen time is after it. Topic (required, max 60 characters) and notes (max 200). Email / SMS reminders and timing. Errors only after the first "Send request", with an error count. Blocks a slot that clashes with another of the student's sessions. Success box after booking. |
| Messages (`MessagesPage`) | `ConversationList` with last message and unread count; `ChatBox` with your bubbles on the right, "Sent / Seen" status and suggested quick replies. Empty message and messages over 500 characters are blocked. Opening a chat marks it read. Unread total shows as a badge on the Messages nav link. After booking, "Message {tutor}" opens that chat straight away. |

### Component tree (Part 2)
```
App  (state: sessions, slots, messages, selectedTutorId, selectedChatId)
├── BookPage            (state: moduleCode, slotId, topic, notes, remindEmail, remindSms,
│   │                    remindTiming, triedSubmit, lastBooking)
│   ├── Avatar
│   ├── SlotPicker
│   ├── CaHint
│   └── EmptyState
└── MessagesPage        (state: text, error)
    ├── ConversationList ── Avatar
    └── ChatBox ── Avatar
```

### Files
| File | Role |
|---|---|
| `src/pages/BookPage.js` | Booking form and validation |
| `src/components/SlotPicker.js` | Slot buttons for the chosen tutor |
| `src/components/CaHint.js` | How the chosen slot lines up with the next CA |
| `src/pages/MessagesPage.js` | Messages page |
| `src/components/ConversationList.js`, `ChatBox.js` | Chat list and chat window |
| `src/App.js` (Member 2 section) | `bookSession`, `sendMessage`, `markConversationRead`, `openChat`, `handleSelectChat`, `unreadCount` |
| `src/data/mockData.js` | `initialMessages`, slots `s8`–`s13` |

### Planned API endpoints (CA2)
| Method | Path | Purpose | Request body | Response |
|---|---|---|---|---|
| POST | `/api/sessions` | Book a slot | `{ slotId, moduleCode, topic, notes, reminders }` | `201` + session (`status: "Requested"`); `409` slot already taken |
| GET | `/api/messages` | My conversations | none | `200` + array of messages to or from me |
| POST | `/api/messages` | Send a message | `{ toId, text }` | `201` + message; `400` empty or too long |
| PATCH | `/api/messages/read` | Mark a chat as read | `{ fromId }` | `200` |

#### Planned integrations (CA2)
| Tool | What it will do | How it connects |
|---|---|---|
| **n8n** (workflow automation) | Send the booking reminders the student chose (email / SMS, "1 day before" etc.), and notify the student when a tutor accepts or declines | When a session is created or its status changes, our backend calls an n8n webhook. n8n waits until the reminder time, then sends the email / SMS |
| **Botpress** (chatbot) | A "PeerTutor Assistant" chat in Messages that answers common questions (how booking works, CA dates, cancellation rules) and can suggest open slots | The Messages page sends the student's text to our backend, which forwards it to Botpress and returns the bot's reply as a message |

| Method | Path | Purpose | Request body | Response |
|---|---|---|---|---|
| POST | `/api/reminders` | Our backend schedules a reminder (forwards to the n8n webhook) | `{ sessionId, email, sms, timing }` | `201` + `{ reminderId, sendAt }` |
| POST | `<n8n-url>/webhook/session-reminder` | n8n workflow trigger (called by our backend, not the React app) | `{ sessionId, studentName, studentEmail, tutorName, date, startTime, channels, timing }` | `200` |
| POST | `/api/chatbot/messages` | Send a message to the PeerTutor Assistant (backend forwards to Botpress) | `{ text }` | `200` + `{ reply, suggestions }` |

### Individual contribution (Member 2)
- **Created:** Booking page, Messages page, `SlotPicker`, `CaHint`, `ConversationList`, `ChatBox`, the booking and message handlers in `App.js`, and the Message table.
- **Code explanation (video):** [Watch my video](https://myrp-my.sharepoint.com/:v:/g/personal/25038212_myrp_edu_sg/IQCzpgRRPvt_SIs3jUmMWRp4Ae22O7Pbmi4ZqSamhHY7PN8?e=dNbzvL&nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJTdHJlYW1XZWJBcHAiLCJyZWZlcnJhbFZpZXciOiJTaGFyZURpYWxvZy1MaW5rIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXcifX0%3D) (topic: the booking flow: form state, `validate()` and `findClash()` in `BookPage.js`, then `bookSession()` in `App.js`)
- **Improvement after feedback/testing:** while testing as different users, I found tutors and staff could still open the Booking page and make bookings, which doesn't fit their role. The Booking nav link is now only added when the logged-in user is a student, and non-students who reach the page see a "Booking is for students" message.
- **Commit / file reference:**
  | Feature | Commit | Files |
  |---|---|---|
  | Booking and Messages pages, components, handlers, mock data | [0d1ac6d](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/0d1ac6d) | `BookPage.js`, `MessagesPage.js`, `SlotPicker.js`, `CaHint.js`, `ChatBox.js`, `ConversationList.js`, `App.js`, `mockData.js`, `index.css` |
  | "Booking" rename, topic field, Messages using lesson concepts only, Booking hidden for tutors/staff | [16db351](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/16db351) | `BookPage.js`, `MessagesPage.js`, `ChatBox.js`, `ConversationList.js`, `App.js` |
  | Comments labelling my sections in shared files | [ff3f092](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/ff3f092) | `App.js`, `Header.js`, `mockData.js`, `index.css` + my files |
  | Comment clean-up after merging | [5d8174d](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/5d8174d), [690b33b](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/690b33b), [36c5611](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/36c5611) | `BookPage.js`, `CaHint.js`, `MessagesPage.js` |

---

## Part 3: Sessions, ratings & calendar (Member 3: Khaing Khant Zaw, 25038301)

### What it covers
Students see their own sessions, cancel upcoming ones and rate completed ones. Everyone who is logged in sees a month calendar of sessions, open slots and CA dates. The Home page numbers are worked out from the shared data.

### Features
| Page / component | Features |
|---|---|
| My Sessions (`MySessionsPage`) | Tabs: Upcoming, Completed, Cancelled (with counts and an empty state for each). Cancel needs a reason, and a session on or before today can't be cancelled. Rate a completed session once (`ReviewForm`: 1–5 stars required, comment 10–300 characters); after that the review is shown instead of the button. |
| Calendar (`CalendarPage`) | Month grid (`CalendarGrid`) with previous / next month. Colour key; show or hide sessions, open slots and CA dates. Click a day to see its events (`DayAgenda`). CA dates come from the Staff Panel's shared `assessments`. |
| Home (numbers) | Verified tutors, modules, open slots and completed sessions counted from state; "Upcoming CAs" with days left. |

### Component tree (Part 3)
```
App  (state: sessions, reviews, assessments, slots)
├── MySessionsPage      (state: activeTab, cancellingId, cancelReason, cancelError, ratingId)
│   ├── Tabs
│   ├── EmptyState
│   ├── SessionCard ×n ── Avatar · StatusBadge
│   └── ReviewForm      (state: rating, comment, errors)
│       └── StarInput
└── CalendarPage        (state: year, month, selectedDate, show)
    ├── CalendarGrid
    └── DayAgenda ── EmptyState
```

### Files
| File | Role |
|---|---|
| `src/pages/MySessionsPage.js` | The student's sessions, cancel and rate |
| `src/components/SessionCard.js`, `ReviewForm.js`, `StarInput.js` | Session card, review form, clickable stars |
| `src/pages/CalendarPage.js` | Month calendar |
| `src/components/CalendarGrid.js`, `DayAgenda.js` | Month grid and day panel |
| `src/data/helpers.js` (used, written by Member 4) | `formatDate`, `daysBetween`, `getUser`, `getModule` |
| `src/pages/HomePage.js` (numbers) | Live stats and "Upcoming CAs" |
| `src/App.js` (Member 3 section) | `handleCancelSession`, `handleAddReview` (also adds the review to the tutor's profile, so Find a Tutor's stars update) |
| `src/data/mockData.js` | Review table (`initialReviews`), extra test sessions `ses7`–`ses9` and their slots `s14`–`s16` |

### Planned API endpoints (CA2)
| Method | Path | Purpose | Request body | Response |
|---|---|---|---|---|
| GET | `/api/sessions/mine` | The logged-in student's sessions | none | `200` + array of sessions |
| PATCH | `/api/sessions/:id/status` | Cancel a session | `{ status: "Cancelled", cancelReason }` | `200` + session; `400` no reason or too late |
| GET | `/api/reviews?tutorId=` | A tutor's reviews | none | `200` + array of reviews |
| POST | `/api/reviews` | Rate a completed session | `{ sessionId, rating, comment }` | `201` + review; `400` invalid; `409` already rated |

### Individual contribution (Member 3)
- **Created:** My Sessions page, Calendar page, `SessionCard`, `ReviewForm`, `StarInput`, `CalendarGrid`, `DayAgenda`, the Home page numbers, `handleCancelSession` and `handleAddReview` in `App.js`, the Review table and extra test sessions.
- **Code explanation (video):** [Watch my video](https://myrp-my.sharepoint.com/:v:/g/personal/25038301_myrp_edu_sg/IQCiAxs5E5dTSq86vjXionwAAWMvmqtIovahjBK0v0-RJO8?nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&e=DwnJk8). I explain **`ReviewForm`** (with `StarInput`): controlled inputs, validation on submit, and how the review is passed up through `MySessionsPage` to `App.js`, where it is added with spread so the "Rate" button turns into "Your review".
- **Improvement after feedback/testing:** when the four branches were tested together before merging, my test slots turned out to use the same ids (`s8`–`s10`) as Member 2's new slots. A session would then show another tutor's date and time, and React would warn about duplicate keys. My slots were renamed (now `s14`–`s16`) and my sessions point to the new ids, so every session finds the right slot.
- **Commit / file reference:**
  | Feature | Commit | Files |
  |---|---|---|
  | Review table + test sessions | [7c4071e](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/7c4071e) | `mockData.js` |
  | Home page live numbers | [7d7a840](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/7d7a840) | `HomePage.js` |
  | Session card | [48e8687](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/48e8687) | `SessionCard.js` |
  | My Sessions tabs | [ecadbe6](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/ecadbe6) | `MySessionsPage.js`, `App.js` |
  | Cancel with a reason | [c3c304b](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/c3c304b) | `MySessionsPage.js`, `App.js` |
  | Star picker | [f0398de](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/f0398de) | `StarInput.js` |
  | Review form + validation | [bd8db1b](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/bd8db1b) | `ReviewForm.js` |
  | One review per session | [b84e289](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/b84e289) | `MySessionsPage.js`, `App.js` |
  | Calendar grid | [98faaff](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/98faaff) | `CalendarGrid.js` |
  | Day agenda | [9c874ae](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/9c874ae) | `DayAgenda.js` |
  | Calendar page | [46cf522](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/46cf522) | `CalendarPage.js`, `App.js` |

---

## Part 4: Tutor Dashboard & Staff Panel (Member 4: Hpone Depar, 25037384)

I wrote more detailed notes in **[docs/member4-tutor-dashboard-staff-panel.md](docs/member4-tutor-dashboard-staff-panel.md)**.

### What I worked on
My part is for the people who **run** the tutoring instead of the students. I built two pages:

- **Tutor Dashboard:** where a peer tutor adds the times they are free, replies to students' requests, and marks sessions as done.
- **Staff Panel:** where RP staff manage CA dates and modules. Member 1's Tutors tab (approving tutors) is also inside my Staff Panel.

I think my part is important because students can't book anything until a tutor adds a free time first. So the booking, calendar and home page all depend on the data from my pages.

### What users can do on my pages
| Page / component | What I made it do |
|---|---|
| Tutor Dashboard (`TutorDashboardPage`) | It shows who is logged in, and has three tabs with a count on each one: **My free times**, **Student's request** and **Confirmed sessions**. Each session card shows the date, time, student, tutor, module and the student's note, so the tutor knows exactly who they are meeting. The tutor can **Accept** a request, and after the session click **Done** or **Student didn't come**. Once a session is finished, its time is removed from My free times. |
| My free times (`SlotForm`) | The tutor can **add** a free time (all boxes needed, no past dates, end time after start time), **edit** it (the form fills in and the button changes to " Save changes", with a Cancel button) and **remove** it. If a student already booked that time, I change their session to Cancelled so they aren't left with a session that has no time. Booked times also show which student booked them. |
| Staff Panel (`AdminPage`) | Three tabs: Tutors (Member 1), CA dates and Modules. |
| CA dates (`CaDateManager`) | Staff can add, edit and remove CA dates. Module, title and date are required, and the same title can't be used twice for one module. The dates I add here show up on Member 3's Calendar and on the Home page. |
| Modules (`ModuleManager`) | Staff can add a module (a unique 4-character code like C304, plus a name), edit its name and remove it. I locked the code box while editing, because CA dates use the code. |

### How I built it (CA1 concepts)
I tried to only use what we learned in Lessons 1–14:
- **Components:** I split each form and list into its own component (`SlotForm`, `CaDateManager`, `ModuleManager`), so my pages just put them together. I reused `Tabs` on both pages, and `TutorSessionCard` for every session.
- **Props:** my pages get the data and the functions from `App.js` as props. On the dashboard I also pass the Accept / Done buttons into `TutorSessionCard` using `children`.
- **State:** each form has a `useState` for every input, plus `error` and `editingId`. I lifted the shared lists (`slots`, `sessions`, `modules`, `assessments`) up to `App.js`, because other members' pages need them too.
- **Forms and validation:** I used controlled inputs, `event.preventDefault()`, an if / else-if chain to check the input, and an error message under the form.
- **Lists:** every list uses `.map()` with a unique `key`.
- **CRUD without changing state directly:** I used spread to add (`[...slots, newSlot]`), `.map()` to edit and `.filter()` to remove, so every change makes a new array.
- **Conditional rendering:** I used a ternary for the tab content and the "Save changes" / "Add" button text, and `&&` for the Cancel button, the error message, notes and empty messages.

### Component tree (Part 4)
```
App  (state: users, modules, assessments, slots, sessions)
├── TutorDashboardPage   (state: activeTab)
│   ├── Tabs
│   ├── SlotForm         (state: date, startTime, endTime, error, editingId)
│   └── TutorSessionCard ×n   (children = action buttons)
└── AdminPage            (state: activeTab)
    ├── Tabs
    ├── StaffTutorsTab   (Member 1)
    ├── CaDateManager    (state: moduleCode, title, date, error, editingId)
    └── ModuleManager    (state: code, name, error, editingCode)
```

### Planned API endpoints (CA2)
I wrote the endpoint each handler will call as a comment above it in `App.js`, so it will be easier to connect the backend in CA2.

| Method | Path | Purpose | Request body | Response |
|---|---|---|---|---|
| PATCH | `/api/sessions/:id/status` | Accept / complete / no-show | `{ status }` | `200` + session; `400` invalid change |
| GET | `/api/tutors/:id/slots` | A tutor's free times | none | `200` + array of slots |
| POST | `/api/slots` | Add a free time | `{ date, startTime, endTime }` | `201` + slot; `400` past date / end before start |
| PUT | `/api/slots/:id` | Edit a free time | `{ date, startTime, endTime }` | `200` + slot; `400` |
| DELETE | `/api/slots/:id` | Remove a free time (cancels its booking) | none | `204` |
| GET / POST | `/api/modules` | List / add modules | `{ code, name }` | `200` list · `201` module; `409` code exists |
| PUT / DELETE | `/api/modules/:code` | Rename / remove a module | `{ name }` | `200` module · `204` |
| GET / POST | `/api/assessments` | List / add CA dates | `{ moduleCode, title, date }` | `200` list · `201` assessment; `400` duplicate |
| PUT / DELETE | `/api/assessments/:id` | Edit / remove a CA date | `{ moduleCode, title, date }` | `200` assessment · `204` |

### Individual contribution (Member 4)
- **What I created:** the Tutor Dashboard page, the Staff Panel page, `SlotForm`, `CaDateManager`, `ModuleManager`, `Tabs` and `TutorSessionCard`, my handlers in `App.js`, and the Module, Assessment and Slot tables in `mockData.js`. I'm also the repo owner, so I merged everyone's branches into `main` and fixed the problems that came up when we put all the parts together.
- **Code explanation (video):** [Watch my video](https://myrp-my.sharepoint.com/:v:/g/personal/25037384_myrp_edu_sg/IQCA_6EL_BOMSYgZXNLH_FySAQTCEZxyPNyuqpwsOu2d4WY?e=QLd5FN). I explain **`SlotForm`** and how it covers all four CRUD actions for a tutor's free times, and how the data is lifted up to `App.js` and changed with spread, `map` and `filter`.
- **Improvements after testing:**
  1. While testing, I found that if I removed a time I was editing, the form stayed stuck in "Save changes" mode for a time that didn't exist anymore. I fixed it in `handleDelete`, so it resets the form first.
  2. Finished sessions (Done or No-show) still showed their time under My free times, which was confusing for the tutor. I filtered them out so only times that still matter are shown.
  3. After merging everyone's parts, I noticed a review written in My Sessions didn't change the tutor's stars on Find a Tutor, because the reviews were saved in two different places. I connected them in `handleAddReview`.
- **Commit / file reference:**

  | Feature | Commit | Files |
  |---|---|---|
  | Reusable tabs | [f814052](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/f814052) | `Tabs.js` |
  | Staff Panel with CA dates and Modules | [0fcc2e7](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/0fcc2e7) | `AdminPage.js`, `CaDateManager.js`, `ModuleManager.js` |
  | Tutor Dashboard, free times and session actions | [1e9eed0](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/1e9eed0) | `TutorDashboardPage.js`, `SlotForm.js`, `TutorSessionCard.js` |
  | Simplified to lesson-level code | [54d65d4](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/54d65d4) | all my files |
  | Clean-up (`e` → `event`, removed leftover files) | [cb85477](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/cb85477) | all my files |
  | Edit for slots, CA dates and modules; more info on session cards | [8cfb7a5](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/8cfb7a5) | `SlotForm.js`, `CaDateManager.js`, `ModuleManager.js`, `TutorSessionCard.js`, `TutorDashboardPage.js` |
  | Merge fixes, reviews connected, team README | [e36b858](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/e36b858) | `App.js`, `mockData.js`, `index.css`, `README.md` |

---

## AI use acknowledgement

The team used an AI assistant (Claude) to help draft parts of the code and this documentation. Each member reviewed and tested their own part and can explain and change every line of it.

- **Part 1:** code and documentation drafted with AI help; reviewed and tested by Member 1.
- **Part 2:** Used claude to draft documentations of CA specs to know more better in understanding writing the code, also Used claude to test any errors and bugs found in my code
- **Part 3:** code drafted step by step with AI help (Claude Code), kept to the C304 lesson scope. Each step was reviewed, tested in the browser, explained to me line by line, and committed by Member 3. AI also helped with integration checks and the README section.
- **Part 4:** I used Claude to help draft my components and documentation from our team's prototype design,and to help merge everyone's branches and find bugs. I reviewed and tested my code, I used chatGPT to explain some logic to me that i had difficulty to understand step by step so that I can explain and change every part of it.
