// Gradientes usados como "capa" dos títulos (no lugar de imagens externas).
// O id escolhe o gradiente, assim cada título mantém sempre a mesma cor.
const GRADIENTES = [
  "linear-gradient(160deg, #7c3aed 0%, #312e81 100%)",
  "linear-gradient(160deg, #db2777 0%, #4c1d95 100%)",
  "linear-gradient(160deg, #2563eb 0%, #4c1d95 100%)",
  "linear-gradient(160deg, #9333ea 0%, #0f172a 100%)",
  "linear-gradient(160deg, #c026d3 0%, #1e1b4b 100%)",
  "linear-gradient(160deg, #f97316 0%, #7c2d12 55%, #1e1b4b 100%)",
  "linear-gradient(160deg, #0ea5e9 0%, #1e3a8a 55%, #1e1b4b 100%)",
];

export function gradienteDoTitulo(id) {
  return GRADIENTES[id % GRADIENTES.length];
}
