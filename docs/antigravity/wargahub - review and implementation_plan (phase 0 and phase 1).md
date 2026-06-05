# WargaHub — Review & Implementation Plan (Phase 0 & Phase 1)

## Ringkasan Pemahaman Project

WargaHub adalah aplikasi web untuk administrasi lingkungan RT/RW. Aplikasi ini bertujuan mendigitalkan proses manual yang biasa dilakukan pengurus RT/RW, yaitu:

| Modul | Deskripsi |
|-------|-----------|
| **Pengumuman** | CRUD pengumuman oleh admin, ditampilkan publik untuk warga |
| **Kegiatan** | Jadwal kegiatan komunitas (kerja bakti, ronda, posyandu, dll) |
| **Iuran & Kas** | Pencatatan iuran, pembayaran, pengeluaran, dan laporan kas bulanan |
| **Data Rumah** | Data minimal rumah tangga (tanpa data sensitif NIK/KK) |
| **Laporan Masalah** | Warga melaporkan masalah lingkungan, admin mengelola statusnya |
| **Pengajuan Surat** | Warga mengajukan surat pengantar, admin memproses |

**Prinsip utama**: Privacy-by-design, role-based access, data minimal, MVP yang simpel dan aman.

**5 Role**: `SUPER_ADMIN`, `RT_ADMIN`, `RW_ADMIN`, `TREASURER`, `RESIDENT`

---

## 1. Analisis Konsistensi Dokumen

### ✅ Yang Sudah Konsisten

- Daftar 5 role **sama persis** di AGENTS.md, requirements.md, dan design.md
- Daftar field household **sama** di AGENTS.md dan requirements.md (house number, head of household, WhatsApp, occupants, occupancy status, notes)
- Out-of-scope items (NIK, KK, KTP, payment gateway, dll) **konsisten**
- Urutan phase di tasks.md **logis** — setup → schema → auth → fitur per modul → hardening
- Prinsip keamanan dan privasi **konsisten** di semua dokumen

### ⚠️ Inkonsistensi & Gap yang Ditemukan

#### Gap 1: Model `User` tidak ada di requirements.md
- **AGENTS.md** menyebut 5 role, **design.md** menjelaskan akses per role, tapi **requirements.md** tidak menjelaskan bagaimana user dibuat/diundang/diregistrasi.
- **Rekomendasi**: Tambahkan section "User Management" di requirements.md yang menjelaskan:
  - Siapa yang bisa membuat user? (SUPER_ADMIN? RT_ADMIN?)
  - Apakah ada self-registration untuk RESIDENT?
  - Bagaimana user di-assign ke RT tertentu?

#### Gap 2: Hubungan RT-RW belum didefinisikan
- **design.md** menyebut `RW_ADMIN` bisa melihat "broader RW-level summaries", tapi **tidak ada definisi** bagaimana RT dan RW dimodelkan di database.
- **AGENTS.md** menyebut "complex RW hierarchy" di out-of-scope, tapi kita tetap butuh minimal model RT.
- **Rekomendasi**: Untuk MVP, buat model `RT` sederhana (id, name, rw_number) dan setiap user/household di-assign ke satu RT.

#### Gap 3: Upload payment proof belum didesain
- **requirements.md** menyebut "upload payment proof" tapi **design.md** tidak membahas strategi file storage.
- **Rekomendasi**: Tentukan apakah menggunakan local storage, Supabase Storage, atau S3-compatible storage.

#### Gap 4: Dashboard tidak ada di requirements.md
- **design.md** menyebut modul "Dashboard" dengan card (unpaid dues, upcoming activities, dll), tapi **requirements.md** tidak punya section Dashboard.
- **Rekomendasi**: Tambahkan section Dashboard di requirements.md.

#### Gap 5: Navigation "Expenses" terpisah dari "Dues"
- Di **design.md** navigation, "Dues" dan "Expenses" adalah menu terpisah, tapi di **requirements.md** keduanya digabung dalam section "Dues and Cash Report".
- **Rekomendasi**: Selaraskan — apakah satu modul atau dua menu terpisah? Saya rekomendasikan satu modul "Keuangan" dengan sub-tab.

