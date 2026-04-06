import axios from 'axios';

const api = axios.create({
  baseURL: 'https://tu-api-ejemplo.com/api', // Cambia esto por tu URL real
  timeout: 5000,
  headers: {'Content-Type': 'application/json'}
});

export default api;