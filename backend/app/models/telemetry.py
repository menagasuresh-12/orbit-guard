
from sqlalchemy import (
    Column,
    Integer,
    Float,
    String,
    DateTime,
    ForeignKey,
    Index,
    func
)

from app.database.database import Base


class TelemetryReading(Base):

    __tablename__ = "telemetry_readings"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    satellite_id = Column(
        Integer,
        ForeignKey("satellites.id", ondelete="RESTRICT"),
        nullable=False,
        index=True
    )

    battery_voltage = Column(Float, nullable=False)

    battery_level = Column(Float, nullable=False)

    temperature = Column(Float, nullable=False)

    signal_strength = Column(Float, nullable=False)

    solar_panel_voltage = Column(Float, nullable=False)

    cpu_usage = Column(Float, nullable=False)

    memory_usage = Column(Float, nullable=False)

    altitude_km = Column(Float, nullable=False)

    source = Column(
        String(20),
        nullable=False,
        default="simulated"
    )

    recorded_at = Column(
        DateTime,
        nullable=False,
        server_default=func.now(),
        index=True
    )

    __table_args__ = (
        Index(
            "idx_satellite_recorded_at",
            "satellite_id",
            "recorded_at"
        ),
    )
