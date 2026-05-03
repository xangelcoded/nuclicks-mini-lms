-- NUCLICKS Mini LMS Frontend Schema Plan
-- This file is a planning reference for the backend/database branch.

CREATE TABLE roles (id BIGINT PRIMARY KEY, name VARCHAR(50));
CREATE TABLE users (id BIGINT PRIMARY KEY, role_id BIGINT, name VARCHAR(120), email VARCHAR(150), password VARCHAR(255), status VARCHAR(40));
CREATE TABLE courses (id BIGINT PRIMARY KEY, title VARCHAR(180), category VARCHAR(80), level VARCHAR(50), duration VARCHAR(60), banner_image VARCHAR(255), status VARCHAR(40));
CREATE TABLE classes (id BIGINT PRIMARY KEY, course_id BIGINT, faculty_id BIGINT, title VARCHAR(180), schedule VARCHAR(120), status VARCHAR(40));
CREATE TABLE lessons (id BIGINT PRIMARY KEY, course_id BIGINT, title VARCHAR(180), type VARCHAR(60), content_url VARCHAR(255), status VARCHAR(40));
CREATE TABLE enrollments (id BIGINT PRIMARY KEY, learner_id BIGINT, course_id BIGINT, status VARCHAR(40));
CREATE TABLE progress_records (id BIGINT PRIMARY KEY, learner_id BIGINT, course_id BIGINT, lesson_id BIGINT, status VARCHAR(40));
CREATE TABLE assessments (id BIGINT PRIMARY KEY, course_id BIGINT, title VARCHAR(180), passing_score INT);
CREATE TABLE self_reflection_questions (id BIGINT PRIMARY KEY, course_id BIGINT, question_text TEXT);
CREATE TABLE self_reflection_submissions (id BIGINT PRIMARY KEY, question_id BIGINT, learner_id BIGINT, course_id BIGINT, answer_text TEXT, status VARCHAR(40), score DECIMAL(5,2), faculty_feedback TEXT, checked_by BIGINT);
CREATE TABLE final_projects (id BIGINT PRIMARY KEY, course_id BIGINT, title VARCHAR(180), instructions TEXT, accepted_submission_type VARCHAR(120));
CREATE TABLE final_project_submissions (id BIGINT PRIMARY KEY, final_project_id BIGINT, learner_id BIGINT, course_id BIGINT, submission_type VARCHAR(80), file_path VARCHAR(255), external_link VARCHAR(255), github_link VARCHAR(255), notes TEXT, status VARCHAR(40), score DECIMAL(5,2), faculty_feedback TEXT, checked_by BIGINT);
CREATE TABLE certificates (id BIGINT PRIMARY KEY, learner_id BIGINT, course_id BIGINT, certificate_no VARCHAR(80), issued_at TIMESTAMP NULL);
CREATE TABLE badges (id BIGINT PRIMARY KEY, title VARCHAR(120), course_id BIGINT, image_path VARCHAR(255));
CREATE TABLE user_badges (id BIGINT PRIMARY KEY, user_id BIGINT, badge_id BIGINT, earned_at TIMESTAMP NULL);
CREATE TABLE surveys (id BIGINT PRIMARY KEY, title VARCHAR(180), status VARCHAR(40));
CREATE TABLE survey_questions (id BIGINT PRIMARY KEY, survey_id BIGINT, question_text TEXT, type VARCHAR(40));
CREATE TABLE survey_responses (id BIGINT PRIMARY KEY, survey_id BIGINT, user_id BIGINT, response_json JSON);
CREATE TABLE program_documents (id BIGINT PRIMARY KEY, title VARCHAR(180), file_path VARCHAR(255));
CREATE TABLE activity_logs (id BIGINT PRIMARY KEY, user_id BIGINT, action VARCHAR(255), module VARCHAR(120), created_at TIMESTAMP NULL);


-- Added frontend handoff tables for certificate verification and badge wallet metadata
CREATE TABLE certificate_verifications (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  certificate_id BIGINT NOT NULL,
  verification_code VARCHAR(80) UNIQUE NOT NULL,
  status ENUM('valid','invalid','revoked') DEFAULT 'valid',
  verified_at TIMESTAMP NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL
);

CREATE TABLE badge_evidence (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_badge_id BIGINT NOT NULL,
  quiz_completed BOOLEAN DEFAULT FALSE,
  reflection_graded BOOLEAN DEFAULT FALSE,
  final_project_approved BOOLEAN DEFAULT FALSE,
  evidence_notes TEXT,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL
);
