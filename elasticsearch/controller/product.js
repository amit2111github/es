const { getElasticsearch } = require('../../client/elastic-search');
const { indexProduct, deleteProduct } = require('../services/product');

const syncProduct = async (req, res) => {
  const { id, action, product } = req.body;

  if (!id) {
    return res.status(400).json({ message: 'Product id is required' });
  }
  if (action === 'INSERT' || action === 'UPDATE') await indexProduct(product);
  else await deleteProduct(Number(id));
  res.json({ success: true });
};

const autoComplete = async (req, res) => {
  const { term } = req.params;
  const { limit } = req.query;
  const INDEX = 'products';
  if (!term || term.trim().length === 0) {
    return res.status(400).json({
      success: true,
      message: [],
    });
  }
  const searchTerm = term.trim();
  const fieldToSearch = ['name', 'description'];
  try {
    const es = getElasticsearch();
    const body = {
      size: Number(limit) || 10,
      query: {
        bool: {
          should: fieldToSearch.map((field) => ({
            match_phrase_prefix: { [field]: searchTerm },
          })),
          minimum_should_match: 1,
        },
      },
      _source: ['name', 'description'],
      highlight: {
        pre_tags: ['<mark>'],
        post_tags: ['</mark>'],
        fields: fieldToSearch.reduce((acc, field) => {
          acc[field] = {};
          return acc;
        }, {}),
      },
    };
    const response = await es.search({ index: INDEX, body });

    const suggestions =
      response.hits?.hits?.map((doc) => ({
        ...doc._source,
        _id: doc._id,
        _score: doc._score,
        highlight: doc.highlight || {},
      })) || [];

    return res.status(200).json({
      success: true,
      data: suggestions,
    });
  } catch (error) {
    console.error(
      'Auto-complete error:',
      error.response?.data || error.message
    );

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch suggestions',
    });
  }
};

const search = async (req, res) => {
  // const { term } = req.params;
  const { limit, term } = req.query;
  const INDEX = 'products';

  if (!term || term.trim().length === 0) {
    return res.status(400).json({
      success: true,
      data: [],
      total: 0,
    });
  }

  const searchTerm = term.trim();
  const fieldsToSearch = ['name', 'description'];

  try {
    const es = getElasticsearch();

    const body = {
      size: Number(limit) || 10,
      query: {
        bool: {
          should: fieldsToSearch.map((field) => ({
            match_phrase: { [field]: searchTerm },
          })),
          minimum_should_match: 1,
        },
      },
      _source: ['name', 'description'], // adjust fields as needed
      highlight: {
        pre_tags: ['<mark>'],
        post_tags: ['</mark>'],
        fields: fieldsToSearch.reduce((acc, field) => {
          acc[field] = {};
          return acc;
        }, {}),
      },
    };

    const response = await es.search({ index: INDEX, body });

    const results =
      response.hits?.hits?.map((doc) => ({
        _id: doc._id,
        _score: doc._score,
        ...doc._source,
        highlight: doc.highlight || {},
      })) || [];

    const total = response.hits?.total?.value || 0;

    return res.status(200).json({
      success: true,
      data: results,
      total,
    });
  } catch (error) {
    console.error('Search error:', error.meta?.body || error.message);

    return res.status(500).json({
      success: false,
      message: 'Failed to perform search',
    });
  }
};

const removeProduct = async (req, res) => {
  const { id } = req.params;
  await deleteProduct(Number(id));
  res.json({ success: true });
};

module.exports = {
  syncProduct,
  removeProduct,
  autoComplete,
  search,
};
