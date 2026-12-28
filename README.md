# OzCorp Digital — site institucional

Frontend do redesign OZ-UX-003 v0.3 / UI-001 com evolução UI-002, em React + TypeScript + Vite. O projeto oferece páginas independentes com entradas HTML próprias, sem exigir regras de fallback de SPA.

## Executar localmente

Use Node.js 24 (versão testada 24.24.0) e npm.

```bash
npm ci
npm run dev
```

Abra o endereço informado no terminal pelo Vite. Não abra diretamente os arquivos HTML-fonte (o navegador não compila TSX).

## Validar e gerar build

```bash
npm test
npm run typecheck
npm run build
npm run preview
```

O build de produção está em `dist/`. A configuração Vite usa base relativa, permitindo hospedagem estática na raiz ou em um subdiretório. Sirva o diretório por HTTP, não por `file://`. Não foi realizado deploy. Todas as entradas usam `noindex,nofollow` por se tratar de desenvolvimento aguardando homologação e autorização para lançamento; revise a indexação antes da publicação.

## Páginas

- `index.html` — Início.
- `servicos/index.html` — seis serviços detalhados.
- `sobre/index.html` — Sobre nós.
- `projetos/index.html` — portfólio sem cases fictícios.
- `projetos/modelo-site/index.html` e `projetos/modelo-sistema/index.html` — modelos de futuras páginas individuais (explicitamente modelos, não projetos existentes).
- `contato/index.html` — formulário de preparação local de orçamento.

## Contato e privacidade

O formulário exige nome, e-mail, serviço e descrição do projeto; empresa é opcional. A tabela comercial aprovada no UI-002 oferece nove opções com preços de referência: Landing page (a partir de R$ 990,00), Site essencial (a partir de R$ 1.990,00), Site profissional (a partir de R$ 2.890,00), Sistema web inicial (a partir de R$ 7.900,00), Automação simples (a partir de R$ 1.690,00), Integração via API (a partir de R$ 2.690,00), Consultoria (R$ 320,00 por 2h), Suporte mensal básico (R$ 199,00/mês) e Suporte mensal plus (R$ 449,00/mês). Os valores de projetos personalizados são iniciais; escopo e condições finais são confirmados na proposta. O orçamento local inclui o pacote escolhido e seu preço de referência. Não existe envio automático nem backend. Os dados são mantidos somente em memória do formulário, sem armazenamento persistente; o botão de copiar usa a área de transferência local mediante ação explícita do usuário. Caso essa função não esteja disponível, o texto pode ser copiado manualmente. E-mail comercial e WhatsApp não configurados: não há endereços ou telefones inventados, links externos, analytics ou transmissão de informações do visitante. Confirme os canais antes de implementar o envio.

## Identidade visual

Logos originais WebP fornecidas pelo proprietário, preservadas sem redesenho, em `public/brand/`. SVGs preexistentes preservados no repositório, mas não usados na interface. As fontes Manrope e Inter são locais, subconjuntos WOFF dos arquivos de origem, com licenças SIL OFL incluídas em `src/assets/fonts/`. Nenhuma fonte externa é requisitada. O visual da Home usa imagem original gerada para a OzCorp, ilustrativa de uma interface de software e não de um projeto real, otimizada em WebP e servida localmente. O layout segue os tokens aprovados (preto, branco, cinza, azul #2457FF) e os estados de interação do protótipo.

## Testes e limites

`npm test` executa testes Node das rotas relativas, pré-seleção, estimativa e preparação do orçamento. `npm run build` executa a verificação TypeScript e o build multi-página. O aceite técnico requer ainda validação independente de segurança, código, QA, UX, navegador e acessibilidade. O projeto não inclui banco de dados, autenticação, pagamentos, formulários remotos ou configuração de hospedagem. Não se presume aprovação de produção.
