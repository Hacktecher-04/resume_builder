const axios = require('axios');

const baseURL = process.env.NEXT_PUBLIC_API_URL

const instance = axios.create({
    baseURL: "http://localhost:5000",
     withCredentials: true, 
});

instance.interceptors.request.use(function (config) {
    return config;
  }, function (error) {
    return Promise.reject(error);
  });

instance.interceptors.response.use(function (response) {
    return response;
  }, function (error) {
    return Promise.reject(error);
  });

module.exports = instance;