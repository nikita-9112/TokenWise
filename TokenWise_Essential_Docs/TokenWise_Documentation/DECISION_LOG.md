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

## D-007 — Enforce a daily Groq AI spending limit
- **Date:** 24 December 2026
- **Status:** Accepted
- **Context:** Plain-English workload intake uses the Groq API. Uncontrolled API usage could create unexpected costs, especially when using a free-tier or limited-budget account.
- **Decision:** Implement an application-level estimated daily spending cap of $1 USD, calculated using input and output token usage.
- **Alternatives considered:**
  - Fixed daily request limit.
  - No application-level spending limit.
  - Provider-level billing limit only.
- **Reason:** A token-based limit accounts for varying prompt and completion sizes more accurately than a fixed request count.
- **Trade-offs / risks:**
  - Estimated application costs may differ from actual Groq billing.
  - Uncertain API failures retain reserved budget to avoid accidentally exceeding the cap.
  - The cap is not a guaranteed provider-level billing restriction.
- **Follow-up:**
  - Track actual, reserved and unresolved usage in PostgreSQL.
  - Reset usage tracking according to the Asia/Kolkata calendar date.
  - Keep manual workload entry available when the AI budget is exhausted.
  - Document the pricing source and verification date.

  ## D-008 — Support retry for failed report emails
- **Date:** 24 December 2026
- **Status:** Accepted
- **Context:** Lead details may be successfully stored in PostgreSQL even when transactional email delivery through Resend fails.
- **Decision:** Treat lead creation as successful once the database insertion succeeds, regardless of email delivery outcome. Provide a "Resend Report Email" option when the initial email fails.
- **Alternatives considered:**
  - Treat the entire lead submission as failed if email delivery fails.
  - Require users to submit their details again to retry email delivery.
- **Reason:** Prevent duplicate lead records and avoid losing successfully captured leads because of temporary email delivery failures.
- **Trade-offs / risks:**
  - Lead submission and email delivery have separate success states.
  - Email retries require rate limiting and validation.
- **Follow-up:**
  - Verify the existing lead using public report ID and email before retrying.
  - Resend only the email; never insert another lead during a retry.
  - Display appropriate success or failure feedback to the user.

  ## D-009 — Use Resend for transactional email
- **Date:** 24 December 2026
- **Status:** Accepted
- **Context:** TokenWise needs transactional emails to deliver shareable report links after lead submission.
- **Decision:** Use Resend as the transactional email provider.
- **Alternatives considered:** Postmark, Amazon SES, and other transactional email providers.
- **Reason:** Resend provides a developer-friendly API, Node.js SDK, and a free plan suitable for MVP testing.
- **Trade-offs / risks:**
  - Free plan is limited to 3,000 emails/month and 100 emails/day.
  - Testing sender `onboarding@resend.dev` can only send to the account owner's email address.
  - Sending to real users requires a verified sending domain.
  - Free plan includes 3 verified domains, 3 inboxes, 10,000 automation runs/month, and 30-day data retention.
  - Provider limits and pricing may change.
- **Follow-up:**
  - Use the testing sender during development.
  - Verify a custom domain before production email delivery.
  - Monitor daily and monthly sending quotas.
  - Recheck official Resend pricing and documentation before deployment.
- **Official verification:** Resend Pricing and documentation, verified on 24 December 2026.