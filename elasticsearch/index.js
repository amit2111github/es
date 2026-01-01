const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const { createIndexesFromConfig } = require('./initalsetup');
const port = 4010;
const app = express();
const { router: productRouter } = require('./router/product');
app.use(express.json({}));
createIndexesFromConfig()
  .then(() => {
    app.use(productRouter);
    app.get('/health', (_, res) => {
      return res.json({ status: 'ok' });
    });

    app.listen(port, () => {
      console.log(`Running on ${port}`);
    });
  })
  .catch((e) => console.log('here ', e));

process.on('uncaughtException', (err) => {
  console.error('UNCAUGHT:', err);
});

process.on('unhandledRejection', (err) => {
  console.error('UNHANDLED:', err);
});
