# PeerTutor RP: starter template (v2.0)

This is the team's React app with the shared **comic-book design system**. It currently contains the Home page and Member 4's Tutor Dashboard and Staff Panel. Build your pages on top of it.

## Run it

```bash
npm install
npm start
```

It opens at http://localhost:3000.

Demo logins (password `password123`): tutor `24011111` (Marcus, has sessions for the Tutor Dashboard), tutor `22012345`, pending tutor `23045678`, student `25056789`, staff `staff@rp.edu.sg`.

Reusable styles (buttons, badges, cards, forms) are in `src/index.css`.

## What's inside

```
public/index.html          loads the fonts (Bricolage Grotesque + Bangers)
src/index.css              the whole design system: colours, buttons, cards, forms...
src/App.js                 page switching + shared state + handler functions
src/components/
  Header.js                ticker, logo and nav (driven by the `pages` list in App.js)
  Footer.js
  Toast.js                 pop-up message
  StatusBadge.js           Requested / Accepted / Completed / Cancelled pill
  Avatar.js                initials circle
  EmptyState.js            "nothing here yet" box
  Stars.js                 star rating (Part 1)
  StaffTutorsTab.js        Staff Panel > Tutors tab: approve / reject / revoke (Part 1)
  Tabs.js                  reusable tab bar
  SlotForm.js              add / edit form + list of the tutor's free times     (Member 4)
  TutorSessionCard.js      one session card with date, time, student, tutor, module (Member 4)
  CaDateManager.js         add / edit / remove CA dates                          (Member 4)
  ModuleManager.js         add / edit / remove modules                           (Member 4)
src/data/
  mockData.js              shared tables: users, modules, CA dates, slots, sessions
  seedData.js              Part 1 constants and helpers (grades, diplomas, moduleLabel...)
src/pages/
  HomePage.js              hero, stats and steps
  RegisterPage.js          Part 1
  LoginPage.js             Part 1
  BrowsePage.js            Find a Tutor (Part 1)
  ProfilePage.js           Part 1
  TutorDashboardPage.js    peer tutor's workspace                                (Member 4)
  AdminPage.js             Staff Panel for RP staff                              (Member 4)
docs/
  member4-tutor-dashboard-staff-panel.md   Member 4's contribution notes
```

## Navigation flow

### How moving between pages works

The app has no page URLs. `App.js` keeps a `page` state, for example `useState("home")`.

1. Clicking a link in the top nav bar calls `navigate(id)`, which runs `setPage(id)`.
2. An `if / else if` in `App.js` then shows the matching page component.

Inside a page, tabs work the same way: each page keeps an `activeTab` state, and clicking a tab calls `setActiveTab(id)`.

```
App.js   page state ──► "home"      → HomePage
                        "dashboard" → TutorDashboardPage
                        "admin"     → AdminPage
```

### Page map

```
Top nav bar (always visible)
│
├── Home
│
├── Tutor Dashboard  (peer tutor, e.g. log in as 24011111)     each tab shows a count
│     └── Tabs
│           ├── 🕒 My free times         add · ✏️ Edit · ❌ Remove   (booked times show the student)
│           ├── 📥 Student's request     ✅ Accept
│           └── 📅 Confirmed sessions    ✅ Done · Student didn't come
│
└── Staff Panel  (RP staff)
      └── Tabs
            ├── Tutors     tutor approvals (Member 1)
            ├── CA dates   add · ✏️ Edit · ❌ Remove
            └── Modules    add · ✏️ Edit name · ❌ Remove
```

### Main user flows

**Peer tutor: running a session**

1. **Tutor Dashboard → My free times:** add a free time (date, start, end).
2. A junior books that time. It appears in **Student's request** with the student's name, date, time and module.
3. Click **✅ Accept**. The session moves to **Confirmed sessions**.
4. After the session, click **✅ Done** or **Student didn't come**. The session leaves the Confirmed list and its time leaves My free times.

**Peer tutor: changing or removing a time**

1. Click **✏️ Edit** on a time in My free times. The form fills in; change it and click **💾 Save changes** (or **Cancel**).
2. Click **❌ Remove** to delete a time. If a junior booked it, their session is marked **Cancelled** ("Cancelled by tutor").

**RP staff: planning around CAs**

1. **Staff Panel → CA dates:** add, edit or remove a CA date for a module.
2. **Staff Panel → Modules:** add a module (4-character code, e.g. C304, plus a name), edit its name, or remove it.
3. **Staff Panel → Tutors:** approve or reject tutor applications (Member 1).

### Feedback the user sees

- **Error messages** under each form: missing fields, a past date for a free time, end time before start time, duplicate CA title, duplicate or wrong-length module code.
- **Empty message** "Nothing here yet." when a session tab has nothing to show.

> Teammates: add your own pages (e.g. Find a Tutor, booking, My Sessions) to the page map and user flows above.

## Design rules

