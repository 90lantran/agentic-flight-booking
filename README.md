# Agentic Flight Booking

An AI-assisted flight search web app for finding itineraries with long layovers that are good for leaving the airport and exploring the layover city.

Active working copy:

- `/Users/ltran/vibe-coding/agentic-flight-booking`

The first version is a web app that supports:

- text search
- voice search
- natural-language trip descriptions
- long-layover discovery
- ranked itinerary results
- LLM-assisted interpretation and explanation

## Product Vision

Most flight search tools optimize for the cheapest or fastest route. This product optimizes for a different intent:

- find flights with intentional long layovers
- make it easy to explore cities during the stopover
- let users describe the trip in plain language
- use an LLM for interpretation, not for travel logic

## Recommended Stack

- Frontend: Next.js + TypeScript
- Backend: FastAPI + Python
- Database: PostgreSQL
- Vector search: pgvector
- Voice transcription: Whisper.cpp or another open-source STT option
- LLM: Qwen2.5 7B via a local/open-weight runtime such as Ollama
- Queue: Redis + RQ or Celery
- Deployment: Docker + Docker Compose

## Documentation

- [Architecture Overview](docs/architecture.md)
- [Product Vision](docs/product/vision.md)
- [MVP Scope](docs/product/mvp.md)
- [User Flows](docs/product/user-flows.md)
- [Technical Stack](docs/engineering/stack.md)
- [LLM Design](docs/engineering/llm-design.md)
- [Data Model](docs/engineering/data-model.md)
- [API Design](docs/engineering/api-design.md)
- [Search and Ranking](docs/engineering/search-ranking.md)
- [Roadmap](docs/roadmap.md)
- [8-Week Build Plan](docs/roadmap/8-week-plan.md)

## Suggested Repository Layout

```text
agentic-flight-booking/
├─ apps/
│  ├─ web/
│  └─ api/
├─ docs/
│  ├─ architecture.md
│  ├─ roadmap.md
│  ├─ product/
│  │  ├─ vision.md
│  │  ├─ mvp.md
│  │  └─ user-flows.md
│  └─ engineering/
│     ├─ stack.md
│     ├─ llm-design.md
│     ├─ data-model.md
│     ├─ api-design.md
│     └─ search-ranking.md
├─ packages/
├─ infra/
├─ scripts/
└─ README.md
```

## Next Step

Use the docs to align on the first implementation slice:

1. scaffold the monorepo
2. implement the search intent parser
3. connect one flight data source
4. build the results UI

## Run The App

This repo currently has a starter web app and a starter API.

### Install Dependencies

From the repo root:

```bash
cd /Users/ltran/vibe-coding/agentic-flight-booking
npm install
```

For the API:

```bash
cd /Users/ltran/vibe-coding/agentic-flight-booking/apps/api
python3 -m venv .venv
source .venv/bin/activate
python -m ensurepip --upgrade
python -m pip install --upgrade pip
pip install -r requirements-dev.txt
```

If you already created `.venv` and it feels broken, recreate it first:

```bash
rm -rf .venv
python3 -m venv .venv
source .venv/bin/activate
python -m ensurepip --upgrade
python -m pip install --upgrade pip
pip install -r requirements-dev.txt
```

### Start The Web App

From the repo root:

```bash
cd /Users/ltran/vibe-coding/agentic-flight-booking
npm run dev:web
```

The web app should be available at:

- http://localhost:3000

### Start The API

From the repo root:

```bash
cd /Users/ltran/vibe-coding/agentic-flight-booking
npm run dev:api
```

The API should be available at:

- http://127.0.0.1:8000
- http://127.0.0.1:8000/health
