# MedAxis — India's Most Complete Clinical Management Platform

MedAxis is a comprehensive, modular Clinical Management Platform built for the Indian healthcare ecosystem. From OPD to IPD, EMR to AI Clinical Engine, MedAxis covers all 20 essential modules needed to run a modern healthcare facility.

## 🏗️ Architecture

```
/home/vivek/
├── apps/
│   ├── web/                    # Next.js 14+ App Router frontend
│   └── api/                    # Express.js REST API
├── packages/
│   ├── db/                     # Prisma ORM + PostgreSQL
│   ├── shared/                 # Shared types, constants & utilities
│   └── ai/                     # AI Provider abstraction layer
├── docker-compose.yml          # PostgreSQL 16 + Redis 7
├── turbo.json                  # Turborepo pipeline config
└── pnpm-workspace.yaml         # Monorepo workspace definition
```

## 🚀 Quick Start

```bash
# Clone the repository
git clone <repo-url>
cd vivek

# One-command setup (installs deps, starts Docker, sets up DB)
pnpm setup

# Start development servers
pnpm dev
```

The setup command will:
1. Install all dependencies with pnpm
2. Start PostgreSQL and Redis containers
3. Generate Prisma client
4. Push database schema

## 🛠️ Tech Stack

- **Monorepo**: pnpm workspaces + Turborepo
- **Frontend**: Next.js 14+ App Router, TypeScript, Tailwind CSS, shadcn/ui
- **API**: Express.js + TypeScript
- **Database**: PostgreSQL 16 via Prisma ORM
- **Cache/Realtime**: Redis 7
- **Auth**: NextAuth.js + JWT (Task 3)
- **AI**: OpenAI, Google Gemini, Self-hosted models (Task 4)

## 📦 Module List (All 20)

| # | Module | Description | Status |
|---|--------|-------------|--------|
| 1 | **Clinical Dashboard** | Centralized view of all activities | 🚧 |
| 2 | **Patient Registration** | Patient records with ABHA integration | 🚧 |
| 3 | **Queue Management** | Real-time OPD queue with tokens | 🚧 |
| 4 | **EMR** | Electronic Medical Records | 🚧 |
| 5 | **Smart Prescription** | AI-assisted prescriptions | 🚧 |
| 6 | **Billing & Insurance** | Complete billing & claims | 🚧 |
| 7 | **Lab Management** | Test ordering & reporting | 🚧 |
| 8 | **Pharmacy** | Medicine dispensing & inventory | 🚧 |
| 9 | **Radiology & Imaging** | DICOM & image management | 🚧 |
| 10 | **Telemedicine** | Video consultations | 🚧 |
| 11 | **IPD Management** | In-patient department | 🚧 |
| 12 | **Staff & HRM** | Human resource management | 🚧 |
| 13 | **Attendance** | Staff attendance & leaves | 🚧 |
| 14 | **Inventory & Stores** | Supplies & equipment | 🚧 |
| 15 | **Reports & Analytics** | BI & analytics | 🚧 |
| 16 | **Patient Portal** | Self-service portal | 🚧 |
| 17 | **Communication Hub** | SMS, WhatsApp, internal chat | 🚧 |
| 18 | **Referral Management** | Specialist network | 🚧 |
| 19 | **Compliance & Legal** | Regulatory & audit | 🚧 |
| 20 | **AI Clinical Engine** | AI decision support | 🚧 |

🚧 = Under Development | ✅ = Ready

## 🧑‍⚕️ User Roles

| Role | Access |
|------|--------|
| **Super Admin** | All modules + System settings |
| **Admin** | All modules except settings |
| **Doctor** | Dashboard, Patients, EMR, Prescriptions, Lab, Radiology, IPD, AI Engine |
| **Nurse** | Dashboard, Patients, EMR, Prescriptions, Lab, IPD, Inventory |
| **Receptionist** | Dashboard, Patients, Queue, Billing, Telemedicine |
| **Lab Technician** | Dashboard, Patients, Lab |
| **Pharmacist** | Dashboard, Pharmacy, Prescriptions, Inventory |
| **Radiologist** | Dashboard, Patients, Radiology, EMR |
| **Patient** | Patient Portal, Telemedicine |

