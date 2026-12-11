# Documentação técnica — FORJA

## 1. Visão geral

A FORJA é uma loja virtual de roupas de treino. O sistema atende dois tipos de usuário:

- **Cliente:** navega pela vitrine, monta a sacola e finaliza a compra.
- **Administrador:** mantém o catálogo de produtos (cadastrar, editar, remover).

A aplicação é feita em React e roda inteira no navegador. O banco de dados é o IndexedDB (ver [modelagem.md](modelagem.md)).

## 2. Requisitos funcionais

| Código | Requisito | Onde está no código |
|---|---|---|
| RF01 | Listar os produtos na vitrine, vindos do banco. | `pages/HomePage.jsx`, `hooks/useProdutos.js` |
| RF02 | Filtrar a vitrine por gênero (tudo, feminino, masculino); produtos unissex aparecem em todos. | `components/ProductGrid.jsx` |
| RF03 | Buscar produtos pelo nome, sem diferenciar maiúsculas e minúsculas. | `components/ProductGrid.jsx` |
| RF04 | Adicionar um produto à sacola escolhendo o tamanho; tamanhos esgotados não podem ser escolhidos. | `components/ProductCard.jsx` |
| RF05 | Mostrar no header quantas peças há na sacola. | `components/Header.jsx` |
| RF06 | Na sacola, aumentar, diminuir e remover itens, e esvaziar a sacola com confirmação. | `components/CartItem.jsx`, `components/CartSummary.jsx` |
| RF07 | Calcular subtotal, frete e total. | `utils/carrinho.js` |
| RF08 | Finalizar a compra simulando pagamento por Pix, cartão de crédito, cartão de débito ou boleto e gravar o pedido no banco. | `components/CartSummary.jsx`, `utils/pagamentos.js`, `services/db.js` |
| RF09 | Fazer login; o primeiro login de um e-mail novo cria a conta de cliente. | `pages/LoginPage.jsx`, `context/AuthProvider.jsx` |
| RF10 | Permitir o painel admin só para o perfil administrador. | `components/RotaProtegida.jsx` |
| RF11 | Cadastrar, listar, editar e remover produtos (CRUD). | `pages/AdminPage.jsx`, `components/ProductForm.jsx`, `components/ProductTable.jsx` |
| RF12 | Buscar produtos no estoque do admin. | `components/ProductTable.jsx` |
| RF13 | Cadastrar e-mail na newsletter. | `components/Newsletter.jsx` |

## 3. Requisitos não funcionais

| Código | Requisito |
|---|---|
| RNF01 | Funcionar em celular e computador (layout responsivo, menu mobile abaixo de 960px). |
| RNF02 | Poder ser instalado como aplicativo (PWA). |
| RNF03 | Não guardar senhas em texto puro (hash SHA-256). |
| RNF04 | Não perder a sacola nem o login ao recarregar a página. |
| RNF05 | Ter testes unitários das regras de negócio (Vitest). |
| RNF06 | Usar o código versionado no Git, com um commit por etapa (Conventional Commits). |

## 4. Regras de negócio

| Código | Regra |
|---|---|
| RN01 | Frete grátis para subtotal acima de R$ 299; abaixo disso, frete fixo de R$ 24,90. Sacola vazia não paga frete. |
| RN02 | O mesmo produto no mesmo tamanho soma na quantidade; em outro tamanho vira outro item. |
| RN03 | Produto precisa ter nome, preço maior que zero e pelo menos um tamanho. |
| RN04 | Se tiver preço antigo, ele precisa ser maior que o preço atual. |
| RN05 | Não pode haver dois produtos com o mesmo nome. |
| RN06 | Senha com pelo menos 6 caracteres. |
| RN07 | O pedido guarda o preço de cada item no momento da compra. |

## 5. Casos de uso

