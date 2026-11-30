-- Catálogo de exemplo com 16 títulos (8 filmes e 8 séries).
-- Execute no SQL Editor do Neon (banco "cinelista").
-- ATENÇÃO: o TRUNCATE apaga TODOS os títulos atuais antes de inserir
-- e o RESTART IDENTITY faz os ids voltarem a começar do 1.
-- assistido: TRUE = já assistido | FALSE = falta assistir

TRUNCATE TABLE titulos RESTART IDENTITY;

INSERT INTO titulos (nome, tipo, genero, ano, nota, assistido) VALUES
  -- FILMES
  ('Interestelar', 'filme', 'Ficção Científica', 2014, 8.8, TRUE),
  ('Batman: O Cavaleiro das Trevas', 'filme', 'Ação', 2008, 9.0, TRUE),
  ('Matrix', 'filme', 'Ficção Científica', 1999, 8.7, TRUE),
  ('Cidade de Deus', 'filme', 'Drama', 2002, 8.6, TRUE),
  ('O Poderoso Chefão', 'filme', 'Drama', 1972, 9.2, FALSE),
  ('Duna: Parte Dois', 'filme', 'Ficção Científica', 2024, 8.5, FALSE),
  ('Homem-Aranha: Através do Aranhaverso', 'filme', 'Animação', 2023, 8.6, FALSE),
  ('Parasita', 'filme', 'Suspense', 2019, 8.5, FALSE),
  -- SÉRIES
  ('Breaking Bad', 'serie', 'Drama', 2008, 9.5, TRUE),
  ('Game of Thrones', 'serie', 'Fantasia', 2011, 9.2, TRUE),
  ('Friends', 'serie', 'Comédia', 1994, 8.9, TRUE),
  ('The Last of Us', 'serie', 'Drama', 2023, 8.7, TRUE),
  ('The Office', 'serie', 'Comédia', 2005, 9.0, FALSE),
  ('Arcane', 'serie', 'Animação', 2021, 9.0, FALSE),
  ('Stranger Things', 'serie', 'Suspense', 2016, 8.7, FALSE),
  ('Dark', 'serie', 'Ficção Científica', 2017, 8.7, FALSE);
