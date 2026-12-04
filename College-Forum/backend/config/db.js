const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

const envPath = path.resolve(__dirname, '..', '..', '.env');
require('dotenv').config({ path: envPath });

const rawEnv = fs.existsSync(envPath) ? fs.readFileSync(envPath, 'utf8').trim() : '';
const rawConnectionString = /^postgres(?:ql)?:\/\//i.test(rawEnv) ? rawEnv : undefined;
const connectionString = process.env.DATABASE_URL || rawConnectionString;

const pool = connectionString
  ? new Pool({ connectionString })
  : new Pool({
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 5432,
      database: process.env.DB_NAME || 'college_forum_db',
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || '1234567890',
    });

pool.on('connect', () => console.log('Connected to PostgreSQL database'));

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool,
};
