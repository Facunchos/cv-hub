# Copilot Instructions for cv-hub

## Project overview
cv-hub is a browser extension that lets users store small text or image snippets and drag them into web forms. Data is stored in `chrome.storage.local` under `cvHubState`.

## Architecture and entry points
- Popup UI (ES modules): `popup/popup.js` is the entry. It wires events and renders UI.
- Background service worker (ES modules): `background/index.js` handles messages and storage updates.
- Content scripts (classic scripts): `content/init.js` initializes the floating panel and drag/drop.

## Module responsibilities
- `popup/store.js`: state container, `loadState`, and message helper.
- `popup/render.js`: pure DOM rendering, no side effects.
- `popup/items.js`: item modal state, image loading, create/update/delete items.
- `popup/groups.js`: group modal state, create/update/delete groups.
- `content/*`: split by concern (state, styles, panel, render, drop, init).

## Rules for changes
- Keep modules small and focused; avoid large monolithic files.
- Use ES modules in popup/background. Content scripts use `window.cvHub` as the shared namespace.
- Preserve the storage schema: `cvHubState.groups[].items[]` with `id`, `type`, `name`, `value`, `fileName`.
- Message types must stay `cvhub:*`.
- Avoid non-ASCII characters in code and docs unless already present.
- Add short comments only when a block is not self-explanatory.

## When explaining code
- Start from the entry file and describe data flow (popup -> background -> storage -> content panel).
- Mention which module owns state and which only renders.
- Call out how drag-and-drop is handled in the content scripts.
