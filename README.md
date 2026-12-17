# Converge

**Converge** is a production-quality event discovery, ticket booking, and event management platform supporting **Attendees**, **Organizers**, and **Admins**.

## Repository Structure

```text
converge/
├── backend/   # Shared REST API (Node.js, Express, CommonJS, Zod, Prisma, PostgreSQL)
├── web/       # Public landing page & role-based web app (React, Vite, Tailwind, GSAP, Lenis, Three.js)
└── mobile/    # Attendee mobile app (React Native, React Navigation)
```

## Architecture Principles

- **Single Shared Backend & Database:** Both `web/` and `mobile/` consume one Express REST API backed by PostgreSQL and Prisma ORM for ACID transactions and safe ticket inventory management.
- **Session Strategy:** Short-lived JWT access tokens paired with database-backed revocable refresh sessions (`HttpOnly` cookies for web, secure token storage for mobile).
- **Incremental Development:** Built and verified one module at a time.
