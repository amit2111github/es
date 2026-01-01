const dotenv = require('dotenv');
dotenv.config();
const { productTrigger, consumeProduct } = require('./trigger/product');
const { getElasticSearchClient } = require('../client/elastic-server');
const { getPostgresClient } = require('../client/pg');

const listenToEvent = async () => {
  // create triggers
  await productTrigger();

  // consumers
  await consumeProduct(async (data) => {
    const client = getElasticSearchClient();
    const {
      rows: [product],
    } = await getPostgresClient().query(
      `SELECT * FROM Products where id = $1`,
      [data.id]
    );
    try {
      const response = await client.post('/product/sync', { ...data, product });
    } catch (err) {
      console.log(err);
    }
  });
};

listenToEvent().catch(console.log);
