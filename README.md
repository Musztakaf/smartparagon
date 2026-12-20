# SmartReceipt (`smartparagon`)

SmartReceipt is a cross-platform receipt scanning, OCR, and spending-tracker app built with **Expo / React Native** (`src/`) and a **Fastify + Drizzle + TypeScript** backend (`backend/`).

## Features

- **Real Local & Cloud OCR + Manual Entry**: Live camera capture (with flash toggle), photo-library upload (iOS, Android, and Web), `sharp` image enhancement, automatic local **Tesseract OCR** (`OCR_PROVIDER=auto`, zero API keys required) plus optional **Gemini Vision** and **Azure Document Intelligence**, scrollable review form with quick date/time/category pills, live items↔total reconciliation, duplicate receipt warning, and manual entry.
- **Full Receipt Lifecycle**: Create, view ticket details with deterministic SVG barcode, view original scanned photo via expiring HMAC-signed URLs, edit fields/categories/notes/line items (with optimistic locking & conflict recovery), delete receipts (with image cleanup), share, and export individual receipts as PDF.
- **Spending Summaries, Analytics & Live Budgets**: Server-aggregated Daily/Weekly/Monthly/Yearly totals with previous-period trends, interactive 14-day SVG spending bar chart, category breakdown, top merchants, configurable monthly budget with live 80%/100% alert banners, and multi-currency support (`USD`, `EUR`, `PLN`, `GBP`, `JPY`, `CNY`, `INR`, `AUD`, `CAD`).
- **Power Search & Archive**: "See All" archive with debounced search across stores/items/locations/notes, date range presets, category & currency filters, multi-field sorting, filtered total strip, and cursor pagination.
- **Durable Local Persistence & Offline-First Cache**: Backend persists locally to `backend/.data/db.json` (atomic writes) when `DATABASE_URL` is unset so receipts survive restarts, and the mobile/web app caches receipts, summaries, and analytics in `AsyncStorage` for instant launches and offline reading.
- **Profile, Data Export & Auth**: Dark mode, persisted preferences, CSV/JSON full export, live backend health diagnostics (OCR provider, database, storage, latency), local dev-header mode, and Supabase email-OTP authentication for production.

## Quick Start

### 1. Start the Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

- Runs on `http://127.0.0.1:4000` (Swagger docs at `/docs`, health check at `/health`).
- Automatically loads `backend/.env`.
- With no `DATABASE_URL`, the server persists receipts to `backend/.data/db.json` and uses local signed-URL image storage under `backend/.data/receipt-images`.
- For PostgreSQL / production, set `DATABASE_URL` and run `npm run db:migrate`.

### 2. Configure OCR (Optional)

The example backend configuration uses `OCR_PROVIDER=auto` for local Tesseract OCR. To use a cloud provider, configure one in `backend/.env`:

- **Azure Document Intelligence**:
  - `OCR_PROVIDER=azure`
  - `AZURE_DOCUMENT_INTELLIGENCE_ENDPOINT=...`
  - `AZURE_DOCUMENT_INTELLIGENCE_KEY=...`
- **Google Gemini Vision**:
  - `OCR_PROVIDER=gemini`
  - `GEMINI_API_KEY=...`
  - `GEMINI_MODEL=gemini-2.5-flash` (optional)

### 3. Start the Expo App

```bash
npm install
cp .env.example .env
npx expo start
```

Set `EXPO_PUBLIC_API_URL` in `.env` (default `http://127.0.0.1:4000/v1`; use your machine's LAN IP when testing on a physical phone). Production builds use Supabase email-code authentication (`EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY`).

After changing `app.json` plugins or native permissions, rebuild the development client; Expo Go cannot apply native configuration changes to an already-built binary.

## API Endpoints

- `GET /health` & `GET /ready` — Liveness & readiness probes
- `POST /v1/ocr/receipts` — Multipart (`file`) JPEG/PNG upload with `Idempotency-Key`
- `GET /v1/ocr/receipts/:id` — Poll OCR job status & normalized draft
- `POST /v1/receipts` — Create receipt (linked to `scanId` or manual) with `Idempotency-Key`
- `GET /v1/receipts` — Paginated list with optional `q`, `currency`, `category`, `from`, `to`, `sort`, `cursor`, `limit`
- `GET /v1/receipts/summary` — Daily/Weekly/Monthly/Yearly totals & previous-period comparisons (`currency`, optional `date`)
- `GET /v1/receipts/analytics` — 14–90 day spending series, category breakdown, top merchants, average & largest receipt (`currency`, optional `days`, `date`)
- `GET /v1/receipts/:id` — Get receipt details
- `PATCH /v1/receipts/:id` — Update receipt & items (requires `version` for optimistic locking)
- `DELETE /v1/receipts/:id` — Delete receipt and stored image
- `GET /v1/receipts/:id/image-url` — Short-lived signed URL for the scanned receipt photo
- `GET /v1/images?token=...` — Signed local image delivery in local storage mode

## Verification Commands

```bash
# Backend typecheck, build, and Vitest integration suite
cd backend && npx tsc --noEmit && npm run build && npm test

# Frontend typecheck, lint, and Web bundle export
npx tsc --noEmit
npm run lint
npx expo export --platform web
```

## License

This project is licensed under the [MIT License](LICENSE).
