
import axios from 'axios';

const API = axios.create({
    baseURL: 'http://internship-1-kbxt.onrender.com',
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json'
    }
});

export default API;