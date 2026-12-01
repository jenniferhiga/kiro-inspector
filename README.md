<p align="center">
  <img width="528.5" height="297.5" alt="Screenshot 2026-05-01 at 2 33 07 PM" src="https://github.com/user-attachments/assets/b4a4c30c-eb84-4f0e-b219-73968afebf25" />
</p>

# Kiro Inspector

Select any UI element in your prototype, see its source file and line, describe a change, and copy a structured prompt for Kiro IDE.

The tool will appear as a small bubble on the bottom right corner:
<img width="1920" height="1200" alt="Screenshot 2026-05-08 at 11 18 52 AM" src="https://github.com/user-attachments/assets/3e516463-d4bf-4c3c-beaa-6e6aac2c11fe" />

And once you select it, you can write your change request, copy prompt, and paste it into your Kiro CLI
<img width="1911" height="1132" alt="Screenshot 2026-05-08 at 11 21 03 AM" src="https://github.com/user-attachments/assets/db5d9efa-e0a0-4cb0-b24a-d95965c9bdc9" />

With that change, you can see it turned the background purple:
<img width="1920" height="1200" alt="Screenshot 2026-05-08 at 11 23 23 AM" src="https://github.com/user-attachments/assets/2c0219ec-37e4-4101-8656-b498564d93f4" />

## Installation

```bash
npm install kiro-inspector
```

## Updating

```bash
npm install kiro-inspector@latest
```

Then restart your dev server:

```bash
# Stop the running server with Ctrl+C, then:
npm run dev
```

No code changes required — the update is fully backwards compatible.

## Setup

> **Note:** Kiro Inspector's source tracking runs as a Babel plugin, so your Vite setup needs to be on `@vitejs/plugin-react` **v4 or v5**. `@vitejs/plugin-react@6` switched its JSX transform to OXC and silently ignores `babel.plugins`, which leaves `data-source` attributes uninjected and breaks "Open in Kiro". A rewrite to work with v6 is tracked for a future release. If you're on v6, pin: `npm install @vitejs/plugin-react@^5`.

### 1. Add the Babel plugin to your Vite config

```ts
// vite.config.ts
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: ['kiro-inspector/babel-plugin'],
      },
    }),
  ],
})
```

### 2. Add to your root component

```tsx
// App.tsx
import { KiroInspector } from 'kiro-inspector'

function App() {
  return (
    <>
      {/* your app */}
      <KiroInspector />
    </>
  )
}
```

### 3. Choose your editor (optional)

```tsx
<KiroInspector editor="kiro" />    // default
<KiroInspector editor="vscode" />
<KiroInspector editor="cursor" />
<KiroInspector editor="webstorm" />
```

### 4. Choose a prompt detail level (optional)

The copy-prompt button has three detail levels. The default is `compact`, which strips the rendered HTML blob in favor of just the identifying signals (file, tag, text, classes, DOM path). For most changes, this is enough for Kiro to find and edit the element, at a fraction of the tokens.

```tsx
<KiroInspector promptMode="minimal" />   // file:line + tag + change
<KiroInspector promptMode="compact" />   // + classes, text, DOM path (default)
<KiroInspector promptMode="verbose" />   // + rendered HTML snippet
```

You can also switch modes per-request from the panel using the Min / Std / Full toggle.

---

## What the copied prompt looks like

For a feel of the three modes, here's what you get for the `+ Record` button in the demo app (at `demo/App.tsx:83`) with the change "Make this button green instead of orange."

<details>
<summary><strong>Min</strong> — one-line directive, ~100 chars</summary>

```
Edit `demo/App.tsx:83` — the `<button>` element ("+ Record").

Change: Make this button green instead of orange.
```

</details>

<details open>
<summary><strong>Std (default)</strong> — adds classes, text, DOM path, constraints, ~300 chars</summary>

```
Edit the UI element at `demo/App.tsx:83`.

Target: `<button>` with text "+ Record"
Context: div > header > div > button

Change: Make this button green instead of orange.

Constraints: preserve existing props, handlers, and surrounding structure. Modify only what the change requires.
```

</details>

<details>
<summary><strong>Full</strong> — adds the rendered HTML snippet, ~660 chars</summary>

````
Edit the UI element at `demo/App.tsx:83`.

Target: `<button>` with text "+ Record"
Context: div > header > div > button

Current rendered HTML:
```html
<button style="background: rgb(252, 76, 2); border-width: medium; border-style: none; color: rgb(255, 255, 255); padding: 8px 16px; border-radius: 4px; cursor: pointer; font-weight: 600; font-size: 14px;">+ Record</button>
```

Change: Make this button green instead of orange.

Constraints: preserve existing props, handlers, and surrounding structure. Modify only what the change requires.
````

</details>

**When to use each:**

- **Min** — fastest and cheapest; good when the change is obvious from the element name (color, label, spacing) and Kiro doesn't need to understand the surrounding context.
- **Std** — the default sweet spot. Kiro gets enough identifying signal (tag, text, classes, position in the tree) to find the exact JSX without needing the rendered HTML.
- **Full** — reach for this when the change depends on children or dynamic markup (e.g. "make the active tab stand out" or "rearrange the items inside this card"), since the HTML snippet shows exactly what Kiro is working with.

