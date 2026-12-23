from app.services.telemetry_service import generate_and_save_telemetry
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import SessionLocal
from app.models.telemetry import TelemetryReading
from app.models.satellite import Satellite
from app.schemas.telemetry import (
    TelemetryReadingCreate,
    TelemetryReadingResponse
)


router = APIRouter(
    prefix="/api/telemetry",
    tags=["Telemetry Monitoring"]
)


# DATABASE CONNECTION
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# RECEIVE AND STORE TELEMETRY
@router.post("/readings", response_model=TelemetryReadingResponse, status_code=201)
def create_telemetry_reading(
    reading_data: TelemetryReadingCreate,
    db: Session = Depends(get_db)
):

    # Check whether the satellite exists
    satellite = db.query(Satellite).filter(
        Satellite.id == reading_data.satellite_id
    ).first()

    if satellite is None:
        raise HTTPException(
            status_code=404,
            detail="Satellite not found"
        )

    # Create telemetry reading
    new_reading = TelemetryReading(
        **reading_data.model_dump()
    )

    db.add(new_reading)
    db.commit()
    db.refresh(new_reading)

    return new_reading

# GET LATEST TELEMETRY FOR A SATELLITE
@router.get(
    "/latest/{satellite_id}",
    response_model=TelemetryReadingResponse
)
def get_latest_telemetry(
    satellite_id: int,
    db: Session = Depends(get_db)
):

    # Check whether the satellite exists
    satellite = db.query(Satellite).filter(
        Satellite.id == satellite_id
    ).first()

    if satellite is None:
        raise HTTPException(
            status_code=404,
            detail="Satellite not found"
        )

    # Retrieve the latest telemetry reading
    latest_reading = db.query(TelemetryReading).filter(
        TelemetryReading.satellite_id == satellite_id
    ).order_by(
        TelemetryReading.recorded_at.desc(),
        TelemetryReading.id.desc()
    ).first()

    if latest_reading is None:
        raise HTTPException(
            status_code=404,
            detail="No telemetry readings found for this satellite"
        )

    return latest_reading

# GET HISTORICAL TELEMETRY FOR A SATELLITE
@router.get(
    "/history/{satellite_id}",
    response_model=list[TelemetryReadingResponse]
)
def get_telemetry_history(
    satellite_id: int,
    db: Session = Depends(get_db)
):

    # Check whether the satellite exists
    satellite = db.query(Satellite).filter(
        Satellite.id == satellite_id
    ).first()

    if satellite is None:
        raise HTTPException(
            status_code=404,
            detail="Satellite not found"
        )

    # Retrieve all historical readings
    history = db.query(TelemetryReading).filter(
        TelemetryReading.satellite_id == satellite_id
    ).order_by(
        TelemetryReading.recorded_at.desc(),
        TelemetryReading.id.desc()
    ).all()

    return history

# GENERATE AND SAVE SIMULATED TELEMETRY
@router.post(
    "/generate/{satellite_id}",
    response_model=TelemetryReadingResponse,
    status_code=201
)
def generate_satellite_telemetry(
    satellite_id: int,
    db: Session = Depends(get_db)
):

    reading = generate_and_save_telemetry(
        db,
        satellite_id
    )

    if reading is None:
        raise HTTPException(
            status_code=404,
            detail="Satellite not found"
        )

    return reading
