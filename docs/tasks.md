# WargaHub Tasks

## Phase 0 - Project Setup

- [ ] Initialize Next.js 15 TypeScript project with App Router
- [ ] Setup Tailwind CSS v4
- [ ] Install and configure shadcn/ui
- [ ] Setup linting (ESLint) and formatting (Prettier)
- [ ] Setup environment variables (.env.example, .env.local)
- [ ] Setup Prisma with Supabase PostgreSQL connection
- [ ] Create Prisma client singleton (src/lib/prisma.ts)
- [ ] Update README.md with project description and setup guide

## Phase 1 - Database Schema

- [ ] Design complete ERD (documented in implementation plan)
- [ ] Create RW model
- [ ] Create RT model (belongs to RW)
- [ ] Create User model (with role enum, rtId)
- [ ] Create Household model (with rtId)
- [ ] Create Announcement model (with rtId)
- [ ] Create Activity model (with rtId)
- [ ] Create DuesCategory model (with rtId)
- [ ] Create Payment model (text-based proof, with rtId)
- [ ] Create Expense model (with rtId)
- [ ] Create IssueReport model (with rtId)
- [ ] Create LetterRequest model (with rtId)
- [ ] Create all enums (Role, OccupancyStatus, AnnouncementStatus, ActivityType, ActivityStatus, IssueCategory, IssueStatus, LetterType, LetterStatus, PaymentMethod)
- [ ] Run initial migration
- [ ] Create seed script (SUPER_ADMIN, sample RW/RT, sample households)
- [ ] Verify schema with Prisma Studio

## Phase 2 - Auth, Layout, and Dashboard

- [ ] Configure NextAuth with credential provider
- [ ] Implement login page
- [ ] Implement role-based redirect after login
- [ ] Create auth middleware for protected routes
- [ ] Create admin layout with sidebar navigation
- [ ] Create resident layout with bottom/simple navigation
- [ ] Create admin dashboard page with summary cards
- [ ] Create resident dashboard page with personal summary

## Phase 3 - User Management

- [ ] Create user list page (admin)
- [ ] Create user creation form (with role and RT assignment)
- [ ] Implement role-based user creation rules (SUPER_ADMIN vs RT_ADMIN)
- [ ] Create user edit form (basic info, role, RT, active status)
- [ ] Implement manual password reset by admin
- [ ] Add Zod validation for user forms
- [ ] Add manual test documentation

## Phase 4 - Announcements

- [ ] Create announcement list page (admin)
- [ ] Create announcement form (create/edit)
- [ ] Create publish/archive flow
- [ ] Create resident announcement view (filtered by rtId)
- [ ] Add Zod validation
- [ ] Add manual test documentation

## Phase 5 - Activities

- [ ] Create activity list page (admin)
- [ ] Create activity form (create/edit)
- [ ] Create activity status management
- [ ] Create resident activity view (filtered by rtId)
- [ ] Add Zod validation
- [ ] Add manual test documentation

## Phase 6 - Household Records

- [ ] Create household list page (admin)
- [ ] Create household form (create/edit)
- [ ] Add search by house number / head of household name
- [ ] Restrict access to admin roles only
- [ ] Add Zod validation
- [ ] Add manual test documentation

## Phase 7 - Keuangan (Finance)

- [ ] Create dues category management page
- [ ] Create payment recording page (text-based proof)
- [ ] Create expense recording page
- [ ] Create monthly cash summary page
- [ ] Create resident own dues view (filtered by householdId)
- [ ] Add Zod validation
- [ ] Add manual test documentation

## Phase 8 - Issue Reports

- [ ] Create resident issue report form
- [ ] Create admin report management page
- [ ] Add report status update flow
- [ ] Resident can only see own reports
- [ ] Add Zod validation
- [ ] Add manual test documentation

## Phase 9 - Letter Requests

- [ ] Create resident letter request form
- [ ] Create admin letter request management page
- [ ] Add request status update flow
- [ ] Resident can only see own requests
- [ ] Add Zod validation
- [ ] Add manual test documentation

## Phase 10 - Hardening

- [ ] Review access control (rtId filtering on all queries)
- [ ] Review sensitive data exposure
- [ ] Review form validation completeness
- [ ] Review empty states and error handling
- [ ] Review mobile responsiveness
- [ ] Add comprehensive seed data
- [ ] Add deployment guide (Vercel + Supabase)
- [ ] Security audit: no hardcoded secrets, env vars used correctly