// EXTRA (não exigido pela prova): plataforma onde o título está ou foi assistido.
// "texto" é como aparece no card: "Assistido na Netflix", "Para assistir no Cinema"...
// "classe" é usada no CSS para dar a cor de cada plataforma.
export const PLATAFORMAS = [
  { nome: "Netflix", texto: "na Netflix", classe: "netflix" },
  { nome: "Prime Video", texto: "no Prime Video", classe: "prime" },
  { nome: "Disney+", texto: "no Disney+", classe: "disney" },
  { nome: "Max", texto: "na Max", classe: "max" },
  { nome: "Globoplay", texto: "no Globoplay", classe: "globoplay" },
  { nome: "Apple TV+", texto: "na Apple TV+", classe: "apple" },
  { nome: "Paramount+", texto: "no Paramount+", classe: "paramount" },
  { nome: "Cinema", texto: "no Cinema", classe: "cinema" },
  { nome: "Outro", texto: "em outro lugar", classe: "outro" },
];

// Procura a plataforma pelo nome salvo no banco
export function buscarPlataforma(nome) {
  return PLATAFORMAS.find((p) => p.nome === nome);
}
