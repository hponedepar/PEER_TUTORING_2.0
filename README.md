# PeerTutor RP: starter template (v2.0)

This is the starting point for the team. It holds the React setup and the **comic-book design system**, with no features yet. Build your pages on top of it.

## Run it

```bash
npm install
npm start
```

It opens at http://localhost:3000. Open the **Style Guide** tab to see every button, badge, form field and card you can reuse.

## What's inside

```
public/index.html          loads the fonts (Bricolage Grotesque + Bangers)
src/index.css              the whole design system: colours, buttons, cards, forms...
src/App.js                 page switching + shared state + showToast()
src/components/
  Header.js                ticker, logo and nav (driven by the `pages` list in App.js)
  Footer.js
  Toast.js                 pop-up message
  StatusBadge.js           Requested / Accepted / Completed / Cancelled pill
  Avatar.js                initials circle
  EmptyState.js            "nothing here yet" box
src/pages/
  HomePage.js              example hero, stats and steps
  StyleGuidePage.js        reference for all styles (copy markup from here)
```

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
