
from pydantic import BaseModel, ConfigDict


class SatelliteResponse(BaseModel):

    id: int
    satellite_code: str
    name: str
    orbit_type: str
    altitude_km: float
    battery_level: float
    signal_strength: float
    status: str

    model_config = ConfigDict(from_attributes=True)


class SatelliteCreate(BaseModel):

    satellite_code: str
    name: str
    orbit_type: str
    altitude_km: float
    battery_level: float
    signal_strength: float
    status: str = "Operational"


class SatelliteUpdate(BaseModel):

    name: str | None = None
    orbit_type: str | None = None
    altitude_km: float | None = None
    battery_level: float | None = None
    signal_strength: float | None = None
    status: str | None = None
