from app.schemas.satellite import (
    SatelliteResponse,
    SatelliteCreate,
    SatelliteUpdate
)
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import SessionLocal
from app.models.satellite import Satellite
from app.schemas.satellite import SatelliteResponse


router = APIRouter(
    prefix="/api/satellites",
    tags=["Satellites"]
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# GET ALL SATELLITES
@router.get("/", response_model=list[SatelliteResponse])
def get_satellites(db: Session = Depends(get_db)):

    satellites = db.query(Satellite).all()

    return satellites


# GET ONE SATELLITE BY ID
@router.get("/{satellite_id}", response_model=SatelliteResponse)
def get_satellite_by_id(
    satellite_id: int,
    db: Session = Depends(get_db)
):

    satellite = db.query(Satellite).filter(
        Satellite.id == satellite_id
    ).first()

    if satellite is None:
        raise HTTPException(
            status_code=404,
            detail="Satellite not found"
        )

    return satellite

# CREATE A NEW SATELLITE
@router.post("/", response_model=SatelliteResponse, status_code=201)
def create_satellite(
    satellite_data: SatelliteCreate,
    db: Session = Depends(get_db)
):

    existing_satellite = db.query(Satellite).filter(
        Satellite.satellite_code == satellite_data.satellite_code
    ).first()

    if existing_satellite:
        raise HTTPException(
            status_code=400,
            detail="Satellite code already exists"
        )

    new_satellite = Satellite(**satellite_data.model_dump())

    db.add(new_satellite)
    db.commit()
    db.refresh(new_satellite)

    return new_satellite


# UPDATE SATELLITE INFORMATION
@router.patch("/{satellite_id}", response_model=SatelliteResponse)
def update_satellite(
    satellite_id: int,
    satellite_data: SatelliteUpdate,
    db: Session = Depends(get_db)
):

    satellite = db.query(Satellite).filter(
        Satellite.id == satellite_id
    ).first()

    if satellite is None:
        raise HTTPException(
            status_code=404,
            detail="Satellite not found"
        )

    update_data = satellite_data.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(satellite, key, value)

    db.commit()
    db.refresh(satellite)

    return satellite


# DELETE A SATELLITE
@router.delete("/{satellite_id}")
def delete_satellite(
    satellite_id: int,
    db: Session = Depends(get_db)
):

    satellite = db.query(Satellite).filter(
        Satellite.id == satellite_id
    ).first()

    if satellite is None:
        raise HTTPException(
            status_code=404,
            detail="Satellite not found"
        )

    db.delete(satellite)
    db.commit()

    return {
        "message": "Satellite deleted successfully",
        "satellite_code": satellite.satellite_code
    }
