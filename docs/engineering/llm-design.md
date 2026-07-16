# LLM Design

## Role of the LLM

The LLM is an interpretation and explanation layer.

It should:

- extract structured trip intent
- ask clarifying questions
- explain itinerary choices
- support semantic matching for fuzzy input

It should not:

- invent flight inventory
- determine legal or visa outcomes on its own
- replace deterministic layover logic

## Primary Prompt Tasks

1. **Trip parsing**
   - Convert natural-language input into structured JSON

2. **Clarification**
   - Ask a short follow-up when critical data is missing

3. **Explanation**
   - Explain why a valid itinerary fits the user's request

## Model Choice

Use Qwen2.5 7B as the first open-weight model because it is a good fit for structured output, local development, and multilingual travel requests.

## Guardrails

- validate every model response against a schema
- retry once if JSON is invalid
- fall back to clarification if confidence is low
- keep hard validation in application code

