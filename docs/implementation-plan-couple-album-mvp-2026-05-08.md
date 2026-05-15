# 情侣纪念画册 MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a static single-page prototype that turns 6-18 uploaded couple photos into a 12-page textured editorial photo book with form-driven copy, lightweight editing, simulated payment, and browser print-to-PDF export.

**Architecture:** Keep the first version as plain `index.html`, `src/app.js`, and `src/styles.css`. Store all app state in browser memory, use `URL.createObjectURL()` for local photo previews, render the album from a deterministic 12-page page model, and use `@media print` for PDF export.

**Tech Stack:** Static HTML, CSS, vanilla JavaScript, browser File API, browser print dialog, local static server for verification.

**Important Constraint:** The workspace is not a git repository. Do not add commit steps unless git is initialized later by the user.

---

## File Responsibilities

- `D:\排版小动物\index.html`
  - Static page entry.
  - Loads `src/styles.css` and `src/app.js`.
  - Uses UTF-8 and a clean Chinese title.

- `D:\排版小动物\src\app.js`
  - Owns app state.
  - Handles image upload and local preview.
  - Stores form values.
  - Generates the 12-page album model.
  - Renders the single-page app.
  - Supports editing, photo order changes, page deletion, undo, simulated payment, and print export.

- `D:\排版小动物\src\styles.css`
  - Owns full visual system.
  - Implements black showcase background, textured off-white paper, editorial typography, page layouts, editor layout, responsive behavior, and print styles.

- `D:\排版小动物\work\smoke-test.cjs`
  - Browser smoke test script.
  - Verifies upload, generate, edit, undo, simulated payment, export button, desktop screenshot, and mobile screenshot.

- `D:\排版小动物\outputs\`
  - Stores generated verification screenshots and any exported manual PDF previews.

---

## Task 1: Normalize Project Entry and Encoding

**Purpose:** Remove existing Chinese garbling from the visible page title and make sure browser rendering starts from a reliable UTF-8 entry.

**Files:**
- Modify: `D:\排版小动物\index.html`

- [ ] **Step 1: Replace `index.html` with a clean UTF-8 entry**

Expected content:

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>排版小动物 - 情侣纪念画册</title>
    <link rel="stylesheet" href="src/styles.css" />
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="src/app.js"></script>
  </body>
</html>
```

- [ ] **Step 2: Verify title text can be read**

Run:

```powershell
Get-Content -Raw -Encoding UTF8 'D:\排版小动物\index.html'
```

Expected:

- Output includes `<title>排版小动物 - 情侣纪念画册</title>`.
- No garbled Chinese appears in `index.html`.

---

## Task 2: Define State, Constants, and Page Model

**Purpose:** Make `src/app.js` understandable before rendering UI. The app should use one plain state object and deterministic album page generation.

**Files:**
- Replace: `D:\排版小动物\src\app.js`

- [ ] **Step 1: Create core constants**

Add these concepts at the top of `src/app.js`:

```js
const PHOTO_MIN = 6;
const PHOTO_MAX = 18;
const PAGE_COUNT = 12;
const MAX_HISTORY = 30;

const defaultProject = {
  title: "我们的一本纪念画册",
  personA: "我",
  personB: "你",
  date: "2026 春天",
  place: "某个一起经过的地方",
  occasion: "周年纪念",
  mood: "安静、认真、不土味情话"
};
```

- [ ] **Step 2: Create the app state**

Use this shape:

```js
const state = {
  photos: [],
  project: { ...defaultProject },
  pages: [],
  selectedPageId: null,
  selectedPhotoId: null,
  paid: false,
  toast: "",
  history: []
};
```

- [ ] **Step 3: Define the 12 required page layouts**

Represent page layouts with stable ids:

```js
const pageBlueprints = [
  { kind: "cover", layout: "cover" },
  { kind: "preface", layout: "text" },
  { kind: "photo", layout: "single-large" },
  { kind: "photo", layout: "double-text" },
  { kind: "photo", layout: "quad-strip" },
  { kind: "section", layout: "section" },
  { kind: "photo", layout: "single-caption" },
  { kind: "photo", layout: "triple-offset" },
  { kind: "photo", layout: "wide-footer" },
  { kind: "text", layout: "text-blank" },
  { kind: "closing", layout: "closing" },
  { kind: "back", layout: "back" }
];
```

