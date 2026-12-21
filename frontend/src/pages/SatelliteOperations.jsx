import { Link } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import { getSatellites } from '../services/satelliteService';
import { Satellite, Search, Plus, Activity } from 'lucide-react';

function SatelliteOperations() {

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');

  const [satellites, setSatellites] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState('');

useEffect(() => {
  const fetchSatellites = async () => {
    try {
      const data = await getSatellites();
      setSatellites(data);
    } catch (err) {
      setError('Unable to load satellite data. Please check the backend.');
    } finally {
      setLoading(false);
    }
  };

  fetchSatellites();
}, []);

 const filteredSatellites = satellites.filter((satellite) => {
  const matchesSearch =
    satellite.satellite_code
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

  const matchesStatus =
    statusFilter === 'All Status' ||
    satellite.status === statusFilter;

  return matchesSearch && matchesStatus;
});
if (loading) {
  return (
    <div className="p-6 text-center text-slate-500">
      Loading satellite data...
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
  return ( 
    <div className="p-6 space-y-6">

      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Satellite Operations
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Manage and monitor registered satellites.
        </p>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-wrap items-center justify-between gap-4">

        <div className="flex flex-wrap items-center gap-3">

          <div className="flex items-center gap-2 border border-slate-200 rounded-lg px-3 py-2 bg-white">
            <Search size={18} className="text-slate-400" />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search satellite ID..."
              className="outline-none text-sm"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white text-slate-700 outline-none"
          >
            <option>All Status</option>
            <option>Operational</option>
            <option>Warning</option>
          </select>

        </div>

        <button className="flex items-center gap-2 bg-slate-800 text-white px-4 py-2 rounded-lg text-sm">
          <Plus size={17} />
          Add Satellite
        </button>

      </div>

      {/* Satellite Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {filteredSatellites.map((satellite) => (

          <div
            key={satellite.id}
            className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm"
          >

            <div className="flex justify-between items-center">

              <div className="flex items-center gap-3">

                <div className="bg-slate-100 p-3 rounded-lg">
                  <Satellite size={23} className="text-slate-700" />
                </div>

                <div>
                  <h2 className="font-semibold text-slate-800">
                    {satellite.satellite_code}
                  </h2>

                  <p className="text-xs text-slate-500">
                    {satellite.orbit_type}
                  </p>
                </div>

              </div>

              <span className={`text-xs px-3 py-1 rounded-full ${
                satellite.status === 'Operational'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-amber-100 text-amber-700'
              }`}>
                {satellite.status}
              </span>

            </div>

            <div className="mt-5 text-sm text-slate-500">
              Orbital Altitude

              <p className="font-semibold text-slate-800 mt-1">
                {satellite.altitude_km} km
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-5">

              <div>
                <p className="text-xs text-slate-500">
                  Battery Level
                </p>

                <p className="text-lg font-semibold text-slate-800">
                  {satellite.battery_level}%
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">
                  Signal Strength
                </p>

                <p className="text-lg font-semibold text-slate-800">
                  {satellite.signal_strength}%
                </p>
              </div>

            </div>

            
<div className="mt-4 flex items-center justify-between">
  <div className="flex items-center gap-2 text-xs text-slate-500">
    <Activity size={15} />
    Satellite monitoring enabled
  </div>

  <Link
    to={`/satellite/${satellite.id}`}
    className="px-4 py-2 bg-[#172538] text-white text-sm rounded-lg hover:bg-[#34475D] transition"
  >
    View Details
  </Link>
</div>

            </div>

        ))}

      </div>

      {/* Empty Search Result */}
      {filteredSatellites.length === 0 && (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
          <Satellite size={30} className="mx-auto text-slate-400 mb-3" />

          <h3 className="font-semibold text-slate-700">
            No Satellites Found
          </h3>

          <p className="text-sm text-slate-500 mt-1">
            Try changing your search or status filter.
          </p>
        </div>
      )}

    </div>
  );
}

export default SatelliteOperations;