```mermaid
flowchart LR
    Cliente((Cliente))
    Admin((Administrador))

    Cliente --> UC01[UC01 Ver e filtrar produtos]
    Cliente --> UC02[UC02 Montar a sacola]
    Cliente --> UC03[UC03 Finalizar compra]
    Cliente --> UC04[UC04 Fazer login]
    Admin --> UC04
    Admin --> UC05[UC05 Cadastrar produto]
    Admin --> UC06[UC06 Editar produto]
    Admin --> UC07[UC07 Remover produto]
```

### UC01 — Ver e filtrar produtos
- **Ator:** cliente (com ou sem login)
- **Fluxo principal:** 1. O cliente abre a loja. 2. O sistema mostra os produtos do banco. 3. O cliente escolhe uma aba ou digita na busca. 4. O sistema mostra só os produtos que combinam.
- **Fluxo alternativo:** nada encontrado → o sistema mostra "Nenhum produto encontrado".

### UC02 — Montar a sacola
- **Ator:** cliente
- **Fluxo principal:** 1. O cliente passa o mouse no produto e clica num tamanho. 2. O sistema adiciona o item, mostra um aviso e atualiza o contador. 3. Na sacola, o cliente muda as quantidades ou remove itens. 4. O sistema recalcula subtotal, frete e total.
- **Fluxo alternativo:** tamanho esgotado → o botão fica desabilitado.

### UC03 — Finalizar compra
- **Ator:** cliente
- **Pré-condição:** sacola com pelo menos um item.
- **Fluxo principal:** 1. O cliente escolhe a forma de pagamento. 2. Clica em "Finalizar compra". 3. O sistema simula o pagamento, grava o pedido e os itens no banco e mostra o número do pedido. 4. A sacola é esvaziada e o cliente volta para a loja.
- **Fluxos alternativos:** sacola vazia → mensagem de erro. Falha ao gravar → mensagem de erro e a sacola é mantida.

### UC04 — Fazer login
- **Atores:** cliente e administrador
- **Fluxo principal:** 1. O usuário digita e-mail e senha. 2. O sistema valida o formato. 3. O sistema confere a senha no banco. 4. O administrador vai para o painel; o cliente volta para a loja.
- **Fluxos alternativos:** e-mail inválido ou senha curta → mensagem de erro. Senha errada → "Senha incorreta.". E-mail novo → a conta de cliente é criada.

### UC05 — Cadastrar produto
- **Ator:** administrador
- **Pré-condição:** estar logado como administrador.
- **Fluxo principal:** 1. O administrador preenche o formulário. 2. Clica em "Salvar produto". 3. O sistema valida os dados (RN03 a RN05). 4. O sistema grava no banco, mostra "Produto cadastrado" e o produto aparece na tabela e na vitrine.
- **Fluxo alternativo:** dado inválido → mensagem de erro e nada é salvo.

### UC06 — Editar produto
- **Ator:** administrador
- **Fluxo principal:** 1. O administrador clica em "Editar" na tabela. 2. O formulário vem preenchido. 3. Ele altera os dados e clica em "Salvar alterações". 4. O sistema valida e atualiza o produto no banco.
- **Fluxo alternativo:** clicar em "Limpar" cancela a edição.

### UC07 — Remover produto
- **Ator:** administrador
- **Fluxo principal:** 1. O administrador clica em "Remover". 2. O sistema pede confirmação. 3. O produto é apagado do banco e some da tabela e da vitrine.
- **Fluxo alternativo:** o administrador cancela a confirmação → nada muda.

## 6. Banco de dados

O DER, as tabelas e as decisões de modelagem estão em [modelagem.md](modelagem.md).

## 7. Arquitetura

```
Telas (pages/ e components/)
   │  usam
   ▼
Hooks e contextos (useProdutos, CarrinhoProvider, AuthProvider)
   │  chamam
   ▼
services/db.js  ──►  IndexedDB (no navegador)

utils/  → regras de negócio puras (carrinho, validação, pagamentos), testadas com Vitest
```

As telas nunca acessam o banco direto: elas passam pelos hooks e contextos, que chamam o `services/db.js`. Por isso o banco pode ser trocado mudando só esse arquivo.
