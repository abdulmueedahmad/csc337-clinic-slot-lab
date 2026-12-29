# Rendering decisions
| Page | Strategy | Reason |
| --- | --- | --- |
| / | SSG (force-static) | Landing copy and navigation need no request-time data. |
| /resources | SSR (force-dynamic; no-store fetch) | Search and pagination reflect current slot availability. |
| /resources/[id] | ISR (revalidate 60 seconds; generated on demand) | Slot details are relatively stable; invalid IDs return the custom 404. Booking enforces current availability server-side regardless of cached detail. |
| /dashboard | SSR shell + Client Component | Server checks session and role; TanStack Query manages interactive bookings with optimistic updates and rollback. |
| /staff | SSR | Role is checked on server and staff data is fetched without cache; status controls are interactive. |
| /login | Client Component within Server Component | Credentials are handled by NextAuth; form feedback is interactive. |
