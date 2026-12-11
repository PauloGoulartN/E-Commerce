# Modelagem do banco — FORJA

O projeto não tem servidor. O banco de dados é o **IndexedDB**, que fica dentro do próprio navegador.
Cada tabela vira um *object store*, e as chaves estrangeiras são campos com **índice** (`createIndex`).

Todo o acesso ao banco fica em `src/services/db.js`. As telas nunca falam com o IndexedDB direto.

## DER

```mermaid
erDiagram
    usuarios ||--o{ pedidos : faz
    pedidos ||--|{ pedido_itens : tem
    produtos ||--o{ pedido_itens : aparece_em

    usuarios {
        int id PK "autoIncrement"
        string nome
        string email UK "índice único"
        string senhaHash "SHA-256"
        string perfil "cliente | admin"
    }
    produtos {
        string id PK
        string nome
        string meta
        string genero "feminino | masculino | unissex"
        number preco
        number de "preço antigo (opcional)"
        string tag
        string img1
        string img2
        array tamanhos
        number nota
        number criadoEm "ordem na vitrine"
    }
    pedidos {
        int id PK "autoIncrement"
        int usuarioId FK "índice; null se comprou sem login"
        string data
        string formaPagamento "pix | cartao | debito | boleto"
        number frete
        number total
    }
    pedido_itens {
        int id PK "autoIncrement"
        int pedidoId FK "índice"
        string produtoId FK "índice"
        string tamanho
        int quantidade
        number precoUnitario
    }
```

## Decisões

- **Tamanhos dentro do produto.** Em SQL eles iriam para uma tabela `produto_tamanhos`. No IndexedDB cada registro guarda objetos e listas, então a lista `tamanhos` fica dentro do produto. Um tamanho esgotado é guardado como `{ t: "G", esgotado: true }`.
- **`pedido_itens` separado de `pedidos`.** Um pedido tem vários itens (relação 1:N). O `precoUnitario` é copiado na hora da compra, para o pedido não mudar se o preço do produto mudar depois.
- **Pedido e itens na mesma transação.** Ou grava tudo, ou não grava nada.
- **Senha com hash.** A senha é guardada como SHA-256 (`crypto.subtle`), nunca em texto puro.
- **Dados iniciais (seed).** Na primeira vez que o banco é aberto, ele recebe os 8 produtos de `src/data/produtos.js` e o usuário admin (`admin@forja.com`).
- **Login de cliente.** O primeiro login com um e-mail novo já cria a conta de cliente.

## Como ver os dados

No Chrome: **F12 → Application → Storage → IndexedDB → forja**. Lá aparecem as tabelas e os registros gravados.
