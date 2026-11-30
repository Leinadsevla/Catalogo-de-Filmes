import { neon } from "@neondatabase/serverless";

// Se a variável não existir, mostra um erro claro em vez de um erro confuso
if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL não definida. Crie o arquivo .env.local (veja o .env.example).");
}

// "sql" é a função que usamos para executar comandos SQL no Neon
export const sql = neon(process.env.DATABASE_URL);
