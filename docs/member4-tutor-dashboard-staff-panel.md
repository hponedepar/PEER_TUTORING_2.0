# Member 4 – Tutor dashboard & staff panel

_Name / Student ID: fill in_

Copy the parts you need into the team README (feature list, component tree, mock data, API endpoints, contribution evidence).

## 1. Contribution summary

I built the **tools for the people who run tutoring**: peer tutors and RP staff.

| Type | Files |
| --- | --- |
| Pages | `src/pages/TutorDashboardPage.js`, `src/pages/AdminPage.js` |
| Components | `src/components/SlotForm.js`, `CaDateManager.js`, `ModuleManager.js`, `Tabs.js`, `StatCards.js`, `TutorSessionCard.js` |
| App.js handlers | `handleAcceptSession`, `handleDeclineSession`, `handleCompleteSession`, `handleNoShow`, `handleSendReminder`, `handleAddSlot`, `handleDeleteSlot`, `handleAddModule`, `handleDeleteModule`, `handleAddAssessment`, `handleDeleteAssessment` |
| Data | `modules`, `assessments`, `slots` in `src/data/mockData.js` (plus a few test sessions); date helpers in `src/data/helpers.js` |

## 2. Features

| Feature | What the user can do |
| --- | --- |
| Tutor dashboard | See 4 stats, switch between **Requests / Accepted / History** tabs, accept, decline (optional reason), send a reminder, mark completed, mark no-show (only on or after the session date, with a confirm step). |
| Availability | Add a slot with validation (required, not in the past, end after start, 30–180 min, **no overlap**) and remove slots that are not booked. |
| Staff panel | See approved tutors, applications, upcoming CAs and the **no-show rate** (warning if 20% or more). Tabs: Tutors (Member 1), CA dates, Modules. |
| CA dates | Add a CA date (module required, title 3–40 chars, no duplicate title per module, not in the past). See the **7-day tutoring window** and how many sessions are booked in it ("0 – promote it!"). |
| Modules | Add a module (`C304` format, unique, name 3–60 chars). Remove only modules that are **not in use**. |

## 3. How my code meets the CA1 technical requirements

| Requirement | Where |
| --- | --- |
| Components with clear jobs | Each form is its own component; pages only arrange them. |
| Props | `AdminPage` → `ModuleManager` gets `modules` + `onAddModule`; `Tabs` gets `tabs`, `active`, `onChange`; dashboard passes buttons to `TutorSessionCard` as `children`. |
| State | `activeTab`, `decliningId`, `declineReason`, `noShowId`; form + `errors` state in every form; `modules`, `assessments`, `slots`, `sessions` lifted up into `App.js`. |
| Form with validation + feedback | `SlotForm`, `CaDateManager`, `ModuleManager`: red inputs, error text and a toast on success. |
| List from an array of objects | Sessions, slots, CA dates and modules all use `.map()` with a `key`. |
| Conditional rendering | Tab content, empty states, status notice, decline/no-show confirm boxes, "No-show" button only after the date, "In use" instead of Remove, past CA rows crossed out, no-show warning. |
| Ready for CA2 | Every handler in `App.js` has the API endpoint it will call written above it. |

## 4. Component tree (my pages)

```
App  (state: modules, assessments, slots, sessions + Member 4 handlers)
├── TutorDashboardPage   (activeTab, decliningId, declineReason, noShowId)
│   ├── StatCards
│   ├── Tabs
│   ├── TutorSessionCard ×n ── Avatar, StatusBadge   (children = action buttons)
│   ├── EmptyState
│   └── SlotForm         (form, errors)
└── AdminPage            (activeTab)
    ├── StatCards
    ├── Tabs
    ├── EmptyState       (placeholder for Member 1's TutorApprovals)
    ├── CaDateManager    (form, errors) ── EmptyState
    └── ModuleManager    (code, name, errors) ── EmptyState
```

## 5. Data entities (my part)

| Entity | Fields |
| --- | --- |
| Module | `code` (PK), `name` |
| Assessment | `id`, `moduleCode` (FK → Module), `title`, `date` |
| Slot | `id`, `tutorId` (FK → TutorProfile), `date`, `startTime`, `endTime`, `isBooked` |
| Session (status changes) | `status`, `cancelReason`, `lastReminderAt` |

## 6. Planned API endpoints (my part)

| Method | Path | Purpose | Body | Response |
| --- | --- | --- | --- | --- |
| PATCH | `/api/sessions/:id/status` | Accept / decline / complete / no-show | `{ status, cancelReason? }` | `{ session }` · `400` invalid change |
| POST | `/api/sessions/:id/reminders` | Send a reminder now | – | `{ sentAt }` |
| GET | `/api/tutors/:id/slots` | Tutor's slots | `?from=2026-11-30` | `[slot]` |
| POST | `/api/slots` | Add a slot | `{ date, startTime, endTime }` | `201 { slot }` · `400` past / overlap |
| DELETE | `/api/slots/:id` | Remove an unbooked slot | – | `204` · `409` booked |
| GET | `/api/modules` | List modules | – | `[{ code, name }]` |
| POST | `/api/modules` | Add a module | `{ code, name }` | `201 { module }` · `409` exists |
| DELETE | `/api/modules/:code` | Remove an unused module | – | `204` · `409` in use |
| GET | `/api/assessments` | CA dates | `?from=2026-11-30` | `[{ id, moduleCode, title, date }]` |
| POST | `/api/assessments` | Add a CA date | `{ moduleCode, title, date }` | `201 { assessment }` · `400` past / duplicate |
| DELETE | `/api/assessments/:id` | Remove a CA date | – | `204` |
| GET | `/api/admin/stats` | No-show rate, sessions per CA window | – | `{ noShowRate, sessionsByAssessment }` |

## 7. Individual contribution evidence

| Item | Detail |
| --- | --- |
| Contribution summary | See section 1. |
| Code explanation video (~3 min) | _link_ – topic: overlap validation in `SlotForm` |
| Improvement after testing | _fill in after you test it yourself (see the ideas in the study guide)_ |
| Commit / file reference | _commit hash(es)_ – files in section 1 |

## 8. AI use acknowledgement

AI (Claude) was used to help draft the Member 4 components and this document, based on the team's prototype design. I reviewed, tested and can explain and change every line of my files.