- [ ] **Step 4: Verify syntax**

Run:

```powershell
node --check 'D:\排版小动物\src\app.js'
```

Expected:

- Syntax check exits successfully.

---

## Task 3: Build Upload and Form UI

**Purpose:** Let the user upload 6-18 images and fill the text fields that drive the generated copy.

**Files:**
- Modify: `D:\排版小动物\src\app.js`
- Modify: `D:\排版小动物\src\styles.css`

- [ ] **Step 1: Render the single-page app shell**

The rendered page must contain:

- Header with product name.
- Upload section.
- Project info form.
- Generate button.
- Album preview/editor section.
- Simulated payment/export section.

Use semantic ids or data attributes:

```html
<input id="photoInput" type="file" accept="image/*" multiple />
<input data-project-field="title" />
<input data-project-field="personA" />
<input data-project-field="personB" />
<input data-project-field="date" />
<input data-project-field="place" />
<input data-project-field="occasion" />
<textarea data-project-field="mood"></textarea>
<button data-action="generate">生成初版画册</button>
```

- [ ] **Step 2: Implement local photo reading**

Implementation behavior:

- Accept only image files.
- Convert each file to an object URL.
- Store id, name, url, width, height, and orientation.
- Keep at most 18 photos.
- Show a warning toast if fewer than 6 images are selected.

Core function signature:

```js
async function handlePhotoFiles(files) {}
```

- [ ] **Step 3: Implement form binding**

Behavior:

- Every field with `data-project-field` updates `state.project`.
- Re-render only where needed, or re-render the full app if simpler.

Core function signature:

```js
function updateProjectField(field, value) {}
```

- [ ] **Step 4: Verify upload UI manually**

Run local server:

```powershell
python -m http.server 4173
```

Open:

```text
http://localhost:4173
```

Expected:

- The page opens.
- The Chinese UI is not garbled.
- Selecting several images shows photo count and previews.
- Selecting more than 18 images keeps only the first 18 and shows a message.

---

## Task 4: Generate Form-Driven Copy

**Purpose:** Produce credible placeholder copy without AI, using the form fields from the specification.

**Files:**
- Modify: `D:\排版小动物\src\app.js`

- [ ] **Step 1: Add copy generator functions**

Required functions:

```js
function generatePreface(project) {}
function generatePageCaption(project, index) {}
function generateClosing(project) {}
function generateFooterLabel(project) {}
```

The copy must:

- Use `title`, `personA`, `personB`, `date`, `place`, `occasion`, and `mood`.
- Stay short and restrained.
- Avoid high-intensity love slogans.

- [ ] **Step 2: Use these sample sentence patterns**

The generated text should feel like:

```text
这一本不是为了证明什么，只是把某一段时间保存下来。
照片之间留出距离，文字也不急着解释全部。
在 {place} 的那段时间，{personA} 和 {personB} 把一些普通画面留了下来。
```

- [ ] **Step 3: Verify text output**

Manually change the form values and click generate.

Expected:

- New album text reflects the changed names, place, date, and mood.
- No default garbled text appears.
- No page contains long blocks of emotional copy.

---

## Task 5: Generate the 12-Page Album Model

**Purpose:** Convert photos and form values into exactly 12 renderable album pages.

**Files:**
- Modify: `D:\排版小动物\src\app.js`

- [ ] **Step 1: Implement album generation**

Core function signature:

```js
function generateAlbum() {}
```

Behavior:

- If photo count is below 6, show a warning but still allow generation.
- If photo count is above 18, use the first 18.
- Always create 12 pages from `pageBlueprints`.
- Assign photos to photo pages in order.
- Reuse fewer-photo layouts gracefully if there are not enough images.
- Set `state.selectedPageId` to the cover page.
- Set `state.paid` to `false` after each new generation.

- [ ] **Step 2: Add page ids and stable page numbers**

Each page object should include:

```js
{
  id: "page-1",
  number: 1,
  kind: "photo",
  layout: "single-large",
  title: "",
  text: "",
  caption: "",
  photos: []
}
```

- [ ] **Step 3: Verify generation**

Expected:

- Clicking generate creates exactly 12 pages.
- The page list shows 12 entries.
- Cover, preface, section, closing, and back pages render even without photos.

