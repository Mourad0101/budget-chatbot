import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import init_db
from routes import expenses, chat

app = FastAPI(title="Budget Chatbot API")

# Read allowed origins from env var (comma-separated list).
# In production set: ALLOWED_ORIGINS=https://your-app.netlify.app
# Locally falls back to Vite dev server.
_raw_origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173")
allowed_origins = [o.strip() for o in _raw_origins.split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

init_db()
app.include_router(expenses.router)
app.include_router(chat.router)


@app.get("/health")
def health():
    """Health-check endpoint used by Render to verify the service is up."""
    return {"status": "ok"}