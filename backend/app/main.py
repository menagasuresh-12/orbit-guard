
from fastapi import FastAPI

app = FastAPI(
    title="ORBITGUARD API",
    description="Secure Satellite Operations and Management Platform",
    version="1.0.0"
)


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
