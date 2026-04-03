import axios from 'axios';

const api = axios.create({
    baseURL: 'https://api.mymemory.translated.net/',
});

export default api;