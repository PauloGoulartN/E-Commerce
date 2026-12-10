// Testes unitários das funções do carrinho (utils/carrinho.js).
// Rodar no terminal do VS Code: npm test
//
// describe = grupo de testes
// it       = um teste ("isso deve...")
// expect(valor).toBe(esperado) = confere se o valor é o esperado
import { describe, it, expect } from "vitest";
import { adicionarItem, alterarQuantidade, calcularSubtotal, calcularFrete } from "./carrinho";

// Produto de mentira, só com o que as funções usam.
const camiseta = { id: "camiseta", preco: 100 };

describe("carrinho", () => {
  it("adiciona um produto novo com quantidade 1", () => {
    const itens = adicionarItem([], camiseta, "M");

    expect(itens.length).toBe(1);
    expect(itens[0].quantidade).toBe(1);
  });

  it("adicionar o mesmo produto e tamanho de novo soma na quantidade", () => {
    let itens = adicionarItem([], camiseta, "M");
    itens = adicionarItem(itens, camiseta, "M");

    expect(itens.length).toBe(1); // continua sendo 1 item...
    expect(itens[0].quantidade).toBe(2); // ...mas com 2 unidades
  });

  it("diminuir a quantidade até 0 tira o item da sacola", () => {
    let itens = adicionarItem([], camiseta, "M");
    itens = alterarQuantidade(itens, "camiseta", "M", -1);

    expect(itens.length).toBe(0);
  });

  it("calcula o subtotal (preço × quantidade)", () => {
    let itens = adicionarItem([], camiseta, "M");
    itens = adicionarItem(itens, camiseta, "M"); // 2 × R$ 100

    expect(calcularSubtotal(itens)).toBe(200);
  });

  it("cobra frete abaixo de R$ 299", () => {
    expect(calcularFrete(100)).toBe(24.9);
  });

  it("frete é grátis acima de R$ 299", () => {
    expect(calcularFrete(300)).toBe(0);
  });
});
