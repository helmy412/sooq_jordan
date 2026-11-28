# SooqJordan – سوق الأردن 🇯🇴

**منصة الإعلانات المبوبة والبيع والشراء للمملكة الأردنية الهاشمية**  
مستوحاة من سهولة وتجربة منصات الإعلانات المبوبة الكبرى، ومصممة ومخصصة بالكامل للسوق الأردني (المحافظات الـ 12، العملة: الدينار الأردني `JOD / د.أ`، مفتاح الهاتف: `+962`) مع هوية بصرية رسمية باللون الأزرق الملكي (**Royal Navy Blue `#1E3A8A`**) والذهبي للإعلانات المميزة (**Premium Gold `#D6A84B`**).

---

## 1. المعمارية والتقنيات المعتمدة (Tech Stack)

| الطبقة | التقنية |
|---|---|
| **Monorepo** | `pnpm` Workspaces (`apps/web`, `apps/api`, `packages/shared`, `packages/config`, `database`) |
| **Frontend** | Next.js 15 (App Router) + React 19 + TypeScript Strict + Tailwind CSS 4 (RTL `ar-JO`) |
| **Backend** | NestJS 11 Modular Monolith + REST API + Swagger (`/api/docs`) + Socket.IO |
| **Database & ORM** | PostgreSQL 16 + Prisma ORM (`database/prisma/schema.prisma`) |
| **Cache** | Redis 7.4 |
| **Storage** | S3-Compatible Object Storage (لا يتم تخزين الصور داخل PostgreSQL) |
| **Infrastructure** | Docker + Docker Compose + Nginx Reverse Proxy |
| **Testing** | Jest (Unit/Integration) + Playwright (E2E) |

---

## 2. هيكل المشروع (Monorepo Directory Structure)

```text
sooqjordan/
├── apps/
│   ├── web/                 # Next.js App Router (RTL Arabic + Royal Navy Design System)
│   └── api/                 # NestJS Modular Monolith Backend
├── packages/
│   ├── shared/              # Shared Jordan Localization constants, types & JOD currency formatter
│   └── config/              # Shared TypeScript strict configurations
├── database/
│   ├── prisma/
│   │   └── schema.prisma    # Full PostgreSQL relational schema (17 tables)
│   └── seeds/
│       ├── jordan-reference-data.ts  # 12 Governorates, 65+ Cities, 12 Categories, 42 Brands, Models
│       └── seed.ts          # Idempotent Prisma Seed Runner
├── infrastructure/
│   ├── docker/
│   │   ├── Dockerfile.api   # Production non-root NestJS image
│   │   └── Dockerfile.web   # Production non-root Next.js image
│   └── nginx/
│       └── nginx.conf       # Reverse proxy for Web, REST API & Socket.IO
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DATABASE.md
│   ├── API.md
│   ├── DEPLOYMENT.md
│   └── SECURITY.md
├── docker-compose.yml
├── pnpm-workspace.yaml
├── .env.example
└── README.md
```

---

### المرحلة 2 – الوحدات المكتملة حالياً
- **المصادقة والصلاحيات:** `POST /api/v1/auth/register|login|refresh|logout` بـ JWT وتشفير Argon2id وحماية المسارات بحrase `JwtAuthGuard` و `RolesGuard` مع `@Public()` للصفحات العامة.
- **البحث المتقدم:** `GET /api/v1/ads/search` مع Full-Text Search و Trigram للعربية (`database/migrations/20261123_add_arabic_fts_and_trigram.sql`).
- **المحادثات الفورية:** Socket.IO على namespace `/chat` مع أحداث `joinConversation` و `sendMessage` و `newMessage`.
- **الواجهات:** صفحات `/auth` و `/messages` مربوطان بالهوية نفسها (Royal Navy + Premium Gold).

## 3. التثبيت والتشغيل (Installation & Startup Commands)

### المتطلبات الأساسية
- **Node.js 24 LTS** (أو أحدث)
- **pnpm 9+** (`corepack enable && corepack prepare pnpm@latest --activate`)
- **Docker & Docker Compose** (لتشغيل PostgreSQL و Redis أو النشر الكامل)

### خطوات التشغيل المحلي (Development)

1. **إعداد ملف البيئة:**
   ```bash
   cp .env.example .env
   ```

2. **تثبيت الحزم في جميع حزم الـ Monorepo:**
   ```bash
   pnpm install
   ```

3. **تشغيل قاعدة البيانات PostgreSQL و Redis عبر Docker:**
   ```bash
   docker compose up -d postgres redis
   ```

4. **توليد Prisma Client وتشغيل الـ Migrations وإدخال البيانات الأردنية (Seed):**
   ```bash
   pnpm db:generate
   pnpm db:migrate
   pnpm db:seed
   # اختياري: إعلانات سيارات أردنية تجريبية مخزنة فعلياً في PostgreSQL بالدينار الأردني
   pnpm db:seed:ads
   # إعلانات تجريبية غنية (سيارات، عقارات، أثاث وطاولات، حمام وطيور، جوالات، أجهزة، معدات ثقيلة...)
   pnpm db:seed:market
   ```

> صور الإعلانات التجريبية مجانية من **Pexels** ومحفوظة محلياً في `apps/web/public/media/` (وليست نسخاً من صور مواقع أخرى محمية). تُخزَّن مفاتيح/روابط الصور في PostgreSQL فقط، ولا تُخزَّن الصور داخل قاعدة البيانات.

5. **تشغيل الواجهة الأمامية (Next.js) والخلفية (NestJS):**
   ```bash
   pnpm dev
   ```
   - الواجهة الأمامية (Next.js): `http://localhost:3000`
   - الواجهة البرمجية (NestJS API): `http://localhost:4000/api/v1`
   - توثيق Swagger API: `http://localhost:4000/api/docs`
   - فحص صحة النظام: `http://localhost:4000/api/v1/health`

### أوامر الفحص والاختبار والبناء الإنتاجي

```bash
pnpm typecheck     # فحص TypeScript Strict في جميع الحزم
pnpm test          # تشغيل اختبارات الوحدة (Jest) للتحقق من العلاقات الأردنية
pnpm build         # بناء الإنتاج لكل من Shared و NestJS API و Next.js Web
pnpm test:e2e      # تشغيل اختبارات Playwright لواجهة الموقع
```
