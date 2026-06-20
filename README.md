# 📋 KanBan Board

A simple, dark-themed Kanban board built with **HTML, CSS, and vanilla JavaScript** — created as a hands-on project to practice core JavaScript concepts like the DOM, event listeners, and the Drag and Drop API.

<!--
  📸 Add a banner/cover screenshot or GIF of the board here.
  Example:
  ![Kanban Board Preview](./screenshots/banner.png)
-->
![Kanban Image](/Images/image-3.png)

## ✨ Features

- 📋 Three-column board: **To Do**, **In Progress**, and **Completed**
- ➕ Add new tasks via a modal popup with title and description fields
- 🖱️ Drag-and-drop tasks between columns
- 🗑️ Delete tasks from any column
- 🎨 Clean dark UI with a translucent, blurred modal background

## 🖼️ Screenshots
![Modal](/Images/image-4.png)
![Drag and Drop](/Images/image.png)
<!--
  Add 2-4 screenshots/GIFs below showing different states of the app.
  Suggested shots: full board view, the "Add Task" modal open, and a task mid-drag.
  Example:

  | Board View | Add Task Modal |
  |:---:|:---:|
  | ![Board](./screenshots/board.png) | ![Modal](./screenshots/modal.png) |
-->

## 🛠️ Tech Stack

- HTML5
- CSS3 (custom properties / CSS variables for theming)
- JavaScript (ES6+) — no frameworks or libraries

## 🚀 Why I Built This

This project was built primarily to learn and practice JavaScript fundamentals — DOM manipulation, event handling, and the native Drag and Drop API — using a UI that was already designed in HTML/CSS, so the focus could stay on the logic rather than styling.

## 📦 Getting Started

1. Clone the repo
   ```bash
   git clone https://github.com/shivprasad31/KanBan-Board.git
   ```
2. Open `index.html` in your browser — no build steps or dependencies required.

## 📁 Project Structure

```
├── index.html      # Markup for the board, columns, and modal
├── styles.css      # Dark theme styling and layout
├── script.js       # Task creation, drag-and-drop, and modal logic
└── LICENSE         # MIT License
```

## 🔭 Future Improvements

- Persist tasks using `localStorage`
- Edit existing tasks
- Update column counts dynamically
- Task due dates / priority labels

## 📄 License

This project is licensed under the [MIT License](./LICENSE).