---

## Task 6: Render Editorial Photo Book Layouts

**Purpose:** Match the user-approved reference direction: black showcase background, off-white paper, large whitespace, small running text, and editorial photo layouts.

**Files:**
- Modify: `D:\排版小动物\src\app.js`
- Replace: `D:\排版小动物\src\styles.css`

- [ ] **Step 1: Implement page rendering**

Core function signature:

```js
function renderAlbumPage(page, options = {}) {}
```

It must support these layouts:

- `cover`
- `text`
- `single-large`
- `double-text`
- `quad-strip`
- `section`
- `single-caption`
- `triple-offset`
- `wide-footer`
- `text-blank`
- `closing`
- `back`

- [ ] **Step 2: Implement visual system CSS**

Required CSS concepts:

```css
:root {
  --showcase: #20201e;
  --paper: #f6f4ee;
  --ink: #151515;
  --muted: #5f5b53;
  --line: #d8d1c4;
}
```

Required visual behavior:

- Body background uses off-white app surface.
- Album preview area uses dark showcase background.
- Page surface uses textured paper effect.
- Album pages use fixed aspect ratio close to landscape A4.
- Captions and running headers are small.
- Photos have no decorative frames or rounded-card feeling.

- [ ] **Step 3: Verify against reference**

Manual check:

- Page feels closer to an editorial photo book than a romantic template.
- There is visible whitespace.
- The black surrounding area frames the page.
- Text is small and restrained.
- No pink, heart, sticker, or scrapbook visual language appears.

---

## Task 7: Add Lightweight Editing

**Purpose:** Make the generated album useful by allowing controlled editing without building a full design tool.

**Files:**
- Modify: `D:\排版小动物\src\app.js`
- Modify: `D:\排版小动物\src\styles.css`

- [ ] **Step 1: Add page selector**

Behavior:

- Show 12 page thumbnails or a compact page list.
- Clicking a page selects it.
- The selected page appears in the main preview.

Core function signature:

```js
function selectPage(pageId) {}
```

- [ ] **Step 2: Add text inspector**

Editable fields:

- Page title.
- Page main text.
- Page caption.

Core function signature:

```js
function updateSelectedPageField(field, value) {}
```

- [ ] **Step 3: Add photo order controls**

Behavior:

- Select a photo in the uploaded photo strip.
- Move selected photo left or right.
- Regenerate album page assignments after order changes.

Core function signatures:

```js
function selectPhoto(photoId) {}
function moveSelectedPhoto(direction) {}
```

- [ ] **Step 4: Add delete page**

Behavior:

- Deleting a page removes it from the current album preview.
- Page deletion does not delete original photos.
- Cover and back pages can be protected if that keeps the UI simpler.

Core function signature:

```js
function deleteSelectedPage() {}
```

- [ ] **Step 5: Add undo**

Behavior:

- Before page edits, photo order changes, and deletion, push a snapshot to `state.history`.
- Undo restores pages, photos, selected page, and paid status.

Core function signatures:

```js
function pushHistory() {}
function undo() {}
```

- [ ] **Step 6: Verify editing**

Expected:

- Editing a caption updates the selected page.
- Moving photo order changes future generated assignments.
- Deleting a page removes it from preview.
- Undo restores the previous state.

---

## Task 8: Add Simulated Payment and Print Export

**Purpose:** Validate the business path without touching real payment.

**Files:**
- Modify: `D:\排版小动物\src\app.js`
- Modify: `D:\排版小动物\src\styles.css`

- [ ] **Step 1: Add simulated payment state**

Behavior:

- Initial generated album is preview-only.
- Clicking simulated payment sets `state.paid = true`.
- Export button becomes enabled.
- UI text clearly says this is simulated payment.

Core function:

```js
function simulatePayment() {
  state.paid = true;
  showToast("已模拟付费，高清导出已解锁");
  render();
}
```

- [ ] **Step 2: Add print export action**

Behavior:

- Export button calls `window.print()`.
- If unpaid, show a toast and do not print.

Core function:

```js
function exportPdf() {
  if (!state.paid) {
    showToast("请先完成模拟付费");
    return;
  }
  window.print();
}
```

- [ ] **Step 3: Add print CSS**

Expected print behavior:

