# SooqJordan – REST API Reference (`docs/API.md`)

Base URL: `/api/v1`  
Interactive Swagger UI: `/api/docs`

## 1. Health & Localization
- `GET /api/v1/health` — Returns system status, database connectivity, and Jordanian localization config (`JO`, `JOD`, `ar-JO`, `Asia/Amman`).

## 2. Jordanian Locations (Governorates & Cities)
- `GET /api/v1/locations/governorates` — Returns all 12 Jordanian Governorates with their nested active cities/districts.
- `GET /api/v1/locations/governorates/:governorateId/cities` — Returns cities/districts belonging strictly to the selected Governorate.

## 3. Marketplace Categories
- `GET /api/v1/categories` — Returns the 12 official SooqJordan main categories and their subcategories.

## 4. Vehicles (Brands, Models, Categories & Search Filters)
- `GET /api/v1/vehicles/brands` — Returns all 42 vehicle brands in Arabic and English with their models.
- `GET /api/v1/vehicles/brands/:brandId/models` — Returns models belonging strictly to the selected vehicle brand.
- `GET /api/v1/vehicles/categories` — Returns the 13 Jordanian vehicle categories (`صالون`, `دفع رباعي / جيب`, `هاتشباك`, `بك أب`, etc.).
- `GET /api/v1/vehicles/attributes` — Returns database-backed filter options (Fuel type, Transmission, Import Origin, Jordanian Customs Status).
- `GET /api/v1/vehicles/listings` — Filters vehicle listings by Governorate, City, Brand, Model, Year range, Price in JOD, Mileage, Fuel type, Transmission, Import Origin, and Customs Status.

## 5. Classified Ads
- `GET /api/v1/ads/latest` — Returns latest active advertisements priced in JOD (`د.أ`) with featured ads prioritized.
- `GET /api/v1/ads/:id` — Full ad detail: all images, description, price in JOD, seller info, and vehicle/real-estate specifications.

## 6. Authentication & Authorisation (JWT + Argon2id)
- `POST /api/v1/auth/register` — Register with Jordanian `+9627XXXXXXXX` phone and/or email. Password hashed with Argon2id; returns `{ user, accessToken, refreshToken }`.
- `POST /api/v1/auth/login` — Login by phone or email.
- `POST /api/v1/auth/refresh` — Rotate access + refresh tokens (hashed refresh token verified with Argon2id).
- `POST /api/v1/auth/logout` — Revoke the stored refresh token.
- Public endpoints are marked `@Public()`; protected endpoints require `Authorization: Bearer <accessToken>`; admin endpoints additionally require the `ADMIN` or `MODERATOR` role.

## 7. Users, Favorites, Reports & Chat
- `GET /api/v1/users/:id/profile` — Public user profile with their active listings.
- `GET /api/v1/favorites/user/:userId`, `POST /api/v1/favorites`, `DELETE /api/v1/favorites/:userId/:adId`
- `POST /api/v1/reports`, `GET /api/v1/reports`
- `GET /api/v1/chat/conversations/:userId`, `GET /api/v1/chat/conversations/:conversationId/messages`, `POST /api/v1/chat/messages`
- Socket.IO namespace: `/chat` — events `joinConversation`, `sendMessage`, `newMessage`.

## 8. Advanced Search (PostgreSQL FTS + Trigram)
- `GET /api/v1/ads/search?query=كيا نيرو&governorateId=...&priceFrom=...&sortBy=PRICE_ASC&page=1&limit=20`
  - Arabic-aware partial/typo-tolerant search backed by the migration `database/migrations/20261123_add_arabic_fts_and_trigram.sql`.
  - Filtering by category, governorate, city, price range (JOD), featured flag; sorting by newest or price; pagination (max 50 per page).

## 9. Admin Management
- `GET /api/v1/admin/stats` — Returns counts of Jordanian Governorates, Locations, Categories, Brands, Models, Ads, and Users.
- `POST /api/v1/admin/vehicles/brands` — Dynamically add a new vehicle brand without modifying source code.
- `PATCH /api/v1/admin/vehicles/brands/:id/toggle` — Enable/disable a vehicle brand.
- `POST /api/v1/admin/vehicles/models` — Dynamically add a new vehicle model linked to a brand.
- `PATCH /api/v1/admin/vehicles/models/:id/toggle` — Enable/disable a vehicle model.
