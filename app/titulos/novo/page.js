import Link from "next/link";
import { criarTitulo } from "@/app/actions";
import FormularioTitulo from "@/app/components/FormularioTitulo";
import { IconeVoltar } from "@/app/components/Icones";

export const metadata = { title: "Adicionar título | CineLista" };

// Página /titulos/novo
export default function NovoTituloPage() {
  return (
    <main className="container container-estreito">
      <Link href="/" className="voltar"><IconeVoltar /> Voltar</Link>

      <section className="secao-topo">
        <h1>Adicionar título</h1>
        <p className="subtitulo">Cadastre um novo filme ou série na sua coleção.</p>
      </section>

      <div className="painel">
        <FormularioTitulo acao={criarTitulo} textoBotao="Cadastrar título" />
      </div>
    </main>
  );
}
