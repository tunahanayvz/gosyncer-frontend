# replit.md

## Overview

SyncMaster is a landing page / marketing site for a SaaS product that helps furniture retailers sync their IKEA catalog to the Ozon marketplace. The application is a full-stack TypeScript project with a React frontend and Express backend. Currently, it's a single-page marketing site with sections for Hero, Features, Pricing, and a Contact Form. The contact form submits inquiries to a PostgreSQL database via a REST API.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework**: React 18 with TypeScript, bundled by Vite
- **Routing**: Wouter (lightweight client-side router)
- **State/Data Fetching**: TanStack React Query for server state management
- **UI Components**: shadcn/ui (new-york style) built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming, custom fonts (Inter for body, Outfit for headings)
- **Forms**: react-hook-form with Zod validation via @hookform/resolvers
- **Animations**: Framer Motion for scroll reveals and hero animations
- **Icons**: Lucide React
- **Path aliases**: `@/*` maps to `client/src/*`, `@shared/*` maps to `shared/*`

### Backend
- **Framework**: Express 5 running on Node.js with TypeScript (tsx for dev, esbuild for production)
- **Server**: HTTP server created with `createServer()` wrapping Express
- **Dev Server**: Vite dev server runs as middleware in development mode for HMR
- **Production**: Client is built to `dist/public`, server is bundled to `dist/index.cjs` via esbuild
- **API Pattern**: Routes are defined in `server/routes.ts` and registered on the HTTP server

### Shared Code
- **Location**: `shared/` directory contains code used by both client and server
- **Schema**: `shared/schema.ts` defines database tables and Zod validation schemas using Drizzle ORM + drizzle-zod
- **Routes**: `shared/routes.ts` defines a typed API contract object with paths, methods, input schemas, and response types — used by both frontend and backend for type safety

### Database
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Driver**: node-postgres (`pg` package) with connection pooling
- **Schema location**: `shared/schema.ts`
- **Migrations**: Generated to `./migrations` directory via `drizzle-kit push` (`npm run db:push`)
- **Connection**: Requires `DATABASE_URL` environment variable
- **Current tables**:
  - `inquiries`: id (serial), email (text), message (text), createdAt (timestamp)

### API Structure
- `POST /api/inquiries` — Creates a new inquiry (email + optional message). Input validated with Zod schema. Returns 201 with the created inquiry or 400 for validation errors.

### Support Ticket System (External API)
All support ticket endpoints go to the external backend (`https://98d1-176-88-137-188.ngrok-free.app`):
- `POST /api/tickets` — Create a new support ticket (subject, priority, description)
- `GET /api/tickets` — List tickets (user sees own, admin sees all)
- `GET /api/tickets/:id` — Get ticket details with messages
- `POST /api/tickets/:id/messages` — Send a text message on a ticket
- `PUT /api/tickets/:id/status` — Update ticket status (admin)

**Pages:**
- `/support` — User ticket list with create modal (`SupportPage.tsx`)
- `/support/:id` — User ticket detail with chat interface (`SupportDetailPage.tsx`)
- `/admin/tickets/:id` — Admin ticket detail with status controls (`SupportDetailPage.tsx` with `isAdmin=true`)
- Admin Panel (`/admin`) — Tickets tab with filter tabs (All/Open/In Progress/Resolved/Closed)

### Storage Layer
- `server/storage.ts` defines an `IStorage` interface and `DatabaseStorage` implementation
- The storage pattern abstracts database operations behind an interface, making it swappable

### Build System
- **Dev**: `tsx server/index.ts` with Vite middleware for HMR
- **Build**: Custom `script/build.ts` runs Vite build for client, then esbuild for server
- **Production server bundles** select dependencies (allowlist in build script) to reduce cold start times
- **Output**: `dist/public` for client assets, `dist/index.cjs` for server bundle

## External Dependencies

### Database
- **PostgreSQL** — Required. Connection via `DATABASE_URL` environment variable. Used through Drizzle ORM with node-postgres driver.

### Key NPM Packages
- **drizzle-orm** + **drizzle-kit** + **drizzle-zod**: ORM, migrations, and schema-to-Zod generation
- **express v5**: HTTP server framework
- **@tanstack/react-query**: Async state management on the client
- **zod**: Schema validation shared between client and server
- **framer-motion**: Animation library for the frontend
- **wouter**: Lightweight React router
- **connect-pg-simple**: PostgreSQL session store (available but not currently used for sessions)

### Replit-Specific
- **@replit/vite-plugin-runtime-error-modal**: Error overlay in development
- **@replit/vite-plugin-cartographer**: Dev tooling (dev only)
- **@replit/vite-plugin-dev-banner**: Dev banner (dev only)

### Fonts (External)
- Google Fonts: Inter, Outfit (loaded via CSS @import)
- Additional fonts referenced in HTML: Architects Daughter, DM Sans, Fira Code, Geist Mono