# TokenWise — Technology Stack and Rationale

**Status:** Implemented  
**Last updated:** 2026-12-25

This document records the technologies actually used in TokenWise. For the overall system design and data flow, see [ARCHITECTURE.md](./ARCHITECTURE.md).

## Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React + TypeScript + Vite | Component-based UI and type safety |
| Styling | Tailwind CSS | Responsive UI styling |
| Routing | React Router | Client-side page navigation |
| Backend | Node.js + Express + TypeScript | REST API and server-side business logic |
| Database | Neon PostgreSQL | Persistent report and lead storage |
| Validation | Zod | Runtime validation of API inputs and AI-generated data |
| AI Intake | Groq API (`openai/gpt-oss-20b`) | Converts natural-language workload descriptions into structured data |
| Token Counting | js-tiktoken | Token estimation for workload and AI intake cost calculations |
| Charts | Recharts | Visualization of cost and savings breakdowns |
| Email | Resend | Transactional report emails |
| Image Processing | Sharp | Dynamic Open Graph image generation |
| Testing | Vitest | Automated backend tests |
| CI | GitHub Actions | Automated linting, type-checking, and test execution |
| Frontend Hosting | Vercel | Frontend deployment |
| Backend Hosting | Render | Backend API deployment |

## Key Technology Decisions

### React + TypeScript + Vite
Chosen for a component-based frontend, static type checking, and a fast development workflow.

### Node.js + Express
Provides a separate backend for API operations, AI integration, database access, and protection of server-side secrets.

### Neon PostgreSQL
Chosen as the managed relational database for storing reports and lead information without requiring a full backend-as-a-service platform.

### Groq
Used only for plain-English workload intake. Cost calculations and model recommendations remain deterministic and are not delegated to an LLM.

### Resend
Used for transactional emails containing saved report links.

### Vercel + Render
The frontend and backend are deployed separately. Vercel hosts the React application, while Render hosts the Express API.

## Security and Cost Controls

- API secrets and database credentials remain on the backend.
- Zod validates incoming data and AI-generated structured output.
- The AI intake endpoint has rate limiting, input-length validation, and an application-level daily estimated spend cap.
- Database operations are performed server-side.

For detailed architecture, request flow, and cost-control behavior, refer to [ARCHITECTURE.md](./ARCHITECTURE.md).