---

## Peer Dependencies

- `react` (>=18)
- `react-dom` (>=18)

**No other dependencies required!** The component uses inline styles and inline SVG icons, so it works with any CSS framework (or none at all).

---

## Features

- **Works above modals** — Uses a React portal with max z-index to render above any modal, dialog, or overlay (including Radix UI, Headless UI, etc.)
- **Zero styling dependencies** — No Tailwind, no CSS files, no icon libraries. Just works.
- **Keyboard shortcuts** — Press `Ctrl+I` to activate the inspector and bring back the bubble; press `Escape` to hide the panel and bubble

  <details>
  <summary>How keyboard shortcuts work</summary>

  The inspector uses progressive dismissal — each press of `Escape` backs out one layer:

  1. `Ctrl+I` → brings the bubble back onto screen
  2. Click the bubble → activates the inspector (select mode)
  3. `Escape` → closes the inspector panel (bubble stays)
  4. `Escape` again → hides the bubble entirely

  To start over at any point, press `Ctrl+I`.
  </details>
- **Draggable panel** — Drag the inspector panel anywhere on screen
- **Production safe** — Automatically disabled in production builds

---

## Demo

To try the inspector locally:

```bash
git clone https://github.com/jenniferhiga/kiro-inspector.git
cd kiro-inspector
npm install
npm run demo
```

---

## Manual Installation (without npm)

### 1. Copy files into your project

```
babel-plugin-source-attr.cjs  →  <your-project-root>/babel-plugin-source-attr.cjs
src/components/kiro-inspector/ →  <your-project>/src/components/kiro-inspector/
```

### 2. Add the Babel plugin to your Vite config

```ts
// vite.config.ts
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: ['./babel-plugin-source-attr.cjs'],
      },
    }),
  ],
})
```

### 3. Add to your root component

```tsx
// App.tsx
import KiroInspector from './components/kiro-inspector/KiroInspector'

function App() {
  return (
    <>
      {/* your app */}
      <KiroInspector />
    </>
  )
}
```

---

## How Kiro Inspector Works

Think of it like "Inspect Element" in Chrome DevTools, but instead of showing you CSS properties, it shows you exactly where that piece of UI lives in your code — and lets you tell Kiro what to change about it.

**Step 1: Invisible bookmarks (build time)**

When the dev server starts, a small plugin automatically adds an invisible bookmark to every UI element — like a sticky note that says "this button came from file X, line 42." These bookmarks only exist in the browser's memory. Your actual code files are never touched.

**Step 2: Click to find (runtime)**

When you click an element in the inspector, it reads that invisible bookmark to instantly know which file and line created it. No searching, no guessing.

**Step 3: Act on it**

From there you can:
- **Open in Kiro IDE** — jumps straight to that exact line in your editor
- **Copy a prompt** — generates a structured change request (with the file, line, and your description) that you paste into Kiro chat, and it knows exactly what to edit

**What it doesn't do:**
- Doesn't modify your source code
- Doesn't slow down the app
- Doesn't affect production builds

It's essentially a bridge between "I see something on screen I want to change" and "here's the exact code responsible for it."

---

## Technical Details & FAQ

### Source Location Tracking

Kiro Inspector uses a two-stage approach to map rendered DOM elements back to their source code:

**Stage 1: Build-time injection (Babel plugin)**

The `babel-plugin-source-attr.cjs` file is a Babel visitor plugin that runs during Vite's JSX transform step. For every `JSXOpeningElement` it encounters, it:

1. Reads the current filename from Babel's `state.filename`
2. Reads the line number from the AST node's `loc.start.line`
3. Strips the path to be relative from `src/` (e.g. `src/pages/home.tsx`)
4. Injects a `data-source="src/pages/home.tsx:42"` attribute onto the element

This means every JSX element in your compiled output carries its original source location. The plugin skips `node_modules` so only your project code is tagged.

**Stage 2: Runtime DOM walking**

When you click an element in the inspector, it walks up the DOM tree from the clicked element looking for the nearest `data-source` attribute. This is necessary because:

- Not every rendered DOM node maps 1:1 to a JSX element (text nodes, fragments, etc.)
- The clicked element might be a child of the component you actually care about
- Walking up ensures you always find the nearest meaningful source location

The attribute value is parsed into a file path and line number, which are then used for the "Open in Editor" and "Copy prompt" features.

### Why not React DevTools / `_debugSource`?

React's built-in `_debugSource` fiber property is the standard way to track JSX source locations. However:

- React 19 with the automatic JSX runtime doesn't reliably populate it in all Vite configurations
- It requires walking the React fiber tree at runtime, which is fragile across React versions
- The Babel plugin approach is simpler, more reliable, and framework-agnostic (works with any JSX)

### Opening Files in Your Editor

The "Open in Editor" button constructs a URI using the editor's protocol handler:

