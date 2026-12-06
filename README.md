# PeerTutor RP: starter template (v0.2)

This is the team's React app with the shared **comic-book design system**. It currently contains the Home page and Member 4's Tutor Dashboard and Staff Panel. Build your pages on top of it.

## Run it

```bash
npm install
npm start
```

It opens at http://localhost:3000. Reusable styles (buttons, badges, cards, forms) are in `src/index.css`.

## What's inside

```
public/index.html          loads the fonts (Bricolage Grotesque + Bangers)
src/index.css              the whole design system: colours, buttons, cards, forms...
src/App.js                 page switching + shared state + handler functions
src/data/sampleData.js     mock data shaped like the CA2 database tables
src/components/
  Header.js                ticker, logo and nav (driven by the `pages` list in App.js)
  Footer.js
  Tabs.js                  reusable tab bar
  SlotForm.js              add / edit form + list of the tutor's free times     (Member 4)
  TutorSessionCard.js      one session card with date, time, student, tutor, module (Member 4)
  CaDateManager.js         add / edit / remove CA dates                          (Member 4)
  ModuleManager.js         add / edit / remove modules                           (Member 4)
src/pages/
  HomePage.js              example hero, stats and steps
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
├── Tutor Dashboard  (peer tutor, mock login: Marcus Ong)     each tab shows a count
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
