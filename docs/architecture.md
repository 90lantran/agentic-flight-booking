# Architecture Overview

## Goal

Build a web app that accepts a natural-language or voice trip request and returns ranked flight itineraries with long layovers that are practical for exploring the layover city.

## System Summary

The app is split into five layers:

1. **User interface**
   - Web app for text and voice input
   - Results, itinerary detail, and saved search pages

2. **Intent understanding**
   - LLM converts a free-form request into structured trip intent
   - Clarification flow handles missing or ambiguous details

3. **Search orchestration**
   - Backend queries flight providers and merges candidate itineraries
   - Background jobs can fan out expensive searches

4. **Rules and ranking**
   - Deterministic filters enforce layover windows and trip constraints
   - Ranking scores itinerary usefulness for exploring the layover city

5. **Persistence and retrieval**
   - PostgreSQL stores users, searches, itineraries, and metadata
   - pgvector supports semantic retrieval over trip descriptions and city notes

## Core Design Principle

The LLM should understand the user and help explain results, but the app should never rely on the LLM as the source of truth for flight inventory or travel feasibility.

## Request Flow

1. User types or speaks a trip request.
2. Voice is transcribed if needed.
3. LLM parses the request into structured intent.
4. Backend searches candidate itineraries.
5. Rules engine removes invalid matches.
6. Ranking engine scores surviving itineraries.
7. LLM helps explain the top results.
8. UI renders cards, warnings, and details.

## Recommended Boundaries

- **Frontend**: presentation and interaction
- **API**: orchestration and business logic
- **LLM service**: language understanding and explanation
- **Flight search adapters**: external inventory integration
- **Rules engine**: deterministic validation
- **Database**: persistence and retrieval

## First Non-Goals

The initial version should not attempt to:

- book flights directly
- guarantee visa eligibility
- support every airline or GDS integration on day one
- replace deterministic layover validation with model output

