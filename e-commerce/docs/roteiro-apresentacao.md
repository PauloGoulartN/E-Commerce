# Roteiro da apresentação — FORJA

**Antes de começar**
- Rode `npm run build` e `npm run preview`, ou abra o site publicado.
- Deixe abertos: o site, o VS Code com o projeto e o terminal.
- Deixe a sacola vazia e não esteja logado.

| # | O que mostrar | O que falar | Critério da SA |
|---|---|---|---|
| 1 | **Apresentação rápida** | "A FORJA é uma loja de roupas de treino feita em React. Os dados ficam no IndexedDB e o site pode ser instalado como app." | — |
| 2 | **Login** — tentar `/admin` sem login; errar a senha; entrar como cliente com um e-mail novo. | A rota do admin é protegida. As senhas ficam no banco como hash. O primeiro login cria a conta. | CT6 (validação e mensagens de erro) |
| 3 | **Vitrine** — trocar as abas, buscar "regata", buscar "xyz". | Os produtos vêm do banco pelo hook `useProdutos`. O filtro e a busca funcionam juntos. | CT4, CT6 |
| 4 | **Sacola** — adicionar dois tamanhos, ver o contador, abrir a sacola, usar + e −, passar de R$ 299. | A sacola é um estado global (Context) e fica salva ao recarregar. Mostrar o frete ficando grátis. | CT6 |
| 5 | **Finalizar compra** — escolher PIX e finalizar. | Cada forma de pagamento é uma classe com o mesmo método `processar()` (polimorfismo). O pedido é gravado no banco. | CT6 |
| 6 | **Admin** — entrar com `admin@forja.com` / `admin123`; cadastrar um produto (mostrar primeiro um erro de validação); editar o preço; remover. | É o CRUD completo. A validação impede dados errados. Mostrar o produto novo na vitrine. | CT5 |
| 7 | **Dados no banco** — F12 → Application → IndexedDB → forja: abrir `produtos`, `pedidos` e `pedido_itens`. | O pedido da etapa 5 está gravado, e os itens apontam para o pedido e para o produto. Mostrar o DER em `docs/modelagem.md`. | CT5 |
| 8 | **Código** — abrir `services/db.js` e `utils/carrinho.js`. | Organização em pastas, comentários JSDoc, e o banco isolado num arquivo só. | CT4, CT7 |
| 9 | **Testes** — rodar `npm test` no terminal do VS Code; quebrar o frete de propósito e mostrar o teste falhando; desfazer. | Os testes unitários conferem o carrinho e a validação. Mostrar `docs/erros.md` com os erros encontrados e corrigidos. | CT9, CT10 |
| 10 | **Versionamento** — mostrar o histórico de commits no VS Code ou no GitHub. | Um commit por fase, no padrão Conventional Commits. | CT8 |
| 11 | **App instalado** — clicar no ícone de instalar do Chrome e abrir o app. | É um PWA, com manifest e service worker. | Entrega (PWA) |

**Perguntas que podem aparecer**
- *Por que IndexedDB e não MySQL?* O IndexedDB é o banco que já vem nos navegadores, então o projeto não precisa de servidor. As tabelas e as relações estão no DER (`docs/modelagem.md`).
- *Onde fica a senha?* Na tabela `usuarios`, como hash SHA-256, nunca em texto puro.
- *O que é um hook?* Uma função do React que guarda estado ou efeitos e pode ser reaproveitada, como o `useProdutos`, usado na vitrine e no admin.
