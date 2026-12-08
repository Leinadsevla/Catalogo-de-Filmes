"use client";
// Client Component: precisa do onChange para enviar o formulário
// assim que o usuário escolhe uma opção (sem clicar em "Buscar").

export default function SelectFiltro({ nome, rotulo, valor, opcoes }) {
  return (
    <select
      className="select-filtro"
      name={nome}
      aria-label={rotulo}
      defaultValue={valor}
      onChange={(e) => e.target.form.requestSubmit()}
    >
      {opcoes.map((opcao) => (
        <option key={opcao.valor} value={opcao.valor}>{opcao.rotulo}</option>
      ))}
    </select>
  );
}
