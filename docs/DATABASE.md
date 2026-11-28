# SooqJordan – Database Design (`docs/DATABASE.md`)

## 1. Database Engine & ORM
- **Database:** PostgreSQL 16
- **ORM:** Prisma (`database/prisma/schema.prisma`)
- **Image Storage Policy:** Binary images are **never** stored inside PostgreSQL. The `ad_images` table stores only the S3 object key (`s3_key`) and public CDN URL (`image_url`).

## 2. Core Tables (17 Relational Tables)

| Table | Purpose | Key Constraints & Indexes |
|---|---|---|
| `users` | Marketplace users, dealers, moderators & admins | Unique `phone` (`+962...`), `email`, Argon2 password hash |
| `governorates` | The 12 Jordanian Governorates | Unique `name_ar`, `name_en`, `slug`, `country_code = 'JO'` |
| `locations` | Jordanian Districts, Cities & Towns | FK `governorate_id`, self-referencing `parent_id`, unique `(governorate_id, name_ar)` |
| `categories` | 12 Main Marketplace Categories & Subcategories | Self-referencing `parent_id`, unique `slug` |
| `vehicle_categories` | 13 Jordanian Vehicle Body Categories | Unique `slug`, `body_type` |
| `vehicle_brands` | 42 Jordanian Market Vehicle Brands (Arabic + English) | Unique `name_ar`, `name_en`, `slug`, indexed `is_popular` |
| `vehicle_models` | Relational Vehicle Models linked to `vehicle_brands` | FK `brand_id`, unique `(brand_id, name_en)` |
| `vehicle_attributes` | Dynamic filter attributes (Fuel, Transmission, Origin, Customs) | Unique `(attribute_key, option_value)` |
| `ads` | Core classified advertisements priced strictly in `JOD` | FKs to `users`, `categories`, `governorates`, `locations` |
| `ad_images` | S3 Object keys and image ordering for each ad | FK `ad_id` (Cascade delete) |
| `vehicle_listings` | 1:1 Vehicle details for vehicle ads | FKs to `ads`, `vehicle_brands`, `vehicle_models`, `vehicle_categories` |
| `real_estate` | 1:1 Property details for real estate ads | FK `ad_id`, property type, purpose, area in SQM |
| `conversations` | Buyer-Seller chat threads per Ad | Unique `(ad_id, buyer_id, seller_id)` |
| `messages` | Real-time chat messages | FK `conversation_id`, `sender_id` |
| `favorites` | Saved user favorite ads | Unique `(user_id, ad_id)` |
| `reports` | Flagged/reported ads for moderation | FK `ad_id`, `reporter_id`, indexed `status` |
| `payments`, `subscriptions`, `notifications`, `admin_logs` | Billing in JOD, alerts, and audit trail | Indexed by user and timestamp |

## 3. Verified Jordanian Administrative Hierarchy
- All **12 Jordanian Governorates** are seeded: عمّان، إربد، الزرقاء، البلقاء، مادبا، جرش، عجلون، المفرق، الكرك، الطفيلة، معان، العقبة.
- Administrative accuracy is enforced: for example, **الرصيفة (Russeifa)** is seeded strictly under **محافظة الزرقاء (Zarqa Governorate)** and is not duplicated under Amman.
