# TokenWise — Technology Stack and Rationale

**Status:** Proposed stack. Revisit only when a documented reason emerges.

| Layer | Proposed technology | Why |
|---|---|---|
| Frontend | React + TypeScript + Vite | Familiar component model, TypeScript support, fast development |
| Styling | Tailwind CSS | Consistent responsive UI without a prebuilt dashboard template |
| Backend | Node.js + Express + TypeScript | Separate server-side API and secret handling |
| Database | Neon PostgreSQL | Managed PostgreSQL suited to relational report/lead data |
| Validation | Zod | Runtime validation for user input and LLM structured output |
| Charts | Recharts | React charting for results breakdown |
| Email | Resend | Transactional report email |
| Tests | Vitest | TypeScript-friendly unit testing |
| CI | GitHub Actions | Run lint, type-check and tests on pushes to `main` |
| Hosting | Vercel frontend + separately hosted backend | Clear separation; choose based on current free-tier limits |

## Why Neon rather than Supabase?

The planned application already has an Express backend and does not require user login for the MVP. Its database needs are relational: reports, workload lines, leads, model catalogue and pricing history. Neon provides managed PostgreSQL without requiring us to adopt a broader backend-as-a-service feature set.

Supabase remains a valid alternative and offers integrated services such as Auth and Storage. Reconsider it if the product requirements expand to need those services and the integration meaningfully reduces complexity.

## Important caveats

- Verify current free-tier limits, sleeping/compute behavior, quotas and deployment policies before launch.
- Do not choose a provider based only on advertised free storage.
- Keep database access server-side.
- Do not commit `.env` files or secrets.
- TypeScript is strongly preferred by the assignment.
