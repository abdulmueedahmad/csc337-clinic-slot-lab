# CSC337 Advanced Web Technologies — Lab Terminal
**Abdul Mueed Ahmad (SP23-BCS-004)** — Variant 3, separately assigned by teacher. Campus Clinic Slot / Appointment.
This separate academic demo does not connect to the real Dr. Sharif ENT Clinic, its domain, database or patients. No medical information is collected.
## Run locally
1. Install Node.js 22 or later and run `npm install`.
2. Copy `.env.example` to `.env.local`, replace both signing secrets with independently generated random values (e.g. `openssl rand -hex 32`), and retain the local URLs.
3. Run `npm run dev`; open http://localhost:3000.
4. Run `npm test` (2 component tests and one Supertest route-handler integration test). `npm run test:logic` independently checks domain rules on Node 22+ with TypeScript support.
5. For deployment, set the Vercel production variables API_BASE_URL and NEXTAUTH_URL to the lab project's public origin. Set NEXTAUTH_SECRET and API_TOKEN_SECRET as independent random encrypted values. Do not commit secrets. This self-contained deployment uses its own API origin; replacing it with a different backend also requires adapting the browser API proxy.
## Academic demo accounts (as specified by exam)
- Student: student1 / pass1234
- Staff: staff1 / pass1234
These are deliberately public, synthetic academic test accounts only; never enter real credentials or patient information.
## API
POST /api/v1/auth/login; GET /api/v1/resources?page=1&limit=4&q=ENT; GET /api/v1/resources/:id; POST /api/v1/bookings; GET /api/v1/bookings/mine; PATCH /api/v1/bookings/:id/status. GET /api/v1/bookings is staff-only. Protected API calls require the Bearer access token issued by login.
The student creates an appointment with {"resourceId":"ent-01"}; conflicts return 409, invalid input 422. Staff status progression is pending to confirmed or cancelled, confirmed to completed or cancelled; final statuses cannot revert.
## Monitoring
GET /api/health checks backend reachability and returns status, uptime, timestamp and dependencies.api; HTTP 200/503. The middleware forwards or creates x-correlation-id, and Pino logs request started and request finished with that ID on API handlers. Example: `curl -i -H 'x-correlation-id: exam-SP23-BCS-004' http://localhost:3000/api/health`. Save actual logs in evidence/logs.txt.
## Storage limitation
Local bookings are written to an isolated JSON file (no database credentials needed). In Vercel, the demo data file lives in ephemeral instance-local /tmp. It may reset or diverge across cold starts/instances; this is not a production clinic or persistent distributed booking backend. Use a separately hosted compatible API with durable transactional storage for sustained multi-instance operation. The midterm backend was unavailable, so this repository includes its own demo-compatible API. Never attach the real clinic data.
