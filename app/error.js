"use client";
// Tela mostrada quando acontece um erro inesperado (ex.: banco fora do ar)

export default function Erro({ error, reset }) {
  return (
    <main className="container">
      <section className="vazio">
        <span className="vazio-icone vazio-icone-erro">!</span>
        <h2>Ops! Algo deu errado.</h2>
        <p>Não foi possível carregar os dados. Verifique a conexão com o banco (DATABASE_URL) e tente novamente.</p>
        <button type="button" className="botao botao-primario" onClick={() => reset()}>
          Tentar novamente
        </button>
      </section>
    </main>
  );
}
