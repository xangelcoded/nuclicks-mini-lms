# System Architecture

```text
Frontend HTML/CSS/JavaScript
        ↓
Laravel API
        ↓
MySQL / MariaDB
        ↓
Redis Cache + Queue Workers
        ↓
Certificate Generator / Reports / Notifications
        ↓
File Storage
```

## Frontend layer

The frontend contains static pages, role-aware navigation, public website pages, learner portal pages, faculty/champion portal pages, admin portal pages, certificate verification UI, badge wallet, profile portfolio, and demo localStorage interactions.

## Backend layer

Laravel should provide authentication, authorization, role-based middleware, validation, upload handling, CRUD endpoints, report generation, certificate creation, and survey/evaluation management.

## Data layer

MySQL or MariaDB stores users, roles, courses, classes, enrollments, progress, assessments, reflections, final projects, certificates, badges, surveys, reports, and audit logs.

## Redis and queue layer

Redis should cache dashboards, course overviews, reports, and survey summaries. Queue workers should handle certificate generation, report exports, notifications, upload processing, and completion recalculation.
