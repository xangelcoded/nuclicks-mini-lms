# Teammate README - NUCLICKS Repository Handoff

This file explains how each teammate should use the uploaded GitHub repository after Angel uploads the initial frontend project.

## Current Repository Status

The repository contains the complete frontend foundation for NUCLICKS Mini LMS. It includes public pages, learner portal pages, faculty/champion portal pages, admin portal pages, shared styling, static sample data, static login preview, profile editing preview, and deployment files.

## Important Rule

Do not directly push unfinished work to `main`. Use the assigned branch and open a pull request to `dev`.

## Branch Assignments

### Angel Mikaela Malaluan - Frontend and Public Website

Branch: `feature/frontend-ui`

Responsibilities:

- Maintain the public website design.
- Improve responsive layout and accessibility.
- Keep the NU dark blue and gold visual identity consistent.
- Maintain header, footer, login, register, and course preview screens.
- Coordinate UI changes before backend integration.

### Jan Carlo Perez - Backend and Database

Branch: `feature/backend-database`

Responsibilities:

- Create Laravel project structure when backend starts.
- Implement authentication, roles, and approvals.
- Build MySQL/MariaDB schema based on `database/schema-plan.sql`.
- Connect frontend pages to real API endpoints.
- Add Redis cache, Laravel queues, file upload validation, and storage.

Suggested backend modules:

- Users and roles
- Courses and classes
- Lessons and materials
- Enrollments and progress records
- Quizzes and scores
- Self-reflection questions/submissions
- Final project requirements/submissions
- Certificates and badges
- Surveys, evaluations, and reports

### Marc Louisse Miranda - Dashboards and System Functions

Branch: `feature/dashboard-crud`

Responsibilities:

- Convert static dashboard cards and tables into dynamic CRUD screens.
- Implement learner dashboard workflow.
- Implement assessment flow.
- Implement reflection and final project status flow.
- Implement faculty review queue behavior.
- Coordinate with backend on endpoint names and response data.

### Katrina Paula Pasadilla - Content, Assets, QA, and Documentation

Branch: `content/docs-assets-qa`

Responsibilities:

- Review all page text and course descriptions.
- Maintain PNG assets inside `assets/images/`.
- Test links, forms, mobile layout, and role flows.
- Update documentation and final acceptance checklist.
- Prepare final screenshots and project defense materials.

## Recommended Daily Workflow

```bash
git checkout dev
git pull origin dev
git checkout -b your-branch-name
# work on your files
git add .
git commit -m "Describe your change clearly"
git push origin your-branch-name
```

Then open a pull request into `dev`.

## Files Most Likely to Be Edited

| Area | Main Files |
|---|---|
| Public pages | `index.html`, `pages/*.html` |
| Learner portal | `learner/*.html` |
| Faculty portal | `faculty/*.html` |
| Admin portal | `admin/*.html` |
| Design system | `css/styles.css` |
| Static data and demo state | `js/data.js`, `js/main.js` |
| Documentation | `README.md`, `docs/*.md`, `TEAMMATE_README.md` |
| Backend plan | `database/schema-plan.sql`, `api-stubs/README.md` |

## QA Checklist Before Pull Request

- Page opens without broken layout.
- Header still works on desktop and mobile.
- Login still redirects to the correct role dashboard.
- Role header changes correctly after login.
- Profile page can save frontend preview edits.
- No public page contains development-only wording.
- Images load from `assets/images/`.
- Buttons and links point to existing files.
- Mobile layout is readable.