#### Gap 6: Seed data & initial admin
- Tidak ada dokumen yang menjelaskan bagaimana admin pertama dibuat.
- **Rekomendasi**: Tambahkan seed script untuk membuat SUPER_ADMIN pertama di Phase 0.

#### Gap 7: Tasks.md Phase 1 terlalu granular tapi kurang detail
- Task "Create database schema draft" harusnya menjadi langkah pertama sebelum model-model individual, dan harusnya menghasilkan satu file `schema.prisma` yang kohesif — bukan satu task per model.
- **Rekomendasi**: Restruktur Phase 1 menjadi: (1) desain ERD lengkap, (2) implementasi di `schema.prisma`, (3) seed script.

---

## 2. Risiko Utama

| # | Risiko | Severity | Mitigasi |
|---|--------|----------|----------|
| 1 | **Auth complexity** — NextAuth dengan role-based access + multi-tenancy (per-RT) bisa jadi rumit | 🔴 High | Mulai dengan credential-based login sederhana. Tambahkan OAuth nanti. |
| 2 | **Scope creep** — 8 modul + 5 role = banyak kombinasi akses | 🟡 Medium | Implementasi bertahap per phase. Jangan loncat phase. |
| 3 | **File upload di MVP** — payment proof upload menambah kompleksitas storage & security | 🟡 Medium | Tunda file upload ke phase berikutnya. Untuk MVP, cukup text-based reference. |
| 4 | **Database belum ditentukan** — "PostgreSQL or Supabase" masih ambigu | 🟡 Medium | Pilih satu. Supabase = hosted PostgreSQL + auth + storage + free tier. |
| 5 | **RW hierarchy** — Meskipun out-of-scope, model data harus dirancang agar bisa diperluas | 🟢 Low | Gunakan `rtId` di setiap entity untuk isolasi data per RT. |
| 6 | **No automated tests planned** — Hanya manual testing yang disebut | 🟡 Medium | Tambahkan minimal API route testing di Phase 9 atau lebih awal. |
| 7 | **Mobile responsive belum ada di tasks** — design.md mewajibkan tapi tasks.md hanya menyebut di Phase 9 | 🟡 Medium | Bangun mobile-first dari awal, bukan retrofit di akhir. |

---

## 3. Rekomendasi Tech Stack

Berdasarkan dokumen design.md dan permintaan Anda, berikut tech stack yang direkomendasikan:

| Layer | Teknologi | Alasan |
|-------|-----------|--------|
| **Framework** | Next.js 15 (App Router) | Full-stack React, SSR, API routes, middleware |
| **Language** | TypeScript (strict mode) | Type safety, sesuai AGENTS.md |
| **Styling** | Tailwind CSS v4 | Sesuai permintaan user & design.md |
| **UI Components** | shadcn/ui | Komponen reusable yang bisa di-customize, built on Radix UI |
| **Database** | PostgreSQL via Supabase | Free tier, hosted, includes Auth & Storage |
| **ORM** | Prisma | Sesuai design.md, type-safe queries |
| **Validation** | Zod | Sesuai AGENTS.md, form & API validation |
| **Forms** | React Hook Form + @hookform/resolvers | Sesuai design.md |
| **Auth** | NextAuth.js v5 (Auth.js) | Sesuai design.md, credential provider + role-based |
| **Linting** | ESLint + Prettier | Code quality, sesuai tasks.md |
| **Package Manager** | pnpm | Faster, disk-efficient |

> [!IMPORTANT]
> **Keputusan yang perlu dari Anda**: Apakah menggunakan **Supabase** (hosted PostgreSQL + Auth + Storage) atau **PostgreSQL lokal** + self-hosted? Ini mempengaruhi setup Phase 0.

---

## 4. Struktur Folder Awal

