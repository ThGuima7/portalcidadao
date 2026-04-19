import axios from 'axios';
import { MOCK_PROJECTS, MOCK_EXPENSES } from '../data/mockData';


const BASE_URL = 'https://api.exemplo.gov.br/transparencia';


const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});


api.interceptors.request.use(
  (config) => {

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('[API Error]', error.message);
    return Promise.reject(error);
  }
);



const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));



export async function fetchProjects() {
  await delay(900);

  return MOCK_PROJECTS;
}


export async function fetchExpenses() {
  await delay(900);
  return MOCK_EXPENSES;
}

export default api;
