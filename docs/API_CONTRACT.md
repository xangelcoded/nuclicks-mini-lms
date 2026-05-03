# API Contract

Base URL example: `/api`

## Authentication

### POST /api/auth/login

Request:
```json
{"email":"learner@nuclicks.edu","password":"password123"}
```
Response:
```json
{"token":"jwt-or-sanctum-token","user":{"id":1,"name":"Aira Santos","role":"learner","status":"approved"}}
```

### POST /api/auth/register

Request:
```json
{"name":"Aira Santos","email":"aira@example.com","password":"secret","role":"learner","community":"Brgy. 3"}
```
Response:
```json
{"message":"Registration submitted for admin approval","status":"pending"}
```

## Courses

### GET /api/courses
Response:
```json
[{"id":1,"title":"Basic Computer Literacy","category":"Foundation","level":"Beginner","duration":"6 hours"}]
```

### GET /api/courses/{id}
Returns course overview, modules, lessons, quizzes, reflections, final project requirements, and certificate rules.

## Enrollments

### POST /api/enrollments
Request:
```json
{"course_id":1}
```

## Reflections

### POST /api/reflections
Request:
```json
{"course_id":1,"question_id":1,"answer_text":"My reflection answer..."}
```

### PATCH /api/reflections/{id}/grade
Request:
```json
{"status":"graded","score":95,"faculty_feedback":"Well explained.","rubric":{"completeness":30,"tools":25,"quality":20,"clarity":12,"reflection":8}}
```

## Final Projects

### POST /api/final-projects
Request accepts multipart upload or JSON link submission.

### PATCH /api/final-projects/{id}/grade
Request:
```json
{"status":"graded","score":94,"faculty_feedback":"Approved final output."}
```

## Certificates

### GET /api/certificates/{id}/verify
Response:
```json
{"certificate_id":"NUC-2026-BCL-0001","status":"verified","learner":"Aira Santos","course":"Basic Computer Literacy","badge":"Basic Computer Literacy Badge","date_issued":"2026-04-30","issuer":"NUCLICKS Community Extension Program / NU Lipa"}
```

## Admin Reports

### GET /api/admin/reports
Returns learner, faculty, course, completion, assessment, reflection, final project, certificate, survey, and audit summaries.
