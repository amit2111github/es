const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const { makeTables } = require('./utils/pginit');
const { router: productRouter } = require('./router/product');
const port = 3000;
const app = express();
const cors = require('cors');

app.use(cors());

app.use(express.json({}));

makeTables()
  .then(() => {
    app.use(productRouter);
    app.listen(port, () => {
      console.log(`Running on ${port}`);
    });
  })
  .catch(console.log);
