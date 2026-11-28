# SooqJordan – Security & Validation Standards (`docs/SECURITY.md`)

1. **Authentication & Password Hashing:**
   - JWT Access Tokens (15m) + Rotating Refresh Tokens (7d).
   - Passwords and Refresh Tokens hashed with **Argon2**.
2. **Strict Input & Relational Validation:**
   - NestJS Global `ValidationPipe` with `whitelist: true` and `forbidNonWhitelisted: true`.
   - Jordanian mobile numbers validated against `^\+9627[789]\d{7}$`.
   - Relational integrity enforced in both Service layer and PostgreSQL Foreign Keys (`Location` must belong to `Governorate`; `VehicleModel` must belong to `VehicleBrand`).
3. **Global Authentication & RBAC Guards:**
   - `JwtAuthGuard` is registered globally and honours the `@Public()` decorator for read-only browse endpoints.
   - `RolesGuard` enforces `ADMIN` / `MODERATOR` roles on the whole `admin` controller.
3b. **Rate Limiting & Abuse Protection:**
   - `@nestjs/throttler` global rate limiting guard configured on all endpoints.
4. **Container & Infrastructure Security:**
   - Production Dockerfiles (`Dockerfile.api`, `Dockerfile.web`) run as non-root users (`nestjs`, `nextjs`).
   - PostgreSQL and Redis ports are not published publicly in `docker-compose.yml`.
   - Images and uploaded files are stored in S3 Object Storage, never inside PostgreSQL.
