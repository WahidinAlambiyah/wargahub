# WargaHub

Platform administrasi RT/RW digital — membantu pengurus dan warga mengelola pengumuman, kegiatan, iuran, laporan masalah, dan pengajuan surat.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Database**: PostgreSQL via Supabase
- **ORM**: Prisma
- **Auth**: Auth.js / NextAuth v5
- **Validation**: Zod + React Hook Form
- **Deployment**: Vercel + Supabase

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [pnpm](https://pnpm.io/) v9+
- [Supabase](https://supabase.com/) account (free tier)

## Getting Started

### 1. Clone Repository

```bash
git clone https://github.com/WahidinAlambiyah/wargahub.git
cd wargahub
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Setup Environment Variables

```bash
cp .env.example .env.local
```

Edit `.env.local` and fill in:

- `DATABASE_URL` — Supabase PostgreSQL connection string (pooled, port 6543)
- `DIRECT_URL` — Supabase PostgreSQL direct connection (non-pooled, port 5432)
- `NEXTAUTH_SECRET` — Generate with `openssl rand -base64 32`
- `NEXTAUTH_URL` — `http://localhost:3000` for local development

### 4. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |
| `pnpm format` | Format code with Prettier |
| `pnpm format:check` | Check code formatting |
| `pnpm prisma:studio` | Open Prisma Studio (database GUI) |

## Project Structure

```
src/
├── app/                   # Next.js App Router pages
│   ├── (auth)/            # Auth pages (login) — Phase 2
│   ├── (admin)/           # Admin pages — Phase 2+
│   ├── (resident)/        # Resident pages — Phase 2+
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Landing page
│   └── globals.css        # Tailwind + shadcn/ui theme
├── components/
│   ├── ui/                # shadcn/ui components
│   └── shared/            # App-specific shared components
├── lib/
│   ├── prisma.ts          # Prisma client singleton
│   └── utils.ts           # Utility functions
├── types/                 # Shared TypeScript types
└── validations/           # Zod validation schemas
prisma/
├── schema.prisma          # Database schema
└── migrations/            # Database migrations
```

## Documentation

- [Requirements](docs/requirements.md)
- [Design](docs/design.md)
- [Tasks](docs/tasks.md)

## License

Private — All rights reserved.
