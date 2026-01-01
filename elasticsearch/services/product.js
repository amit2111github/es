const { getElasticsearch } = require('../../client/elastic-search');

const INDEX = 'products';

const indexProduct = async ({ name, description, id }) => {
  const es = getElasticsearch();
  const document = { name, description, id };
  await es.index({
    index: INDEX,
    id,
    document,
  });
};

const deleteProduct = async (productId) => {
  try {
    const es = getElasticsearch();

    await es.delete({
      index: INDEX,
      id: productId,
    });
  } catch (err) {
    console.log(err);
  }
};

module.exports = {
  indexProduct,
  deleteProduct,
};