- **Fonts:** Bricolage Grotesque for all text. Bangers (`--font-comic`) only for "pop" moments: stickers, big numbers, step numbers.
- **Colours:** use the CSS variables in `:root` of `index.css` (`--ink`, `--paper`, `--accent`, `--yellow`, `--lime`, `--sky`...), not new hex values.
- **Comic look:** thick ink outlines (`--line`), offset shadows (`--pop`, `--pop-sm`), halftone dots (`--dots`), yellow caption boxes.
- **Highlight a word** in a heading with `<em>`: `<h2 className="section-title">How it <em>works</em></h2>`.
- Reuse existing classes (`.card`, `.btn`, `.field`, `.page-head`...) before writing new CSS. If you need new styles, add them to `index.css` in a clearly commented section.

## Adding a page

1. Create `src/pages/MyPage.js`.
2. In `src/App.js`, add `{ id: "mypage", label: "My Page" }` to `pages` and an `else if (page === "mypage")` branch that renders it.

## Working together

- Don't commit to `main` directly. Make a branch (`git checkout -b feature/booking`), push it, and open a pull request.
- Pull `main` often so your branch doesn't drift.

---

## Part 1: Registration & tutor approval (Member 1: Rikka)

### What it covers
Students and tutors register and log in. Only staff can open the Staff Panel, and only tutors can open the Tutor Dashboard. New tutors wait as **Pending** until staff approve them. Approved tutors appear in **Find a Tutor**, and anyone can open a tutor's **Profile**.

**User needs this solves**
- Juniors need to find a senior who scored well in a specific module.
- Staff need to check tutors before students can book them, so only qualified tutors are listed.
- Tutors need to know whether their application is pending, approved or rejected (and why).

### Features
| Page / component | Features |
|---|---|
| Register | Choose Student or Tutor. Validates name, 8-digit student ID, `@myrp.edu.sg` email, no duplicate ID or email, password (at least 8 characters), diploma and year. Tutors add modules with grades (at least B+, no duplicates) and a 20 to 300 character bio. Agree checkbox. Errors show per field with a count at the top. Success toast. |
| Log in | Log in with student ID or email (not case-sensitive) and password. One general error message for a wrong ID/email or password. Log out button in the header. Nav shows Register + Log in when logged out, My Profile when logged in, Tutor Dashboard for tutors and Staff Panel for staff. |
| Find a Tutor | Shows approved tutors only. Search by name or module, filter by module, sort (top rated, name, best grade), "A grades only" checkbox, result count, "No tutors match" empty state with Clear filters. |
| Profile | Avatar, Verified sticker or status badge, rating, modules with grades, bio, reviews. Own profile: edit bio, Pending notice, or the rejection reason with an "Apply again" button. Not registered: "Register now" empty state. |
| Staff Panel → Tutors tab (`AdminPage` → `StaffTutorsTab`) | Opens first when staff log in. Only staff see the nav link, and the page itself shows a "Staff only" lock for anyone else. Filter by Pending, Approved, Rejected or All (with counts). Approve, Reject (reason required), Revoke. Click a name to open the profile. The "Applications to check" stat and the nav badge count Pending tutors. |
| Tutor Dashboard status notice (`TutorDashboardPage`) | A Pending tutor sees a waiting notice. A Rejected tutor sees the staff's reason and an "Apply again from My Profile" button. |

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
Navigation is a state-based page switch in `App.js` (`page` state + nav list). React Router can replace this in CA2.

### Component tree (Part 1)
```
App  (state: users, currentUserId, viewedUserId, page)
├── Header / Footer / Toast            (shared)
├── RegisterPage                       (state: form, submitted)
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

### Files
| File | Role |
|---|---|
| `src/App.js` (Part 1 sections) | Shared `users` and `currentUserId` state, nav list based on who is logged in, `login`, `logout`, `registerUser`, `updateUser`, `setTutorStatus`, `openProfile`, Staff Panel and Tutor Dashboard guards, and `tutorProfiles` built from the tutor users |
| `src/pages/LoginPage.js` | Log in form |
| `src/components/Header.js` | Nav links, logged-in name and Log out button |
| `src/data/mockData.js` (User table) | Mock users (`initialUsers`), shared with the team |
| `src/data/seedData.js` | Grades, diplomas, avatar colours, and helpers (`averageRating`, `meetsMinGrade`, `moduleLabel`) |
| `src/pages/RegisterPage.js` | Registration form and validation |
| `src/pages/BrowsePage.js` | Find a Tutor |
| `src/pages/ProfilePage.js` | Profile |
| `src/components/StaffTutorsTab.js` | Tutor approval tab, shown inside the team's Staff Panel (`AdminPage.js`) |
| `src/pages/TutorDashboardPage.js` (status notice) | Pending / Rejected notice for the logged-in tutor |
| `src/components/Stars.js` | Reusable star rating |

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

**Review**: stored inside each user in CA1 for display. In CA2 it will be its own table (`reviewerId`, `tutorId`, `rating`, `text`, `date`), owned by the Sessions & ratings part.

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
- **Code explanation (video):** _to record. Suggested topic: the Register form validation (`validate()` in `RegisterPage.js`) or the approval flow (`setTutorStatus` in `App.js` + `StaffTutorsTab`)._
- **Improvement after feedback/testing:** _to fill in. Example: errors only appear after the first submit, then update live, so users aren't shown red before they've typed._
- **Commit / file reference:** _add commit links once pushed to GitHub._

### AI use acknowledgement
Part 1 code and this documentation were drafted with help from an AI assistant (Claude). I reviewed, tested and can explain every file listed above.
