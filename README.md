# AptitudeEdge – TKMIT Placement Readiness Academy

Placement aptitude training platform for TKM Institute of Technology, Kollam.
Next.js 16 (App Router, server actions) · Prisma 7 · PostgreSQL · Tailwind CSS 4.

## What works today (phase 1)
- Sign-in for four roles (Super Admin, Placement Admin, Faculty Mentor, Student) with bcrypt hashes,
  server-side sessions (httpOnly cookie, hashed token), lockout after 5 failed attempts,
  forced password change on first sign-in, password reset by email link (needs SMTP) or by admin,
  activity log.
- Training programme: 7 phases and 82 chapters from the spec. Full A–I chapter content for
  Time, Speed and Distance; Percentages; Profit and Loss; Simple Interest. 440 approved starter questions
  (Easy/Intermediate/Hard) for those chapters, all answers computed by generators.
- Three-level assessment engine: random questions from the approved bank, shuffled options, countdown,
  autosave, auto-submit, server-side grading (answers never sent to the browser during a test),
  permanent attempt history, result screen with topic-wise performance and explanations.
  A chapter qualifies only on passing Intermediate (or Hard); Easy never qualifies.
  Pass marks, question counts, durations and attempt limits are configurable by the Super Admin.
- Certificates issued automatically for chapters, phases and the whole programme (print / save as PDF).
- Student dashboard, training map with per-chapter progress, history, certificates, announcements.
- Admin: students (add, CSV/Excel import with one-time temporary passwords, edit, transfer, activate/deactivate,
  password reset), batches (mentors, programme + deadline, groups), staff accounts and roles,
  assessment rules, branding, activity log. Mentor dashboard (assigned batches, not started, repeated failures).

## Phase 2 (done)
- Question bank: search/filter, add/edit/delete, CSV/Excel import (lands as "Awaiting review"), bulk approve/reject,
  company tags, shortcut and explanation fields.
- Programme editor: add/rename/reorder/activate phases and chapters; a structured editor for all nine chapter sections.
  Started chapters can be deactivated but not deleted, so student history is kept.
- Mentor tools: dashboard with chapter-wise performance, batch comparison and ranking; student list with status filters
  (not started, lagging, needs attention, completed); student detail with remarks; announcements to batches or groups.
- Reports: 11 report types with date, batch, department, semester and company filters; Excel and PDF download.
  Mentors can export only their own batches.

## Answers & Solutions (students)
- A separate "Answers & Solutions" menu item lists every chapter with published questions. Each chapter page shows all
  approved questions by level (20 per page) with "Show answer & solution" per question and "Show all answers",
  revealing the correct option, the worked solution and the shortcut. Also linked from each chapter page.
- Answers for a chapter are hidden while the student has an assessment in progress for that chapter.

## Still to do
Company-specific question bank content (spec section 7 onward), study content and questions for the remaining chapters.

## Local setup
```bash
cp .env.example .env          # set DATABASE_URL, SUPERADMIN_EMAIL, SUPERADMIN_INITIAL_PASSWORD
npm install
npx prisma migrate deploy
npm run db:seed               # idempotent; creates Super Admin (hashed, must change password), programme, content, questions
npm run db:demo               # optional local demo batch / mentor / students (refuses to run in production)
npm run dev
```

## Deploying (Vercel + managed PostgreSQL)
1. Create a PostgreSQL database (Neon or Supabase) and copy its pooled connection string.
2. Import the repository into Vercel. Set env vars: `DATABASE_URL`, `APP_URL`, and for the first deploy only
   `SUPERADMIN_EMAIL` and `SUPERADMIN_INITIAL_PASSWORD`. Optional: `SMTP_URL`, `MAIL_FROM` for reset emails.
3. Run `npx prisma migrate deploy && npm run db:seed` against the production database once.
4. Sign in as the Super Admin, change the password, then remove `SUPERADMIN_INITIAL_PASSWORD` from Vercel.
