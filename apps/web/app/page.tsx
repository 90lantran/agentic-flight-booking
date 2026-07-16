"use client";

import { useMemo, useState } from "react";

type SearchState = "idle" | "searching" | "ready";

type ResultCard = {
  route: string;
  layoverCity: string;
  layoverWindow: string;
  note: string;
};

const examplePrompts = [
  "Fly from IAD to SGN with a 6 to 10 hour layover in Tokyo, Seoul, or Taipei so I can explore the city.",
  "Find me the best long layover route from New York to Bangkok with a fun stop in Korea.",
  "I want a one-ticket flight to Vietnam with enough time to leave the airport and grab lunch in the layover city.",
];

const sampleResults: ResultCard[] = [
  {
    route: "IAD → ICN → SGN",
    layoverCity: "Seoul",
    layoverWindow: "7h 40m",
    note: "Protected connection with enough time for a city run.",
  },
  {
    route: "IAD → TPE → SGN",
    layoverCity: "Taipei",
    layoverWindow: "6h 55m",
    note: "Great fit if you want a short city visit and a fast transfer.",
  },
  {
    route: "IAD → NRT → SGN",
    layoverCity: "Tokyo",
    layoverWindow: "9h 05m",
    note: "Longer stopover, best if you want more time outside the airport.",
  },
];

export default function Home() {
  const [query, setQuery] = useState(examplePrompts[0]);
  const [searchState, setSearchState] = useState<SearchState>("idle");
  const [useVoiceState, setUseVoiceState] = useState(false);

  const results = useMemo(() => {
    if (searchState !== "ready") {
      return [];
    }

    return sampleResults;
  }, [searchState]);

  function handleSearch() {
    setSearchState("searching");

    window.setTimeout(() => {
      setSearchState("ready");
    }, 900);
  }

  function handlePrompt(prompt: string) {
    setQuery(prompt);
    setSearchState("idle");
  }

  return (
    <main className="page-shell">
      <section className="hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">Long-layover flight search</div>
          <h1>Find flights that turn a layover into a city stop.</h1>
          <p className="hero-text">
            Search by text or voice, describe the trip in plain language, and get ranked itineraries
            that give you real time to explore.
          </p>

          <div className="search-panel">
            <label className="search-label" htmlFor="trip-query">
              Tell us your trip idea
            </label>
            <textarea
              id="trip-query"
              className="search-input"
              rows={5}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="I want to fly from IAD to SGN and have a long layover in Japan, Korea, or Taipei so I can leave the airport and explore."
            />

            <div className="search-actions">
              <button className="primary-button" type="button" onClick={handleSearch}>
                {searchState === "searching" ? "Searching..." : "Search trips"}
              </button>
              <button
                className="secondary-button"
                type="button"
                onClick={() => setUseVoiceState((current) => !current)}
              >
                {useVoiceState ? "Voice ready" : "Use voice"}
              </button>
            </div>

            <div className="state-strip" aria-live="polite">
              {searchState === "idle" ? (
                <p>Describe the route, layover city, and how long you want to explore.</p>
              ) : searchState === "searching" ? (
                <p>Looking for flights with usable layovers...</p>
              ) : (
                <p>Found a few options that match your layover goals.</p>
              )}
              {useVoiceState ? <span className="state-badge">Voice input placeholder on</span> : null}
            </div>
          </div>

          <div className="prompt-strip">
            <p className="prompt-title">Example prompts</p>
            <div className="prompt-list">
              {examplePrompts.map((prompt) => (
                <button key={prompt} className="prompt-chip" type="button" onClick={() => handlePrompt(prompt)}>
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {results.length > 0 ? (
            <section className="results-panel">
              <div className="results-header">
                <div>
                  <p className="prompt-title">Ranked options</p>
                  <h2>Trips with layovers you can actually use</h2>
                </div>
                <span className="results-count">{results.length} matches</span>
              </div>

              <div className="results-grid">
                {results.map((result) => (
                  <article key={result.route} className="result-card">
                    <p className="result-route">{result.route}</p>
                    <strong>{result.layoverWindow} in {result.layoverCity}</strong>
                    <p>{result.note}</p>
                  </article>
                ))}
              </div>
            </section>
          ) : null}
        </div>

        <aside className="sidebar-card">
          <p className="sidebar-kicker">What this app does</p>
          <ul className="feature-list">
            <li>Accepts natural-language trip requests</li>
            <li>Understands desired layover cities and windows</li>
            <li>Ranks flights by exploration-friendly stopovers</li>
            <li>Explains why each option is a fit</li>
          </ul>

          <div className="status-card">
            <span className="status-label">MVP focus</span>
            <strong>Web app first</strong>
            <p>
              Build the search flow, then add LLM parsing, voice input, and flight data integrations.
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
}
