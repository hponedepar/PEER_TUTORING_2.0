# Lesson-compliance changes (C304 L01 to L13)

Rule used: React features only from the lessons (function components, JSX, props with
destructuring and default values, children, fragments, if / ternary / && rendering,
map + key, useState, setter callbacks, spread, filter / map / reduce, controlled forms,
onSubmit + preventDefault, lifting state up, derived state, one component per file).
Plain JavaScript kept to basics (if/else, functions, arrow functions, template literals,
string methods like trim / toLowerCase / includes / split, Number, Math).

## What was rewritten

| File | Not taught | Replaced with (taught) |
|---|---|---|
| components/Toast.js | `useEffect` + `setTimeout` to auto-hide | No hook. The message stays until × is clicked or the page changes (App clears it in `navigate`). |
| App.js | `?.` optional chaining, `??` nullish operator | `if` statements and a `let` variable |
| App.js | `[...].filter(Boolean)` trick for nav links | Plain array plus `if (...) pages.push(...)` |
| App.js | `window.scrollTo` (touches the DOM directly) | Removed. React code should not touch the DOM (L01). |
| App.js | `new Date().toISOString().slice(0, 10)` | `TODAY` from mockData |
| App.js | `.find()` | `.filter(...)[0]` |
| App.js | `key={toast.id}` used to restart the toast timer | Removed (no timer any more) |
| App.js (Part 1 handlers) | `setUsers([...users, x])` | Setter callback `setUsers((prev) => [...prev, x])` (L09 best practice) |
| pages/RegisterPage.js | One big `form` object in state, `[field]: value` computed keys | One `useState` per input (L09: keep state simple and separated, like L11's `description` / `quantity`) |
| pages/RegisterPage.js | Regular expressions (`/^\d{8}$/.test`, `.replace(/\D/g, "")`) | Small helper functions using `split` / `filter` / `includes` / `endsWith` |
| pages/RegisterPage.js | `new Set(codes).size` | `codes.filter((code, i) => codes.indexOf(code) !== i)` |
| pages/RegisterPage.js | `.some()`, `Object.keys(errors).length` | `.filter(...).length > 0`, and a list of field names counted with `filter` |
| pages/BrowsePage.js | `.some()`, `.find()`, `localeCompare` | `.filter(...).length > 0`, `.filter(...)[0]`, `a.name < b.name` |
| pages/ProfilePage.js | Nested ternary inside JSX, `return setError(...)` shortcut | `if / else` outside JSX, then a normal `return;` |
| pages/ProfilePage.js | `"★".repeat(n)` | `[1,2,3,4,5].map(...)` |
| pages/LoginPage.js | `return setError(...)` shortcut, `.find()` | Normal `if` blocks, `.filter(...)[0]` |
| components/Stars.js | `"★".repeat(n)` | `[1,2,3,4,5].map(...)` |
| components/StaffTutorsTab.js | `autoFocus` (moves the cursor through the DOM) | Removed |
| data/seedData.js | `.find()` | `.filter(...)[0]` |

Comments explaining each section were added to every file above, plus index.js,
Header.js, Avatar.js, EmptyState.js, Footer.js, StatusBadge.js and HomePage.js.

## Not changed (teammates' files)

These belong to other members, so they were left as they are. They still use a few
JavaScript methods that the lessons do not show:

- components/CaDateManager.js: `.some()`, `Object.keys()`, `.sort()`
- components/ModuleManager.js: `.some()`, `.every()`
- components/SlotForm.js: `Object.keys()`
- pages/TutorDashboardPage.js: `.sort()`
- data/helpers.js: `.find()`, `padStart()`
- App.js "Member 4" handlers: use `setX([...x, item])` without the setter callback (works fine)

None of them use extra hooks or libraries.

## Delete before pushing

- src/pages/StaffPanelPage.js (old Part 1 Staff Panel, replaced by AdminPage, not imported anywhere)
- src/pages/StyleGuidePage.js (removed earlier, not imported anywhere)

## Checks run

- `npm run build`: compiled with no errors
- ESLint (react-app rules): no warnings
- A click-through test: register validation, tutor sign-up, edit bio, log out,
  wrong and right login, staff reject/approve, Find a Tutor search, filter and sort,
  open profile. All passed.
