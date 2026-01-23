# Productivity Boost 2026

A React + TypeScript single-page application to help users manage tasks, set goals, and track progress efficiently — optimized for daily, repeated use with a clean, modern UI.

## Tech Stack
- Vite + React + TypeScript
- CSS Modules (Vite defaults) and modern responsive layout
- Vitest + React Testing Library for unit tests

## Getting Started

Prerequisites: Node.js 18+ and npm

Install dependencies and run a local build:

```
cd codebase
npm install
npm run build
npm run dev
```

## Scripts
- npm run dev — start local dev server
- npm run build — production build
- npm run preview — preview the production build
- npm test — unit tests (Vitest)

## Product Requirements (from PRD)
See business-documents/PRD.md for full details. Key points include:
- Must-have: task management with add/edit/delete, status, due date, and priority
- Must-have: goal setting with milestones
- Must-have: progress tracking with simple analytics (completed vs pending)
- Must-have: persistent storage in localStorage
- Should-have: quick filters and search
- Should-have: clean, responsive UI suitable for daily use
- Nice-to-have: keyboard shortcuts for power users
- Out of Scope: authentication, multi-user, backend APIs

## Project Structure
- business-documents/ — PRD and planning docs
- codebase/ — Vite React TypeScript app

## License
MIT
