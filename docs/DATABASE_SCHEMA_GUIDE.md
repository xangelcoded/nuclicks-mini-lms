# Database Schema Guide

Core tables:

- roles
- users
- user_profiles
- courses
- course_categories
- classes
- class_learners
- enrollments
- modules
- lessons
- materials
- progress_records
- assessments
- questions
- answers
- scores
- self_reflection_questions
- self_reflection_submissions
- final_projects
- final_project_submissions
- feedback
- certificates
- badges
- user_badges
- surveys
- survey_questions
- survey_responses
- evaluations
- program_documents
- notifications
- reports
- activity_logs
- jobs
- failed_jobs

## Index recommendations

- users.email unique
- users.role_id
- enrollments.user_id, enrollments.course_id
- progress_records.learner_id, progress_records.course_id
- self_reflection_submissions.status
- final_project_submissions.status
- certificates.certificate_code unique
- activity_logs.user_id
