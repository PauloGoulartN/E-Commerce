# Relatório de testes — FORJA

## 1. Testes unitários (Vitest)

Os testes unitários conferem as funções que não dependem da tela: o cálculo do carrinho e a validação do formulário de produto.

| Arquivo de teste | Função testada |
|---|---|
| `src/utils/carrinho.test.js` | `adicionarItem`, `alterarQuantidade`, `calcularSubtotal`, `calcularFrete` |
| `src/utils/validarProduto.test.js` | `validarProduto` |

**Como rodar:** no terminal do VS Code, dentro da pasta `e-commerce`:

```
npm test
```

**Resultado (10/12/2026):** 11 testes, 11 passaram.

| # | Teste | Resultado |
|---|---|---|
| 1 | adiciona um produto novo com quantidade 1 | ✓ passou |
| 2 | adicionar o mesmo produto e tamanho de novo soma na quantidade | ✓ passou |
| 3 | diminuir a quantidade até 0 tira o item da sacola | ✓ passou |
| 4 | calcula o subtotal (preço × quantidade) | ✓ passou |
| 5 | cobra frete abaixo de R$ 299 | ✓ passou |
| 6 | frete é grátis acima de R$ 299 | ✓ passou |
| 7 | aceita um produto válido | ✓ passou |
| 8 | recusa produto sem nome | ✓ passou |
| 9 | recusa preço igual a zero | ✓ passou |
| 10 | recusa preço antigo menor que o preço | ✓ passou |
| 11 | recusa nome que já existe | ✓ passou |

**Print do resultado:**

<!-- Tire um print do terminal depois do npm test, salve em docs/img/npm-test.png e ele aparece aqui. -->
![Resultado do npm test](img/npm-test.png)

### Como um teste mostra um erro

Para ver um teste falhando, mude em `src/utils/carrinho.js` a regra do frete de `subtotal > FRETE_GRATIS_ACIMA_DE` para `subtotal > 500` e rode `npm test` de novo. O teste **"frete é grátis acima de R$ 299"** falha (✗), e o Vitest mostra o valor esperado (`0`) e o valor recebido (`24.9`). Isso aponta exatamente qual função não teve o comportamento esperado. Depois, desfaça a mudança.

## 2. Testes funcionais (no navegador)

Feitos com `npm run dev`, abrindo o site no navegador.
Preencha a coluna **Resultado obtido** com ✓ (funcionou) ou com o que aconteceu de diferente. Se algo der errado, registre em `docs/erros.md`.

| # | Funcionalidade | Passo a passo | Resultado esperado | Resultado obtido |
|---|---|---|---|---|
| 1 | Menu mobile | Deixar a janela estreita (< 960px) e clicar no ☰. | O menu abre; clicar num link fecha o menu. | |
| 2 | Header ao rolar | Na home, rolar a página até passar a foto do topo. | O header fica branco e o texto continua legível. | |
| 3 | Newsletter | Digitar um e-mail e clicar em "Quero o cupom". | Aparece a mensagem de confirmação e o campo é limpo. | |
| 4 | Filtro da vitrine | Clicar nas abas Feminino e Masculino. | Só aparecem produtos daquele gênero (e os unissex). | |
| 5 | Busca na vitrine | Digitar "regata" e depois "xyz". | Com "regata" aparecem as regatas; com "xyz" aparece "Nenhum produto encontrado". | |
| 6 | Adicionar à sacola | Passar o mouse num produto e clicar num tamanho. | O botão mostra ✓, aparece o aviso e o contador da sacola aumenta. | |
| 7 | Sacola salva | Adicionar um produto e recarregar a página (F5). | O contador e os itens continuam na sacola. | |
| 8 | Quantidade | Na sacola, clicar em + e em −. | A quantidade, o subtotal da linha e o resumo mudam; em 1, o − fica desabilitado. | |
| 9 | Frete | Deixar o subtotal abaixo e depois acima de R$ 299. | Abaixo: frete de R$ 24,90. Acima: "Grátis". | |
| 10 | Remover / esvaziar | Clicar em "Remover" num item; depois em "Esvaziar sacola". | O item sai; esvaziar pede confirmação e limpa tudo. | |
| 11 | Finalizar compra | Escolher PIX, cartão ou boleto e clicar em "Finalizar compra". | Aparece o número do pedido e a mensagem do pagamento; a sacola esvazia e volta para a loja. | |
| 12 | Pedido no banco | Depois do teste 11, abrir F12 → Application → IndexedDB → forja. | O pedido está em `pedidos` e os itens em `pedido_itens`. | |
| 13 | Proteção do admin | Sem login, abrir `/admin`. | Vai para a tela de login. | |
| 14 | Login com erro | Entrar com `admin@forja.com` e senha errada. | Aparece "Senha incorreta." | |
| 15 | Login do admin | Entrar com `admin@forja.com` / `admin123`. | Vai para o painel do admin. | |
| 16 | Cadastrar produto | No admin, preencher o formulário e salvar. | Aparece "Produto cadastrado"; o produto aparece na tabela e na loja. | |
| 17 | Validação | Tentar salvar com preço 0 ou com um nome que já existe. | Aparece a mensagem de erro e nada é salvo. | |
| 18 | Editar produto | Clicar em "Editar", mudar o preço e salvar. | O formulário vem preenchido; a tabela e a loja mostram o preço novo. | |
| 19 | Remover produto | Clicar em "Remover" e confirmar. | O produto some da tabela e aparece o aviso. | |
| 20 | Busca no estoque | Digitar parte de um nome na busca do admin. | A tabela filtra e o contador de produtos muda. | |
| 21 | Sair | Clicar em "Sair" no admin. | Volta para o login e o `/admin` fica bloqueado de novo. | |