| Editor | Protocol | URI Format |
|--------|----------|------------|
| Kiro | `kiro://` | `kiro://file/<path>:<line>:<col>` |
| VS Code | `vscode://` | `vscode://file/<path>:<line>:<col>` |
| Cursor | `cursor://` | `cursor://file/<path>:<line>:<col>` |
| WebStorm | `webstorm://` | `webstorm://open?file=<path>&line=<line>` |

---

## FAQ

### Do I need the IDE open already?

**Yes.** The protocol handler is registered by the IDE when it's running. If the IDE isn't open, your OS won't know how to handle the URI.

### Do I need the project folder open in the IDE?

**No, but it helps.** The protocol handler opens the file by absolute path, so the IDE will open the file regardless. However, if the project folder is already open, the file opens in that workspace window with full context.

### Does the Babel plugin modify my source files?

**No.** The plugin runs entirely in Vite's in-memory transform pipeline. Your `.tsx` files on disk are never touched. The `data-source` attributes only exist in the compiled JavaScript that Vite serves to the browser.

### Does the Babel plugin affect production builds?

The `data-source` attributes will be present in production HTML. If you want to strip them:

```ts
// vite.config.ts
export default defineConfig(({ mode }) => ({
  plugins: [
    react({
      babel: {
        plugins: mode === 'development' ? ['kiro-inspector/babel-plugin'] : [],
      },
    }),
  ],
}))
```

The `<KiroInspector>` component automatically returns `null` in production, so you don't need to conditionally render it.

### Does this work with Next.js / Remix / other frameworks?

It works with any framework that uses `@vitejs/plugin-react` with Babel. For non-Vite setups (like Next.js with SWC), you'd need to port the Babel plugin to an SWC plugin.

### What about performance?

The Babel plugin adds a small string attribute to each JSX element — negligible in practice. The runtime DOM walking on click is O(depth) where depth is typically 5-15 nodes, so it's instant.

### Can I customize the prompt format?

Yes — the prompt is generated in the `copyToClipboard` function. Fork the repo or copy the component locally to customize.

---

## Changelog

### 1.2.2
- **Copy works without a change description.** The copy button is no longer gated on filling in "What to change" — if you leave it blank, the clipboard gets a context-only prompt (file, element, classes, DOM path, and in Full mode the rendered HTML). Use it when you want to paste the element into Kiro chat and describe the change there in natural conversation. The button label swaps to "Copy element context" when the description is empty so you know what you're getting.
- Includes all 1.2.1 fixes (see below). 1.2.1 was tagged but never published to npm; 1.2.2 is the first release carrying those fixes.

### 1.2.1
- **Fix "Open in editor"** — the editor protocol URL now uses an absolute path, so Kiro/VS Code/Cursor/WebStorm can actually find the file. Previously the relative `data-source` path was handed to the protocol handler, which treats it as an absolute path from the filesystem root and fails with "The path '/src/...' does not exist on this computer." The Babel plugin now injects a second `data-source-abs` attribute with the absolute path for the URL; the copied prompt keeps using the short relative path.
- **Declare `@babel/types` as a dependency** — previously the Babel plugin `require`'d it at build time but the package never declared it. On consumer projects without a transitive copy (common after `@vitejs/plugin-react` v6, which dropped its bundled Babel), the plugin silently loaded nothing and the whole inspector stopped working.
- **Document `@vitejs/plugin-react` version constraint.** Kiro Inspector requires v4 or v5. v6 removed Babel, which silently disables the plugin. OXC-based support is planned.

### 1.2.0
- **Rewritten prompt template** for better results from Kiro — directive-first ("Edit `src/pages/home.tsx:42`...") instead of a passive report, with an explicit constraint line so Kiro preserves surrounding code.
- **Prompt detail modes** — new `promptMode` prop with three levels:
  - `minimal`: file:line + element tag + change (~95 chars)
  - `compact` (default): adds classes, visible text, DOM path; drops the rendered HTML blob (~65% smaller than before)
  - `verbose`: full rendered HTML snippet, for cases where children or computed markup matter
- **In-panel Min / Std / Full toggle** to switch detail per request.
- **Smarter no-source fallback** — when `data-source` is missing (library elements, SVGs, etc.), the prompt now includes a grep hint and identifying signals instead of `unknown`.
- **Copy disabled when description is empty** — no more accidental `<!-- Describe what you want changed -->` placeholders in your clipboard.

### 1.1.2
- Draggable bubble — drag the inspector button anywhere on screen
- `Ctrl+I` to activate the inspector and bring back the bubble
- `Escape` to hide the panel and bubble
- Change keyboard shortcut from `⌘+Shift+I` to `Ctrl+I`

### 1.1.1
- Use React portal to ensure inspector renders above all modals (Radix UI, Headless UI, etc.)
- Add `react-dom` to peer dependencies

### 1.1.0
- Remove Tailwind CSS dependency — uses inline styles
- Remove lucide-react dependency — uses inline SVG icons
- Bump z-index to max (2147483647) for modal compatibility
- Add demo app (`npm run demo`)

### 1.0.1
- Fix keyboard shortcut to ⌘+Shift+I

### 1.0.0
- Initial release
