# WargaHub Requirements

## Objective

WargaHub is a web application to help RT/RW administrators manage local neighborhood information, dues, activities, issue reports, and simple household records.

## MVP Scope

### 1. Authentication and Roles

Users can login based on role:
- SUPER_ADMIN
- RT_ADMIN
- RW_ADMIN
- TREASURER
- RESIDENT

Login uses credential-based authentication (email + password) via Auth.js / NextAuth.

OAuth login, email verification, and forgot password via email are out of scope for MVP.

### 2. User Management

Admin can manage user accounts. Registration is invite-only for MVP.

#### User Creation Rules

- SUPER_ADMIN is created from seed script.
- SUPER_ADMIN can create RW_ADMIN, RT_ADMIN, and TREASURER accounts.
- RT_ADMIN can create RESIDENT accounts only for their own RT.
- RESIDENT cannot self-register in MVP.

#### User Management Features (MVP)

- Create user
- Edit user basic info (name, phone)
- Assign role
- Assign RT
- Activate / deactivate user
- Reset password (manual, by admin)

#### Out of Scope

- Self-registration
- Email verification
- Forgot password via email
- OAuth login

### 3. RT/RW Organization Model

The application supports multi-RT data isolation from the beginning.

#### RW (Rukun Warga)

- id
- number
- name
- address (optional)

#### RT (Rukun Tetangga)

- id
- number
- name
- rwId (belongs to one RW)
- address (optional)

All operational data (households, announcements, activities, payments, etc.) must belong to a specific RT via rtId.

### 4. Dashboard

#### Admin Dashboard

Displays:
- Total households in RT
- Total active users/residents
- Unpaid dues this month
- Cash balance summary
- Upcoming activities
- Open issue reports count
- Pending letter requests count

#### Resident Dashboard

Displays:
- Latest announcements from their RT
- Upcoming activities from their RT
- Their own dues status
- Their own issue report statuses
- Their own letter request statuses

### 5. Announcements

Admin can create, edit, publish, and archive announcements.

Residents can view published announcements from their RT.

### 6. Activities

Admin can create community activities such as:
- kerja bakti
- ronda
- posyandu
- rapat warga
- olahraga
- 17 Agustus event

Residents can view upcoming and past activities from their RT.

### 7. Keuangan (Finance)

Finance module combines dues, payments, and expenses under one section.

Sub-sections:
- Kategori Iuran (Dues Categories)
- Pembayaran (Payments)
- Pengeluaran (Expenses)
- Ringkasan Kas (Cash Summary)

#### Treasurer Can

- Create dues categories
- Record payments with text-based proof:
  - proofNote (free text note)
  - paymentMethod (cash, transfer, etc.)
  - referenceNumber (transfer reference)
  - paidAt (payment date)
  - recordedById (who recorded it)
- Record expenses
- View monthly cash summary
- Export report (future enhancement)

#### Resident Can

- View their own dues status (for their household)
- See public cash summary for their RT

#### MVP File Upload Decision

File upload for payment proof is NOT implemented in MVP.

Text-based reference fields are used instead. Nullable fields (proofUrl, proofStoragePath) may be prepared in the schema for future file upload via Supabase Storage.

Residents must not see other households' private payment details.

### 8. Household Data

Admin can manage simple household data:
- house number
- head of household name
- main WhatsApp number
- number of occupants
- occupancy status (owner, renter, boarding house)
- notes

### 9. Issue Reports

Residents can report neighborhood issues:
- broken street lamp
- clogged drainage
- trash problem
- road damage
- security concern
- flood concern
- other

Admin can update report status:
- submitted
- reviewed
- in progress
- resolved
- rejected

Residents can only see their own reports.

### 10. Letter Requests

Residents can submit letter requests:
- domicile letter
- SKCK introduction
- business letter
- moving letter
- other

Admin can update request status:
- submitted
- processing
- ready
- rejected

Residents can only see their own letter requests.

## Security Requirements

### Data Isolation by RT

All queries for operational data must be filtered by rtId, except for SUPER_ADMIN who can access all data.

### Resident Data Visibility

Residents can only see:
- Public announcements and activities from their own RT
- Dues/payment records for their own household only
- Issue reports they submitted themselves
- Letter requests they submitted themselves

Residents must NOT see:
- Other residents' personal data
- Other households' payment details
- Other residents' issue reports or letter requests

### Admin Data Scope

- RT_ADMIN can only manage data within their assigned RT.
- RW_ADMIN can view summaries across RTs within their RW.
- TREASURER can manage financial data within their assigned RT.
- SUPER_ADMIN has global access.

## Out of Scope for MVP

- NIK/KK storage
- KTP upload
- Payment gateway
- WhatsApp API automation
- Native mobile app
- Complex RW hierarchy beyond RW → RT relationship
- Biometric or sensitive resident data
- Self-registration
- File upload for payment proof (use text-based reference)
- Email-based forgot password
- OAuth login
- Export to PDF/Excel (future enhancement)