```
wargahub/
├── docs/                          # Dokumentasi (sudah ada)
│   ├── requirements.md
│   ├── design.md
│   └── tasks.md
├── prisma/
│   ├── schema.prisma              # Database schema
│   ├── seed.ts                    # Seed data (admin pertama, sample data)
│   └── migrations/                # Auto-generated migrations
├── src/
│   ├── app/                       # Next.js App Router
│   │   ├── (auth)/                # Route group: login, register
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx
│   │   ├── (admin)/               # Route group: admin pages
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx
│   │   │   ├── announcements/
│   │   │   ├── activities/
│   │   │   ├── households/
│   │   │   ├── finance/           # Dues + Expenses combined
│   │   │   ├── reports/
│   │   │   ├── letters/
│   │   │   ├── users/
│   │   │   └── layout.tsx         # Admin sidebar layout
│   │   ├── (resident)/            # Route group: resident pages
│   │   │   ├── home/
│   │   │   ├── announcements/
│   │   │   ├── activities/
│   │   │   ├── my-dues/
│   │   │   ├── report/
│   │   │   ├── letter/
│   │   │   ├── profile/
│   │   │   └── layout.tsx         # Resident bottom-nav layout
│   │   ├── api/                   # API route handlers
│   │   │   └── auth/
│   │   │       └── [...nextauth]/
│   │   │           └── route.ts
│   │   ├── layout.tsx             # Root layout
│   │   ├── page.tsx               # Landing / redirect
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/                    # shadcn/ui components
│   │   └── shared/                # App-specific shared components
│   ├── lib/
│   │   ├── prisma.ts              # Prisma client singleton
│   │   ├── auth.ts                # NextAuth config
│   │   ├── auth-options.ts        # Auth providers & callbacks
│   │   └── utils.ts               # Utility functions
│   ├── types/
│   │   └── index.ts               # Shared TypeScript types
│   └── validations/
│       └── index.ts               # Zod schemas
├── public/
│   └── images/
├── .env.example                   # Template environment variables
├── .env.local                     # Local env (gitignored)
├── .gitignore
├── AGENTS.md
├── README.md
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── postcss.config.mjs
└── package.json
```

---

## 5. Rencana Implementasi Phase 0 — Project Setup

**Tujuan**: Project Next.js siap dikembangkan, semua tooling terpasang, database terhubung.

### Step 0.1: Initialize Next.js Project

```bash
npx -y create-next-app@latest ./ --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```

- App Router (bukan Pages Router)
- TypeScript strict mode
- Tailwind CSS bawaan
- ESLint bawaan
- `src/` directory

### Step 0.2: Install Dependencies

```bash
pnpm add prisma @prisma/client zod react-hook-form @hookform/resolvers next-auth@beta bcryptjs
pnpm add -D @types/bcryptjs prettier eslint-config-prettier
```

### Step 0.3: Setup Prisma

```bash
npx prisma init
```

- Konfigurasi `DATABASE_URL` di `.env.local`
- Setup `prisma/schema.prisma` dengan provider PostgreSQL

### Step 0.4: Setup Environment Variables

File `.env.example`:
```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/wargahub"

# NextAuth
NEXTAUTH_SECRET="generate-random-secret"
NEXTAUTH_URL="http://localhost:3000"
```

### Step 0.5: Setup Linting & Formatting

- Konfigurasi Prettier (`.prettierrc`)
- Konfigurasi ESLint dengan rules yang konsisten
- Tambahkan scripts di `package.json`: `lint`, `format`

### Step 0.6: Setup Prisma Client Singleton

File `src/lib/prisma.ts` — best practice untuk Next.js development agar tidak membuat koneksi berlebihan.

### Step 0.7: Update README.md

- Deskripsi project
- Cara setup development
- Cara menjalankan database
- Tech stack yang digunakan

#### Deliverables Phase 0:
- [x] Project bisa di-`pnpm dev` tanpa error
- [x] Prisma terhubung ke database
- [x] ESLint & Prettier berjalan
- [x] `.env.example` tersedia
- [x] README.md terupdate

---

## 6. Rencana Implementasi Phase 1 — Core Foundation (Database Schema)

**Tujuan**: Seluruh schema database MVP terdefinisi di Prisma, migration berhasil, dan seed data untuk admin pertama tersedia.

