# Redux ToDo Application

This project is a simple ToDo application built with React and Redux Toolkit.
It demonstrates how to manage global state with Redux while keeping UI components reusable and clear.

## Features

- Add a new task.
- Edit an existing task description.
- Mark tasks as done or not done.
- Filter tasks by:
  - All
  - Done
  - Not done

## Task Model

Each task includes the required attributes:

- `id`: a unique identifier for the task
- `description`: the task text
- `isDone`: boolean status (`true` if completed)

## Components

- `AddTask`: form to create a new task
- `ListTask`: shows tasks and filter buttons
- `Task`: renders one task item with edit and done toggle actions

## Redux Structure

- `src/app/store.js`: Redux store configuration
- `src/features/tasks/tasksSlice.js`: tasks reducer and actions:
  - `addTask`
  - `toggleTaskStatus`
  - `editTask`
  - `setFilter`

The app is connected to Redux in `src/main.jsx` with `Provider`.

## How to Run

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open the local URL shown in the terminal (usually `http://localhost:5173`).
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
