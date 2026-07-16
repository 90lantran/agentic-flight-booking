# API Design

## API Style

Use a small set of JSON endpoints centered around search orchestration.

## Initial Endpoints

- `POST /search`
- `POST /transcribe`
- `GET /results/{search_id}`
- `POST /save-itinerary`
- `GET /airports?q=`

## Endpoint Responsibilities

### POST /search
Accepts raw user text or a structured intent payload and returns a search identifier or ranked results.

### POST /transcribe
Accepts audio and returns text transcription.

### GET /results/{search_id}
Returns search status or final ranked itineraries.

### POST /save-itinerary
Stores a chosen itinerary for the user.

### GET /airports?q=
Searches airports and city metadata for autocomplete and normalization.

## Contract Strategy

- define schemas in Python using Pydantic
- expose OpenAPI from FastAPI
- generate frontend types from the API contract

