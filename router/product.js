// import express from 'express';
const express = require('express');
const { getPostgresClient } = require('../client/pg');
const router = express.Router();
const pool = getPostgresClient();
const { getElasticSearchClient } = require('../client/elastic-server');

router.post('/product', async (req, res) => {
  const { name, description, price, currency = 'INR', stock = 0 } = req.body;

  if (!name || !price || !description) {
    return res.status(400).json({
      message: 'name and price and description are required',
    });
  }

  try {
    const {
      rows: [product],
    } = await pool.query(
      `
      INSERT INTO products (name, description, price, currency, stock)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *;
      `,
      [name, description, price, currency, stock]
    );

    return res.status(201).json(product);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Failed to add product' });
  }
});

router.patch('/product/:id', async (req, res) => {
  const { id } = req.params;
  const { name, description, price, currency, stock } = req.body;

  try {
    const {
      rowCount,
      rows: [product],
    } = await pool.query(
      `
      UPDATE products
      SET
        name = COALESCE($1, name),
        description = COALESCE($2, description),
        price = COALESCE($3, price),
        currency = COALESCE($4, currency),
        stock = COALESCE($5, stock),
        updated_at = now()
      WHERE id = $6
      RETURNING *;
      `,
      [name, description, price, currency, stock, id]
    );

    if (!rowCount) {
      return res.status(404).json({ message: 'Product not found' });
    }

    return res.json(product);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Failed to update product' });
  }
});

router.delete('/product/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const { rowCount } = await pool.query(
      `
      DELETE FROM products
      WHERE id = $1;
      `,
      [id]
    );

    if (!rowCount) {
      return res.status(404).json({
        message: 'Product not found',
      });
    }

    return res.json({
      message: 'Product deleted permanently',
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: 'Failed to delete product',
    });
  }
});

router.get('/auto-suggestion/:term', async (req, res) => {
  const { term: searchTerm } = req.params;
  const response = await getElasticSearchClient().get(
    `/auto-suggestion/:${searchTerm}`
  );
  return res.json(response.data);
});

router.get('/search', async (req, res) => {
  const { term } = req.query;
  const { data } = await getElasticSearchClient().get(`/search?term=${term}`);
  const productIds = data?.data.map(({ _id }) => _id);
  const { rows: productData } = await getPostgresClient().query(
    `SELECT * FROM PRODUCTS WHERE ID = ANY($1)`,
    [productIds]
  );
  // console.log(productIds);
  // console.log(productData);
  const productIdVsProductData = productData.reduce((acc, product) => {
    acc[product.id] = product;
    return acc;
  }, {});
  // console.log(productIdVsProductData);
  const enrichedProduct = data?.data.map((product) => {
    return { ...product, ...productIdVsProductData[product._id] };
  });
  // console.log(enrichedProduct);
  return res.json({ ...data, data: enrichedProduct });
});
module.exports = { router };
