import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getSatelliteById } from '../services/satelliteService';
import {
  Satellite,
  ArrowLeft,
  BatteryFull,
  Radio,
  Activity,
  Orbit,
} from 'lucide-react';

function SatelliteDetails() {
  
const { id } = useParams();
const navigate = useNavigate();

const [satellite, setSatellite] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState('');

useEffect(() => {
  const fetchSatelliteDetails = async () => {
    try {
      setLoading(true);
      setError('');

      const data = await getSatelliteById(id);
      setSatellite(data);

    } catch (err) {
      setError('Unable to load satellite details.');
    } finally {
      setLoading(false);
    }
  };

  fetchSatelliteDetails();
}, [id]);
if (loading) {
  return (
    <div className="p-6 text-center text-slate-500">
      Loading satellite details...
    </div>
  );
}

if (error) {
  return (
    <div className="p-6 text-center text-red-600">
      {error}
    </div>
  );
}
  if (!satellite) {
    return (
      <div className="p-6">
        <h2 className="text-xl font-bold text-slate-800">
          Satellite Not Found
        </h2>
        <button
          onClick={() => navigate('/satellite-operations')}
          className="mt-4 text-sm text-blue-700"
        >
          Back to Satellite Operations
        </button>
      </div>
    );
  }

  const statusColor =
    satellite.status === 'Operational'
      ? 'bg-green-100 text-green-700'
      : 'bg-amber-100 text-amber-700';

  return (
    <div className="p-6 space-y-6">

      <button
        onClick={() => navigate('/satellite-operations')}
        className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft size={18} />
        Back to Satellite Operations
      </button>

      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            {satellite.satellite_code}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Individual Satellite Details and Monitoring
          </p>
        </div>

        <span className={`px-4 py-2 rounded-full text-sm font-medium ${statusColor}`}>
          {satellite.status}
        </span>
      </div>

      {/* Satellite Information */}
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="bg-slate-100 p-3 rounded-lg">
            <Satellite size={26} className="text-slate-700" />
          </div>
          <div>
            <h2 className="font-semibold text-slate-800">
              Satellite Information
            </h2>
            <p className="text-xs text-slate-500">
              Identification and orbital information
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm text-slate-500">Satellite ID</p>
            <p className="font-semibold text-slate-800 mt-1">
              {satellite.satellite_code}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Orbit Type</p>
            <p className="font-semibold text-slate-800 mt-1">
              {satellite.orbit_type}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Orbital Altitude</p>
            <p className="font-semibold text-slate-800 mt-1">
              {satellite.altitude_km} km
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Operational Status</p>
            <p className="font-semibold text-slate-800 mt-1">
              {satellite.status}
            </p>
          </div>
        </div>
      </div>

      {/* Satellite Health */}
      
      {/* Satellite Health */}
      <div>
        <h2 className="text-lg font-semibold text-slate-800 mb-4">
          Satellite Health Monitoring
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* Battery Level */}
          <div className="bg-white border border-slate-200 rounded-xl p-5">

            <div className="flex justify-between items-center mb-3">
              <p className="text-sm font-medium text-slate-600">
                Battery Level
              </p>

              <p className="text-xl font-bold text-slate-800">
                {satellite.battery_level}%
              </p>
            </div>

            <div className="w-full bg-slate-100 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all duration-500 ${
                  satellite.battery_level >= 70
                    ? 'bg-green-500'
                    : 'bg-amber-500'
                }`}
                style={{ width: `${satellite.battery_level}%` }}
              ></div>
            </div>

            <p className="text-xs text-slate-500 mt-3">
              Remaining battery capacity
            </p>

          </div>

          {/* Signal Strength */}
          <div className="bg-white border border-slate-200 rounded-xl p-5">

            <div className="flex justify-between items-center mb-3">
              <p className="text-sm font-medium text-slate-600">
                Signal Strength
              </p>

              <p className="text-xl font-bold text-slate-800">
                {satellite.signal_strength}%
              </p>
            </div>

            <div className="w-full bg-slate-100 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all duration-500 ${
                  satellite.signal_strength >= 70
                    ? 'bg-blue-500'
                    : 'bg-amber-500'
                }`}
                style={{ width: `${satellite.signal_strength}%` }}
              ></div>
            </div>

            <p className="text-xs text-slate-500 mt-3">
              Current communication signal quality
            </p>

          </div>

        </div>

        {/* System Status */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 mt-5">

          <div className="flex items-center gap-3">
            <Activity size={24} className="text-slate-600" />

            <div>
              <p className="text-sm text-slate-500">
                System Status
              </p>

              <p className="text-lg font-bold text-slate-800 mt-1">
                {satellite.status}
              </p>
            </div>
          </div>

        </div>
      </div>


      {/* Monitoring Information */}
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex items-center gap-3">
          <Orbit size={23} className="text-slate-600" />
          <h2 className="font-semibold text-slate-800">
            Monitoring Information
          </h2>
        </div>

        <p className="text-sm text-slate-500 mt-3">
          Satellite monitoring is enabled. Battery and signal
          readings are currently based on simulated data.
        </p>
      </div>

    </div>
  );
}

export default SatelliteDetails;
