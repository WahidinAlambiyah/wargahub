# WargaHub Design

## Application Type

Web application first.

Mobile responsive design is required (mobile-first approach).

Native mobile app is not part of MVP.

## Tech Stack

| Layer | Technology | Notes |
|-------|-----------|-------|
| Framework | Next.js 15 (App Router) | Full-stack React, SSR, API routes, middleware |
| Language | TypeScript (strict mode) | Type safety as per AGENTS.md |
| Styling | Tailwind CSS v4 | Default with create-next-app. Fallback to v3 if shadcn/ui compatibility issues arise. |
| UI Components | shadcn/ui | Built on Radix UI, fully customizable |
| Database | PostgreSQL via Supabase | Hosted, free tier for MVP |
| ORM | Prisma | Type-safe queries, migrations |
| Validation | Zod | Form and API input validation |
| Forms | React Hook Form + @hookform/resolvers | Integrated with Zod |
| Auth | Auth.js / NextAuth v5 (credential provider) | Role-based access, NOT Supabase Auth |
| Linting | ESLint + Prettier | Code quality |
| Package Manager | pnpm | Fast, disk-efficient |

### Deployment Targets

- **App**: Vercel (Next.js hosting)
- **Database**: Supabase PostgreSQL (hosted)
- **File Storage**: Supabase Storage (future, when file upload is in scope)

### Why NOT Supabase Auth

For MVP, NextAuth credential-based login is chosen because:
- Easier to control role-based access from the application layer
- Easier to implement data isolation per RT (rtId filtering)
- Avoids coupling auth to Supabase-specific APIs
- Simpler invite-only registration flow

Supabase Auth may be considered for future enhancements (OAuth, magic link, etc.).

## Main Modules

1. Auth and Role Access
2. User Management (admin-created accounts)
3. Dashboard (Admin + Resident variants)
4. Announcements
5. Activities
6. Keuangan (Finance: Dues + Payments + Expenses + Cash Summary)
7. Household Records
8. Issue Reports
9. Letter Requests

## Data Models

### RW (Rukun Warga)

- id
- number
- name
- address (nullable)
- createdAt
- updatedAt

### RT (Rukun Tetangga)

- id
- number
- name
- rwId (FK to RW)
- address (nullable)
- createdAt
- updatedAt

### Data Isolation

- Every operational entity must have an `rtId` foreign key.
- All queries must filter by `rtId` based on the logged-in user's RT assignment.
- SUPER_ADMIN is exempt from RT filtering (global access).
- User's `rtId` can be nullable only for SUPER_ADMIN.

## Access Control

### SUPER_ADMIN
Can manage all data and users across all RTs. Global access, no rtId filtering.

### RT_ADMIN
Can manage announcements, activities, households, reports, letter requests, and RESIDENT accounts for their own RT only.

### RW_ADMIN
Can view broader RW-level summaries and manage RW-level announcements. Scoped to RTs within their RW.

### TREASURER
Can manage dues, payments, expenses, and financial reports within their assigned RT.

### RESIDENT
Can view announcements, activities from their RT. Can view own dues status, submit reports, and submit letter requests. Cannot see other residents' private data.

## User Registration Flow (MVP)

Invite-only / admin-created accounts:

1. SUPER_ADMIN created via seed script.
2. SUPER_ADMIN creates RW_ADMIN, RT_ADMIN, TREASURER accounts.
3. RT_ADMIN creates RESIDENT accounts for their own RT.
4. No self-registration in MVP.

## Data Privacy Principle

Collect minimum data.

Only show data based on role.

Do not expose personal household data publicly.

All operational queries filtered by rtId.

Resident can only see their own records (dues, reports, letters).

## UI Direction

Simple, friendly, and mobile-first.

Use shadcn/ui components for consistent design:
- Button, Card, Input, Textarea, Select
- Dialog, Table, Badge, Form
- Dropdown Menu, Sheet / Sidebar

Dashboard uses clear summary cards:
- unpaid dues
- upcoming activities
- latest announcements
- open reports
- pending letter requests

## Suggested Navigation

### Admin Navigation (Sidebar)

- Dashboard
- Pengumuman (Announcements)
- Kegiatan (Activities)
- Data Rumah (Households)
- Keuangan (Finance)
  - Kategori Iuran
  - Pembayaran
  - Pengeluaran
  - Ringkasan Kas
- Laporan Masalah (Reports)
- Pengajuan Surat (Letter Requests)
- Kelola Pengguna (User Management)
- Pengaturan (Settings)

### Resident Navigation (Bottom Nav / Simple Sidebar)

- Beranda (Home / Dashboard)
- Pengumuman (Announcements)
- Kegiatan (Activities)
- Iuran Saya (My Dues)
- Lapor Masalah (Report Issue)
- Ajukan Surat (Request Letter)
- Profil (Profile)

## shadcn/ui Components (Planned)

Initial components to install:
- Button
- Card
- Input
- Textarea
- Select
- Dialog
- Table
- Badge
- Form
- Dropdown Menu
- Sheet (for mobile sidebar)
- Sidebar