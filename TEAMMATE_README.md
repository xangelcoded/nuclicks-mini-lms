# NUCLICKS Team Handoff Guide

This frontend repository is prepared by Angel Mikaela Malaluan for the NUCLICKS team. Each teammate should work on the assigned branch and avoid editing unrelated areas unless needed for integration.

## Branch responsibilities

| Branch | Owner area | Main work |
|---|---|---|
| `feature/frontend-ui` | Angel | Public pages, layout, responsive interface, header, footer, login/register, course previews, color consistency |
| `feature/backend-database` | Jan Carlo | Laravel setup, MySQL schema, authentication, roles, CRUD endpoints, Redis cache, queues, file storage |
| `feature/dashboard-crud` | Marc Louisse | Learner, faculty, admin dashboards, CRUD forms, assessments, reflections, final projects |
| `content/docs-assets-qa` | Katrina Paula | Content, descriptions, PNG assets, QA, documentation, deployment guide, final checklist |

## Backend team next steps

1. Review `docs/API_CONTRACT.md`.
2. Review `docs/DATABASE_SCHEMA_GUIDE.md`.
3. Implement Laravel auth and role-based middleware.
4. Replace localStorage demo logic with API calls.
5. Connect course, enrollment, reflection, final project, certificate, badge, survey, and report endpoints.
6. Add Redis cache and queue workers for dashboards, reports, certificate generation, notifications, and uploads.

## Dashboard/system team next steps

1. Use the existing dashboard HTML as the UI baseline.
2. Connect forms to backend APIs.
3. Add real CRUD modals or Laravel routes.
4. Connect rubric grading to reflection and final project tables.
5. Connect profile editing to authenticated user records.

## Content and QA team next steps

1. Replace sample learner/course data with approved program content.
2. Confirm all images are PNG and optimized.
3. Test pages on desktop, tablet, and mobile.
4. Run the frontend checklist in `docs/QA_CHECKLIST.md`.
5. Verify accessibility basics in `docs/ACCESSIBILITY_CHECKLIST.md`.
