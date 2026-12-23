
from sqlalchemy.orm import Session

from app.models.satellite import Satellite
from app.models.telemetry import TelemetryReading
from app.simulation.telemetry_simulator import generate_telemetry


def generate_and_save_telemetry(db: Session, satellite_id: int):

    # Find the requested satellite
    satellite = db.query(Satellite).filter(
        Satellite.id == satellite_id
    ).first()

    if satellite is None:
        return None

    # Generate simulated telemetry
    telemetry_data = generate_telemetry(satellite)

    # Create a database record
    new_reading = TelemetryReading(**telemetry_data)

    # Save the reading
    db.add(new_reading)
    db.commit()
    db.refresh(new_reading)

    return new_reading
