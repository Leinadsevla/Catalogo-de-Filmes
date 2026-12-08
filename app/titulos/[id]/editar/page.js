import Link from "next/link";
import { notFound } from "next/navigation";
import { sql } from "@/lib/db";
import { editarTitulo } from "@/app/actions";
import FormularioTitulo from "@/app/components/FormularioTitulo";
import { IconeVoltar } from "@/app/components/Icones";

export const metadata = { title: "Editar título | CineLista" };

// ROTA DINÂMICA: a pasta [id] faz o Next capturar o número da URL.
// Ex.: /titulos/7/editar  ->  params.id = "7"
export default async function EditarTituloPage({ params }) {
  const { id } = await params;
  const idNumero = Number(id);

  // id inválido (ex.: /titulos/abc/editar) -> página 404
  // 2147483647 = maior número que cabe no tipo INTEGER do PostgreSQL
  if (!Number.isInteger(idNumero) || idNumero <= 0 || idNumero > 2147483647) {
    notFound();
  }

  // Server Component buscando o título no banco
  const resultado = await sql`SELECT * FROM titulos WHERE id = ${idNumero}`;

  if (resultado.length === 0) {
    notFound();
  }

  const titulo = resultado[0];

  // bind "prende" o id na Server Action: editarTitulo(id, estado, formData)
  const editarComId = editarTitulo.bind(null, titulo.id);

  // Só os campos que o formulário precisa
  const dadosIniciais = {
    nome: titulo.nome,
    tipo: titulo.tipo,
    genero: titulo.genero,
    ano: titulo.ano,
    nota: titulo.nota,
    assistido: titulo.assistido,
    plataforma: titulo.plataforma, // EXTRA
  };

  return (
    <main className="container container-estreito">
      <Link href="/" className="voltar"><IconeVoltar /> Voltar</Link>

      <section className="secao-topo">
        <h1>Editar título</h1>
        <p className="subtitulo">Atualize as informações de “{titulo.nome}”.</p>
      </section>

      <div className="painel">
        <FormularioTitulo acao={editarComId} tituloInicial={dadosIniciais} textoBotao="Salvar alterações" />
      </div>
    </main>
  );
}
