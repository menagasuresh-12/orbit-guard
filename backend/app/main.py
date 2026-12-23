
from app.api.telemetry import router as telemetry_router
from app.api.satellites import router as satellite_router
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="ORBITGUARD API",
    description="Secure Satellite Operations and Management Platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(satellite_router)
app.include_router(telemetry_router)

@app.get("/")
def home():
    return {
        "message": "Welcome to ORBITGUARD Backend!",
        "status": "Running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": "ORBITGUARD"
    }