- Hide header, upload form, editor controls, buttons, and payment UI.
- Print only album pages.
- Use one album page per printed page.
- Preserve off-white paper surface as much as browser print settings allow.

- [ ] **Step 4: Manual export check**

Run:

```powershell
python -m http.server 4173
```

Open:

```text
http://localhost:4173
```

Expected:

- Export is locked before simulated payment.
- Simulated payment unlocks export.
- Print preview shows album pages, not the editor UI.

---

## Task 9: Responsive Layout

**Purpose:** Make the prototype usable on narrow screens without horizontal overflow.

**Files:**
- Modify: `D:\排版小动物\src\styles.css`

- [ ] **Step 1: Add mobile breakpoints**

Required behavior below `760px`:

- Header wraps cleanly.
- Upload and form sections stack vertically.
- Editor page list moves above the preview.
- Inspector moves below the preview.
- Album preview scales down to viewport width.

- [ ] **Step 2: Check text containment**

Expected:

- Button text does not overflow.
- Form labels do not overlap fields.
- Album captions stay inside the page surface.

- [ ] **Step 3: Manual mobile check**

Open browser dev tools or set a narrow viewport.

Expected:

- At 390px width, there is no obvious horizontal scrollbar.
- All primary actions are still reachable.

---

## Task 10: Update Smoke Test

**Purpose:** Make verification repeatable after implementation.

**Files:**
- Modify: `D:\排版小动物\work\smoke-test.cjs`

- [ ] **Step 1: Use the local app URL**

Test target:

```js
const targetUrl = "http://localhost:4173";
```

- [ ] **Step 2: Test critical controls**

The smoke test should check:

- Page loads.
- Upload input exists.
- Project fields exist.
- Generate button exists.
- Demo or synthetic image upload path works if practical.
- Album pages render after generation.
- Edit field changes selected page text.
- Undo button exists.
- Simulated payment button exists.
- Export button becomes available after simulated payment.
- Desktop screenshot is saved to `outputs/desktop-smoke.png`.
- Mobile screenshot is saved to `outputs/mobile-smoke.png`.

- [ ] **Step 3: Run smoke test**

Start server:

```powershell
python -m http.server 4173
```

Run test in another terminal:

```powershell
node 'D:\排版小动物\work\smoke-test.cjs'
```

Expected:

- Test exits successfully.
- `outputs/desktop-smoke.png` is updated.
- `outputs/mobile-smoke.png` is updated.

---

## Task 11: Final Verification Checklist

**Purpose:** Confirm the MVP meets the approved product specification.

**Files:**
- Read: `D:\排版小动物\docs\product-spec-couple-album-mvp-2026-05-08.md`
- Verify: `D:\排版小动物\index.html`
- Verify: `D:\排版小动物\src\app.js`
- Verify: `D:\排版小动物\src\styles.css`
- Verify: `D:\排版小动物\work\smoke-test.cjs`

- [ ] **Step 1: Syntax check**

Run:

```powershell
node --check 'D:\排版小动物\src\app.js'
node --check 'D:\排版小动物\work\smoke-test.cjs'
```

Expected:

- Both syntax checks pass.

- [ ] **Step 2: Local server check**

Run:

```powershell
python -m http.server 4173
```

Open:

```text
http://localhost:4173
```

Expected:

- Homepage opens without visible Chinese garbling.
- Upload, form, generate, edit, undo, simulated payment, and export controls are visible.

- [ ] **Step 3: Manual product flow**

Expected:

- Upload 6-18 images.
- Fill form fields.
- Generate 12-page album.
- Visual style matches textured editorial photo book direction.
- Edit title, page text, and caption.
- Move photo order.
- Delete a page.
- Undo restores the previous state.
- Simulated payment unlocks export.
- Print preview hides editor UI.

- [ ] **Step 4: Mobile check**

Expected:

- At 390px viewport width, there is no obvious horizontal overflow.
- Main actions remain usable.

---

## Implementation Order Summary

1. Normalize `index.html`.
2. Replace `src/app.js` with clean state and generation logic.
3. Replace `src/styles.css` with the approved editorial photo book visual system.
4. Restore upload and form workflow.
5. Add 12-page album generation.
6. Add editing and undo.
7. Add simulated payment and print export.
8. Update smoke test.
9. Run syntax, desktop, mobile, and manual verification.

