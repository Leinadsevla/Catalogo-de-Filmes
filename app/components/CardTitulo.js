import Link from "next/link";
import { alternarAssistido } from "@/app/actions";
import BotaoExcluir from "./BotaoExcluir";
import { gradienteDoTitulo } from "./gradientes";
import { buscarPlataforma } from "@/lib/plataformas";
import { IconeFilme, IconeSerie, IconeEstrela, IconeEditar, IconeCheck, IconeOlho } from "./Icones";

// Recebe um título (uma linha da tabela) e monta o card.
// "indice" é a posição na lista, usada para os cards aparecerem um depois do outro.
export default function CardTitulo({ titulo, indice = 0 }) {
  const ehFilme = titulo.tipo === "filme";
  // EXTRA: plataforma onde está/foi assistido (pode não existir)
  const plataforma = buscarPlataforma(titulo.plataforma);
  const atraso = `${Math.min(indice, 12) * 60}ms`; // atraso da animação de entrada

  return (
    <article
      className={titulo.assistido ? "card" : "card card-pendente"}
      style={{ animationDelay: atraso }}
    >
      {/* "Capa" no estilo pôster, feita só com CSS */}
      <div className="card-capa" style={{ background: gradienteDoTitulo(titulo.id) }}>
        <span className="capa-icone">{ehFilme ? <IconeFilme /> : <IconeSerie />}</span>

        {/* Topo da capa: tipo à esquerda e nota à direita */}
        <div className="capa-topo">
          <span className={ehFilme ? "tag tag-filme" : "tag tag-serie"}>{ehFilme ? "Filme" : "Série"}</span>
          <span className="nota">
            <IconeEstrela />
            {titulo.nota !== null ? Number(titulo.nota).toFixed(1) : "Sem nota"}
          </span>
        </div>

        {/* Base da capa: nome, ano e gênero */}
        <h3 className="capa-titulo">{titulo.nome}</h3>
        <p className="capa-info">
          {titulo.ano} • {titulo.genero}
        </p>
        <span className="capa-brilho"></span>
      </div>

      <div className="card-corpo">
        {/* EXTRA: onde o título está ou foi assistido */}
        {plataforma ? (
          <span className={`card-plataforma plataforma-${plataforma.classe}`}>{plataforma.nome}</span>
        ) : (
          <span className="card-plataforma">Plataforma não informada</span>
        )}

        <div className="card-acoes">
          {/* O botão também mostra o status: verde = assistido, dourado = falta assistir */}
          <form action={alternarAssistido}>
            <input type="hidden" name="id" value={titulo.id} />
            {titulo.assistido ? (
              <button type="submit" className="botao-assistido ativo" title="Desmarcar como assistido">
                <IconeCheck /> Assistido
              </button>
            ) : (
              <button type="submit" className="botao-assistido convite" title="Marcar como assistido">
                <IconeOlho /> Marcar assistido
              </button>
            )}
          </form>

          <Link href={`/titulos/${titulo.id}/editar`} className="botao-icone" title="Editar">
            <IconeEditar />
          </Link>

          <BotaoExcluir id={titulo.id} nome={titulo.nome} />
        </div>
      </div>
    </article>
  );
}
