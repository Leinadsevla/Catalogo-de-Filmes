import Link from "next/link";

// Página 404 (ex.: tentar editar um título que não existe)
export default function NaoEncontrado() {
  return (
    <main className="container">
      <section className="vazio">
        <span className="vazio-icone vazio-icone-erro">?</span>
        <h2>Título não encontrado</h2>
        <p>Ele pode ter sido excluído ou o endereço está errado.</p>
        <Link href="/" className="botao botao-primario">Voltar para a coleção</Link>
      </section>
    </main>
  );
}
