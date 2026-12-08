import Link from "next/link";
import { alternarAssistido } from "@/app/actions";
import BotaoExcluir from "./BotaoExcluir";
import { gradienteDoTitulo } from "./gradientes";
import { buscarPlataforma } from "@/lib/plataformas";
import { IconeFilme, IconeSerie, IconeEstrela, IconeEditar, IconeCheck, IconeOlho, IconePlay } from "./Icones";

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
        <span className="card-ano">{titulo.ano}</span>

        {/* Selo de status: verde se assistido, dourado pulsando se ainda não */}
        {titulo.assistido ? (
          <span className="selo selo-assistido">
            <IconeCheck /> Assistido
          </span>
        ) : (
          <span className="selo selo-pendente">
            <span className="ponto-pulsante"></span> Ainda não assistido
          </span>
        )}

        <h3 className="capa-titulo">{titulo.nome}</h3>
        <span className="capa-brilho"></span>
      </div>

      <div className="card-corpo">
        <p className="card-info">
          <span className={ehFilme ? "tag tag-filme" : "tag tag-serie"}>{ehFilme ? "Filme" : "Série"}</span>
          <span>{titulo.genero}</span>
        </p>

        <div className="card-linha">
          <span className="nota">
            <IconeEstrela />
            {titulo.nota !== null ? `${Number(titulo.nota).toFixed(1)}/10` : "Sem nota"}
          </span>

          {/* EXTRA: cheio = "Assistido na Netflix" | contorno = "Para assistir na Netflix" */}
          {plataforma && (
            <span
              className={`plataforma plataforma-${plataforma.classe} ${titulo.assistido ? "" : "contorno"}`}
            >
              <IconePlay /> {titulo.assistido ? "Assistido" : "Para assistir"} {plataforma.texto}
            </span>
          )}
        </div>

        <div className="card-acoes">
          {/* Marcar/desmarcar: formulário que chama a Server Action direto */}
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