## 🗂️ Development Workflow

```bash
# Install dependencies
pnpm install

# Start infrastructure (PostgreSQL + Redis)
pnpm docker:up

# Database operations
pnpm db:generate    # Generate Prisma client
pnpm db:push        # Push schema changes (dev)
pnpm db:migrate     # Create migration
pnpm db:studio      # Open Prisma Studio

# Start development servers
pnpm dev            # Starts web (3000) and api (4000)

# Build for production
pnpm build

# Linting & type checking
pnpm lint
pnpm type-check
```

## 🔧 Environment Variables

Copy `.env.example` to `.env` and configure:

```env
# Database
DATABASE_URL=postgresql://medaxis:medaxis_dev@localhost:5432/medaxis_dev

# Redis
REDIS_URL=redis://localhost:6379

# NextAuth (for Task 3)
NEXTAUTH_SECRET=your-secret-key-min-32-chars
NEXTAUTH_URL=http://localhost:3000

# API
API_PORT=4000
API_URL=http://localhost:4000
NEXT_PUBLIC_API_URL=http://localhost:4000

# AI Providers (for Task 4)
OPENAI_API_KEY=sk-...
GOOGLE_AI_API_KEY=...

# India-specific (ABHA integration)
ABHA_API_URL=https://healthidsbx.abdm.gov.in/api
ABHA_CLIENT_ID=your-client-id
ABHA_CLIENT_SECRET=your-client-secret
```

## 🌐 API Endpoints

### Health Check
```
GET http://localhost:4000/api/health
```

Response:
```json
{
  "success": true,
  "data": {
    "status": "healthy",
    "timestamp": "2024-01-15T10:30:00.000Z",
    "version": "1.0.0",
    "uptime": 3600,
    "services": {
      "database": { "status": "connected", "latencyMs": 5 },
      "redis": { "status": "connected", "latencyMs": 2 }
    }
  }
}
```

### API v1 Routes (Coming in Task 3)
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/register`
- `GET /api/v1/users`
- `GET /api/v1/patients`
- `POST /api/v1/prescriptions`
- `GET /api/v1/appointments`
- ...and more

## 🧪 Testing

```bash
# Run all tests
pnpm test

# Run specific package tests
pnpm --filter @medaxis/api test
pnpm --filter @medaxis/web test
```

## 📱 Frontend Routes

| Route | Description |
|-------|-------------|
| `/login` | Authentication page |
| `/dashboard` | Clinical Dashboard |
| `/patients` | Patient Registration |
| `/queue` | Queue Management |
| `/emr` | Electronic Medical Records |
| `/prescriptions` | Smart Prescriptions |
| `/billing` | Billing & Insurance |
| `/lab` | Lab Management |
| `/pharmacy` | Pharmacy |
| `/radiology` | Radiology & Imaging |
| `/telemedicine` | Video Consultations |
| `/ipd` | IPD Management |
| `/staff` | Staff & HRM |
| `/attendance` | Attendance |
| `/inventory` | Inventory |
| `/reports` | Reports & Analytics |
| `/patient-portal` | Patient Portal |
| `/communication` | Communication Hub |
| `/referrals` | Referrals |
| `/compliance` | Compliance |
| `/ai-engine` | AI Clinical Engine |

## 🎨 Design System

- **Primary**: Deep Blue (#1e40af) — Trust, Medical
- **Secondary**: Teal (#0d9488) — Health, Wellness
- **Accent**: Amber (#f59e0b) — Alerts, Warnings
- **Danger**: Red (#dc2626) — Critical Alerts
- **Success**: Green (#16a34a) — Completed, Healthy

## 📚 Documentation

- [Architecture Decision Records](docs/adr/)
- [API Documentation](docs/api/)
- [Component Library](https://ui.shadcn.com/)

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/amazing-feature`
2. Commit changes: `git commit -m 'Add amazing feature'`
3. Push to branch: `git push origin feature/amazing-feature`
4. Open a Pull Request

## 📄 License

[MIT](LICENSE) — MedAxis Team

---

Built with ❤️ for the Indian Healthcare Ecosystem
