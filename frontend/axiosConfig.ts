import axios from 'axios';
import { WEATHER_API_KEY } from '@env';

export const BASE_URL = 'http://api.weatherapi.com/v1';

const api = axios.create({
  baseURL: BASE_URL,
  params: { key: WEATHER_API_KEY },
});

api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    if (error.code === 'ECONNABORTED') {
      return Promise.reject({ error: 'Request timed out!' });
    }
    return Promise.reject(error);
  },
);

export default api;
