# Drishti Digital Library - Self Study Center Website

## Project Overview
- **Name**: Drishti Digital Library
- **Goal**: Professional website for a self-study center with admin panel for content management
- **Features**: Hero slider, shifts display, facilities, gallery, Google map, contact form, admin panel

## Live URLs
- **Preview**: https://3000-i5ycdfunypbps1rq31vxg-2b54fc91.sandbox.novita.ai
- **Admin Panel**: https://3000-i5ycdfunypbps1rq31vxg-2b54fc91.sandbox.novita.ai/admin

## Default Admin Credentials
```
Username: admin
Password: drishti@2026
```

**Note**: These credentials can be changed via Cloudflare environment variables after deployment.

## Features

### Public Website
- ✅ Beautiful hero slider with auto-play
- ✅ Study shifts display with icons
- ✅ Facilities showcase
- ✅ Image gallery with hover effects
- ✅ Google Maps integration
- ✅ Contact/Enquiry form
- ✅ WhatsApp floating button
- ✅ Social media links
- ✅ Terms & Conditions page (for Payment Gateway)
- ✅ Privacy Policy page (for Payment Gateway)
- ✅ Refund Policy page (for Payment Gateway)
- ✅ Desktop-first responsive design (fixed 1200px width)

### Admin Panel
- ✅ Secure login with credentials
- ✅ Site settings management (logo, name, phone, email, address)
- ✅ Hero slides management (add, edit, delete)
- ✅ Gallery images management
- ✅ Social links management
- ✅ Study shifts management
- ✅ Facilities management
- ✅ View enquiries from contact form

## Tech Stack
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Hono (TypeScript)
- **Database**: Cloudflare D1 (SQLite)
- **Build**: Vite
- **Deployment**: Cloudflare Pages

## Project Structure
```
webapp/
├── src/
│   └── index.tsx          # Hono backend API
├── public/
│   ├── index.html         # Main homepage
│   ├── admin.html         # Admin panel
│   ├── terms.html         # Terms & Conditions
│   ├── privacy.html       # Privacy Policy
│   └── refund.html        # Refund Policy
├── migrations/
│   └── 0001_initial_schema.sql  # Database schema
├── seed.sql               # Initial data
├── wrangler.jsonc         # Cloudflare config
├── vite.config.ts         # Build config
├── ecosystem.config.cjs   # PM2 config
└── package.json
```

## API Endpoints

### Public APIs
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/settings | Get site settings |
| GET | /api/hero-slides | Get active hero slides |
| GET | /api/gallery | Get gallery images |
| GET | /api/social-links | Get social links |
| GET | /api/shifts | Get study shifts |
| GET | /api/facilities | Get facilities |
| POST | /api/enquiry | Submit contact form |

### Admin APIs (Require Authentication)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/admin/login | Admin login |
| GET/PUT | /api/admin/settings/:key | Manage settings |
| GET/POST/PUT/DELETE | /api/admin/hero-slides | Manage slides |
| GET/POST/PUT/DELETE | /api/admin/gallery | Manage gallery |
| GET/POST/PUT/DELETE | /api/admin/social-links | Manage social |
| GET/POST/PUT/DELETE | /api/admin/shifts | Manage shifts |
| GET/POST/PUT/DELETE | /api/admin/facilities | Manage facilities |
| GET/DELETE | /api/admin/enquiries | View enquiries |

## Cloudflare Deployment

### Step 1: Setup Cloudflare API Key
1. Go to Cloudflare Dashboard > My Profile > API Tokens
2. Create token with "Edit Cloudflare Workers" permission
3. Configure in deployment settings

### Step 2: Create D1 Database
```bash
npx wrangler d1 create drishti-library-db
```
Copy the `database_id` and update `wrangler.jsonc`

### Step 3: Apply Migrations
```bash
npx wrangler d1 migrations apply drishti-library-db
npx wrangler d1 execute drishti-library-db --file=./seed.sql
```

### Step 4: Create Pages Project
```bash
npx wrangler pages project create drishti-library --production-branch main
```

### Step 5: Deploy
```bash
npm run build
npx wrangler pages deploy dist --project-name drishti-library
```

### Step 6: Set Admin Credentials (Important!)
```bash
# Set custom admin username
npx wrangler pages secret put ADMIN_USERNAME --project-name drishti-library

# Set custom admin password
npx wrangler pages secret put ADMIN_PASSWORD --project-name drishti-library
```

## Changing Admin Credentials

After deployment, you can change admin credentials via Cloudflare:

### Option 1: Using Wrangler CLI
```bash
npx wrangler pages secret put ADMIN_USERNAME --project-name drishti-library
# Enter new username when prompted

npx wrangler pages secret put ADMIN_PASSWORD --project-name drishti-library
# Enter new password when prompted
```

### Option 2: Cloudflare Dashboard
1. Go to Cloudflare Dashboard
2. Select Workers & Pages
3. Select your project (drishti-library)
4. Go to Settings > Environment Variables
5. Add/Edit `ADMIN_USERNAME` and `ADMIN_PASSWORD`

## Cashfree Payment Gateway Integration

This website includes all required legal pages for Cashfree payment gateway approval:
- Terms & Conditions (`/terms`)
- Privacy Policy (`/privacy`)
- Refund & Cancellation Policy (`/refund`)

### To integrate Cashfree:
1. Apply for Cashfree merchant account
2. Submit website URL with all policy pages
3. Once approved, integrate Cashfree SDK/API
4. Store API keys as Cloudflare secrets

## Local Development

```bash
# Install dependencies
npm install

# Run migrations
npm run db:migrate:local

# Seed database
npm run db:seed

# Build
npm run build

# Start dev server
pm2 start ecosystem.config.cjs

# View logs
pm2 logs --nostream
```

## Design Notes
- Website uses fixed width of 1200px (desktop view on all devices)
- Mobile devices will see desktop version with horizontal scroll
- This is intentional per client requirement

## Support
For issues or questions, contact the development team.

---
© 2026 Drishti Digital Library. All Rights Reserved.
