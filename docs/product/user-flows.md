# User Flows

## Flow 1: Text Search

1. User enters a trip request in plain language.
2. App sends text to the backend.
3. LLM converts text into structured intent.
4. Backend searches itinerary options.
5. Results page shows ranked long-layover flights.

## Flow 2: Voice Search

1. User taps the microphone button.
2. Browser records audio.
3. Speech is transcribed.
4. Transcript goes through the same parsing and search flow as text.

## Flow 3: Clarification

1. User enters an incomplete request.
2. LLM flags missing required details.
3. App asks one short follow-up question.
4. User answers.
5. Search continues.

## Flow 4: Save an Itinerary

1. User opens a result.
2. User saves the itinerary or search.
3. App stores the selection for later comparison.

