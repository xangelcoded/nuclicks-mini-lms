# NUCLICKS Mini LMS

**Author:** Angel Mikaela Malaluan  
**Area:** Frontend and Public Website  
**Project:** NUCLICKS Mini LMS for NU Lipa CSIT Community Extension Program

NUCLICKS Mini LMS is a repository for a self-paced community computer literacy learning platform. This repository focuses on the public website, responsive interface, login/register screens, role-aware navigation, learner pages, faculty/champion pages, admin pages, certificate verification, badge wallet, profile portfolio, and developer handoff documentation.

## What this repository includes

- Professional public website with NU Lipa campus hero imagery
- Role-aware header that changes after login
- Learner portal with course journey, assessments, reflections, final projects, certificates, badge wallet, notifications, and editable profile
- Faculty / Champion portal with classes, course builder, learning path builder, content upload, review queues, rubric grading, and feedback
- Admin portal with user approval, analytics dashboard, surveys, evaluations, reports, certificates, badges, audit logs, and settings
- Certificate verification page with sample certificate registry
- Design system page and documented UI standards
- PWA files: manifest, service worker, offline page
- SEO files: sitemap, robots, Open Graph/Twitter metadata, JSON-LD starter metadata
- Developer docs for backend integration, API contracts, database guidance, security, accessibility, QA, and deployment
- GitHub professional files for issues, pull requests, contribution workflow, and frontend checks

## Recommended deployment target

Use **Netlify** for the frontend preview because the project is static HTML, CSS, and JavaScript. Netlify can connect directly to GitHub and redeploy when the repository changes.

## Target Lighthouse Scores

| Area | Target |
|---|---:|
| Performance | 90+ |
| Accessibility | 95+ |
| Best Practices | 95+ |
| SEO | 90+ |
| PWA Readiness | Installable shell and offline fallback |

## Frontend quality checklist

- [x] Responsive public website
- [x] NU dark blue and gold visual system
- [x] Role-aware header after login
- [x] Editable profile pages
- [x] Learner journey map
- [x] Certificate verification page
- [x] Badge wallet
- [x] Faculty rubric grading UI
- [x] Admin analytics cards and charts
- [x] Help center and roadmap pages
- [x] Accessibility controls
- [x] PWA files
- [x] Developer documentation folder
- [x] GitHub templates and workflow

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Learner | learner@nuclicks.edu | password123 |
| Faculty / Champion | faculty@nuclicks.edu | password123 |
| Admin | admin@nuclicks.edu | password123 |

## Important note

This repository is frontend-first. Authentication, database writes, Redis cache, queue workers, certificate PDF generation, and secure file uploads should be connected by the backend/database team using Laravel, MySQL/MariaDB, Redis, queues, and protected file storage.
