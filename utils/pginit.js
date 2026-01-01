const { getPostgresClient } = require('../client/pg');

const makeTables = async () => {
  const pool = getPostgresClient();
  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id serial PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      description TEXT,
      price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
      currency CHAR(3) NOT NULL DEFAULT 'INR',
      stock INT NOT NULL DEFAULT 0 CHECK (stock >= 0),
      created_at TIMESTAMP DEFAULT now(),
      updated_at TIMESTAMP DEFAULT now()
    );`);
};
module.exports = { makeTables };
