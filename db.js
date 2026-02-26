require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 5432,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  max: 20,
  idleTimeoutMillis: 7000,
  connectionTimeoutMillis: 2000,
});

// 🔎 Paso 4: Verificar conexión
async function verificarConexion() {
  let client;
  try {
    client = await pool.connect();
    console.log("✅ Conexión exitosa a PostgreSQL");
  } catch (err) {
    console.error("❌ Error al conectar a PostgreSQL:", err.message);
  } finally {
    if (client) client.release();
  }
}

// Helper para consultas
async function query(text, params = []) {
  try {
    const result = await pool.query(text, params);
    return result;
  } catch (err) {
    console.error("❌ Error ejecutando query:", err.message);
    throw err;
  }
}

// Ejecuta la verificación al iniciar
verificarConexion();

module.exports = { query, pool };