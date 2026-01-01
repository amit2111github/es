const express = require('express');
const { syncProduct, autoComplete, search } = require('../controller/product');
const router = express.Router();

router.post('/product/sync', syncProduct);
router.get('/auto-suggestion/:term', autoComplete);
router.get('/search', search);
module.exports = { router };
