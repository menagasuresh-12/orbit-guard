
from sqlalchemy import Column, Integer, String, Float
from app.database.database import Base


class Satellite(Base):

    __tablename__ = "satellites"

    id = Column(Integer, primary_key=True, index=True)

    satellite_code = Column(String(20), unique=True, nullable=False)

    name = Column(String(100), nullable=False)

    orbit_type = Column(String(20), nullable=False)

    altitude_km = Column(Float, nullable=False)

    battery_level = Column(Float, nullable=False)

    signal_strength = Column(Float, nullable=False)

    status = Column(String(30), nullable=False, default="Operational")
