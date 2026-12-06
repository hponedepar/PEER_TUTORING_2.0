# Member 4 – Tutor Dashboard & Staff Panel

**Hpone Depar / 25037384**

These are my detailed notes for my part. A shorter version is in Part 4 of the team [README](../README.md).

## 1. Contribution summary

My part is for the people who **run** the tutoring instead of the students: peer tutors and RP staff. Tutors can add, edit and remove their free times, and move students' sessions to Accepted, Completed or No-show. Staff can add, edit and remove CA dates and modules.

I think my part is important because students can't book anything until a tutor adds a free time first. So the booking, calendar and home page all depend on the data from my pages.

| Type | Files I made |
| --- | --- |
| Pages | `src/pages/TutorDashboardPage.js`, `src/pages/AdminPage.js` |
| Components | `src/components/SlotForm.js`, `CaDateManager.js`, `ModuleManager.js`, `Tabs.js`, `TutorSessionCard.js` |
| App.js handlers | `changeSession`, `handleAcceptSession`, `handleCompleteSession`, `handleNoShow`, `handleAddSlot`, `handleEditSlot`, `handleDeleteSlot`, `handleAddModule`, `handleEditModule`, `handleDeleteModule`, `handleAddAssessment`, `handleEditAssessment`, `handleDeleteAssessment` |
| Data | the Module, Assessment and Slot tables in `src/data/mockData.js` (plus a few test sessions so the dashboard has something to show) |
| Styles | the "Add / edit forms and item lists" and "Connected info" sections at the end of `src/index.css` |

I'm also the repo owner, so I merged everyone's branches into `main` and fixed the problems that came up when we put all the parts together.

## 2. Features

| Feature | What the user can do |
| --- | --- |
| Tutor dashboard | It shows who is logged in (using Member 1's login, e.g. tutor **24011111** Marcus Ong). There are three tabs, **My free times / Student's request / Confirmed sessions**, and each one shows how many items it has. |
| Session cards | Each card shows the topic, a status badge, the **date and time**, the **student's name**, the **tutor's name**, the **module code and name**, and the student's note if they wrote one. This way the tutor knows exactly who they are meeting. |
| Session actions | The tutor clicks **✅ Accept** on a request and it moves to Confirmed. After the session they click **✅ Done** or **Student didn't come**, and the session leaves the Confirmed list. Its time also leaves My free times. |
| Free times (CRUD) | **Add** a free time (all boxes needed, no past dates, end time after start time). **Edit** any time: the form fills in, the button changes to "💾 Save changes", and **Cancel** stops editing. **Remove** a time: if a student booked it, I change their session to **Cancelled** so they aren't left with a session that has no time. Booked times show who booked them and for what. |
| CA dates (CRUD) | **Add**, **edit** and **remove** CA dates. A module, title and date are required, and the same title can't be used twice for one module (editing a CA date doesn't count as a duplicate of itself). The dates I add show up on Member 3's Calendar and on the Home page. |
| Modules (CRUD) | **Add** a module (a unique 4-character code like `C304`, plus a name). **Edit** the name: I locked the code box while editing, because CA dates use the code. **Remove** a module. |

## 3. How my code meets the CA1 technical requirements

I tried to only use what we learned in Lessons 1–14.

| Requirement | Where I used it |
| --- | --- |
| Components with clear jobs | I split each form and list into its own component (`SlotForm`, `CaDateManager`, `ModuleManager`), so my pages just put them together. I reused `Tabs` on both pages. |
| Props | `AdminPage` → `ModuleManager` gets `modules`, `onAddModule`, `onEditModule`, `onDeleteModule`. `Tabs` gets `tabs`, `active`, `onChange`. On the dashboard I pass the action buttons into `TutorSessionCard` as `children`. |
| State (`useState`) | `activeTab` in each page. Each form has one state per input, plus `error` and `editingId` / `editingCode`. I lifted `users`, `modules`, `assessments`, `slots` and `sessions` up into `App.js`, because other members' pages need them too. |
| Form with validation + feedback | `SlotForm`, `CaDateManager`, `ModuleManager`: controlled inputs, `event.preventDefault()`, an if / else-if chain of checks, and an error message under the form. The form clears after a successful add or save. |
| List from an array of objects | Slots, sessions, CA dates and modules all use `.map()` with a unique `key`. |
| Create / Update / Delete without changing state directly | Create: `[...slots, slot]` with a `Date.now()` id. Update: `.map()` with spread replaces only the item with the matching id. Delete: `.filter()` keeps every item except that id. Every change makes a new array. |
| Joining related data | On the dashboard, `getUserName`, `getModuleName` and `getSlot` use `filter(...)[0]` to find a record by its id. Then `.map()` with spread adds the student name, module name and date/time to each session and slot. |
| Conditional rendering | Tab content (ternary), "Nothing here yet." (`&&`), Accept vs Done/No-show buttons (if/else), Free/Booked labels, "Save changes" vs "Add" button text, and the Cancel button, error message and notes only when needed. |
| Ready for CA2 | Above every Member 4 handler in `App.js`, I wrote the API endpoint it will call, so it will be easier to connect the backend in CA2. |

