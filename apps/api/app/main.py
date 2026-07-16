from fastapi import FastAPI

app = FastAPI(title="Agentic Flight Booking API")


@app.get("/health")
def health():
    return {"status": "ok"}

