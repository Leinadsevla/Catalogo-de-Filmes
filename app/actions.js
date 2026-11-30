"use server";
// "use server" = todas as funções deste arquivo são SERVER ACTIONS:
// rodam só no servidor, mas podem ser chamadas por formulários da página.

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { sql } from "@/lib/db";
import { GENEROS } from "@/lib/generos";
import { buscarPlataforma } from "@/lib/plataformas";

// ---------- VALIDAÇÃO (feita no servidor) ----------
function validarTitulo(formData) {
  // Lê os campos enviados pelo formulário
  const valores = {
    nome: String(formData.get("nome") ?? "").trim(),
    tipo: String(formData.get("tipo") ?? ""),
    genero: String(formData.get("genero") ?? ""),
    ano: String(formData.get("ano") ?? "").trim(),
    nota: String(formData.get("nota") ?? "").trim().replace(",", "."), // aceita 8,5
    assistido: formData.get("assistido") === "on", // checkbox marcado envia "on"
    plataforma: String(formData.get("plataforma") ?? ""), // EXTRA (opcional)
  };

  const erros = {};
  const anoAtual = new Date().getFullYear();
  const ano = Number(valores.ano);
  const nota = Number(valores.nota);

  if (valores.nome === "") {
    erros.nome = "O nome é obrigatório.";
  } else if (valores.nome.length > 150) {
    erros.nome = "O nome pode ter no máximo 150 caracteres.";
  }

  if (valores.tipo !== "filme" && valores.tipo !== "serie") {
    erros.tipo = "Escolha Filme ou Série.";
  }

  if (valores.genero === "") {
    erros.genero = "O gênero é obrigatório.";
  } else if (!GENEROS.includes(valores.genero)) {
    erros.genero = "Escolha um gênero da lista.";
  }

  // 1888 = ano do primeiro filme da história
  if (valores.ano === "") {
    erros.ano = "O ano é obrigatório.";
  } else if (!Number.isInteger(ano) || ano < 1888 || ano > anoAtual + 5) {
    erros.ano = `Informe um ano válido entre 1888 e ${anoAtual + 5}.`;
  }

  if (valores.nota === "") {
    erros.nota = "A nota é obrigatória.";
  } else if (Number.isNaN(nota) || nota < 0 || nota > 10) {
    erros.nota = "A nota deve ser um número entre 0 e 10.";
  }

  // EXTRA: plataforma é opcional, mas se vier precisa ser da lista
  if (valores.plataforma !== "" && !buscarPlataforma(valores.plataforma)) {
    erros.plataforma = "Escolha uma plataforma da lista.";
  }

  // Dados já convertidos para os tipos do banco
  const dados = {
    nome: valores.nome,
    tipo: valores.tipo,
    genero: valores.genero,
    ano: ano,
    nota: Math.round(nota * 10) / 10, // 1 casa decimal, igual ao NUMERIC(3,1)
    assistido: valores.assistido,
    // EXTRA: se não escolher plataforma, salva NULL (vazio) no banco
    plataforma: valores.plataforma !== "" ? valores.plataforma : null,
  };

  return { valores, erros, dados };
}

function temErros(erros) {
  return Object.keys(erros).length > 0;
}

// ---------- CRIAR ----------
// Usada com useActionState: recebe (estadoAnterior, formData)
export async function criarTitulo(estadoAnterior, formData) {
  const { valores, erros, dados } = validarTitulo(formData);

  // Se tiver erro, devolve para o formulário mostrar as mensagens
  if (temErros(erros)) {
    return { erros, valores, chave: Date.now() };
  }

  try {
    await sql`
      INSERT INTO titulos (nome, tipo, genero, ano, nota, assistido, plataforma)
      VALUES (${dados.nome}, ${dados.tipo}, ${dados.genero}, ${dados.ano}, ${dados.nota}, ${dados.assistido}, ${dados.plataforma})
    `;
  } catch (erro) {
    console.error("Erro ao cadastrar:", erro);
    return {
      erros: { geral: "Não foi possível salvar no banco. Tente novamente." },
      valores,
      chave: Date.now(),
    };
  }

  revalidatePath("/", "layout"); // avisa o Next que as páginas mudaram (lista e cabeçalho)
  redirect("/?msg=criado"); // volta para a lista com mensagem de sucesso
}

// ---------- EDITAR ----------
// O id chega primeiro por causa do .bind(null, id) na página de edição
export async function editarTitulo(id, estadoAnterior, formData) {
  const { valores, erros, dados } = validarTitulo(formData);

  if (temErros(erros)) {
    return { erros, valores, chave: Date.now() };
  }

  try {
    const resultado = await sql`
      UPDATE titulos
      SET nome = ${dados.nome},
          tipo = ${dados.tipo},
          genero = ${dados.genero},
          ano = ${dados.ano},
          nota = ${dados.nota},
          assistido = ${dados.assistido},
          plataforma = ${dados.plataforma}
      WHERE id = ${id}
      RETURNING id
    `;

    if (resultado.length === 0) {
      return { erros: { geral: "Título não encontrado." }, valores, chave: Date.now() };
    }
  } catch (erro) {
    console.error("Erro ao editar:", erro);
    return {
      erros: { geral: "Não foi possível salvar as alterações. Tente novamente." },
      valores,
      chave: Date.now(),
    };
  }

  revalidatePath("/", "layout");
  redirect("/?msg=editado");
}

// ---------- EXCLUIR ----------
export async function excluirTitulo(formData) {
  const id = Number(formData.get("id"));
  let deuCerto = true;

  try {
    await sql`DELETE FROM titulos WHERE id = ${id}`;
  } catch (erro) {
    console.error("Erro ao excluir:", erro);
    deuCerto = false;
  }

  revalidatePath("/", "layout");
  redirect(deuCerto ? "/?msg=excluido" : "/?msg=erro");
}

// ---------- MARCAR / DESMARCAR COMO ASSISTIDO ----------
export async function alternarAssistido(formData) {
  const id = Number(formData.get("id"));

  try {
    // NOT inverte o valor: TRUE vira FALSE e FALSE vira TRUE
    await sql`UPDATE titulos SET assistido = NOT assistido WHERE id = ${id}`;
  } catch (erro) {
    console.error("Erro ao atualizar status:", erro);
  }

  revalidatePath("/", "layout"); // a página recarrega os dados e mostra o novo status
}
