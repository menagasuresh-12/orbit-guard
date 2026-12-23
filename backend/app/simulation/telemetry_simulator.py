
import numpy as np


def generate_telemetry(satellite):

    # Generate simulated battery level
    battery_level = np.clip(
        satellite.battery_level + np.random.uniform(-1.5, 0.5),
        0,
        100
    )

    # Generate battery voltage
    battery_voltage = np.clip(
        10 + (battery_level / 100) * 4 + np.random.uniform(-0.2, 0.2),
        0,
        20
    )

    # Generate temperature
    temperature = np.random.uniform(20, 40)

    # Generate signal strength
    signal_strength = np.clip(
        satellite.signal_strength + np.random.uniform(-3, 2),
        0,
        100
    )

    # Generate solar panel voltage
    solar_panel_voltage = np.random.uniform(15, 20)

    # Generate CPU usage
    cpu_usage = np.random.uniform(20, 70)

    # Generate memory usage
    memory_usage = np.random.uniform(30, 80)

    # Use the satellite's existing altitude
    altitude_km = satellite.altitude_km

    return {
        "satellite_id": satellite.id,
        "battery_voltage": round(float(battery_voltage), 2),
        "battery_level": round(float(battery_level), 2),
        "temperature": round(float(temperature), 2),
        "signal_strength": round(float(signal_strength), 2),
        "solar_panel_voltage": round(float(solar_panel_voltage), 2),
        "cpu_usage": round(float(cpu_usage), 2),
        "memory_usage": round(float(memory_usage), 2),
        "altitude_km": round(float(altitude_km), 2),
        "source": "simulated"
    }
