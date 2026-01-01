const { Client } = require('@elastic/elasticsearch');

let esClient;

const getElasticsearch = () => {
  if (!esClient) {
    esClient = new Client({
      node: process.env.ELASTICSEARCH_NODE,
    });
  }

  return esClient;
};

module.exports = { getElasticsearch };
