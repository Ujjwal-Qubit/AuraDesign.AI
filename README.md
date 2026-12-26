<div align="center">

# AuraDesign.AI

**AI-powered UI/UX design analyst that audits your site, generates real-user heatmaps, benchmarks you against industry leaders, and turns every recommendation into ready-to-code prompts.**

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=000)
![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A520-339933?style=flat-square&logo=nodedotjs&logoColor=fff)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=flat-square&logo=supabase&logoColor=000)
![Groq](https://img.shields.io/badge/Groq-Llama%204-F55036?style=flat-square)
![Gemini](https://img.shields.io/badge/Gemini-2.0%20Flash-4285F4?style=flat-square&logo=google&logoColor=fff)
![Puppeteer](https://img.shields.io/badge/Puppeteer-Headless%20Chrome-40B5A4?style=flat-square&logo=puppeteer&logoColor=000)

</div>

<p align="center">
  <img src="./assets/showcase/auradesign-showcase.gif" alt="AuraDesign.AI" width="100%" />
</p>

---

## Why AuraDesign.AI?

Raw analytics tools tell you *what* users clicked, not *why* your interface falls short. Design plugins suggest layouts without real-world usage data.

**AuraDesign.AI closes the entire loop in one product:** paste a URL, capture full-page screenshots and DOM structure, evaluate against proven UX laws (Fitts's Law, Gestalt, F-Pattern, Visual Hierarchy, Hick's Law), benchmark against top sites in your category, approve prioritized change cards, and feed real user click heatmaps straight back into the AI.

```mermaid
flowchart LR
    A["Paste URL"] --> B["Scrape & Screenshot"]
    B --> C["UX Law & Benchmark Audit"]
    C --> D["Approve Change Cards"]
    D --> E["Code / Vibe-Coding Prompt"]
    E --> F["Real-User Heatmap Loop"]
    F -.-> C
```

---

## Features

<<<<<<< HEAD
| Feature | Description |
| :--- | :--- |
| **AI UX Consultant** | Streaming chat powered by Llama 4 (Groq) with Gemini fallback. Automatically aware of your scraped pages, heatmap metrics, brand docs, and conversation history. |
| **Heatmap Studio** | Captures full-page screenshots, creates shareable survey links, collects real user clicks, and auto-computes 20×20 Gaussian attention heatmaps at 5, 10, and 20 responses. |
| **Insight Engine** | Turns heatmap and DOM data into severity-ranked finding cards (`Critical`, `High`, `Medium`, `Low`) with one-click chat follow-up. |
| **Benchmark Recommendations** | Compares any URL against top industry benchmarks and generates Before/After change cards tagged with design laws and sources. |
| **Vibe-Coding Prompt** | Select multiple approved cards to generate a single copy-paste prompt ready for Cursor, Copilot, or any AI coding tool. |
| **Benchmark RAG** | Vector search over curated benchmark sites using Pinecone, with automatic fallback to Supabase when the index is empty. |
=======
### Promotion Video

[![AuraDesign.AI Showcase Preview](./assets/showcase/auradesign-showcase.gif)](./assets/showcase/auradesign-showcase.mp4)


### Screenshots

#### Product Reveal
![Product Reveal](./assets/showcase/frame-400.png)

#### Intelligent Analysis
![Intelligent Analysis](./assets/showcase/frame-720.png)

#### Benchmark Intelligence
![Benchmark Intelligence](./assets/showcase/frame-1120.png)

#### Heatmap Studio
![Heatmap Studio](./assets/showcase/frame-1550.png)

#### AI Insights & Implementation
![AI Insights](./assets/showcase/frame-1800.png)

#### Vibe-Coding Prompt Studio
![Vibe-Coding Prompt](./assets/showcase/frame-2050.png)

#### The Complete Loop
![The Complete Loop](./assets/showcase/frame-2280.png)

---

## Feature Overview

| Feature | What it does |
|---|---|
| **AI Chatbot** | Streaming UX consultant. Knows your site, scraped pages, heatmap data, and full conversation history. Powered by Llama 4 (Groq, free) with Gemini fallback. |
| **Heatmap Studio** | Takes full-page screenshots, generates shareable survey links, collects click data from real users, auto-computes attention heatmaps at 5/10/20 responses. |
| **Insight Engine** | Auto-generates UX finding cards from heatmap + page data. Severity-ranked (Critical/High/Medium/Low). One-click to discuss in chat. |
| **Recommendations** | Compares any website against top industry benchmarks using AI. Generates approve/reject change cards with Before/After, design law, and benchmark source. Approve → instant chat session with implementation prompt. |
| **Vibe-Coding Prompt** | Select multiple approved cards → generate one copy-paste prompt for Cursor/Copilot/any AI coding tool. |
| **Benchmark RAG** | Pinecone vector search over curated benchmark sites. Falls back to Supabase DB if Pinecone index is empty. |
>>>>>>> 490cd7aad72c7fc205eef53b0ebd106487316d06

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite, Tailwind CSS, Zustand, TanStack Query, Framer Motion |
| **Backend** | Node.js, Express (CommonJS), JWT (HttpOnly cookies), Multer |
| **Database** | Supabase (PostgreSQL + REST API) |
| **AI & RAG** | Groq API (`llama-4-scout-17b`), Gemini 2.0 Flash (fallback & embeddings), Pinecone |
| **Scraping** | Puppeteer (headless Chrome full-page screenshots & DOM extraction) |

---

## Architecture

```mermaid
flowchart TB
    Client["Frontend — React + Vite (:5173)"] --> Proxy["Vite Dev Proxy"]
    Proxy --> API["Backend — Express API (:3002)"]
    API --> DB[("Supabase (21 Tables)")]
    API --> Groq["Groq API (Llama 4)"]
    API --> Gemini["Gemini API (Fallback & Embeddings)"]
    API --> Pinecone[("Pinecone Vector Index")]
    API --> Puppeteer["Puppeteer (Scraper & Screenshots)"]
```

---

## Quick Start

### Prerequisites

- **Node.js** ≥ 20
- **Supabase** project
- **Groq** API key
- **Gemini** API key
- **Pinecone** API key *(optional — falls back to Supabase)*

### 1. Install dependencies

```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure environment (`backend/.env`)

```env
PORT=3002
NODE_ENV=development

SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_SERVICE_KEY=your_service_key
DATABASE_URL=postgresql://postgres.YOUR_PROJECT:PASSWORD@aws-0-REGION.pooler.supabase.com:6543/postgres
JWT_SECRET=your_32_char_secret

GROQ_API_KEY=gsk_your_groq_key
GEMINI_API_KEY=your_gemini_key

PINECONE_API_KEY=your_pinecone_key
PINECONE_INDEX_BENCHMARKS=aura-benchmarks

FRONTEND_URL=http://localhost:5173
```

### 3. Run the app

```bash
# One command on Windows
start.bat

# Or manually in two terminals
cd backend && npm run dev      # http://localhost:3002
cd frontend && npm run dev     # http://localhost:5173
```

Open **http://localhost:5173**.

---

## Reference

<details>
<summary><strong>API Routes</strong></summary>

| Method | Route | Description |
| :--- | :--- | :--- |
| `POST` | `/auth/register` | Register a new user |
| `POST` | `/auth/login` | Log in and set HttpOnly JWT cookie |
| `POST` | `/chat/sessions` | Create chat session and trigger background scrape |
| `POST` | `/chat/message` | SSE streaming chat (Groq / Gemini) |
| `POST` | `/heatmap/screenshot` | Capture full-page Puppeteer screenshot |
| `POST` | `/heatmap/create-survey` | Generate shareable heatmap survey link |
| `GET` | `/heatmap/survey/:token` | Fetch public survey data |
| `POST` | `/heatmap/survey/:token/submit` | Submit participant click events |
| `POST` | `/heatmap/compute/:token` | Compute 20×20 heatmap grid from clicks |
| `POST` | `/heatmap/bundle` | Bundle pages and generate AI summary |
| `POST` | `/recommendations/generate-cards` | Generate AI benchmark comparison cards |
| `POST` | `/recommendations/cards/:id/action` | Approve or reject a card |
| `POST` | `/recommendations/cards/:id/discuss` | Open a discussion chat for a card |
| `POST` | `/recommendations/vibe-prompt` | Generate a combined Vibe-Coding Prompt |
| `POST` | `/insights/generate` | Generate UX insight cards |
| `GET` | `/insights` | List insights by status or severity |
| `POST` | `/onboarding/submit` | Save onboarding preferences |
| `POST` | `/onboarding/upload-documents` | Upload brand assets (up to 5 files, 10 MB each) |

</details>

<details>
<summary><strong>Database Schema (21 Supabase Tables)</strong></summary>

| Table | Purpose |
| :--- | :--- |
| `users` | Auth and `onboarding_data` JSONB (URL, domain, intent, style, docs) |
| `chat_sessions` | Thread metadata, site URL, design preferences |
| `chat_messages` | Full conversation history (`role`, `content`, `metadata`) |
| `scraped_pages` | DOM summary, screenshot URL, element count, CTA presence |
| `heatmap_summaries` | 20×20 `grid_data` JSONB, hot zones, above-fold %, confidence |
| `heatmap_survey_links` | Shareable token, screenshot URL, response count |
| `survey_click_events` | `x_pct`, `y_pct`, `click_order`, device type per participant |
| `heatmap_bundles` | Grouped pages, AI summary, bundle data |
| `recommendation_cards` | Title, Before/After snippets, design law, `inspired_by`, status |
| `insight_cards` | Severity, evidence, recommendation, insight type |
| `user_interactions` | Action tracking for preference learning |
| `user_preference_profiles` | Learned `preferred_laws` and `preferred_styles` |
| `benchmark_sites` | Curated benchmark database (Pinecone fallback) |
| `design_analyses` | Per-page scores (Fitts, Gestalt, F-Pattern, Hierarchy, Contrast) |
| `page_rankings` | Composite score for recommendation personalization |
| `gaze_sessions` / `gaze_events` | Legacy eye-tracking support |

</details>

<details>
<summary><strong>Key Code Highlights</strong></summary>

**Streaming chat with automatic fallback** (`backend/src/routes/chat.routes.js`)
```js
try {
  const streamResult = await chat.sendMessageStream(message);
  for await (const chunk of streamResult.stream) {
    const token = chunk.text();
    if (token) { fullResponse += token; emit('token', { token }); }
  }
} catch (streamErr) {
  if (isQuotaError(streamErr)) {
    fullResponse = await streamWithGroq(systemPrompt, chatHistory, message, emit);
  } else {
    throw streamErr;
  }
}
```

**Gaussian heatmap grid computation** (`backend/src/routes/heatmap.routes.js`)
```js
for (const c of clicks) {
  const cx = Math.min(19, Math.floor(c.x_pct * 20));
  const cy = Math.min(19, Math.floor(c.y_pct * 20));
  const weight = c.click_order === 1 ? 4.0 : c.click_order === 2 ? 2.5 : 1.0;
  for (let r = 0; r < 20; r++)
    for (let col = 0; col < 20; col++)
      grid[r][col] += weight * Math.exp(-((col - cx) ** 2 + (r - cy) ** 2) / (2 * 1.5 * 1.5));
}
```

**Full-page Puppeteer scraper** (`backend/src/tools/scraper.tool.js`)
```js
if (fullPage) {
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await new Promise(r => setTimeout(r, 500));
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: ssPath, fullPage: true });
}
```

</details>

<details>
<summary><strong>Project Structure</strong></summary>

```text
AuraDesign.AI/
├── backend/
│   ├── src/
│   │   ├── app.js                    # Express server & route registration
│   │   ├── routes/
│   │   │   ├── auth.routes.js        # Register, login, logout, /me
│   │   │   ├── chat.routes.js        # SSE streaming chat & sessions
│   │   │   ├── heatmap.routes.js     # Screenshots, surveys, bundles, compute
│   │   │   ├── recommendation.routes.js
│   │   │   ├── insights.routes.js    # UX insight cards
│   │   │   └── onboarding.routes.js  # Preferences & file uploads
│   │   ├── tools/                    # Scraper, heatmap, vector search, recs
│   │   ├── memory/chatMemory.js      # Session CRUD & message storage
│   │   ├── middleware/               # Auth & Multer upload middleware
│   │   └── db/                       # Supabase client, pool & migrations
│   └── uploads/                      # Captured screenshots
├── frontend/
│   └── src/
│       ├── components/               # chat, heatmap, recommendations, insights, onboarding, layout
│       ├── api/                      # Axios wrappers per feature
│       ├── store/                    # Zustand stores (auth, chat, ui)
│       └── pages/                    # App, Landing, Login, Register, Survey
├── assets/
├── start.bat
└── README.md
```

</details>

---

<div align="center">
  <sub>Built with React, Node.js, Supabase, Groq (Llama 4), Gemini, Puppeteer, and Pinecone.</sub>
</div>
