# Frontend Guide

## Structure

- `index.html` contains the public landing page.
- `pages/` contains public pages.
- `learner/` contains learner portal pages.
- `faculty/` contains faculty/champion portal pages.
- `admin/` contains administrator portal pages.
- `css/styles.css` contains the design system and responsive layout.
- `js/data.js` contains sample frontend data.
- `js/main.js` contains navigation, role switching, forms, drafts, certificate verification, and UI interactions.

## Role-aware header

The header reads the current user from `localStorage.nuc_session`. After login, it displays links based on the user role.

## Replacing demo logic

Replace localStorage operations with API calls when the Laravel backend is ready.
