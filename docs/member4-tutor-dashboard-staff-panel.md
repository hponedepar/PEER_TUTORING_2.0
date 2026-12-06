# Member 4 – Tutor dashboard & staff panel

_Name / Student ID: fill in_

Copy the parts you need into the team README (feature list, component tree, mock data, API endpoints, contribution evidence).

## 1. Contribution summary

I built the **tools for the people who run tutoring**: peer tutors and RP staff. They can create, read, update and delete free times, CA dates and modules, and move student sessions through Accepted, Completed or No-show.

| Type | Files |
| --- | --- |
| Pages | `src/pages/TutorDashboardPage.js`, `src/pages/AdminPage.js` |
| Components | `src/components/SlotForm.js`, `CaDateManager.js`, `ModuleManager.js`, `Tabs.js`, `TutorSessionCard.js` |
| App.js handlers | `changeSession`, `handleAcceptSession`, `handleCompleteSession`, `handleNoShow`, `handleAddSlot`, `handleEditSlot`, `handleDeleteSlot`, `handleAddModule`, `handleEditModule`, `handleDeleteModule`, `handleAddAssessment`, `handleEditAssessment`, `handleDeleteAssessment` |
| Data | `modules`, `assessments`, `slots` in `src/data/sampleData.js` (plus a few test sessions) |
| Styles | "Add / edit forms and item lists" and "Connected info" sections at the end of `src/index.css` |

## 2. Features

| Feature | What the user can do |
| --- | --- |
| Tutor dashboard | See who is logged in (uses Member 1's login, e.g. tutor **24011111** Marcus Ong). Switch between **My free times / Student's request / Confirmed sessions**; each tab shows how many items it has. |
| Session cards | Each card shows the topic, a status badge, the **date and time**, the **student's name**, the **tutor's name**, the **module code and name**, and the student's note (if any). |
| Session actions | **✅ Accept** a request (it moves to Confirmed). Then **✅ Done** or **Student didn't come**; the session leaves the Confirmed list and its time leaves My free times. |
| Free times (CRUD) | **Add** a free time (required fields, not in the past, end after start). **Edit** any time (the form fills in, button becomes "💾 Save changes", **Cancel** to stop). **Remove** a time; if a student booked it, their session is marked **Cancelled**. Booked times show who booked them and for what. |
| CA dates (CRUD) | **Add**, **edit** and **remove** CA dates. A module, title and date are required; the same title can't be used twice for one module (editing a CA date doesn't count as a duplicate of itself). |
| Modules (CRUD) | **Add** a module (4-character code, e.g. `C304`, unique, plus a name). **Edit** the name; the code box is locked because CA dates use the code. **Remove** a module. |

## 3. How my code meets the CA1 technical requirements

| Requirement | Where |
| --- | --- |
| Components with clear jobs | Each form + list is its own component (`SlotForm`, `CaDateManager`, `ModuleManager`); pages only arrange them. `Tabs` is reused by both pages. |
| Props | `AdminPage` → `ModuleManager` gets `modules`, `onAddModule`, `onEditModule`, `onDeleteModule`. `Tabs` gets `tabs`, `active`, `onChange`. The dashboard passes the action buttons to `TutorSessionCard` as `children`. |
| State (`useState`) | `activeTab` in each page. Each form has one state per input, plus `error` and `editingId` / `editingCode`. `users`, `tutorProfiles`, `modules`, `assessments`, `slots` and `sessions` are **lifted up** into `App.js`. |
| Form with validation + feedback | `SlotForm`, `CaDateManager`, `ModuleManager`: controlled inputs, `event.preventDefault()`, an if / else-if chain of checks, and an error message under the form. The form clears after a successful add or save. |
| List from an array of objects | Slots, sessions, CA dates and modules all use `.map()` with a unique `key`. |
| Create / Update / Delete without changing state directly | Create: `[...slots, slot]` with a `Date.now()` id. Update: `.map()` with spread replaces the one item with the matching id. Delete: `.filter()` keeps every item except that id. |
| Joining related data | The dashboard's `getUserName`, `getModuleName` and `getSlot` use `filter(...)[0]` to look up a record by id, and `.map()` with spread adds the student name, module name and date/time to each session and slot. |
| Conditional rendering | Tab content (ternary), "Nothing here yet." (`&&`), the Accept vs Done/No-show buttons (if/else), Free/Booked labels, the "Save changes" vs "Add" button text, the Cancel button and error message only when needed, notes only when written. |
| Ready for CA2 | Every Member 4 handler in `App.js` has the API endpoint it will call written above it. |