### Step 1.1: Entity Relationship Design

```mermaid
erDiagram
    RT {
        string id PK
        string name
        string rwNumber
        string address
        datetime createdAt
    }

    User {
        string id PK
        string email UK
        string name
        string passwordHash
        enum role
        string phone
        string rtId FK
        boolean isActive
        datetime createdAt
    }

    Household {
        string id PK
        string houseNumber
        string headOfHousehold
        string whatsappNumber
        int numberOfOccupants
        enum occupancyStatus
        string notes
        string rtId FK
        datetime createdAt
    }

    Announcement {
        string id PK
        string title
        text content
        enum status
        string authorId FK
        string rtId FK
        datetime publishedAt
        datetime createdAt
    }

    Activity {
        string id PK
        string title
        text description
        datetime date
        string location
        enum activityType
        enum status
        string createdById FK
        string rtId FK
        datetime createdAt
    }

    DuesCategory {
        string id PK
        string name
        int amount
        string period
        string rtId FK
        boolean isActive
        datetime createdAt
    }

    Payment {
        string id PK
        string duesCategoryId FK
        string householdId FK
        int amount
        string period
        string proofNote
        string recordedById FK
        string rtId FK
        datetime paidAt
        datetime createdAt
    }

    Expense {
        string id PK
        string description
        int amount
        string category
        string proofNote
        string recordedById FK
        string rtId FK
        datetime expenseDate
        datetime createdAt
    }

    IssueReport {
        string id PK
        string title
        text description
        enum category
        enum status
        string reporterId FK
        string rtId FK
        datetime createdAt
        datetime updatedAt
    }

    LetterRequest {
        string id PK
        enum letterType
        string purpose
        text notes
        enum status
        string requesterId FK
        string rtId FK
        datetime createdAt
        datetime updatedAt
    }

    RT ||--o{ User : "has members"
    RT ||--o{ Household : "has households"
    RT ||--o{ Announcement : "has announcements"
    RT ||--o{ Activity : "has activities"
    RT ||--o{ DuesCategory : "has dues categories"
    RT ||--o{ Payment : "has payments"
    RT ||--o{ Expense : "has expenses"
    RT ||--o{ IssueReport : "has issue reports"
    RT ||--o{ LetterRequest : "has letter requests"
    User ||--o{ Announcement : "authors"
    User ||--o{ Activity : "creates"
    User ||--o{ Payment : "records"
    User ||--o{ Expense : "records"
    User ||--o{ IssueReport : "reports"
    User ||--o{ LetterRequest : "requests"
    Household ||--o{ Payment : "pays"
    DuesCategory ||--o{ Payment : "categorizes"
```

### Step 1.2: Prisma Schema (`prisma/schema.prisma`)

Implementasi lengkap semua model dari ERD di atas, termasuk:

- **Enums**: `Role`, `OccupancyStatus`, `AnnouncementStatus`, `ActivityType`, `ActivityStatus`, `IssueCategory`, `IssueStatus`, `LetterType`, `LetterStatus`
- **Models**: `RT`, `User`, `Household`, `Announcement`, `Activity`, `DuesCategory`, `Payment`, `Expense`, `IssueReport`, `LetterRequest`
- **Indexes**: Pada foreign keys dan field yang sering di-query (rtId, email, status)
- **Relations**: Semua relasi antar model terdefinisi jelas

### Step 1.3: Enum Definitions

```typescript
// Di Prisma schema
enum Role {
  SUPER_ADMIN
  RT_ADMIN
  RW_ADMIN
  TREASURER
  RESIDENT
}

enum OccupancyStatus {
  OWNER        // Pemilik
  RENTER       // Penyewa/Kontrak
  BOARDING     // Kost
}

enum AnnouncementStatus {
  DRAFT
  PUBLISHED
  ARCHIVED
}

enum ActivityType {
  KERJA_BAKTI
  RONDA
  POSYANDU
  RAPAT
  OLAHRAGA
  PERAYAAN     // 17 Agustus, dll
  OTHER
}

enum ActivityStatus {
  UPCOMING
  ONGOING
  COMPLETED
  CANCELLED
}

enum IssueCategory {
  STREET_LAMP
  DRAINAGE
  TRASH
  ROAD_DAMAGE
  SECURITY
  FLOOD
  OTHER
}

enum IssueStatus {
  SUBMITTED
  REVIEWED
  IN_PROGRESS
  RESOLVED
  REJECTED
}

enum LetterType {
  DOMICILE
  SKCK_INTRO
  BUSINESS
  MOVING
  OTHER
}

enum LetterStatus {
  SUBMITTED
  PROCESSING
  READY
  REJECTED
}
```

