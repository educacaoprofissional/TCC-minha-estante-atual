const { Pool } = require("pg");

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL nao configurada.");
}

const connectionUrl = new URL(process.env.DATABASE_URL);
connectionUrl.searchParams.set("sslmode", "verify-full");

const pool = new Pool({
  connectionString: connectionUrl.toString(),
  max: 5,
  connectionTimeoutMillis: 15000,
  idleTimeoutMillis: 30000
});

pool.on("error", () => {
  console.error("Erro inesperado na conexao PostgreSQL.");
});

module.exports = pool;