## 4. Component tree (my pages)

```
App  (state: users, modules, assessments, slots, sessions + Member 4 handlers)
├── TutorDashboardPage   (activeTab)
│   ├── Tabs
│   ├── SlotForm         (date, startTime, endTime, error, editingId)   form + list of my free times
│   └── TutorSessionCard ×n                                             (children = action buttons)
└── AdminPage            (activeTab)
    ├── Tabs
    ├── StaffTutorsTab   (Member 1)
    ├── CaDateManager    (moduleCode, title, date, error, editingId)    form + list of CA dates
    └── ModuleManager    (code, name, error, editingCode)               form + list of modules
```

## 5. Data entities (my part)

| Entity | Fields |
| --- | --- |
| Module | `code` (PK), `name` |
| Assessment | `id`, `moduleCode` (FK → Module), `title`, `date` |
| Slot | `id`, `tutorId` (FK → User, the tutor), `date`, `startTime`, `endTime`, `isBooked` |
| Session (fields I change) | `status` (`Requested` → `Accepted` → `Completed` / `No-show`, or `Cancelled`), `cancelReason` |

My pages only read `User` (`id`, `name`, `status`, `rejectReason`), to show the student's and tutor's names and the tutor's approval status.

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

**Contribution summary:** see section 1.

**Code explanation video (~3 min):** [Watch my video](https://myrp-my.sharepoint.com/:v:/g/personal/25037384_myrp_edu_sg/IQCA_6EL_BOMSYgZXNLH_FySAQTCEZxyPNyuqpwsOu2d4WY?e=QLd5FN). I explain **`SlotForm`** and how it covers all four CRUD actions for a tutor's free times, and how the data is lifted up to `App.js` and changed with spread, `map` and `filter`.

**Improvements after testing:**
1. While testing, I found that if I removed a time I was editing, the form stayed stuck in "Save changes" mode for a time that didn't exist anymore. I fixed it in `handleDelete`, so it resets the form first.
2. Finished sessions (Done or No-show) still showed their time under My free times, which was confusing for the tutor. I filtered them out so only times that still matter are shown.
3. After merging everyone's parts, I noticed a review written in My Sessions didn't change the tutor's stars on Find a Tutor, because the reviews were saved in two different places. I connected them in `handleAddReview`.

**Commit / file reference:**

| Feature | Commit | Files |
| --- | --- | --- |
| Reusable tabs | [f814052](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/f814052) | `Tabs.js` |
| Staff Panel with CA dates and Modules | [0fcc2e7](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/0fcc2e7) | `AdminPage.js`, `CaDateManager.js`, `ModuleManager.js` |
| Tutor Dashboard, free times and session actions | [1e9eed0](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/1e9eed0) | `TutorDashboardPage.js`, `SlotForm.js`, `TutorSessionCard.js` |
| Simplified to lesson-level code | [54d65d4](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/54d65d4) | all my files |
| Clean-up (`e` → `event`, removed leftover files) | [cb85477](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/cb85477) | all my files |
| Edit for slots, CA dates and modules; more info on session cards | [8cfb7a5](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/8cfb7a5) | `SlotForm.js`, `CaDateManager.js`, `ModuleManager.js`, `TutorSessionCard.js`, `TutorDashboardPage.js` |
| Merge fixes, reviews connected, team README | [e36b858](https://github.com/hponedepar/PEER_TUTORING_2.0/commit/e36b858) | `App.js`, `mockData.js`, `index.css`, `README.md` |

## 8. AI use acknowledgement

I used Claude to help draft my components and documentation from our team's prototype design, and to help merge everyone's branches and find bugs. I reviewed and tested my code, and I can explain and change every part of it.
