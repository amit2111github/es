const fs = require('fs');
const path = require('path');
const { getElasticsearch } = require('../../client/elastic-search');

const configPath = path.join(__dirname, 'indexes.json');

const createIndexesFromConfig = async () => {
  const es = getElasticsearch();
  const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));

  for (const indexConfig of config.indexes) {
    const { name, settings, mappings } = indexConfig;

    const exists = await es.indices.exists({ index: name });

    if (exists) {
      console.log(`Index already exists: ${name}`);
      continue;
    }

    await es.indices.create({
      index: name,
      settings,
      mappings,
    });

    console.log(`Index created: ${name}`);
  }
  console.log('done');
};

module.exports = { createIndexesFromConfig };
