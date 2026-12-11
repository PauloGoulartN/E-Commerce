import { formatBRL } from "./format";

/*
 * Formas de pagamento (polimorfismo).
 * Todas as classes têm o mesmo método processar(total), mas cada uma
 * responde do seu jeito. Quem finaliza a compra não precisa saber qual é:
 * só chama pagamento.processar(total).
 */

class Pagamento {
  processar(total) {
    return `Pagamento de ${formatBRL(total)} recebido.`;
  }
}

export class PagamentoPix extends Pagamento {
  processar(total) {
    return `PIX de ${formatBRL(total)} aprovado na hora!`;
  }
}

export class PagamentoCartao extends Pagamento {
  processar(total) {
    const parcela = total / 10;
    return `Cartão aprovado: 10x de ${formatBRL(parcela)} sem juros.`;
  }
}

export class PagamentoDebito extends Pagamento {
  processar(total) {
    return `Débito à vista de ${formatBRL(total)} aprovado.`;
  }
}

export class PagamentoBoleto extends Pagamento {
  processar(total) {
    return `Boleto de ${formatBRL(total)} gerado. Vence em 3 dias úteis.`;
  }
}

/**
 * Escolhe a classe certa a partir do value do <select>.
 * @param {string} forma - "pix", "cartao", "debito" ou "boleto"
 * @returns {Pagamento} objeto com o método processar(total)
 */
export function criarPagamento(forma) {
  if (forma === "cartao") return new PagamentoCartao();
  if (forma === "debito") return new PagamentoDebito();
  if (forma === "boleto") return new PagamentoBoleto();
  return new PagamentoPix();
}
