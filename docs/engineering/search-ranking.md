# Search and Ranking

## Purpose

The search engine should prioritize itineraries that are useful for a layover city visit, not just itineraries that are cheap or fast.

## Hard Filters

- layover duration must fall within the requested range
- itinerary must match the requested route
- self-transfer can be excluded if the user wants only protected connections
- overnight layovers can be excluded if requested

## Soft Ranking Signals

- layover city match
- price
- total trip time
- protected connection quality
- airport-to-city practicality
- likelihood of meaningful exploration time

## Layover Quality Factors

- time to reach the city center
- time required for security and immigration
- terminal transfer complexity
- whether the connection is protected

## Ranking Output

Each itinerary should include:

- overall score
- layover score
- explanation of why it ranked where it did
- warnings or tradeoffs

## Implementation Principle

Filtering should be deterministic. Ranking can mix deterministic scoring with LLM-assisted explanation, but the LLM should never override hard filters.

