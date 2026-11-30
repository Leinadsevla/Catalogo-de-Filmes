-- CineLista: script de criação da tabela
-- Execute no SQL Editor do Neon (neon.tech)

CREATE TABLE titulos (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(150) NOT NULL,
  tipo VARCHAR(10) NOT NULL CHECK (tipo IN ('filme', 'serie')),
  genero VARCHAR(60) NOT NULL,
  ano INTEGER NOT NULL,
  nota NUMERIC(3,1) CHECK (nota BETWEEN 0 AND 10),
  assistido BOOLEAN NOT NULL DEFAULT FALSE,
  criado_em TIMESTAMP NOT NULL DEFAULT NOW()
);

-- EXTRA opcional (plataforma onde foi assistido): veja db/extra-plataforma.sql
