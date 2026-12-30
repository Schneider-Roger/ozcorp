# OzCorp Digital — site institucional

Frontend do redesign OZ-UX-003 v0.3 / UI-001 com evolução UI-002, em React + TypeScript + Vite. O projeto oferece páginas independentes com entradas HTML próprias, sem exigir regras de fallback de SPA.

## Estrutura

```text
web/
??? index.html, servicos/, sobre/, contato/  # Entradas HTML independentes
??? public/                         # Marca, imagens, favicon e licen?as p?blicas
??? src/
    ??? app/                        # Inicializa??o e composi??o da aplica??o
    ??? assets/fonts/               # Fontes locais e suas licen?as
    ??? components/
    ?   ??? layout/                 # Estrutura e fundo compartilhados
    ?   ??? shared/                 # Chamada final e etapas do processo
    ??? data/                       # Cat?logo comercial e solu??es da Home
    ??? features/
    ?   ??? motion/                 # Movimento global
    ?   ??? quote/                  # Formul?rio e regras do or?amento
    ?   ??? services/               # Op??es de pre?os
    ??? pages/                      # P?ginas e imagem da Home
    ??? styles/                     # Fontes, tokens, layout, responsividade e movimento
    ??? utils/                      # Rotas e caminhos relativos
tests/                              # Testes e dados de refer?ncia
docs/                               # Arquitetura e contratos
```

As configura??es e o lockfile ficam na raiz; o build ? gerado em `dist/`. As folhas de estilo s?o carregadas na ordem declarada em `web/src/app/main.tsx`, preservando a cascata.

Consulte [a arquitetura](docs/architecture.md) e [o guia de contribui??o](CONTRIBUTING.md).

## Executar localmente

Use Node.js 24 (versão testada 24.24.0) e npm.

```bash
npm ci
npm run dev
```

Execute os comandos na raiz do repositório, não dentro de `web/`. Abra o endereço informado no terminal pelo Vite. Não abra diretamente os arquivos HTML-fonte (o navegador não compila TSX).

## Validar e gerar build

```bash
npm test
npm run typecheck
npm run build
npm run preview
```

O build de produção está em `dist/`. A configuração Vite usa base relativa, permitindo hospedagem estática na raiz ou em um subdiretório. Sirva o diretório por HTTP, não por `file://`. Não foi realizado deploy. Início, Serviços, Sobre e Contato estão preparados para indexação. O portfólio e seus dois modelos não fazem mais parte das entradas do build. As páginas públicas usam títulos e descrições próprios e metadados Open Graph/Twitter. Como o domínio de produção ainda não foi informado, canonical URLs, sitemap com URLs absolutas, robots.txt com sitemap e cadastro no Google Search Console ainda precisam ser configurados antes ou após a publicação.

## Páginas e URLs

Os caminhos de origem abaixo ficam dentro de `web/`. Cada diretório de página usa `index.html` como entrada estática, padrão que permite ao servidor servir URLs limpas sem expor o nome do arquivo. O site mantém entradas MPA independentes no Vite:

- `/` — Início (`index.html`).
- `/servicos/` — seis serviços detalhados (`servicos/index.html`).
- `/sobre/` — Sobre nós (`sobre/index.html`).
- `/contato/` — formulário de preparação local de orçamento (`contato/index.html`).

As URLs antigas do portfólio não são mais geradas; a resposta 404 ou o comportamento de fallback depende da configuração do servidor de hospedagem. Não foi criado redirecionamento nem alterada a configuração de produção.

## Contato e privacidade

O formulário exige nome, e-mail, serviço e descrição do projeto; empresa é opcional. A tabela comercial oferece dez opções com preços de referência: Landing page (a partir de R$ 990,00), Site Essential (a partir de R$ 1.990,00), Site Professional (a partir de R$ 2.890,00), Sistema web inicial (a partir de R$ 7.900,00), Automação simples (a partir de R$ 1.690,00), Integração via API (a partir de R$ 2.690,00), Consultoria (R$ 320,00 por 2h), OzCorp Essential (R$ 129,00/mês), OzCorp Professional (R$ 249,00/mês) e OzCorp Business (R$ 449,00/mês). Somente os sete serviços de projeto e consultoria aparecem no seletor do orçamento; os três planos mensais continuam na página Serviços, não podem ser pré-selecionados por URL nem incluídos no orçamento local. Os cartões de sites e suporte podem ser expandidos para consultar recursos e detalhes públicos de cada pacote, como prazo, horas previstas e hospedagem. Margens e lucro empresarial não são exibidos. Os valores de projetos personalizados são iniciais; escopo e condições finais são confirmados na proposta. O orçamento local inclui o pacote escolhido e seu preço de referência. Não existe envio automático nem backend. Os dados são mantidos somente em memória do formulário, sem armazenamento persistente; o botão de copiar usa a área de transferência local mediante ação explícita do usuário. Caso essa função não esteja disponível, o texto pode ser copiado manualmente. E-mail comercial e WhatsApp não configurados: não há endereços ou telefones inventados, links externos, analytics ou transmissão de informações do visitante. Confirme os canais antes de implementar o envio.

## Identidade visual

Logos originais WebP fornecidas pelo proprietário, preservadas sem redesenho, em `web/public/brand/`. SVGs preexistentes preservados no repositório, mas não usados na interface. As fontes Manrope e Inter são locais, subconjuntos WOFF dos arquivos de origem, com licenças SIL OFL incluídas em `web/src/assets/fonts/`. Nenhuma fonte externa é requisitada. O visual da Home usa imagem original gerada para a OzCorp, ilustrativa de uma interface de software e não de um projeto real, otimizada em WebP e servida localmente. O layout segue os tokens aprovados (preto, branco, cinza, azul #2457FF) e os estados de interação do protótipo.

## Testes e limites

`npm test` executa testes Node em arquivos separados por responsabilidade: rotas e HTML, catálogo comercial e orçamento (incluindo exclusão de manutenção e suporte). `npm run build` executa a verificação TypeScript e o build multi-página. O aceite técnico requer ainda validação independente de segurança, código, QA, UX, navegador e acessibilidade. O projeto não inclui banco de dados, autenticação, pagamentos, formulários remotos ou configuração de hospedagem. Não se presume aprovação de produção.
