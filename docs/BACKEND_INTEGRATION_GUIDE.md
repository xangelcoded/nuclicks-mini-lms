# Backend Integration Guide

1. Keep frontend routes and HTML structure stable.
2. Replace `js/data.js` with API calls.
3. Replace login/register localStorage with Laravel auth or Sanctum.
4. Connect reflections and final project forms to backend submission endpoints.
5. Connect faculty grading rubrics to backend status and score updates.
6. Connect certificate verification to `/api/certificates/{id}/verify`.
7. Use Redis and queue workers for certificates, reports, notifications, and uploads.
