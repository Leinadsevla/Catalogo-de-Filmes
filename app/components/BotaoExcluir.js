"use client";
// Client Component: usa useState para abrir/fechar a janela de confirmação

import { useState } from "react";
import { createPortal } from "react-dom";
import { excluirTitulo } from "@/app/actions";
import { IconeLixeira } from "./Icones";

export default function BotaoExcluir({ id, nome }) {
  const [aberto, setAberto] = useState(false);

  // A janela é desenhada direto no <body> (createPortal) para ficar
  // por cima de tudo, mesmo com o card em movimento.
  const janela = (
    <div className="modal-fundo" onClick={() => setAberto(false)}>
      {/* stopPropagation: clicar DENTRO da janela não fecha */}
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <span className="modal-alerta">!</span>
        <h2>Tem certeza que deseja excluir este título?</h2>
        <p>Esta ação não pode ser desfeita.</p>
        <p className="modal-nome">{nome}</p>

        {/* O formulário chama a Server Action excluirTitulo */}
        <form action={excluirTitulo} className="modal-acoes">
          <input type="hidden" name="id" value={id} />
          <button type="button" className="botao botao-secundario" onClick={() => setAberto(false)}>
            Cancelar
          </button>
          <button type="submit" className="botao botao-perigo">
            Excluir título
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <>
      <button type="button" className="botao-icone botao-icone-perigo" title="Excluir" onClick={() => setAberto(true)}>
        <IconeLixeira />
      </button>

      {aberto && createPortal(janela, document.body)}
    </>
  );
}
