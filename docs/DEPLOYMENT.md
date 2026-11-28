# SooqJordan – VPS Deployment Guide (`docs/DEPLOYMENT.md`)

## 1. Recommended VPS Specifications
- **CPU:** 4 vCPU
- **RAM:** 8 GB
- **Storage:** 160 GB NVMe SSD
- **OS:** Ubuntu Server 24.04 LTS
- **Media Storage:** External S3-Compatible Object Storage (AWS S3 / Cloudflare R2 / DigitalOcean Spaces)

## 2. Production Deployment with Docker Compose
1. Clone the repository onto the VPS:
   ```bash
   git clone https://github.com/helmy412/sooq_jordan.git
   cd sooq_jordan
   cp .env.example .env
   ```
2. Update `.env` with strong secrets for `POSTGRES_PASSWORD`, `REDIS_PASSWORD`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, and S3 credentials.
3. Build and start the production stack:
   ```bash
   docker compose up -d --build
   ```
4. Apply Prisma migrations and seed the Jordanian reference data:
   ```bash
   docker compose exec api npx prisma migrate deploy
   ```

## 3. Port & Network Isolation
- Only **Nginx** exposes port `80` (and `443` with Let's Encrypt Certbot).
- **PostgreSQL (`5432`)** and **Redis (`6379`)** are bound exclusively to the internal Docker bridge network (`sooqjordan_internal`) and are never exposed to the public internet in production.
