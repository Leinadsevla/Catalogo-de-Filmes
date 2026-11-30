-- Catálogo extra de filmes e séries para popular o CineLista.
-- Execute no SQL Editor do Neon (banco "cinelista").
-- O NOT EXISTS evita duplicar: se o nome já estiver na tabela, ele pula.

INSERT INTO titulos (nome, tipo, genero, ano, nota, assistido)
SELECT v.nome, v.tipo, v.genero, v.ano, v.nota, v.assistido
FROM (VALUES
  -- FILMES
  ('O Poderoso Chefão', 'filme', 'Drama', 1972, 9.2, FALSE),
  ('Batman: O Cavaleiro das Trevas', 'filme', 'Ação', 2008, 9.0, TRUE),
  ('O Senhor dos Anéis: O Retorno do Rei', 'filme', 'Fantasia', 2003, 9.0, FALSE),
  ('Forrest Gump', 'filme', 'Drama', 1994, 8.8, TRUE),
  ('A Origem', 'filme', 'Ficção Científica', 2010, 8.8, FALSE),
  ('Matrix', 'filme', 'Ficção Científica', 1999, 8.7, TRUE),
  ('Cidade de Deus', 'filme', 'Drama', 2002, 8.6, FALSE),
  ('O Auto da Compadecida', 'filme', 'Comédia', 2000, 8.6, TRUE),
  ('A Viagem de Chihiro', 'filme', 'Animação', 2001, 8.6, FALSE),
  ('Homem-Aranha: Através do Aranhaverso', 'filme', 'Animação', 2023, 8.6, TRUE),
  ('Parasita', 'filme', 'Suspense', 2019, 8.5, FALSE),
  ('De Volta para o Futuro', 'filme', 'Aventura', 1985, 8.5, TRUE),
  ('Coringa', 'filme', 'Drama', 2019, 8.4, FALSE),
  ('Vingadores: Ultimato', 'filme', 'Ação', 2019, 8.4, TRUE),
  ('Oppenheimer', 'filme', 'Drama', 2023, 8.3, FALSE),
  ('Toy Story', 'filme', 'Animação', 1995, 8.3, TRUE),
  ('Divertida Mente', 'filme', 'Animação', 2015, 8.1, FALSE),
  ('Mad Max: Estrada da Fúria', 'filme', 'Ação', 2015, 8.1, FALSE),
  ('Tropa de Elite', 'filme', 'Ação', 2007, 8.0, TRUE),
  ('Corra!', 'filme', 'Terror', 2017, 7.8, FALSE),
  ('Diário de uma Paixão', 'filme', 'Romance', 2004, 7.8, FALSE),
  ('Invocação do Mal', 'filme', 'Terror', 2013, 7.5, TRUE),
  -- SÉRIES
  ('Chernobyl', 'serie', 'Drama', 2019, 9.3, FALSE),
  ('Nosso Planeta', 'serie', 'Documentário', 2019, 9.3, FALSE),
  ('Game of Thrones', 'serie', 'Fantasia', 2011, 9.2, TRUE),
  ('Arcane', 'serie', 'Animação', 2021, 9.0, FALSE),
  ('The Office', 'serie', 'Comédia', 2005, 9.0, TRUE),
  ('Friends', 'serie', 'Comédia', 1994, 8.9, TRUE),
  ('Peaky Blinders', 'serie', 'Drama', 2013, 8.8, FALSE),
  ('Dark', 'serie', 'Ficção Científica', 2017, 8.7, FALSE),
  ('The Boys', 'serie', 'Ação', 2019, 8.7, TRUE),
  ('The Last of Us', 'serie', 'Drama', 2023, 8.7, FALSE),
  ('La Casa de Papel', 'serie', 'Suspense', 2017, 8.2, TRUE),
  ('Wandinha', 'serie', 'Comédia', 2022, 8.1, FALSE),
  ('Round 6', 'serie', 'Suspense', 2021, 8.0, TRUE),
  ('The Witcher', 'serie', 'Fantasia', 2019, 8.0, FALSE)
) AS v(nome, tipo, genero, ano, nota, assistido)
WHERE NOT EXISTS (
  SELECT 1 FROM titulos t WHERE t.nome = v.nome
);
