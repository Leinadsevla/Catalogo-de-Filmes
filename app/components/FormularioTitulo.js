"use client";
// Client Component: precisa rodar no navegador para mostrar
// os erros que a Server Action devolve (useActionState).

import { useActionState } from "react";
import Link from "next/link";
import { GENEROS } from "@/lib/generos";
import { PLATAFORMAS } from "@/lib/plataformas";

const estadoInicial = { erros: {}, valores: null, chave: "inicial" };

// acao = Server Action (criarTitulo ou editarTitulo)
// tituloInicial = dados atuais (só na edição)
export default function FormularioTitulo({ acao, tituloInicial, textoBotao }) {
  // estado = o que a Server Action retornou | enviando = true enquanto salva
  const [estado, acaoDoFormulario, enviando] = useActionState(acao, estadoInicial);

  // Se voltou com erro, mantém o que o usuário digitou; senão usa os dados iniciais
  const v = estado.valores ?? tituloInicial ?? {};
  const erros = estado.erros ?? {};

  return (
    // noValidate: desliga a validação do navegador para a validação do SERVIDOR aparecer
    <form key={estado.chave} action={acaoDoFormulario} className="formulario" noValidate>
      {erros.geral && <p className="alerta-erro">{erros.geral}</p>}

      <div className="campo">
        <label htmlFor="nome">Nome</label>
        <input id="nome" name="nome" type="text" defaultValue={v.nome ?? ""} placeholder="Ex.: Interestelar" maxLength={150} />
        {erros.nome && <span className="erro">{erros.nome}</span>}
      </div>

      <div className="campo">
        <span className="rotulo">Tipo</span>
        <div className="opcoes-tipo">
          <label className="opcao">
            <input type="radio" name="tipo" value="filme" defaultChecked={(v.tipo ?? "filme") === "filme"} />
            <span>Filme</span>
          </label>
          <label className="opcao">
            <input type="radio" name="tipo" value="serie" defaultChecked={v.tipo === "serie"} />
            <span>Série</span>
          </label>
        </div>
        {erros.tipo && <span className="erro">{erros.tipo}</span>}
      </div>

      <div className="campo">
        <label htmlFor="genero">Gênero</label>
        <select id="genero" name="genero" defaultValue={v.genero ?? ""}>
          <option value="" disabled>Selecione um gênero</option>
          {GENEROS.map((genero) => (
            <option key={genero} value={genero}>{genero}</option>
          ))}
        </select>
        {erros.genero && <span className="erro">{erros.genero}</span>}
      </div>

      <div className="campos-lado-a-lado">
        <div className="campo">
          <label htmlFor="ano">Ano de lançamento</label>
          <input id="ano" name="ano" type="number" defaultValue={v.ano ?? ""} placeholder="Ex.: 2014" />
          {erros.ano && <span className="erro">{erros.ano}</span>}
        </div>

        <div className="campo">
          <label htmlFor="nota">Nota (0 a 10)</label>
          <input id="nota" name="nota" type="number" step="0.1" defaultValue={v.nota ?? ""} placeholder="Ex.: 8.8" />
          {erros.nota && <span className="erro">{erros.nota}</span>}
        </div>
      </div>

      {/* EXTRA: onde o título está disponível / onde foi assistido */}
      <div className="campo">
        <label htmlFor="plataforma">
          Plataforma <span className="opcional">(opcional, onde assistir ou onde assistiu)</span>
        </label>
        <select id="plataforma" name="plataforma" defaultValue={v.plataforma ?? ""}>
          <option value="">Não informar</option>
          {PLATAFORMAS.map((plataforma) => (
            <option key={plataforma.nome} value={plataforma.nome}>{plataforma.nome}</option>
          ))}
        </select>
        {erros.plataforma && <span className="erro">{erros.plataforma}</span>}
      </div>

      <label className="interruptor">
        <input type="checkbox" name="assistido" defaultChecked={Boolean(v.assistido)} />
        <span className="interruptor-trilho"></span>
        Já assisti este título
      </label>

      <div className="formulario-acoes">
        <Link href="/" className="botao botao-secundario">Cancelar</Link>
        <button type="submit" className="botao botao-primario" disabled={enviando}>
          {enviando ? "Salvando..." : textoBotao}
        </button>
      </div>
    </form>
  );
}
