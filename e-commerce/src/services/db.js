import { PRODUTOS } from "../data/produtos";

/*
 * Banco de dados do navegador (IndexedDB).
 * Faz o papel da API + banco: as telas nunca mexem no IndexedDB direto,
 * só chamam as funções exportadas aqui (uma por operação, como as rotas de uma API).
 *
 * Tabelas (object stores) — ver docs/modelagem.md:
 *   usuarios      (id, nome, email único, senhaHash, perfil)
 *   produtos      (id, nome, meta, genero, preco, de, tag, img1, img2, tamanhos, nota, criadoEm)
 *   pedidos       (id, usuarioId → usuarios, data, formaPagamento, frete, total)
 *   pedido_itens  (id, pedidoId → pedidos, produtoId → produtos, tamanho, quantidade, precoUnitario)
 */

const NOME_BANCO = "forja";
const VERSAO = 1;

// SHA-256 de "admin123". A senha nunca é guardada em texto puro.
const HASH_SENHA_ADMIN = "240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9";

/** Transforma uma requisição do IndexedDB (que usa eventos) numa Promise. */
function esperar(requisicao) {
  return new Promise((resolve, reject) => {
    requisicao.onsuccess = () => resolve(requisicao.result);
    requisicao.onerror = () => reject(requisicao.error);
  });
}

// Guarda a conexão para abrir o banco uma vez só.
let conexao = null;

/** Abre o banco. Na primeira vez, cria as tabelas e coloca os dados iniciais. */
function abrirBanco() {
  if (conexao) return conexao;

  conexao = new Promise((resolve, reject) => {
    const requisicao = indexedDB.open(NOME_BANCO, VERSAO);

    // Só roda quando o banco ainda não existe (ou muda de versão).
    requisicao.onupgradeneeded = () => {
      const db = requisicao.result;

      // ----- "schema": cria as tabelas e os índices -----
      const usuarios = db.createObjectStore("usuarios", { keyPath: "id", autoIncrement: true });
      usuarios.createIndex("email", "email", { unique: true });

      const produtos = db.createObjectStore("produtos", { keyPath: "id" });

      const pedidos = db.createObjectStore("pedidos", { keyPath: "id", autoIncrement: true });
      pedidos.createIndex("usuarioId", "usuarioId");

      const itens = db.createObjectStore("pedido_itens", { keyPath: "id", autoIncrement: true });
      itens.createIndex("pedidoId", "pedidoId");
      itens.createIndex("produtoId", "produtoId");

      // ----- "seed": dados iniciais -----
      // criadoEm guarda a ordem em que os produtos aparecem na vitrine.
      PRODUTOS.forEach((p, i) => produtos.add({ ...p, criadoEm: i }));
      usuarios.add({ nome: "Admin", email: "admin@forja.com", senhaHash: HASH_SENHA_ADMIN, perfil: "admin" });
    };

    requisicao.onsuccess = () => resolve(requisicao.result);
    requisicao.onerror = () => reject(requisicao.error);
  });

  return conexao;
}

/** Atalho para pegar uma tabela. modo: "readonly" (ler) ou "readwrite" (gravar). */
async function tabela(nome, modo = "readonly") {
  const db = await abrirBanco();
  return db.transaction(nome, modo).objectStore(nome);
}

/** Gera o hash SHA-256 de um texto (usado na senha). */
async function gerarHash(texto) {
  const bytes = new TextEncoder().encode(texto);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/* ===================== Produtos ===================== */

/**
 * Lista todos os produtos, na ordem em que foram cadastrados.
 * @returns {Promise<Array>} produtos ordenados pelo campo criadoEm
 */
export async function listarProdutos() {
  const lista = await esperar((await tabela("produtos")).getAll());
  return lista.sort((a, b) => a.criadoEm - b.criadoEm);
}

/**
 * Cadastra ou atualiza (put grava por cima se o id já existir).
 * @param {Object} produto - produto completo, com id
 */
export async function salvarProduto(produto) {
  const registro = { ...produto };
  if (registro.criadoEm === undefined) registro.criadoEm = Date.now();

  await esperar((await tabela("produtos", "readwrite")).put(registro));
}

/**
 * Apaga um produto. Os pedidos antigos continuam com o produtoId e o preço da época.
 * @param {string} id - id do produto
 */
export async function removerProduto(id) {
  await esperar((await tabela("produtos", "readwrite")).delete(id));
}

/* ===================== Usuários / login ===================== */

/**
 * Login. Se o e-mail existe, confere a senha.
 * Se não existe, cadastra como cliente (o primeiro login já cria a conta).
 * @param {string} email - e-mail já em minúsculas
 * @param {string} senha - senha digitada (vira hash antes de comparar)
 * @returns {Promise<Object>} { id, nome, email, perfil } — sem a senha
 * @throws {Error} "Senha incorreta." quando o e-mail existe e a senha não bate
 */
export async function entrar(email, senha) {
  const senhaHash = await gerarHash(senha);

  const usuarios = await tabela("usuarios", "readwrite");
  let usuario = await esperar(usuarios.index("email").get(email));

  if (!usuario) {
    usuario = { nome: email.split("@")[0], email, senhaHash, perfil: "cliente" };
    usuario.id = await esperar(usuarios.add(usuario));
  } else if (usuario.senhaHash !== senhaHash) {
    throw new Error("Senha incorreta.");
  }

  return { id: usuario.id, nome: usuario.nome, email: usuario.email, perfil: usuario.perfil };
}

/* ===================== Pedidos ===================== */

/**
 * Grava o pedido e os itens juntos (na mesma transação: ou grava tudo, ou nada).
 * @param {Object} pedido - { usuarioId, formaPagamento, frete, total }
 * @param {Array} itens - itens da sacola ({ produto, tamanho, quantidade })
 * @returns {Promise<number>} id (número) do pedido criado
 */
export async function criarPedido(pedido, itens) {
  const db = await abrirBanco();
  const transacao = db.transaction(["pedidos", "pedido_itens"], "readwrite");

  const pedidoId = await esperar(
    transacao.objectStore("pedidos").add({ ...pedido, data: new Date().toISOString() }),
  );

  for (const item of itens) {
    transacao.objectStore("pedido_itens").add({
      pedidoId,
      produtoId: item.produto.id,
      tamanho: item.tamanho,
      quantidade: item.quantidade,
      precoUnitario: item.produto.preco,
    });
  }

  // Espera a transação terminar para ter certeza de que tudo foi gravado.
  await new Promise((resolve, reject) => {
    transacao.oncomplete = resolve;
    transacao.onerror = () => reject(transacao.error);
  });

  return pedidoId;
}
