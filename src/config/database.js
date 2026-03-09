const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT, 
  user: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  waitForConnections: true,
  connectionLimit: 10
});

async function testConnection() {
  try {
    await pool.query("SELECT 1");
    console.log("Base de datos conectada");
  } catch (error) {
    console.error("Error conectando a la base:", error.message);
  }
}

module.exports = { pool, testConnection };