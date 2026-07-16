# Data Model

## Core Entities

- `users`
- `searches`
- `search_intents`
- `itineraries`
- `flight_legs`
- `airports`
- `cities`
- `layover_scores`
- `saved_itineraries`
- `search_feedback`

## Entity Notes

### users
Stores account identity and user preferences.

### searches
Stores each trip search request and its normalized intent.

### search_intents
Stores the structured output from the LLM.

### itineraries
Stores candidate and ranked flight itineraries.

### flight_legs
Stores individual flight segments within each itinerary.

### airports
Stores airport metadata such as IATA code, city, and country.

### cities
Stores city-level context such as exploration hints and transit notes.

### layover_scores
Stores the deterministic score for layover suitability.

### saved_itineraries
Stores user-saved results.

### search_feedback
Stores user feedback for ranking and product tuning.

## Design Notes

- Keep raw search text for debugging and analytics.
- Store normalized codes separately from user-entered text.
- Keep scoring explainable so the user can trust the ranking.

