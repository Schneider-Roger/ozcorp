# Contribuindo com a OzCorp Digital

## Ambiente
- Use Node.js 24 e npm; execute os comandos na raiz do repositório.
- Instale as versões do lockfile com `npm ci`.
- Inicie o desenvolvimento com `npm run dev`.

## Organização e mudanças
- Código do site em `web/src/`; mantenha componentes e lógica de domínio separados.
- Entradas HTML em `web/`; alterações de rotas exigem atualizar o Vite e os testes.
- Recursos públicos em `web/public/`; não coloque segredos ou dados internos nessa pasta.
- Testes em `tests/`; decisões arquiteturais e contratos em `docs/`.
- Faça branches por tarefa e commits pequenos, com escopo claro. Não integre diretamente na main.
- Preserve contratos, preços aprovados, URLs e identidade visual fora do escopo da tarefa.
- Nunca versione `node_modules/`, `dist/`, arquivos .env ou credenciais.

## Verificação antes de abrir PR
```sh
npm ci
npm test
npm run typecheck
npm run build
```

Descreva objetivo, alterações, evidências, regressões, limitações e recuperação no PR. Exija revisão independente e aprovação do proprietário antes de integrar ou publicar. A configuração administrativa de proteção da main é uma ação separada.
