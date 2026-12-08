// Gradientes usados como "capa" dos títulos (no lugar de imagens externas).
// O id escolhe o gradiente, assim cada título mantém sempre a mesma cor.
const GRADIENTES = [
  "linear-gradient(160deg, #d97706 0%, #451a03 100%)",
  "linear-gradient(160deg, #be123c 0%, #3b0a14 100%)",
  "linear-gradient(160deg, #0f766e 0%, #122a2a 100%)",
  "linear-gradient(160deg, #a16207 0%, #1c1408 100%)",
  "linear-gradient(160deg, #b91c1c 0%, #2a0f0a 100%)",
  "linear-gradient(160deg, #f97316 0%, #7c2d12 55%, #1f1305 100%)",
  "linear-gradient(160deg, #0369a1 0%, #164e63 55%, #14211f 100%)",
];

export function gradienteDoTitulo(id) {
  return GRADIENTES[id % GRADIENTES.length];
}
