// Tamanho como string = disponível; como objeto { t, esgotado: true } = esgotado.
export const PRODUTOS = [
  {
    id: "top-vital", nome: "Top Esportivo Vital", genero: "feminino", nota: 4.8,
    meta: "Suporte médio · Preto", preco: 89.9, de: 179.8, tag: "50% OFF",
    img1: "/img/p1-a.jpg", img2: "/img/p1-b.jpg",
    tamanhos: ["PP", "P", "M", "G", "GG", { t: "XGG", esgotado: true }],
  },
  {
    id: "oversized-heavy", nome: "Camiseta Oversized Heavy", genero: "masculino", nota: 4.7,
    meta: "Oversized · Preto", preco: 119.9, tag: "Novo",
    img1: "/img/p2-a.jpg", img2: "/img/p2-b.jpg",
    tamanhos: ["P", "M", "G", "GG", "XGG"],
  },
  {
    id: "essential", nome: "Camiseta Essential", genero: "unissex", nota: 4.6,
    meta: "Regular · Branco", preco: 69.9, de: 99.9, tag: "30% OFF",
    img1: "/img/p3-a.jpg", img2: "/img/p3-b.jpg",
    tamanhos: ["PP", "P", "M", "G", "GG", "XGG"],
  },
  {
    id: "rest-day", nome: "Moletom Canguru Rest Day", genero: "masculino", nota: 4.9,
    meta: "Oversized · Mescla", preco: 199.9, de: 289.9, tag: "31% OFF",
    img1: "/img/p4-a.jpg", img2: "/img/p4-b.jpg",
    tamanhos: [{ t: "P", esgotado: true }, "M", "G", "GG", { t: "XGG", esgotado: true }],
  },
  {
    id: "sculpt", nome: "Legging Cintura Alta Sculpt", genero: "feminino", nota: 4.7,
    meta: "Regular · Coral", preco: 139.9, de: 279.8, tag: "50% OFF",
    img1: "/img/p5-a.jpg", img2: "/img/p5-b.jpg",
    tamanhos: ["PP", "P", "M", "G", "GG", "XGG"],
  },
  {
    id: "fleece", nome: "Conjunto Fleece Relaxed", genero: "feminino", nota: 4.5,
    meta: "Relaxed · Mostarda", preco: 229.9, tag: "Novo",
    img1: "/img/p6-a.jpg", img2: "/img/p6-b.jpg",
    tamanhos: ["PP", "P", "M", { t: "G", esgotado: true }, "GG"],
  },
  {
    id: "lift-power", nome: "Regata Lift Power", genero: "masculino", nota: 4.8,
    meta: "Slim · Grafite", preco: 79.9, de: 119.9, tag: "33% OFF",
    img1: "/img/p7-a.jpg", img2: "/img/p7-b.jpg",
    tamanhos: ["P", "M", "G", "GG", "XGG"],
  },
  {
    id: "dry-run", nome: "Regata Dry Run", genero: "masculino", nota: 4.6,
    meta: "Regular · Preto", preco: 89.9,
    img1: "/img/p8-a.jpg", img2: "/img/p8-b.jpg",
    tamanhos: ["P", "M", "G", "GG", { t: "XGG", esgotado: true }],
  },
];

export const CATEGORIAS = [
  { nome: "Treino", img: "/img/cat-treino.jpg", alt: "Mulheres treinando no tapete" },
  { nome: "Força", img: "/img/cat-forca.jpg", alt: "Atleta levantando barra do chão" },
  { nome: "Corrida", img: "/img/cat-corrida.jpg", alt: "Corredores ao amanhecer" },
  { nome: "Funcional", img: "/img/cat-funcional.jpg", alt: "Atleta treinando com cordas navais" },
];
