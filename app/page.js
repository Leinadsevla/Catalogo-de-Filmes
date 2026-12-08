import Link from "next/link";
import Form from "next/form";
import { sql } from "@/lib/db";
import CardTitulo from "./components/CardTitulo";
import SelectFiltro from "./components/SelectFiltro";
import { gradienteDoTitulo } from "./components/gradientes";
import { GENEROS } from "@/lib/generos";
import { buscarPlataforma } from "@/lib/plataformas";
import { alternarAssistido } from "./actions";
import {
  IconeColecao,
  IconeFilme,
  IconeSerie,
  IconeCheck,
  IconeMais,
  IconeBusca,
  IconeEstrela,
  IconePlay,
  IconeEditar,
} from "./components/Icones";

// Busca dados novos no banco a cada acesso
export const dynamic = "force-dynamic";

// Mensagens mostradas depois de cadastrar, editar ou excluir
const MENSAGENS = {
  criado: { texto: "Título cadastrado com sucesso!", tipo: "sucesso" },
  editado: { texto: "Título atualizado com sucesso!", tipo: "sucesso" },
  excluido: { texto: "Título excluído com sucesso!", tipo: "sucesso" },
  erro: { texto: "Algo deu errado. Tente novamente.", tipo: "erro" },
};

const FILTROS_TIPO = [
  { valor: "todos", rotulo: "Todos" },
  { valor: "filme", rotulo: "Filmes" },
  { valor: "serie", rotulo: "Séries" },
];

const FILTROS_STATUS = [
  { valor: "todos", rotulo: "Tudo" },
  { valor: "pendentes", rotulo: "Para assistir" },
  { valor: "assistidos", rotulo: "Assistidos" },
];

const OPCOES_GENERO = [
  { valor: "todos", rotulo: "Todos os gêneros" },
  ...GENEROS.map((genero) => ({ valor: genero, rotulo: genero })),
];

const OPCOES_ORDEM = [
  { valor: "recentes", rotulo: "Mais recentes" },
  { valor: "nota", rotulo: "Maior nota" },
  { valor: "ano", rotulo: "Ano de lançamento" },
  { valor: "nome", rotulo: "Nome (A–Z)" },
];

// Só aceita valores que existem na lista; qualquer outra coisa vira a primeira opção
function validarOpcao(valor, opcoes) {
  return opcoes.some((opcao) => opcao.valor === valor) ? valor : opcoes[0].valor;
}

