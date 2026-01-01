const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.PG_HOST,
  port: Number(process.env.PG_PORT || 5432),
  user: process.env.PG_USER,
  password: process.env.PG_PASSWORD,
  database: process.env.PG_DATABASE,

  // pool settings
  // max: 10, // max clients in pool
  // idleTimeoutMillis: 30000, // close idle clients after 30s
  // connectionTimeoutMillis: 5000, // fail fast if cannot connect

  // ssl: process.env.PG_SSL === 'true' ? { rejectUnauthorized: false } : false,
});
const getPostgresClient = () => pool;

module.exports = { getPostgresClient };