### Step 1.4: Seed Script (`prisma/seed.ts`)

Seed script yang akan membuat:
1. Satu RT default (misalnya "RT 001 / RW 005")
2. Satu SUPER_ADMIN user (email: `admin@wargahub.local`, password: `changeme`)
3. Beberapa sample household (5 rumah)
4. Beberapa sample announcement

### Step 1.5: Run Migration & Verify

```bash
npx prisma migrate dev --name init
npx prisma db seed
npx prisma studio  # Visual verification
```

#### Deliverables Phase 1:
- [x] `prisma/schema.prisma` lengkap dengan semua model & enum
- [x] Migration berhasil dijalankan
- [x] Seed data tersedia (admin pertama + sample data)
- [x] Prisma Studio bisa menampilkan data
- [x] ERD terdokumentasi

---

## 7. Verification Plan

### Phase 0 Verification
1. `pnpm dev` — dev server berjalan tanpa error di `localhost:3000`
2. `pnpm lint` — tidak ada linting error
3. `pnpm build` — build berhasil tanpa error
4. File `.env.example` tersedia dengan semua variabel yang dibutuhkan

### Phase 1 Verification
1. `npx prisma migrate dev` — migration berhasil
2. `npx prisma db seed` — seed data berhasil
3. `npx prisma studio` — semua tabel dan relasi terlihat
4. Query test sederhana untuk memverifikasi relasi antar model

---

## 8. Open Questions

> [!IMPORTANT]
> ### Q1: Database Provider
> Apakah menggunakan **Supabase** (hosted, free tier, termasuk Auth & Storage) atau **PostgreSQL lokal** (via Docker)? Ini mempengaruhi setup di Phase 0 dan kemungkinan menggunakan Supabase Auth alih-alih NextAuth.

> [!IMPORTANT]
> ### Q2: User Registration Flow
> Bagaimana warga (RESIDENT) mendaftar?
> - **Opsi A**: Admin membuat akun untuk setiap warga (invite-only)
> - **Opsi B**: Self-registration, lalu admin meng-approve
> - **Opsi C**: Self-registration terbuka (kurang aman untuk konteks RT/RW)

> [!NOTE]
> ### Q3: File Upload Scope
> Requirements menyebut "upload payment proof". Untuk MVP, apakah cukup **text-based reference** (nomor transfer, catatan) terlebih dahulu, dan file upload ditambahkan nanti?

> [!NOTE]
> ### Q4: Multi-RT Support
> Apakah MVP perlu support **beberapa RT** dalam satu deployment, atau cukup **single-RT** dulu? Ini mempengaruhi apakah kita perlu model `RT` dan `rtId` di setiap entity.

> [!NOTE]
> ### Q5: Deployment Target
> Apakah ada preferensi deployment? (Vercel, Railway, VPS sendiri, Supabase hosting?)

> [!NOTE]
> ### Q6: Tailwind CSS Version
> Anda menyebut ingin Tailwind CSS. Apakah menggunakan **Tailwind CSS v4** (terbaru, bawaan Next.js create-next-app terbaru) atau **v3**? Saya rekomendasikan v4 karena sudah default di Next.js 15.

> [!NOTE]
> ### Q7: shadcn/ui
> Apakah Anda setuju menggunakan **shadcn/ui** sebagai component library? Ini akan sangat mempercepat development UI (Button, Card, Dialog, Table, Form, dll) dan sepenuhnya customizable.
