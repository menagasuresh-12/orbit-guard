
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import {
  Satellite,
  Search,
  Plus,
  Activity,
  X,
} from 'lucide-react';

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';

import {
  getSatellites,
  createSatellite,
  updateSatellite,
  deleteSatellite,
} from '../services/satelliteService';

function SatelliteOperations() {

  
  const telemetryData = [
    { time: '10:00', battery: 96, signal: 98 },
    { time: '10:05', battery: 95, signal: 97 },
    { time: '10:10', battery: 94, signal: 96 },
    { time: '10:15', battery: 93, signal: 95 },
    { time: '10:20', battery: 92, signal: 97 },
    { time: '10:25', battery: 91, signal: 98 },
    { time: '10:30', battery: 90, signal: 96 },
  ];
    
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');

  const [satellites, setSatellites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // ADD SATELLITE MODAL STATES
  const [showAddModal, setShowAddModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  // EDIT SATELLITE MODAL STATES
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingSatelliteId, setEditingSatelliteId] = useState(null);
  const [formData, setFormData] = useState({

    satellite_code: '',
    name: '',
    orbit_type: '',
    altitude_km: '',
    battery_level: '',
    signal_strength: '',
    status: 'Operational',
  });

  // FETCH SATELLITES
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

  // HANDLE FORM INPUTS
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // RESET FORM
  const resetForm = () => {
    setFormData({
      satellite_code: '',
      name: '',
      orbit_type: '',
      altitude_km: '',
      battery_level: '',
      signal_strength: '',
      status: 'Operational',
    });

    setFormError('');
  };

  // CLOSE MODAL
  const closeModal = () => {
    setShowAddModal(false);
    resetForm();
  };

  // OPEN EDIT SATELLITE MODAL
const handleEditSatellite = (satellite) => {
  setEditingSatelliteId(satellite.id);

  setFormData({
    satellite_code: satellite.satellite_code,
    name: satellite.name,
    orbit_type: satellite.orbit_type,
    altitude_km: satellite.altitude_km,
    battery_level: satellite.battery_level,
    signal_strength: satellite.signal_strength,
    status: satellite.status,
  });

  setFormError('');
  setShowEditModal(true);
};


// CLOSE EDIT MODAL
const closeEditModal = () => {
  setShowEditModal(false);
  setEditingSatelliteId(null);
  resetForm();
};

// UPDATE SATELLITE - PATCH API
const handleUpdateSatellite = async (e) => {
  e.preventDefault();

  setFormError('');

  const altitude = Number(formData.altitude_km);
  const battery = Number(formData.battery_level);
  const signal = Number(formData.signal_strength);

  if (altitude <= 0) {
    setFormError('Altitude must be greater than zero.');
    return;
  }

  if (
    battery < 0 || battery > 100 ||
    signal < 0 || signal > 100
  ) {
    setFormError('Battery and signal must be between 0 and 100.');
    return;
  }

  try {
    setSubmitting(true);

    const updatedSatellite = await updateSatellite(
      editingSatelliteId,
      {
        name: formData.name,
        orbit_type: formData.orbit_type,
        altitude_km: altitude,
        battery_level: battery,
        signal_strength: signal,
        status: formData.status,
      }
    );

    setSatellites((prev) =>
      prev.map((satellite) =>
        satellite.id === editingSatelliteId
          ? updatedSatellite
          : satellite
      )
    );

    closeEditModal();

  } catch (err) {
    setFormError(
      err.message || 'Unable to update satellite.'
    );
  } finally {
    setSubmitting(false);
  }
};

const handleDeleteSatellite = async (satelliteId) => {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete this satellite?'
  );

  if (!confirmDelete) return;

  try {
    await deleteSatellite(satelliteId);

    setSatellites((prevSatellites) =>
      prevSatellites.filter(
        (satellite) => satellite.id !== satelliteId
      )
    );

    alert('Satellite deleted successfully!');
  } catch (error) {
    console.error('Delete Satellite Error:', error);
    alert('Failed to delete satellite. Please try again.');
  }
};

  // CREATE NEW SATELLITE - POST API
  const handleAddSatellite = async (e) => {
    e.preventDefault();

    setFormError('');

    const battery = Number(formData.battery_level);
    const signal = Number(formData.signal_strength);
    const altitude = Number(formData.altitude_km);

    if (altitude <= 0) {
      setFormError('Altitude must be greater than zero.');
      return;
    }

    if (battery < 0 || battery > 100 || signal < 0 || signal > 100) {
      setFormError('Battery and signal values must be between 0 and 100.');
      return;
    }

    try {
      setSubmitting(true);

      const newSatellite = await createSatellite({
        ...formData,
        altitude_km: altitude,
        battery_level: battery,
        signal_strength: signal,
      });

      // Update dashboard immediately
      setSatellites((prev) => [...prev, newSatellite]);

      closeModal();

    } catch (err) {
      setFormError(
        err.message || 'Unable to create satellite. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  // SEARCH AND FILTER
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

      {/* PAGE HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Satellite Operations
        </h1>

        <p className="text-sm text-slate-500 mt-1">
          Manage and monitor registered satellites.
        </p>
      </div>

      {/* SEARCH, FILTER AND ADD BUTTON */}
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

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-slate-800 text-white px-4 py-2 rounded-lg text-sm hover:bg-slate-700 transition"
        >
          <Plus size={17} />
          Add Satellite
        </button>

      </div>

      {/* SATELLITE CARDS */}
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

  {/* BATTERY LEVEL */}
  <div>
    <div className="flex items-center justify-between mb-2">
      <p className="text-xs text-slate-500">
        Battery Level
      </p>

      <p className="text-sm font-semibold text-slate-800">
        {satellite.battery_level}%
      </p>
    </div>

    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
      <div
        className="h-full bg-emerald-500 rounded-full transition-all duration-500"
        style={{
          width: `${Math.min(100, Math.max(0, Number(satellite.battery_level) || 0))}%`
        }}
      />
    </div>
  </div>

  {/* SIGNAL STRENGTH */}
  <div>
    <div className="flex items-center justify-between mb-2">
      <p className="text-xs text-slate-500">
        Signal Strength
      </p>

      <p className="text-sm font-semibold text-slate-800">
        {satellite.signal_strength}%
      </p>
    </div>

    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
      <div
        className="h-full bg-sky-500 rounded-full transition-all duration-500"
        style={{
          width: `${Math.min(100, Math.max(0, Number(satellite.signal_strength) || 0))}%`
        }}
      />
    </div>
  </div>

</div>

            <div className="mt-4 flex items-center justify-between">

  <div className="flex items-center gap-2 text-xs text-slate-500">
    <Activity size={15} />
    Satellite monitoring enabled
  </div>

  <div className="flex items-center gap-2">

    {/* EDIT BUTTON */}
    <button
      onClick={() => handleEditSatellite(satellite)}
      className="px-4 py-2 border border-slate-300 text-slate-700 text-sm rounded-lg hover:bg-slate-100 transition"
    >
      Edit
    </button>
{/* DELETE BUTTON */}
<button
  onClick={() => handleDeleteSatellite(satellite.id)}
  className="px-4 py-2 border border-red-200 text-red-600 text-sm rounded-lg hover:bg-red-50 transition"
>
  Delete
</button>


    {/* VIEW DETAILS BUTTON */}
    <Link
      to={`/satellite/${satellite.id}`}
      className="px-4 py-2 bg-[#172538] text-white text-sm rounded-lg hover:bg-[#34475D] transition"
    >
      View Details
    </Link>

  </div>

</div>

          </div>

        ))}

      </div>

      {/* EMPTY SEARCH RESULT */}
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

      {/* ADD SATELLITE MODAL */}
      
      
      {/* SATELLITE TELEMETRY CHART */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 mt-6">

        <div className="mb-5">
          <h2 className="text-lg font-bold text-slate-800">
            Satellite Telemetry Monitoring
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Simulated battery and signal strength readings over time.
          </p>
        </div>

        <div className="w-full h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={telemetryData}>

              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />

              <XAxis dataKey="time" stroke="#64748b" />

              <YAxis
                domain={[0, 100]}
                stroke="#64748b"
                unit="%"
              />

              <Tooltip />
              <Legend />

              <Line
                type="monotone"
                dataKey="battery"
                name="Battery Level"
                stroke="#10b981"
                strokeWidth={3}
              />

              <Line
                type="monotone"
                dataKey="signal"
                name="Signal Strength"
                stroke="#0ea5e9"
                strokeWidth={3}
              />

            </LineChart>
          </ResponsiveContainer>
        </div>

      </div>


      {showAddModal && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

          <div className="bg-white w-full max-w-xl rounded-xl shadow-xl max-h-[90vh] overflow-y-auto">

            {/* MODAL HEADER */}
            <div className="flex items-center justify-between p-5 border-b border-slate-200">

              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  Add New Satellite
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Enter the satellite information below.
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X size={20} />
              </button>

            </div>



            {/* FORM */}
            <form
              onSubmit={handleAddSatellite}
              className="p-5 space-y-4"
            >

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {/* SATELLITE CODE */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Satellite Code
                  </label>

                  <input
                    type="text"
                    name="satellite_code"
                    value={formData.satellite_code}
                    onChange={handleInputChange}
                    placeholder="Example: ORBIT-05"
                    required
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-slate-500"
                  />
                </div>

                {/* SATELLITE NAME */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Satellite Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter satellite name"
                    required
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-slate-500"
                  />
                </div>

                {/* ORBIT TYPE */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Orbit Type
                  </label>

                  <select
                    name="orbit_type"
                    value={formData.orbit_type}
                    onChange={handleInputChange}
                    required
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white outline-none focus:border-slate-500"
                  >
                    <option value="">Select Orbit</option>
                    <option value="LEO">LEO</option>
                    <option value="MEO">MEO</option>
                    <option value="GEO">GEO</option>
                  </select>
                </div>

                {/* ALTITUDE */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Altitude (km)
                  </label>

                  <input
                    type="number"
                    name="altitude_km"
                    value={formData.altitude_km}
                    onChange={handleInputChange}
                    placeholder="Example: 550"
                    min="0.01"
                    step="any"
                    required
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-slate-500"
                  />
                </div>

                {/* BATTERY */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Battery Level (%)
                  </label>

                  <input
                    type="number"
                    name="battery_level"
                    value={formData.battery_level}
                    onChange={handleInputChange}
                    placeholder="0 - 100"
                    min="0"
                    max="100"
                    step="any"
                    required
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-slate-500"
                  />
                </div>

                {/* SIGNAL */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Signal Strength (%)
                  </label>

                  <input
                    type="number"
                    name="signal_strength"
                    value={formData.signal_strength}
                    onChange={handleInputChange}
                    placeholder="0 - 100"
                    min="0"
                    max="100"
                    step="any"
                    required
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-slate-500"
                  />
                </div>

                {/* STATUS */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Satellite Status
                  </label>

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white outline-none focus:border-slate-500"
                  >
                    <option value="Operational">Operational</option>
                    <option value="Warning">Warning</option>
                  </select>
                </div>

              </div>

              {/* ERROR MESSAGE */}
              {formError && (
                <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg p-3">
                  {formError}
                </div>
              )}

              {/* FORM BUTTONS */}
              <div className="flex justify-end gap-3 pt-3 border-t border-slate-200">

                <button
                  type="button"
                  onClick={closeModal}
                  disabled={submitting}
                  className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-sm hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 bg-slate-800 text-white rounded-lg text-sm hover:bg-slate-700 disabled:opacity-50"
                >
                  {submitting ? 'Saving...' : 'Save Satellite'}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}
{/* EDIT SATELLITE MODAL */}
{showEditModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
    <div className="bg-white w-full max-w-xl rounded-xl shadow-xl max-h-[90vh] overflow-y-auto">

      <div className="flex items-center justify-between p-5 border-b border-slate-200">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Edit Satellite</h2>
          <p className="text-sm text-slate-500 mt-1">Update satellite information.</p>
        </div>

        <button
          type="button"
          onClick={closeEditModal}
          disabled={submitting}
          className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"
        >
          <X size={20} />
        </button>
      </div>

      <form onSubmit={handleUpdateSatellite} className="p-5 space-y-4">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Satellite Code
            </label>
            <input
              type="text"
              value={formData.satellite_code}
              disabled
              className="w-full border border-slate-200 bg-slate-100 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Satellite Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Orbit Type
            </label>
            <select
              name="orbit_type"
              value={formData.orbit_type}
              onChange={handleInputChange}
              required
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white"
            >
              <option value="LEO">LEO</option>
              <option value="MEO">MEO</option>
              <option value="GEO">GEO</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Altitude (km)
            </label>
            <input
              type="number"
              name="altitude_km"
              value={formData.altitude_km}
              onChange={handleInputChange}
              min="0.01"
              step="any"
              required
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Battery Level (%)
            </label>
            <input
              type="number"
              name="battery_level"
              value={formData.battery_level}
              onChange={handleInputChange}
              min="0"
              max="100"
              step="any"
              required
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Signal Strength (%)
            </label>
            <input
              type="number"
              name="signal_strength"
              value={formData.signal_strength}
              onChange={handleInputChange}
              min="0"
              max="100"
              step="any"
              required
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Satellite Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white"
            >
              <option value="Operational">Operational</option>
              <option value="Warning">Warning</option>
            </select>
          </div>

        </div>

        {formError && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg p-3">
            {formError}
          </div>
        )}

        <div className="flex justify-end gap-3 pt-3 border-t border-slate-200">

          <button
            type="button"
            onClick={closeEditModal}
            disabled={submitting}
            className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-sm"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={submitting}
            className="px-5 py-2 bg-slate-800 text-white rounded-lg text-sm disabled:opacity-50"
          >
            {submitting ? 'Updating...' : 'Update Satellite'}
          </button>

        </div>

      </form>
    </div>
  </div>
)}
    </div>
  );
}

export default SatelliteOperations;
