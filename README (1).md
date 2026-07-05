# 📝 To-Do List — Mini Project

A simple, interactive to-do list built with vanilla HTML, CSS, and JavaScript.

## 📂 File Structure

```
todo-app/
├── index.html   → page structure
├── style.css    → all styling
└── script.js    → app logic (this is what I wrote)
```

## 🚀 How to Run

1. Keep all three files in the same folder.
2. Open `index.html` in any web browser (double-click it, or use a tool like VS Code's "Live Server" extension).
3. No installation, build step, or server required — it's plain JS.

## ✅ Features

### Core
- **Add a task** — type in the input and click **Add** (or press Enter). The input clears automatically. Adding an empty task shows a "Please type a task first" message instead.
- **Mark done / undone** — click **Done** on any task to toggle a strikethrough style; click again to undo it.
- **Delete a task** — click **Delete** to permanently remove it from the list.
- **Live counter** — the "tasks remaining" count at the top updates automatically after every add, delete, done/undo action.
- **Array-based storage** — all tasks live in a single JavaScript array of objects (`{ text, done }`); the page is always re-rendered from this array, so the array is the single source of truth.

### Bonus
- **Clear All** — wipes every task and resets the array to empty.
- **Duplicate prevention** — trying to add a task that already exists (case-insensitive) shows a "This task already exists!" message instead of adding it.
- **All-done celebration** — once every task is marked done, a "🎉 All tasks done!" message appears.
- **Color picker** — clicking any circle at the bottom changes the page background color.

## 🧠 Key Concepts Used

| Feature              | JS Concept                          |
|----------------------|--------------------------------------|
| Storing tasks        | Array of objects                     |
| Adding tasks         | `push()`                             |
| Empty input check    | Conditionals / truthy-falsy          |
| Rendering tasks      | DOM creation + `textContent`         |
| Mark done/undone     | `classList.toggle()` / `add`/`remove`|
| Delete a task        | `splice()` + re-render               |
| Counter update       | `filter()`                           |
| Prevent duplicates   | `.some()` (equivalent to `includes()`)|
| Buttons per task     | `addEventListener` per element       |
| Selecting elements   | `getElementById` / `querySelectorAll`|
| Color picker         | `dataset`, `classList`, `forEach`    |

## 📸 Screenshot

![To-Do App screenshot](screenshot .png)

## 📌 Notes

- All logic lives in `script.js` only — no HTML or CSS was written inside the JS file, and `index.html`/`style.css` were left untouched.
- The script is linked with `defer` so it runs after the DOM has fully loaded.
