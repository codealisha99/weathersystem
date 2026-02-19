import axios from 'axios';

const API_KEY = import.meta.env.VITE_WEATHERSTACK_API_KEY;
const BASE_URL = 'http://api.weatherstack.com';

const weatherService = {
  getCurrentWeather: async (query) => {
    try {
      const response = await axios.get(`${BASE_URL}/current`, {
        params: {
          access_key: API_KEY,
          query: query,
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching current weather:', error);
      throw error;
    }
  },


};

export default weatherService;
