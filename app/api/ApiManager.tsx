import axios from 'axios';

const ApiManager = axios.create({
  baseURL: 'https://restaurant-api.dicoding.dev', // Ganti ke URL Restoran
  responseType: 'json',
});

export default ApiManager;