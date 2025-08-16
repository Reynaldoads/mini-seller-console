# Mini Seller Console

Lightweight, CRM-style application built as part of a technical challenge. It enables sales representatives to manage leads and opportunities through an intuitive interface. Built with React, TypeScript, and Tailwind CSS, following clean architecture principles, modular design, and modern front-end practices.

## Table of Contents
- [Overview](#overview)
- [Goals](#goals)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Development](#development)
  - [Build](#build);
  - [Production Preview](#production-preview)
- [Testing](#testing)
- [Scripts](#scripts)
- [Notes](#notes)

---

## Overview
Mini Seller Console allows you to:
- Load, filter, and sort leads
- Validate and edit data with instant feedback
- Convert qualified leads into opportunities
- Manage the pipeline via a side panel
- Persist local state with cross-tab synchronization
- Unit tests

## Goals
Demonstrate:
- Proficiency with React and TypeScript
- Use of Tailwind CSS for scalable, semantic styling
- Clean code and architectural discipline
- Custom hooks and state persistence
- Unit and integration testing with Vitest and Testing Library

## Features

### Lead Management
- Loading, filtering, and sorting from local data
- Inline validation (e.g., email)
- Optimistic updates with rollback on simulated failures

### Opportunity Management
- Convert qualified leads into opportunities
- Pipeline management in a side panel

### UI/UX
- Responsive layout with Tailwind CSS
- Reusable semantic utilities (btn, btn-primary, input, etc.)
- Accessible controls with proper labels

### Persistence
- Local state persisted to localStorage with cross-tab sync

### Testing
- Unit tests for utilities and hooks
- Component tests for tables and panels
- Integration using @testing-library/jest-dom matchers

## Tech Stack
- Framework: React
- Language: TypeScript
- Styling: Tailwind CSS
- Bundler/Dev Server: Vite
- Testing: Vitest, React Testing Library, jest-dom
- Linting: ESLint

## Project Structure
    mini-seller-console/
    ├─ node_modules/
    ├─ src/
    ├─ test/
    ├─ .gitignore
    ├─ eslint.config.js
    ├─ index.html
    ├─ package.json
    ├─ package-lock.json
    ├─ README.md
    ├─ tsconfig.app.json
    ├─ tsconfig.json
    ├─ tsconfig.node.json
    └─ vite.config.ts

## Getting Started

### Prerequisites
- Node.js 18+ (LTS recommended)
- npm

### Installation
    npm install

### Development
    npm run dev
Open the local URL printed by the dev server.

### Build
    npm run build
Outputs production assets to the dist directory.

### Production Preview
    npm run preview
Serves the production build locally.

## Testing
- Run the test suite:
  
      npm test

## Scripts
- dev — start the development server
- build — create a production build
- preview — preview the production build
- test — run unit/component tests

## Notes
- State is persisted in localStorage and synchronized across browser tabs.
- Optimistic UI updates are used, with rollback on simulated errors.
- Accessible components and labels improve overall usability.
- No backend is required to run; the app uses local data for the challenge context.