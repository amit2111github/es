const axios = require('axios');

let axiosClient;

const getElasticSearchClient = () => {
  if (!axiosClient) {
    axiosClient = axios.create({
      baseURL: process.env.ELASTICSEARCH_ENDPOINT,
      // timeout: Number(process.env.API_TIMEOUT || 15000),

      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
    });
  }

  return axiosClient;
};

module.exports = { getElasticSearchClient };
