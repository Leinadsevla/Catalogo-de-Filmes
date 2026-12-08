// Ícones em SVG puro (sem biblioteca). Cada função devolve um <svg>.
// "currentColor" faz o ícone usar a cor do texto onde ele está.

const base = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function IconeLogo() {
  return (
    <svg className="logo-rolo" width="34" height="34" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" fill="var(--destaque)" />
      <circle cx="12" cy="6.5" r="2.2" fill="var(--fundo)" />
      <circle cx="12" cy="17.5" r="2.2" fill="var(--fundo)" />
      <circle cx="6.5" cy="12" r="2.2" fill="var(--fundo)" />
      <circle cx="17.5" cy="12" r="2.2" fill="var(--fundo)" />
      <circle cx="12" cy="12" r="1.2" fill="var(--fundo)" />
    </svg>
  );
}

export function IconeMais() {
  return (
    <svg {...base}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function IconeColecao() {
  return (
    <svg {...base}>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}

export function IconeFilme() {
  return (
    <svg {...base}>
      <rect x="3" y="8" width="18" height="13" rx="2" />
      <path d="M3 8l2.5-5 4 1-2.5 5M10.5 4l4 1-2.5 5M18 5.5l3 1-1 2.5" />
    </svg>
  );
}

export function IconeSerie() {
  return (
    <svg {...base}>
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M8 3l4 4 4-4" />
    </svg>
  );
}

export function IconeCheck() {
  return (
    <svg {...base}>
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

export function IconeEditar() {
  return (
    <svg {...base}>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4 12.5-12.5z" />
    </svg>
  );
}

export function IconeLixeira() {
  return (
    <svg {...base}>
      <path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
    </svg>
  );
}

export function IconeEstrela() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#facc15">
      <path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
    </svg>
  );
}

export function IconeBusca() {
  return (
    <svg {...base}>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3" />
    </svg>
  );
}

export function IconeVoltar() {
  return (
    <svg {...base}>
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  );
}

export function IconeOlho() {
  return (
    <svg {...base}>
      <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function IconePlay() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M7 4.5v15a1 1 0 001.5.86l12.5-7.5a1 1 0 000-1.72L8.5 3.64A1 1 0 007 4.5z" />
    </svg>
  );
}
