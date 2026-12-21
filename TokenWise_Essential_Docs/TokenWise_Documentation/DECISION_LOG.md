# TokenWise — Decision Log

Record important decisions here. Add a new entry when a decision is made or reversed; do not silently rewrite history.

## D-001 — Use a separate frontend and backend
- **Status:** Proposed
- **Decision:** React frontend and Express backend in separate `client/` and `server/` folders.
- **Reason:** Keeps UI separate from server-side secrets, validation, database access and deterministic calculations.
- **Trade-off:** Two applications to configure and deploy.

## D-002 — Use TypeScript
- **Status:** Proposed
- **Decision:** Use TypeScript for frontend and backend.
- **Reason:** Assignment strongly prefers it; workload, pricing and result objects benefit from explicit types.
- **Trade-off:** More initial setup and type definitions.

## D-003 — Use Neon PostgreSQL
- **Status:** Proposed
- **Decision:** Use Neon as managed PostgreSQL.
- **Reason:** MVP requires relational report and lead storage; Express already provides the backend API, and login is not required.
- **Trade-off:** We will manage backend APIs and validation ourselves. Supabase remains a viable alternative if integrated Auth/Storage becomes necessary.

## D-004 — Product name TokenWise
- **Status:** Provisional; user confirmation and availability check pending
- **Decision:** Use TokenWise as the working name rather than CompactCost.
- **Reason:** More directly evokes tokens and intelligent LLM usage.
- **Trade-off:** Domain and trademark availability are not yet verified.

## D-005 — Keep cost calculations deterministic
- **Status:** Required by assignment
- **Decision:** LLM is used only for plain-English intake. Cost calculation and recommendations use deterministic code.
- **Reason:** Reproducibility, testability, explainability and cost safety.
- **Trade-off:** Model-quality classifications and optimization assumptions require curated, maintained data.

## D-006 — Manual input must work without AI
- **Status:** Required by assignment
- **Decision:** AI failure, timeout, invalid output or spend-cap exhaustion must fall back to manual form.
- **Reason:** Core product remains useful and resilient.
- **Trade-off:** Both AI and manual paths need validation and testing.

## Decision template

### D-XXX — Short title
- **Date:**
- **Status:** Proposed / Accepted / Rejected / Superseded
- **Context:**
- **Decision:**
- **Alternatives considered:**
- **Reason:**
- **Trade-offs / risks:**
- **Follow-up:**
