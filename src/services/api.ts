import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Verifique a porta do seu Visual Studio (C#)
});

export default api;