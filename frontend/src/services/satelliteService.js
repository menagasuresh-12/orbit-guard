
const API_URL = 'http://127.0.0.1:8000/api/satellites';

// GET ALL SATELLITES
export const getSatellites = async () => {
  try {
    const response = await fetch(`${API_URL}/`);

    if (!response.ok) {
      throw new Error('Failed to fetch satellite data');
    }

    const data = await response.json();
    return data;

  } catch (error) {
    console.error('Satellite API Error:', error);
    throw error;
  }
};


// GET ONE SATELLITE BY DATABASE ID
export const getSatelliteById = async (satelliteId) => {
  try {
    const response = await fetch(`${API_URL}/${satelliteId}`);

    if (!response.ok) {
      throw new Error('Failed to fetch satellite details');
    }

    const data = await response.json();
    return data;

  } catch (error) {
    console.error('Satellite Details API Error:', error);
    throw error;
  }
};


// POST - CREATE NEW SATELLITE
export const createSatellite = async (satelliteData) => {
  try {
    const response = await fetch(`${API_URL}/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(satelliteData),
    });

    if (!response.ok) {
      throw new Error('Failed to create satellite');
    }

    return await response.json();

  } catch (error) {
    console.error('Create Satellite API Error:', error);
    throw error;
  }
};


// PATCH - UPDATE EXISTING SATELLITE
export const updateSatellite = async (satelliteId, satelliteData) => {
  try {
    const response = await fetch(`${API_URL}/${satelliteId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(satelliteData),
    });

    if (!response.ok) {
      throw new Error('Failed to update satellite');
    }

    return await response.json();

  } catch (error) {
    console.error('Update Satellite API Error:', error);
    throw error;
  }
};


// DELETE - REMOVE SATELLITE
export const deleteSatellite = async (satelliteId) => {
  try {
    const response = await fetch(`${API_URL}/${satelliteId}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to delete satellite');
    }

    return true;

  } catch (error) {
    console.error('Delete Satellite API Error:', error);
    throw error;
  }
};
