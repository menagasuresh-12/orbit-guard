
from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class TelemetryReadingCreate(BaseModel):

    satellite_id: int = Field(gt=0)

    battery_voltage: float = Field(ge=0, le=100)

    battery_level: float = Field(ge=0, le=100)

    temperature: float = Field(ge=-100, le=200)

    signal_strength: float = Field(ge=0, le=100)

    solar_panel_voltage: float = Field(ge=0, le=100)

    cpu_usage: float = Field(ge=0, le=100)

    memory_usage: float = Field(ge=0, le=100)

    altitude_km: float = Field(gt=0)

    source: str = Field(default="simulated", pattern="^(simulated|historical)$")


class TelemetryReadingResponse(BaseModel):

    id: int
    satellite_id: int
    battery_voltage: float
    battery_level: float
    temperature: float
    signal_strength: float
    solar_panel_voltage: float
    cpu_usage: float
    memory_usage: float
    altitude_km: float
    source: str
    recorded_at: datetime

    model_config = ConfigDict(from_attributes=True)
