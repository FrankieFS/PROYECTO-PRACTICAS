import axios from 'axios';

// Aquí centralizo la dirección de mi backend para no repetir la URL en cada página
export const API_ORIGIN = 'http://localhost:3000';

const api = axios.create({
  baseURL: `${API_ORIGIN}/api`
});

export default api;
