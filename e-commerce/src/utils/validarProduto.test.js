// Testes unitários da validação do formulário de produto (utils/validarProduto.js).
// validarProduto devolve "" quando está tudo certo, ou a mensagem de erro.
import { describe, it, expect } from "vitest";
import { validarProduto } from "./validarProduto";

// Produtos que já estão cadastrados (para testar nome repetido).
const cadastrados = [{ id: "1", nome: "Regata Dry Run" }];

// Um produto válido. Cada teste muda só o campo que quer testar.
const valido = { id: "2", nome: "Short Power", preco: 79.9, de: null, tamanhos: ["P", "M"] };

describe("validarProduto", () => {
  it("aceita um produto válido", () => {
    expect(validarProduto(valido, cadastrados)).toBe("");
  });

  it("recusa produto sem nome", () => {
    const produto = { ...valido, nome: "" };
    expect(validarProduto(produto, cadastrados)).toBe("Informe o nome do produto.");
  });

  it("recusa preço igual a zero", () => {
    const produto = { ...valido, preco: 0 };
    expect(validarProduto(produto, cadastrados)).toBe("O preço precisa ser maior que zero.");
  });

  it("recusa preço antigo menor que o preço", () => {
    const produto = { ...valido, de: 50 };
    expect(validarProduto(produto, cadastrados)).toBe("O preço antigo precisa ser maior que o preço.");
  });

  it("recusa nome que já existe", () => {
    const produto = { ...valido, nome: "Regata Dry Run" };
    expect(validarProduto(produto, cadastrados)).toBe("Já existe um produto com esse nome.");
  });
});