## 4. Component tree (my pages)

```
App  (state: users, tutorProfiles, modules, assessments, slots, sessions + Member 4 handlers)
├── TutorDashboardPage   (activeTab)
│   ├── Tabs
│   ├── SlotForm         (date, startTime, endTime, error, editingId)   form + list of my free times
│   └── TutorSessionCard ×n                                             (children = action buttons)
└── AdminPage            (activeTab)
    ├── Tabs
    ├── CaDateManager    (moduleCode, title, date, error, editingId)    form + list of CA dates
    └── ModuleManager    (code, name, error, editingCode)               form + list of modules
```

## 5. Data entities (my part)

| Entity | Fields |
| --- | --- |
| Module | `code` (PK), `name` |
| Assessment | `id`, `moduleCode` (FK → Module), `title`, `date` |
| Slot | `id`, `tutorId` (FK → TutorProfile), `date`, `startTime`, `endTime`, `isBooked` |
| Session (fields I change) | `status` (`Requested` → `Accepted` → `Completed` / `No-show`, or `Cancelled`), `cancelReason` |

Read-only for my pages: `User` (`id`, `name`) and `TutorProfile` (`id`, `userId`), used to show the student's and tutor's names.

## 6. Planned API endpoints (my part)

| Method | Path | Purpose | Body | Response |
| --- | --- | --- | --- | --- |
| PATCH | `/api/sessions/:id/status` | Accept / complete / no-show | `{ status }` | `{ session }` · `400` invalid change |
| GET | `/api/tutors/:id/slots` | Tutor's free times | – | `[slot]` |
| POST | `/api/slots` | Add a free time | `{ date, startTime, endTime }` | `201 { slot }` · `400` past date / end before start |
| PUT | `/api/slots/:id` | Edit a free time | `{ date, startTime, endTime }` | `{ slot }` · `400` |
| DELETE | `/api/slots/:id` | Remove a free time (cancels its booking) | – | `204` |
| GET | `/api/modules` | List modules | – | `[{ code, name }]` |
| POST | `/api/modules` | Add a module | `{ code, name }` | `201 { module }` · `409` exists |
| PUT | `/api/modules/:code` | Rename a module | `{ name }` | `{ module }` |
| DELETE | `/api/modules/:code` | Remove a module | – | `204` |
| GET | `/api/assessments` | CA dates | – | `[{ id, moduleCode, title, date }]` |
| POST | `/api/assessments` | Add a CA date | `{ moduleCode, title, date }` | `201 { assessment }` · `400` duplicate |
| PUT | `/api/assessments/:id` | Edit a CA date | `{ moduleCode, title, date }` | `{ assessment }` · `400` duplicate |
| DELETE | `/api/assessments/:id` | Remove a CA date | – | `204` |

## 7. Individual contribution evidence

| Item | Detail |
| --- | --- |
| Contribution summary | See section 1. |
| Code explanation video (~2 min) | _link_ – topic: CRUD logic (add, list, edit and remove free times, CA dates and modules) |
| Improvement after testing | Found that removing a row while editing it left the form stuck in "Save changes" mode. Fixed with `handleDelete`, which leaves edit mode first. Also made finished sessions' times leave My free times. |
| Commit / file reference | _commit hash(es)_ – files in section 1 |

## 8. AI use acknowledgement

AI (Claude) was used to help draft the Member 4 components and this document, based on the team's prototype design. I reviewed, tested and can explain and change every line of my files.