// Server Component: roda no servidor e consulta o NeonDB diretamente.
// searchParams = parâmetros da URL, ex.: /?tipo=filme&busca=duna
export default async function Home({ searchParams }) {
  const parametros = await searchParams;

  const tipo = validarOpcao(parametros.tipo, FILTROS_TIPO);
  const status = validarOpcao(parametros.status, FILTROS_STATUS);
  const genero = validarOpcao(parametros.genero, OPCOES_GENERO);
  const ordem = validarOpcao(parametros.ordem, OPCOES_ORDEM);
  const busca = typeof parametros.busca === "string" ? parametros.busca.trim() : "";
  // No ILIKE, % e _ são curingas; a \ na frente faz o banco tratá-los como texto comum
  const buscaEscapada = busca.replace(/[\\%_]/g, "\\$&");
  const aviso = MENSAGENS[parametros.msg];

  // 1) Lista filtrada e ordenada.
  //    - Em cada filtro, se o valor for 'todos', a condição é verdadeira e não filtra.
  //    - ILIKE busca o nome sem diferenciar maiúsculas/minúsculas; '%%' (busca vazia) traz tudo.
  //    - No ORDER BY, só o CASE da ordem escolhida tem valor; os outros ficam NULL e não
  //      interferem. No empate (ou em "recentes"), vale a data de cadastro.
  //    - COLLATE "pt-BR-x-icu" = ordem alfabética do português (o "Á" fica junto do "A").
  const titulos = await sql`
    SELECT * FROM titulos
    WHERE (${tipo}::text = 'todos' OR tipo = ${tipo})
      AND (${status}::text = 'todos' OR assistido = (${status}::text = 'assistidos'))
      AND (${genero}::text = 'todos' OR genero = ${genero})
      AND nome ILIKE ${"%" + buscaEscapada + "%"}
    ORDER BY
      CASE WHEN ${ordem}::text = 'nota' THEN nota END DESC NULLS LAST,
      CASE WHEN ${ordem}::text = 'ano' THEN ano END DESC NULLS LAST,
      CASE WHEN ${ordem}::text = 'nome' THEN nome END COLLATE "pt-BR-x-icu" ASC,
      criado_em DESC,
      id ASC
  `;

  // 2) Estatísticas da coleção inteira, calculadas pelo PostgreSQL
  const resultado = await sql`
    SELECT
      COUNT(*) AS total,
      COUNT(*) FILTER (WHERE tipo = 'filme') AS filmes,
      COUNT(*) FILTER (WHERE tipo = 'serie') AS series,
      COUNT(*) FILTER (WHERE assistido = TRUE) AS assistidos
    FROM titulos
  `;
  const contagem = resultado[0];
  const total = Number(contagem.total);
  const assistidos = Number(contagem.assistidos);

  // Porcentagem da coleção já assistida (para a barra de progresso)
  const progresso = total > 0 ? Math.round((assistidos / total) * 100) : 0;

  // 3) Sugestão: o título de MAIOR NOTA que ainda NÃO foi assistido
  const sugestoes = await sql`
    SELECT * FROM titulos
    WHERE assistido = FALSE
    ORDER BY nota DESC NULLS LAST, criado_em DESC
    LIMIT 1
  `;
  const destaque = sugestoes[0];
  const plataformaDestaque = destaque ? buscarPlataforma(destaque.plataforma) : null; // EXTRA

  const estatisticas = [
    { rotulo: "títulos", valor: contagem.total, icone: <IconeColecao />, cor: "destaque" },
    { rotulo: "filmes", valor: contagem.filmes, icone: <IconeFilme />, cor: "azul" },
    { rotulo: "séries", valor: contagem.series, icone: <IconeSerie />, cor: "rosa" },
    { rotulo: "assistidos", valor: contagem.assistidos, icone: <IconeCheck />, cor: "verde" },
  ];

  // Monta o link de um filtro mantendo os outros.
  // Ex.: linkDoFiltro({ tipo: "filme" }) troca só o tipo.
  function linkDoFiltro(mudanca) {
    const filtros = { tipo, status, genero, ordem, busca, ...mudanca };
    const p = new URLSearchParams();
    if (filtros.tipo !== "todos") p.set("tipo", filtros.tipo);
    if (filtros.status !== "todos") p.set("status", filtros.status);
    if (filtros.genero !== "todos") p.set("genero", filtros.genero);
    if (filtros.ordem !== "recentes") p.set("ordem", filtros.ordem);
    if (filtros.busca) p.set("busca", filtros.busca);
    const texto = p.toString();
    return texto ? `/?${texto}` : "/";
  }

  return (
    <main className="container">
      {aviso && (
        <div className={`toast toast-${aviso.tipo}`} role="status">
          <IconeCheck /> {aviso.texto}
        </div>
      )}

      {/* ===== HERO: título, progresso e sugestão em destaque ===== */}
      <section className={destaque ? "hero" : "hero hero-simples"}>
        <div className="hero-texto">
          <span className="hero-etiqueta">
            <IconePlay /> Sua sessão de cinema
          </span>
          <h1>
            Minha <span className="texto-gradiente">coleção</span>
          </h1>
          <p className="subtitulo">Aqui você encontra todos os seus filmes e séries.</p>

          {total > 0 && (
            <div className="progresso">
              <div className="progresso-topo">
                <span>
                  Você já assistiu <strong>{assistidos}</strong> de <strong>{total}</strong> títulos
                </span>
                <strong className="progresso-numero">{progresso}%</strong>
              </div>
              <div className="progresso-barra">
                <span style={{ width: `${progresso}%` }}></span>
              </div>
            </div>
          )}
        </div>

        {destaque && (
          <div className="destaque" style={{ background: gradienteDoTitulo(destaque.id) }}>
            <span className="destaque-luz"></span>
            <span className="destaque-etiqueta">
              <span className="ponto-pulsante"></span> Sugestão para assistir
            </span>
            <h2 className="destaque-nome">{destaque.nome}</h2>
            <p className="destaque-info">
              {destaque.tipo === "filme" ? "Filme" : "Série"} • {destaque.genero} • {destaque.ano}
              {destaque.nota !== null && (
                <span className="destaque-nota">
                  <IconeEstrela /> {Number(destaque.nota).toFixed(1)}
                </span>
              )}
            </p>
            {plataformaDestaque && (
              <span className={`plataforma plataforma-${plataformaDestaque.classe} destaque-plataforma`}>
                <IconePlay /> Disponível {plataformaDestaque.texto}
              </span>
            )}
            <div className="destaque-acoes">
              <form action={alternarAssistido}>
                <input type="hidden" name="id" value={destaque.id} />
                <button type="submit" className="botao botao-branco">
                  <IconeCheck /> Já assisti
                </button>
              </form>
              <Link href={`/titulos/${destaque.id}/editar`} className="botao botao-vidro">
                <IconeEditar /> Editar
              </Link>
            </div>
          </div>
        )}
      </section>

      <section className="estatisticas">
        {estatisticas.map((item, i) => (
          <div key={item.rotulo} className="estatistica" style={{ animationDelay: `${i * 80}ms` }}>
            <span className={`estatistica-icone icone-${item.cor}`}>{item.icone}</span>
            <div>
              <strong>{Number(item.valor)}</strong>
              <span>{item.rotulo}</span>
            </div>
          </div>
        ))}
      </section>

      {total === 0 ? (
        <section className="vazio">
          <span className="vazio-icone"><IconeFilme /></span>
          <h2>Sua coleção está vazia</h2>
          <p>Comece adicionando seu primeiro filme ou série!</p>
          <Link href="/titulos/novo" className="botao botao-primario">
            <IconeMais /> Adicionar primeiro título
          </Link>
        </section>
      ) : (
        <>
          {/* Letreiro: os nomes passam rolando, como num cinema.
              A lista aparece 2 vezes para o movimento não ter "buraco". */}
          {titulos.length > 0 && (
          <div className="letreiro" aria-hidden="true">
            <div className="letreiro-faixa">
              {[...titulos, ...titulos].map((titulo, i) => (
                <span key={i} className="letreiro-item">
                  {titulo.nome} <IconeEstrela />
                </span>
              ))}
            </div>
          </div>
          )}

          <div className="barra-filtros">
            <nav className="filtros" aria-label="Filtrar por tipo">
              {FILTROS_TIPO.map((filtro) => (
                <Link
                  key={filtro.valor}
                  href={linkDoFiltro({ tipo: filtro.valor })}
                  scroll={false}
                  className={tipo === filtro.valor ? "filtro ativo" : "filtro"}
                >
                  {filtro.rotulo}
                </Link>
              ))}
            </nav>

            <nav className="filtros" aria-label="Filtrar por status">
              {FILTROS_STATUS.map((filtro) => (
                <Link
                  key={filtro.valor}
                  href={linkDoFiltro({ status: filtro.valor })}
                  scroll={false}
                  className={status === filtro.valor ? "filtro ativo" : "filtro"}
                >
                  {filtro.rotulo}
                </Link>
              ))}
            </nav>

            {/* Form do Next: ao enviar, coloca os campos na URL (/?genero=Drama&busca=texto)
                sem recarregar a página. A key recria os campos quando os filtros mudam. */}
            <Form key={linkDoFiltro({})} className="form-filtros" action="/" scroll={false}>
              {tipo !== "todos" && <input type="hidden" name="tipo" value={tipo} />}
              {status !== "todos" && <input type="hidden" name="status" value={status} />}
              <div className="busca">
                <IconeBusca />
                <input type="search" name="busca" defaultValue={busca} placeholder="Buscar por nome..." />
                <button type="submit" className="botao botao-secundario">Buscar</button>
              </div>
              <SelectFiltro nome="genero" rotulo="Filtrar por gênero" valor={genero} opcoes={OPCOES_GENERO} />
              <SelectFiltro nome="ordem" rotulo="Ordenar por" valor={ordem} opcoes={OPCOES_ORDEM} />
            </Form>
          </div>

          {titulos.length === 0 ? (
            <section className="vazio">
              <h2>Nenhum título encontrado</h2>
              <p>Tente outro filtro ou outro nome.</p>
              <Link href="/" scroll={false} className="botao botao-secundario">Limpar filtros</Link>
            </section>
          ) : (
            <section className="grade">
              {titulos.map((titulo, indice) => (
                <CardTitulo key={titulo.id} titulo={titulo} indice={indice} />
              ))}
            </section>
          )}
        </>
      )}
    </main>
  );
}
