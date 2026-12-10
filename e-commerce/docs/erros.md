# Registro de erros — FORJA

Erros encontrados durante o desenvolvimento: em qual funcionalidade aconteceram, qual requisito afetavam, a causa, a correção e o commit.

| # | Erro encontrado | Funcionalidade / requisito | Causa | Correção | Commit |
|---|---|---|---|---|---|
| 1 | Ao cadastrar um produto, a mensagem "Produto cadastrado" aparecia e sumia na mesma hora. | Admin → cadastrar produto (5.2). Requisito: avisar o administrador que o produto foi salvo. | `form.reset()` dispara o evento `onReset` do formulário, que chama `limpar()`, e `limpar()` apaga a mensagem. | Em `ProductForm.jsx`, o `form.reset()` passou a ser chamado **antes** de mostrar a mensagem. | `1cc76b8` |
| 2 | Ao editar um produto, os tamanhos esgotados (ex.: XGG) voltavam a aparecer como disponíveis. | Admin → editar produto (5.4). Requisito: não vender tamanho sem estoque. | O campo "Tamanhos" é texto (`"P, M, XGG"`), e ao converter de volta para lista o `{ t: "XGG", esgotado: true }` virava só `"XGG"`. | Ao salvar a edição, o formulário confere na lista antiga quais tamanhos estavam esgotados e mantém essa marcação. | `1cc76b8` |
| 3 | Pedido gravado no banco sem o `usuarioId`, mesmo com o cliente logado. | Sacola → finalizar compra (7.7). Requisito: o pedido precisa ficar ligado a quem comprou. | Quem fez login antes da fase 7 ficou com o usuário salvo no `localStorage` **sem `id`** (o `id` só passou a existir com o banco). | Em `AuthProvider.jsx`, o `carregarUsuario()` descarta login salvo sem `id`: a pessoa precisa entrar de novo e passa a ter `id`. | commit da fase 8 (`test: fase 8 ...`) |

## Limitações conhecidas (não corrigidas)

| Limitação | Onde | Por quê |
|---|---|---|
| O login só funciona em `localhost` ou `https`. | Login (`services/db.js`) | O hash da senha usa `crypto.subtle`, que o navegador só libera em conexão segura. Abrir pelo IP da rede (`http://192.168...`) faz o login falhar. |
| Se o admin muda o preço de um produto que já está na sacola de alguém, a sacola continua com o preço antigo. | Sacola | A sacola guarda uma cópia do produto no momento em que ele foi adicionado. |
| Produtos cadastrados na fase 5 (antes do banco) não aparecem mais. | Admin / vitrine | Eles estavam no `localStorage`. Na fase 7 os produtos passaram para o IndexedDB, que começa com os 8 produtos iniciais. |

## Como registrar um erro novo

Copie a linha abaixo para a tabela de cima e preencha:

```
| 4 | O que aconteceu | Tela → função (nº da tarefa). Requisito: ... | Por que aconteceu | O que foi mudado e em qual arquivo | hash do commit |
```
