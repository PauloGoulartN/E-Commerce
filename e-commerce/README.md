# FORJA — E-commerce de roupas de treino

<a href="https://e-commerce-vert-eight.vercel.app/loja">
  <img src="public/forja-social-3d.jpg" width="144" height="144" alt="Abrir a loja FORJA" />
</a>

Loja virtual de roupas de treino feita em React, como Situação de Aprendizagem do curso Técnico em Desenvolvimento de Sistemas (SENAI-SC), na unidade curricular Programação de Aplicativos.

O cliente navega pela vitrine, filtra e busca produtos, monta a sacola e finaliza a compra. O administrador entra com login e faz o CRUD dos produtos. Os dados ficam num banco **IndexedDB**, dentro do próprio navegador, e o site pode ser instalado como aplicativo (**PWA**).

[Acessar a loja publicada](https://e-commerce-vert-eight.vercel.app/loja)

## Funcionalidades

- **Vitrine:** filtro por gênero (abas), busca pelo nome, adição rápida por tamanho e favoritos.
- **Sacola:** quantidade, remover, esvaziar, frete grátis acima de R$ 299 e finalizar compra com Pix, cartão de crédito, cartão de débito ou boleto. O pagamento é simulado e o pedido é gravado no banco.
- **Atendimento:** botão flutuante para falar com a loja pelo WhatsApp.
- **Login:** cliente e administrador, com a senha guardada como hash (SHA-256).
- **Painel admin** (rota protegida): cadastrar, listar, editar, remover e buscar produtos, com validação do formulário.
- **PWA:** dá para instalar o site como aplicativo.

## Tecnologias

| Tecnologia | Para quê |
|---|---|
| React 19 + Vite | Interface e servidor de desenvolvimento |
| React Router | Vitrine (`/` e `/loja`), login (`/login`), sacola (`/carrinho`) e painel (`/admin`) |
| Context API + hooks | Estado global da sacola e do login |
| IndexedDB | Banco de dados (produtos, usuários e pedidos) |
| localStorage | Guarda a sacola e quem está logado entre recarregamentos |
| Vitest | Testes unitários |
| vite-plugin-pwa | Manifest e service worker (instalação) |
| HTML + CSS | Layout e estilos (`src/index.css`) |

## Como rodar

Precisa do [Node.js](https://nodejs.org) instalado. Não existe servidor nem banco para instalar: o banco é criado sozinho no navegador na primeira vez que o site abre.

```bash
cd e-commerce
npm install       # instala as dependências (só na primeira vez)
npm run dev       # abre o site em modo de desenvolvimento
```

Abra o endereço que aparece no terminal (normalmente `http://localhost:5173`).

| Comando | O que faz |
|---|---|
| `npm run dev` | Roda o site para desenvolvimento |
| `npm test` | Roda os testes unitários |
| `npm run build` | Gera a versão final na pasta `dist/` |
| `npm run preview` | Abre a versão final (o PWA só funciona aqui e no site publicado) |
| `npm run lint` | Confere o padrão do código (ESLint) |

**Login do administrador:** `admin@forja.com` / `admin123`
Qualquer outro e-mail entra como cliente: o primeiro login já cria a conta.

**Ver o banco:** no Chrome, **F12 → Application → IndexedDB → forja**.

## Estrutura de pastas

```
e-commerce/
├── docs/                 documentação (modelagem, erros, testes, apresentação)
├── public/               imagens, ícones do app e favicon
└── src/
    ├── components/       partes da tela (Header, ProductCard, CartItem, ProductForm...)
    ├── pages/            telas (HomePage, CartPage, LoginPage, AdminPage)
    ├── context/          estado global: sacola (CarrinhoProvider) e login (AuthProvider)
    ├── hooks/            useProdutos, useToast, useOutOfView
    ├── services/         db.js: todo o acesso ao banco IndexedDB
    ├── utils/            funções puras (carrinho, validação, pagamentos, formato de moeda) e testes
    └── data/             produtos iniciais (seed do banco)
```

## Documentação

- [Documentação técnica](docs/documentacao-tecnica.md): requisitos e casos de uso
- [Modelagem do banco (DER)](docs/modelagem.md)
- [Registro de erros](docs/erros.md)
- [Relatório de testes](docs/relatorio-testes.md)
- [Roteiro da apresentação](docs/roteiro-apresentacao.md)

## Prints

![Página inicial](docs/img/home.png)

| Loja | Sacola | Painel admin |
|---|---|---|
| ![Loja](docs/img/loja.png) | ![Sacola](docs/img/sacola.png) | ![Admin](docs/img/admin.png) |
