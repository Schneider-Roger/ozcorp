# Contribuindo com a OzCorp Digital

## Ambiente
- Use Node.js 24 e npm; execute os comandos na raiz do repositório.
- Instale as versões do lockfile com `npm ci`.
- Inicie o desenvolvimento com `npm run dev`.

## Organização e mudanças
- Código do site em `web/src/`: componentes compartilhados em `components/layout/`, componentes comerciais em `components/services/`, catálogo público em `data/`, regras de orçamento em `features/quote/` e CSS em `styles/` (fontes, regras gerais e responsividade, nesta ordem).
- Entradas HTML em `web/`; alterações de rotas exigem atualizar o Vite e os testes.
- Recursos públicos em `web/public/`; não coloque segredos ou dados internos nessa pasta.
- Testes em `tests/`; decisões arquiteturais e contratos em `docs/`.
- Trabalhe diretamente na `main` somente com autorização expressa do proprietário. Faça commits pequenos e com escopo claro. Não crie branches, PRs ou automações que os criem sem autorização específica.
- Preserve contratos, preços aprovados, URLs e identidade visual fora do escopo da tarefa.
- Nunca versione `node_modules/`, `dist/`, arquivos .env ou credenciais.

## Verificação antes de gravar alterações na main
```sh
npm ci
npm test
npm run typecheck
npm run build
```

Registre objetivo, alterações, evidências, regressões, limitações e recuperação no commit ou documentação pertinente. Exija revisão independente aplicável e aprovação do proprietário antes de gravar alterações na main. Publicação exige autorização própria. A proteção administrativa deve ser compatível com o fluxo direto autorizado.
