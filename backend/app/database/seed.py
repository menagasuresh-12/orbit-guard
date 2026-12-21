
from app.database.database import SessionLocal
from app.models.satellite import Satellite


satellite_data = [
    {
        "satellite_code": "ORBIT-01",
        "name": "Orbit Guard 01",
        "orbit_type": "LEO",
        "altitude_km": 550,
        "battery_level": 94,
        "signal_strength": 98,
        "status": "Operational"
    },
    {
        "satellite_code": "ORBIT-02",
        "name": "Orbit Guard 02",
        "orbit_type": "LEO",
        "altitude_km": 600,
        "battery_level": 87,
        "signal_strength": 92,
        "status": "Operational"
    },
    {
        "satellite_code": "ORBIT-03",
        "name": "Orbit Guard 03",
        "orbit_type": "MEO",
        "altitude_km": 12000,
        "battery_level": 62,
        "signal_strength": 71,
        "status": "Warning"
    },
    {
        "satellite_code": "ORBIT-04",
        "name": "Orbit Guard 04",
        "orbit_type": "LEO",
        "altitude_km": 500,
        "battery_level": 91,
        "signal_strength": 95,
        "status": "Operational"
    }
]


db = SessionLocal()

try:
    for data in satellite_data:

        existing_satellite = db.query(Satellite).filter(
            Satellite.satellite_code == data["satellite_code"]
        ).first()

        if existing_satellite is None:
            satellite = Satellite(**data)
            db.add(satellite)
            print(f'{data["satellite_code"]} added successfully!')

        else:
            print(f'{data["satellite_code"]} already exists.')

    db.commit()
    print("SATELLITE DATA SAVED SUCCESSFULLY!")

except Exception as error:
    db.rollback()
    print("Error:", error)

finally:
    db.close()
