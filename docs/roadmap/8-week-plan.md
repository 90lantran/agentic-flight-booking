# 8-Week Build Plan

This plan assumes a part-time pace of about **2 to 3 hours per day**, **5 days per week**.

## Week 1: Project Setup and Decisions

**Goal:** make the repo ready for real development.

- [x] Day 1: confirm product scope and MVP boundaries
- [x] Day 2: finalize repo structure for web, API, docs, and infra
- [x] Day 3: add root workspace files and basic tooling
- [x] Day 4: set up formatting, linting, and editor config
- [x] Day 5: define the first search request and response schemas

**Deliverables**

- [x] clear MVP scope
- [x] working monorepo skeleton
- [x] initial API contract draft

## Week 2: Web App Foundation

**Goal:** make the frontend usable as a real product shell.

- [x] Day 1: scaffold the Next.js app
- [x] Day 2: build the home search page layout
- [x] Day 3: add text input and basic UI states
- [x] Day 4: add example prompts and loading states
- [x] Day 5: polish the layout and responsive behavior

## Week 3: Backend Foundation

**Goal:** make the API ready to accept search requests.

- [ ] Day 1: scaffold FastAPI app structure
- [ ] Day 2: add health endpoint and config loading
- [ ] Day 3: define `POST /search` request and response models
- [ ] Day 4: create placeholder search orchestration flow
- [ ] Day 5: add tests for schema validation and basic API behavior

## Week 4: Intent Parsing with LLM

**Goal:** turn raw trip text into structured search intent.

- [ ] Day 1: design the parser prompt
- [ ] Day 2: implement LLM wrapper service
- [ ] Day 3: add JSON schema validation for model output
- [ ] Day 4: add clarification flow for missing fields
- [ ] Day 5: test parsing on several realistic prompts

## Week 5: Flight Search and Layover Logic

**Goal:** connect real itinerary data and filter for useful long layovers.

- [ ] Day 1: choose the first flight data source
- [ ] Day 2: implement adapter layer for candidate itineraries
- [ ] Day 3: add layover duration filtering
- [ ] Day 4: add rules for protected vs self-transfer behavior
- [ ] Day 5: score layover quality and rank results

## Week 6: Results Experience and Explanation

**Goal:** make the search output understandable and useful.

- [ ] Day 1: design the results page card layout
- [ ] Day 2: render ranked itinerary cards in the web app
- [ ] Day 3: build itinerary detail view
- [ ] Day 4: add LLM-generated explanations for results
- [ ] Day 5: refine warnings, labels, and empty states

## Week 7: Voice Input and Retrieval

**Goal:** make the app feel like a natural trip assistant.

- [ ] Day 1: add microphone UI and voice capture flow
- [ ] Day 2: integrate speech-to-text
- [ ] Day 3: add airport and city lookup data
- [ ] Day 4: add pgvector-backed semantic retrieval
- [ ] Day 5: test voice-to-search end to end

## Week 8: Polish, Save Flows, and Launch Prep

**Goal:** make the product ready for a small user test.

- [ ] Day 1: add save search and save itinerary actions
- [ ] Day 2: store search history and feedback
- [ ] Day 3: improve error handling and edge cases
- [ ] Day 4: run a full usability pass
- [ ] Day 5: create launch notes and next-iteration backlog
