# TokenWise — LLM Cost Estimation & Optimization

**TokenWise** is a free LLM workload cost-estimation and optimization platform built for engineers, developers, and founders.

It helps users estimate their current LLM API spending, compare models across multiple AI providers, identify cost-saving alternatives, and understand potential savings without compromising their workload requirements.

**Live Application:** https://token-wise-one.vercel.app/
**Video Link:** https://drive.google.com/file/d/1E0UNySy4et7NdM8-UfgyW4rLbvFnIvhr/view?usp=drive_link

---

## Key Features

### 1. Workload Management
- Add and configure multiple AI workloads.
- Define workload types, token usage, and request volumes.
- Specify quality requirements for different workloads.

### 2. AI-Powered Workload Intake
- Describe workloads using natural language.
- AI extracts workload information and converts it into structured inputs.
- Review and use the extracted information for cost estimation.

### 3. Multi-Provider Model Comparison
- Compare models across six AI providers:
  - OpenAI
  - Anthropic
  - Google Gemini
  - Mistral
  - DeepSeek
  - Together AI
- Explore model pricing and suitability for different workload requirements.

### 4. Cost Estimation & Optimization
- Estimate current monthly LLM spending.
- Compare existing models with alternative models.
- Calculate potential cost savings.
- Get recommendations based on workload requirements and model suitability.

### 5. Results & Lead Capture
- View detailed cost optimization results.
- Explore recommended models and estimated savings.
- Submit contact information to express interest in the results.

### 6. Shareable Reports
- Generate unique public URLs for optimization reports.
- Share reports without exposing private contact information.
- Dynamic Open Graph images for social sharing.
- WhatsApp link previews with report information and savings.

---

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| Backend | Node.js, Express.js, TypeScript |
| Database | Neon PostgreSQL |
| Validation | Zod |
| AI Integration | Groq API |
| Token Counting | js-tiktoken |
| Email | Resend |
| Image Generation | Sharp |
| Testing | Vitest |
| Deployment | Vercel, Render |
| Version Control | Git, GitHub |

---

## Live Demo

**Frontend:** https://token-wise-one.vercel.app/

**Backend:** https://tokenwise-9mts.onrender.com

**Example Shareable Report:**

https://tokenwise-9mts.onrender.com/share/a7989a947c6279884b4ca8da47c2f508

---

## Project Structure

```text
TokenWise/
│
├── client/
│   ├── src/
│   ├── package.json
│   └── vercel.json
│
├── server/
│   ├── migrations/
│   ├── src/
│   ├── package.json
│   └── .env.example
│
├── screenshots/
│   ├── workload-input.png
│   ├── cost-result.png
│   └── model-recommendations.png
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── ARCHITECTURE.md
├── BUILD_LOG.md
├── COST_ENGINE_SPEC.md
├── DATABASE_SCHEMA.md
├── DECISION_LOG.md
├── DELIVERABLE_CHECKLIST.md
├── MODEL_TIERS.md
├── Model-catalogue-pricing.md
├── PRODUCT_SPEC.md
├── PROMPTS.md
├── RETRO.md
├── TECH_STACK.md
├── TESTS.md
└── README.md
```
## Engineering Decisions

The five key engineering decisions, along with their rationale and trade-offs, are documented in [DECISION_LOG.md](DECISION_LOG.md).

---

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm
- PostgreSQL database
- Required API credentials

### 1. Clone the repository

```bash
git clone https://github.com/nikita-9112/TokenWise.git
cd TokenWise

```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory and configure the required environment variables.

### 3. Set up the frontend

Open another terminal:

```bash
cd client
npm install
```

Configure the frontend API base URL to point to your local backend.

### 4. Run the application

Start the backend:

```bash
cd server
npm run dev
```

Start the frontend:

```bash
cd client
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

---

## Screenshots

### Workload Input
![TokenWise Workload Input](screenshots/workload-input.png)

### Cost Estimation Results
![TokenWise Cost Results](screenshots/cost-results.png)

### Model Recommendations
![TokenWise Model Recommendations](screenshots/model-recommendations.png)

## Environment Variables

### Backend

Create `server/.env` using `server/.env.example` as a reference.

| Variable | Description |
|---|---|
| `PORT` | Backend server port (default: 5000) |
| `DATABASE_URL` | Neon PostgreSQL pooled connection string |
| `GROQ_API_KEY` | API key for Groq AI workload intake |
| `GROQ_MODEL` | Groq model used for structured workload extraction |
| `RESEND_API_KEY` | API key for transactional emails |
| `RESEND_FROM_EMAIL` | Sender email address configured in Resend |
| `FRONTEND_URL` | Deployed or local frontend URL used for CORS configuration |

### Frontend

Create `client/.env` and configure:

| Variable | Description |
|---|---|
| `VITE_API_BASE_URL` | Backend API base URL (local or deployed) |

Example:

Example:

```env
VITE_API_BASE_URL=http://localhost:5000
```
---

## Testing

TokenWise uses Vitest for automated backend testing.

The backend test suite currently contains **68 passing tests** covering:

- Cost engine calculations
- Groq budget management
- AI intake validation and processing
- Model suitability logic

Run backend tests:

```bash
cd server
npm test
```

Build the backend:

```bash
npm run build
```

Build the frontend:

```bash
cd client
npm run build
```

---

## Lighthouse Results

Latest recorded Lighthouse audit:

| Category | Score |
|---|---:|
| Performance | 94 |
| Accessibility | 91 |
| Best Practices | 100 |
| SEO | 82 |

### Loading Metrics

| Metric | Result |
|---|---:|
| First Contentful Paint | 0.8 s |
| Largest Contentful Paint | 2.8 s |
| Total Blocking Time | 110 ms |
| Cumulative Layout Shift | 0 |
| Speed Index | 3.1 s |

The following scores are from the latest recorded Lighthouse audit.
Mobile-specific scores have not been separately verified.
---

## Documentation

Detailed project documentation:

- [Product Specification](PRODUCT_SPEC.md)
- [MVP Scope & Acceptance Criteria](MVP_SCOPE.md)
- [Architecture](ARCHITECTURE.md)
- [Database Schema](DATABASE_SCHEMA.md)
- [Cost Engine Specification](COST_ENGINE_SPEC.md)
- [Technology Stack](TECH_STACK.md)
- [Roadmap](ROADMAP.md)
- [Decision Log](DECISION_LOG.md)
- [Build Log](BUILD_LOG.md)
- [Assignment Deliverable Checklist](DELIVERABLE_CHECKLIST.md)
- [Model Catalogue & Pricing Documentation](Model-catalogue-pricing.md)
- [AI Prompts](PROMPTS.md)
- [Testing Documentation](TESTS.md)
- [Retrospective](RETRO.md)

---

## Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | Neon PostgreSQL |

The frontend communicates with the deployed backend through the configured API base URL. Production CORS is restricted to the deployed frontend origin.

---

## Assignment

This project is developed as part of the **Meterline Web Development Intern Assignment — Round 1**.

The implementation, engineering decisions, testing evidence, and remaining submission requirements are documented in the repository.

---

## Author

**Nikita Choudhary**

- GitHub: https://github.com/nikita-9112
- LinkedIn: https://www.linkedin.com/in/nikitaa9112

---

*TokenWise — Understand your AI costs. Optimize your model choices.*
