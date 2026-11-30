-- =====================================================================
-- EXTRA (opcional, não faz parte do modelo da prova)
-- Adiciona a coluna "plataforma": onde o título está disponível
-- ou onde foi assistido. O modelo original continua em db/schema.sql.
-- Execute DEPOIS do schema.sql (e do catalogo.sql, se usar os exemplos).
-- =====================================================================

ALTER TABLE titulos ADD COLUMN IF NOT EXISTS plataforma VARCHAR(30);

-- Plataformas dos títulos do catálogo de exemplo
-- (pesquisado em novembro de 2026; catálogos de streaming mudam com frequência)

-- FILMES
UPDATE titulos SET plataforma = 'Prime Video' WHERE nome = 'Interestelar';
UPDATE titulos SET plataforma = 'Max'         WHERE nome = 'Batman: O Cavaleiro das Trevas';
UPDATE titulos SET plataforma = 'Max'         WHERE nome = 'Matrix';
UPDATE titulos SET plataforma = 'Globoplay'   WHERE nome = 'Cidade de Deus';
UPDATE titulos SET plataforma = 'Paramount+'  WHERE nome = 'O Poderoso Chefão';
UPDATE titulos SET plataforma = 'Max'         WHERE nome = 'Duna: Parte Dois';
UPDATE titulos SET plataforma = 'Prime Video' WHERE nome = 'Homem-Aranha: Através do Aranhaverso';
UPDATE titulos SET plataforma = 'Netflix'     WHERE nome = 'Parasita';

-- SÉRIES
UPDATE titulos SET plataforma = 'Netflix'     WHERE nome = 'Breaking Bad';
UPDATE titulos SET plataforma = 'Max'         WHERE nome = 'Game of Thrones';
UPDATE titulos SET plataforma = 'Max'         WHERE nome = 'Friends';
UPDATE titulos SET plataforma = 'Max'         WHERE nome = 'The Last of Us';
UPDATE titulos SET plataforma = 'Prime Video' WHERE nome = 'The Office';
UPDATE titulos SET plataforma = 'Netflix'     WHERE nome = 'Arcane';
UPDATE titulos SET plataforma = 'Netflix'     WHERE nome = 'Stranger Things';
UPDATE titulos SET plataforma = 'Netflix'     WHERE nome = 'Dark';
