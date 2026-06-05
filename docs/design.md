# WargaHub Design

## Application Type

Web application first.

Mobile responsive design is required.

Native mobile app is not part of MVP.

## Suggested Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- Prisma
- PostgreSQL or Supabase
- Zod
- React Hook Form
- Auth.js / NextAuth

## Main Modules

1. Auth and Role Access
2. Dashboard
3. Announcements
4. Activities
5. Dues and Cash
6. Household Records
7. Issue Reports
8. Letter Requests

## Access Control

### SUPER_ADMIN
Can manage all data and users.

### RT_ADMIN
Can manage announcements, activities, households, reports, and letter requests for their RT.

### RW_ADMIN
Can view broader RW-level summaries and manage RW-level announcements.

### TREASURER
Can manage dues, payments, expenses, and reports.

### RESIDENT
Can view announcements, activities, own dues status, submit reports, and submit letter requests.

## Data Privacy Principle

Collect minimum data.

Only show data based on role.

Do not expose personal household data publicly.

## UI Direction

Simple and friendly.

Prioritize mobile layout.

Use clear dashboard cards:
- unpaid dues
- upcoming activities
- latest announcements
- open reports
- pending letter requests

## Suggested Navigation

For Admin:
- Dashboard
- Announcements
- Activities
- Households
- Dues
- Expenses
- Reports
- Letter Requests
- Users
- Settings

For Resident:
- Home
- Announcements
- Activities
- My Dues
- Report Issue
- Request Letter
- Profile