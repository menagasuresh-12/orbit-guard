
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
