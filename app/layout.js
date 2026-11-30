import { Inter } from "next/font/google";
import Link from "next/link";
import { sql } from "@/lib/db";
import { IconeLogo, IconeMais } from "./components/Icones";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

// Todas as páginas buscam dados novos a cada acesso
export const dynamic = "force-dynamic";

export const metadata = {
  title: "CineLista",
  description: "Sua coleção de filmes e séries em um só lugar.",
};

// Calcula a % da coleção já assistida (aparece no anel do cabeçalho).
// Se o banco falhar, devolve null e o anel simplesmente não aparece.
async function buscarProgresso() {
  try {
    const resultado = await sql`
      SELECT
        COUNT(*) AS total,
        COUNT(*) FILTER (WHERE assistido = TRUE) AS assistidos
      FROM titulos
    `;
    const total = Number(resultado[0].total);
    const assistidos = Number(resultado[0].assistidos);
    if (total === 0) return null;
    return Math.round((assistidos / total) * 100);
  } catch (erro) {
    console.error("Erro ao calcular progresso:", erro);
    return null;
  }
}

// Layout raiz: o cabeçalho fica aqui para aparecer em TODAS as páginas
export default async function RootLayout({ children }) {
  const progresso = await buscarProgresso();

  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <header className="cabecalho">
          <div className="container cabecalho-conteudo">
            <Link href="/" className="logo">
              <span className="logo-icone">
                <span className="logo-halo"></span>
                <IconeLogo />
              </span>
              <span className="logo-textos">
                <span className="logo-nome">
                  Cine<span className="logo-destaque">Lista</span>
                </span>
                {/* fita de filme andando embaixo do nome */}
                <span className="logo-fita" aria-hidden="true"></span>
              </span>
            </Link>

            <p className="cabecalho-texto">Sua coleção de filmes e séries em um só lugar.</p>

            <div className="cabecalho-direita">
              {progresso !== null && (
                <div className="anel-bloco" title={`${progresso}% da coleção já assistida`}>
                  {/* --porcentagem é uma variável CSS lida pelo globals.css */}
                  <div className="anel" style={{ "--porcentagem": progresso }}>
                    <span className="anel-numero">{progresso}%</span>
                  </div>
                  <span className="anel-rotulo">
                    da coleção
                    <br />
                    assistida
                  </span>
                </div>
              )}

              <Link href="/titulos/novo" className="botao botao-primario">
                <IconeMais /> <span className="botao-texto">Adicionar título</span>
              </Link>
            </div>
          </div>

          {/* linha colorida animada na parte de baixo do cabeçalho */}
          <span className="cabecalho-linha" aria-hidden="true"></span>
        </header>

        {children}
      </body>
    </html>
  );
}
