# SooqJordan – Architecture Plan (`docs/ARCHITECTURE.md`)

## 1. Architectural Pattern: Modular Monolith
SooqJordan is engineered as a **Modular Monolith** inside a **pnpm Monorepo**, optimized for a medium-to-large scale marketplace (10,000+ active users) hosted on a 4 vCPU / 8 GB RAM Ubuntu 24.04 LTS VPS.

```text
[ Desktop / Mobile Browser (RTL ar-JO) ]
                  │
                  ▼
     [ Nginx 1.27 + Let's Encrypt SSL ]
         ├── /           ──► Next.js 15 App Router (SSR / SEO)
         ├── /api/v1/*   ──► NestJS 11 REST API + Swagger
         └── /socket.io/ ──► NestJS WebSocket Gateway
                                  │
        ┌─────────────────────────┼─────────────────────────┐
        ▼                         ▼                         ▼
[ PostgreSQL 16 ]           [ Redis 7.4 ]          [ S3 Object Storage ]
Relational Data & FTS       Cache & Sessions       Ad Images & Media
```

## 2. Royal Navy Brand Design System
- **Primary Navy:** `#1E3A8A` (`--color-primary`)
- **Deep Navy:** `#142B63` (`--color-primary-dark`)
- **Accent Blue:** `#3B82F6` (`--color-primary-light`)
- **Premium Gold:** `#D6A84B` (`--color-gold` - strictly for featured listing accents)
- **Background:** `#F8FAFC` (`--color-background`)
- **Surface:** `#FFFFFF` (`--color-surface`)

## 3. Jordanian Localization Enforcement
- **Country:** Jordan (`JO`)
- **Currency:** Jordanian Dinar (`JOD` / `د.أ`)
- **Phone Prefix:** `+962` (`^\\+9627[789]\\d{7}$`)
- **Timezone:** `Asia/Amman`
- **No Saudi cities, regions, or currency defaults exist anywhere in the system.**
