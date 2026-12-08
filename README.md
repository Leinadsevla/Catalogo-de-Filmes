# 🎬 CineLista

Mini catálogo de filmes e séries desenvolvido como **Prova Prática de Web III** (FAETERJ Barra Mansa, Prof. Vinicius Almeida).

## Integrantes

| Nome | Matrícula |
|------|-----------|
| Daniel Alves | _________ |
| Raynna Basilio | _________ |

## Descrição

Com o CineLista o usuário monta a própria coleção de filmes e séries. Na aplicação é possível:

- listar todos os títulos em cards, com estatísticas da coleção;
- cadastrar um título (nome, tipo, gênero, ano e nota de 0 a 10);
- editar um título existente;
- excluir um título, com janela de confirmação;
- marcar e desmarcar um título como assistido;
- filtrar por tipo (Filmes, Séries), por status (Para assistir, Assistidos) e por gênero;
- ordenar por mais recentes, maior nota, ano de lançamento ou nome;
- buscar por nome.

Os dados ficam salvos em um banco **PostgreSQL real no NeonDB**.

## Tecnologias

- **Next.js** (App Router) com **JavaScript puro** (arquivos `.js`)
- **React** (Server Components, Server Actions e `useActionState`)
- **CSS puro** (`app/globals.css`), sem Tailwind, Bootstrap ou bibliotecas de componentes
- **NeonDB** (PostgreSQL) com o driver **@neondatabase/serverless** e SQL escrito à mão (sem ORM)
- **Git** e **GitHub**

## Estrutura

```
cinelista/
├── app/
│   ├── page.js                  # lista + estatísticas + filtro + busca (Server Component)
│   ├── layout.js                # layout raiz com o cabeçalho
│   ├── globals.css              # todo o CSS do projeto
│   ├── actions.js               # Server Actions: criar, editar, excluir, assistido
│   ├── error.js                 # tela de erro inesperado
│   ├── not-found.js             # tela 404
│   ├── components/
│   │   ├── CardTitulo.js        # card de cada título
│   │   ├── FormularioTitulo.js  # formulário de cadastro/edição (Client Component)
│   │   ├── SelectFiltro.js      # lista de gênero/ordenação (Client Component)
│   │   ├── BotaoExcluir.js      # botão + janela de confirmação (Client Component)
│   │   └── Icones.js            # ícones em SVG
│   └── titulos/
│       ├── novo/page.js         # /titulos/novo
│       └── [id]/editar/page.js  # /titulos/:id/editar (rota dinâmica)
├── lib/
│   ├── db.js                    # conexão com o NeonDB
│   ├── generos.js               # lista fixa de gêneros
│   └── plataformas.js           # (EXTRA) lista de plataformas e cores
├── db/
│   ├── schema.sql               # criação da tabela (modelo da prova)
│   ├── catalogo.sql             # (opcional) 16 títulos de exemplo
│   ├── exemplos.sql             # (opcional) 4 títulos de exemplo
│   └── extra-plataforma.sql     # (EXTRA, obrigatório rodar) coluna plataforma
├── .env.example
└── README.md
```

## Pré-requisitos

- [Node.js](https://nodejs.org) **20.9 ou superior** (`node -v` para conferir)
- Conta gratuita no [Neon](https://neon.tech)
- Git

## Como rodar localmente (do zero)

### 1. Clonar e instalar as dependências

```bash
git clone https://github.com/Leinadsevla/Catalogo-de-Filmes.git
cd Catalogo-de-Filmes
npm install
```

### 2. Configurar o NeonDB

1. Entre em [neon.tech](https://neon.tech) e crie um projeto novo.
2. No painel do projeto, clique em **Connect** e copie a **connection string** (começa com `postgresql://`).

### 3. Criar a tabela

No painel do Neon, abra o **SQL Editor**, cole o conteúdo de [`db/schema.sql`](db/schema.sql) e clique em **Run**.

> Opcional: rode também [`db/catalogo.sql`](db/catalogo.sql) para ter 16 títulos de exemplo (ele apaga os títulos atuais antes).

**Obrigatório:** adicionar a coluna plataforma

Além do que a prova pede, o projeto mostra **onde cada título está disponível ou onde foi assistido** (Netflix, Max, Prime Video...). Rode [`db/extra-plataforma.sql`](db/extra-plataforma.sql) no SQL Editor **depois** do `schema.sql` (e do `catalogo.sql`, se você usar os exemplos). Esse script adiciona a coluna `plataforma` com `ALTER TABLE`; sem ela, cadastrar e editar títulos dá erro. O modelo original da prova continua intacto em `db/schema.sql`.

### 4. Variáveis de ambiente

Copie o arquivo de exemplo:

```bash
cp .env.example .env.local
```

Em seguida, cole a sua connection string no `.env.local`:

```
DATABASE_URL="postgresql://usuario:senha@ep-xxxx.sa-east-1.aws.neon.tech/neondb?sslmode=require"
```

| Variável | Descrição |
|----------|-----------|
| `DATABASE_URL` | Connection string do banco PostgreSQL no Neon |

> ⚠️ O `.env.local` está no `.gitignore` e **nunca** deve ir para o GitHub.

### 5. Executar

```bash
npm run dev
```

Acesse **http://localhost:3000**.

## Comandos

| Comando | O que faz |
|---------|-----------|
| `npm install` | Instala as dependências |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção |
| `npm start` | Roda a versão de produção (depois do build) |

## Como funciona (resumo)

- **Leitura:** `app/page.js` e `app/titulos/[id]/editar/page.js` são **Server Components**. Eles rodam no servidor e consultam o banco direto com `` sql`SELECT ...` ``.
- **Escrita:** os formulários chamam as **Server Actions** de `app/actions.js`, que executam `INSERT`, `UPDATE` e `DELETE`. Depois disso, `revalidatePath("/")` atualiza a lista.
- **Validação:** feita no servidor (`validarTitulo` em `actions.js`). O nome e o gênero são obrigatórios, o ano precisa estar entre 1888 e o ano atual + 5, e a nota entre 0 e 10. Os erros aparecem embaixo de cada campo.
- **Filtros, busca e ordenação:** ficam na URL (`/?tipo=filme&status=pendentes&ordem=nota`). Os filtros e a busca são aplicados no `WHERE` do SQL, e a ordenação no `ORDER BY`.
- **Segurança:** os valores entram no SQL como parâmetros (`${valor}`), o que evita SQL Injection.

## Links

- Repositório: https://github.com/Leinadsevla/Catalogo-de-Filmes
- Deploy: _(adicionar o link da Vercel, se houver)_
