# AGENTS.md

You are helping build WargaHub, a web application for RT/RW community administration.

## Project Goal

Build a simple, safe, and useful RT/RW digital platform for local neighborhood management.

The first MVP should focus on:

1. Announcements
2. Community activities
3. RT/RW dues and cash reporting (Keuangan module)
4. Simple household records
5. Resident issue reports
6. Letter request workflow
7. User management (invite-only)
8. Dashboard (admin and resident variants)

## Important Product Rules

Do not build a full sensitive citizen database in the first version.

Avoid storing these fields unless explicitly requested later:

* NIK
* KK number
* KTP photo
* full birth date for all residents
* health data
* religion
* political information
* biometric data

For MVP, household data should be minimal:

* house number
* head of household name
* main WhatsApp number
* number of occupants
* occupancy status: owner, renter, boarding house
* optional notes

For MVP, payment proof uses text-based reference only:

* proofNote (free text)
* paymentMethod (cash, transfer, etc.)
* referenceNumber (transfer reference)
* proofUrl and proofStoragePath are nullable placeholders for future file upload

## Roles

Use these roles:

* SUPER_ADMIN
* RT_ADMIN
* RW_ADMIN
* TREASURER
* RESIDENT

## User Registration (MVP)

MVP uses invite-only registration:

1. SUPER_ADMIN is created from seed script.
2. SUPER_ADMIN can create RW_ADMIN, RT_ADMIN, and TREASURER accounts.
3. RT_ADMIN can create RESIDENT accounts only for their own RT.
4. RESIDENT cannot self-register.

Self-registration with admin approval is a future enhancement, not for MVP.

## RT/RW Data Model

All operational data must belong to a specific RT via rtId.

Model hierarchy: RW → RT → (Users, Households, Announcements, Activities, etc.)

User's rtId is nullable only for SUPER_ADMIN (global access).

## Development Rules

Before implementing a feature:

1. Read docs/requirements.md
2. Read docs/design.md
3. Read docs/tasks.md
4. Explain the intended change
5. Ask for review before large changes

Do not remove existing features without approval.

Do not introduce large refactors unless the task explicitly asks for it.

Do not add mock-only features without explaining how they will connect to real data later.

## Security Rules

Use privacy-by-design.

Restrict access by role.

All queries for operational data must be filtered by rtId, except for SUPER_ADMIN.

Residents should not see other residents' private data.

Resident can only see:
* Public announcements and activities from their own RT
* Dues/payment for their own household only
* Issue reports they submitted
* Letter requests they submitted

Treasurer/admin can see payment details within their RT.

Public users can only see public announcements or activities.

Do not expose sensitive data in logs.

Do not hardcode secrets.

Use environment variables for credentials.

## Code Quality Rules

Use TypeScript strict typing where possible.

Use Zod validation for forms and API input.

Use clear folder structure.

Create reusable components only when there is repeated use.

Keep MVP simple and maintainable.

Use shadcn/ui for UI components.

## Testing Rules

For each completed feature, provide:

* manual testing steps
* positive test cases
* negative test cases
* notes about access control testing

## Output Expected From Agent

When completing a task, always provide:

1. Summary of changes
2. Files changed
3. How to test manually
4. Risks or limitations
5. Suggested next task
