# Arquitetura da OzCorp Digital

## Decisão OZ-REF-001 — Organização do frontend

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
