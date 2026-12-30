# Arquitetura da OzCorp Digital

## Decisão OZ-REF-001 — Organização do frontend (registro histórico)

Base: main 0fb330117dabe2966abd2e0d0eb47c44fd0c34af. Aplicação institucional estática React + TypeScript + Vite MPA. A organização em `web/` agrupa entradas, código e recursos sem multiplicar aplicações ou introduzir monorepo, framework ou backend.

```text
.
├── web/
│   ├── index.html
│   ├── contato/
│   ├── servicos/
│   ├── sobre/
│   ├── projetos/                 # Rotas existentes, fora do menu
│   ├── public/                   # Recursos estáticos
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── data/
│       ├── lib/
│       ├── pages/
│       ├── App.tsx
│       ├── main.tsx
│       ├── fonts.css
│       └── styles.css
├── tests/
├── docs/
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

O Vite usa `web/` como raiz, `web/public/` como pasta pública padrão, a raiz do repositório para arquivos de ambiente e `dist/` como saída. A base relativa preserva URLs de diretório e hospedagem em subdiretório. O build limpa somente o diretório de saída dedicado. O código e os ativos permanecem inalterados no nível de conteúdo.

A navegação é definida em `web/src/lib/routes.ts`, e a referência comercial em `web/src/data/pricing.ts`. O formulário prepara uma solicitação local, sem backend nem persistência. O projeto não contém custos internos, credenciais ou contatos inventados.

## Limites
Não altera rotas existentes, layout, textos, preços, lógica, indexação ou integração de contato. O portfólio permanece fora do menu, mas suas entradas continuam existindo na base atual; sua remoção funcional pertence a uma tarefa separada. A configuração de CI do PR #2 permanece independente. Rollback: antes do merge, abandonar o PR; após merge autorizado, reverter o commit pelo procedimento normal, sem reescrever histórico.

## Decisão OZ-REF-002 — Separação de responsabilidades e remoção de rotas obsoletas

Base: main 178b874089cfe94ef0096a3ae6e437b9413c325f. Preserva React, TypeScript, Vite MPA, layout aprovado e configuração de build/CI. O catálogo comercial mantém os dez preços públicos; o orçamento aceita apenas as sete ofertas não mensais. A página de Serviços preserva detalhes e preços dos planos de manutenção e suporte; seus links de contato não carregam pré-seleção. Os serviços de desenvolvimento de portfólio para clientes continuam no catálogo, mas o portfólio próprio da OzCorp e seus dois modelos foram retirados das entradas HTML e do registro de rotas.

Estrutura vigente (arquivos principais):

```text
.
├── web/
│   ├── index.html
│   ├── contato/index.html
│   ├── servicos/index.html
│   ├── sobre/index.html
│   ├── public/                   # Marca, favicon, imagens e licenças estáticas
│   └── src/
│       ├── assets/fonts/
│       ├── components/
│       │   ├── layout/Layout.tsx
│       │   └── services/PriceOptions.tsx
│       ├── data/pricing.ts       # Catálogo comercial, pacotes e estimativas
│       ├── features/quote/
│       │   └── quote.ts          # Elegibilidade, pré-seleção e validação local
│       ├── lib/routes.ts
│       ├── pages/                # Home, Services, About, Contact
│       ├── styles/
│       │   ├── fonts.css
│       │   ├── global.css
│       │   └── responsive.css
│       ├── App.tsx
│       └── main.tsx
├── tests/
│   ├── fixtures/approved-offers.ts
│   ├── pricing.test.ts
│   ├── quote.test.ts
│   └── routes.test.ts
├── docs/
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

Os estilos são importados na ordem fontes → regras gerais → responsividade, preservando a cascata das quatro páginas. Os testes mantêm o catálogo integral e verificam separadamente seleção e submissão de orçamento. Não há backend, persistência, envio de dados nem mudança em dependências.

A remoção do portfólio implica a ausência de suas antigas entradas no build; a resposta para caminhos removidos depende da hospedagem (404 ou fallback), sem configuração de deploy nesta etapa. Recuperação via reversão de commit normal na main, sem reescrever histórico. Esta decisão atualiza a organização anterior OZ-REF-001, preservada acima como registro histórico.

## Organização atual do frontend

A aplicação continua sendo um MPA Vite com quatro entradas HTML e URLs relativas. O código de inicialização fica em `web/src/app/`; as páginas em `pages/`; componentes de layout e compartilhados em `components/`; catálogo e conteúdo em `data/`; orçamento, serviços e movimento em `features/`; e rotas em `utils/routes.ts`. Os estilos em `styles/` são importados na ordem declarada por `app/main.tsx`, preservando a cascata. Recursos públicos e fontes locais mantêm seus caminhos. Os registros anteriores descrevem decisões históricas e seus caminhos correspondem à época de cada decisão.
