# OZ-UI-001 — Implementação do design aprovado

## Implementation Contract — 28/12/2026
- Projeto: OzCorp Digital. Prioridade PRIO-2. Baseline main: 27c50ca2d3a7dd3c029b8ebf541165aa0722030d.
- Referência aprovada: OZ-UX-003 v0.3; arquivo OzCorp_Prototipo.html. Proprietário autorizou implementação após aprovar design.
- Objetivo: site institucional para PMEs brasileiras, posicionamento consultivo, geração de oportunidades.
- Escopo: cinco páginas independentes, dois modelos de página de case rotulados sem cases fictícios, layout e logos originais, fontes locais, formulário de orçamento sem transmissão/persistência antes de confirmação dos canais, estimativa preliminar site R$ 1.200–2.000, demais sob consulta, empresa opcional, sem prazo.
- Preservações: React, TypeScript, Vite, marca fornecida, textos e design aprovados, histórico Git e main; não inventar clientes, destinatários ou resultados.
- Exclusões: backend, coleta ou armazenamento de dados pessoais, domínio, deploy, pagamento, integração de serviços, mudança de custos/preços aprovados e merge na main.
- Arquitetura: Vite MPA, componentes React e entradas HTML próprias; navegação e recursos portáveis para subdiretório. Sem banco de dados. Estilos e fontes locais; nenhuma requisição externa necessária para visualização.
- Segurança baseline: email ainda não confirmado e fonte remota (corrigir); dependências sem lockfile (gerar se possível); rotas fragmentadas (corrigir).
- Critérios: build/TS; 5 URLs e 2 modelos; ativos reais; formulário não transmite; links relativos corretos; testes de estimativa, conteúdo, validação e navegação; ausência de cases falsos; revisão de código, segurança e QA independentes.
- Recuperação: versão separada, base preservada e retorno à main sem merge. Nenhuma publicação.
- Participação: GT coordena, DEV implementa; CS/AC e QA independentes revisam; UX baseado no protótipo aprovado, fidelidade requer revisão visual. DBA não aplicável (sem persistência).
- Release bloqueado até validações obrigatórias, confirmação dos canais comerciais e autorização específica. Resultado visual e navegadores reais não presumidos.

## Evidências de desenvolvimento
- TypeScript e build Vite: PASS (7 entradas HTML e recursos locais).
- Testes do desenvolvedor: 7/7 PASS; reexecução independente: 7/7 PASS.
- QA independente Chromium 158 / Playwright 1.62.1: 31/31 cenários PASS, 21 renderizações (1440, 390 e 320 px), 7 HTMLs e 12 URLs de recursos em subdiretório; navegação, formulário, menu, foco, preços, carregamento e ausência de transmissão verificados.
- Auditoria de código/segurança delimitada: sem sink XSS evidente, sem armazenamento ou envio pelo site, logos originais byte a byte. npm audit exit 0, zero advisories conhecidos no lockfile auditado; não implica ausência de vulnerabilidades desconhecidas.
- Licenças Inter/Manrope: presentes em src/assets/fonts, public/licenses e dist/licenses, idênticas byte a byte em revalidação independente.
- Pendências: auditoria WCAG completa, homologação em demais browsers/dispositivos, confirmação de canais e preços definitivos, configuração e validação de produção.
- Estado: implementação DEV validada nos critérios acima; não liberada para produção; sem deploy nem merge.

# OZ-UI-002 — Evolução visual e tabela comercial

- Autorização expressa do proprietário: atualizar valores definidos na conversa anterior e fazer design mais moderno, com referência ampla à estética premium de tecnologia e produtos.
- Baseline: commit 196301f66c7806d176ff8f10a268659d58d63492 no PR #1.
- Fonte comercial: planilha interna OzCorp_Precificacao.xlsx, aba Financeiro, coluna preço proposto, confirmada pelo proprietário. Somente preços públicos e rótulos das ofertas são utilizados; não publicar custos, margens ou demais informações internas.
- Escopo: nove ofertas na tabela e seletor, preços iniciais dos projetos, consultoria por 2h e suporte mensal; visual mais fluido, imagem ilustrativa original, paleta e logos preservadas, responsividade das sete entradas, mesmos fluxos e links.
- Exclusões: cópia exata de sites de terceiros, publicação, merge, backend, transmissão de dados, alteração de contatos ou dependências.
- Riscos: divergência de preço entre telas, confundimento de mensalidade com valor único, contraste/overflow, exposição de dados; fonte única de preços, validações locais e testes independentes.
- Aceite: nove valores consistentes nos serviços e formulário, preparação/cópia sem envio, preservação dos cinco destinos e dois modelos, renderização responsiva e navegação no Chromium, build/TS e testes.
- Imagem de campanha: criação original por IA com dispositivo genérico e interface ilustrativa, não representa cliente, case real ou produto de marca específica; WebP local em public/brand/ozcorp-hero.webp. Logos fornecidas pelo proprietário permanecem intactas.
- Recuperação: novo commit no mesmo PR de desenvolvimento; main preservada, reversão pelo histórico. Sem publicação.

## Evidências UI-002
- TypeScript / Vite build: PASS (7 HTMLs); testes unitários: 8/8 PASS.
- QA independente: 41/41 cenários PASS, 21 renderizações Chromium (1440, 390 e 320 px), inspeção visual sem falhas críticas/altas observadas; 7 HTMLs e 12 recursos em subdiretório, navegação/teclado, nove ofertas e unidades, preparo/cópia, privacidade e logos originais byte a byte.
- Auditoria independente de código e segurança: PASS delimitado a DEV; nenhum novo risco impeditivo identificado; lockfile e dependências inalterados, foto WebP local de 56.450 bytes, sem envio de dados ou novas requisições externas.
- Pendências: aceite visual do proprietário, testes completos de acessibilidade e outros navegadores/dispositivos físicos, confirmação dos canais de atendimento, validação da hospedagem e autorização de publicação. Sem liberação para produção.

# OZ-REF-001 — Organização do repositório
- Base: main 0fb330117dabe2966abd2e0d0eb47c44fd0c34af. Pedido do proprietário: estrutura profissional de arquivos e pastas.
- Escopo: concentrar entradas HTML, código e recursos do site em web/; ajustar Vite, TypeScript, referências dos testes e documentação; adicionar convenções de contribuição e editor, versão de Node.
- Preservar código, assets, conteúdo, sete entradas existentes, navegação, preços, dependências e lockfile. Não alterar PR #2 (CI), configurações administrativas, main ou produção. Não remover funcionalidades nesta tarefa.
- Aceite: mesmos testes, build e artefatos de saída equivalentes, assets preservados byte a byte; revisão independente em desenvolvimento; PR separado sem merge.
- Evidências DEV: instalação npm ci com lock original; npm test 11/11 PASS (runner Node com import tsx para evitar IPC restrito, mesmas asserções); typecheck e build PASS. Comparação independente: 34/34 arquivos movidos com conteúdo idêntico, 20/20 arquivos dist com mesmos nomes e SHA-256. QA HTTP local: 7/7 entradas em dev e 7/7 em preview, scripts e ativos 200. npm audit: zero avisos conhecidos na consulta realizada. Sem prova de ausência de vulnerabilidades desconhecidas.
- Limitações: não houve homologação em navegadores/dispositivos físicos, CI remoto ou produção. PR #2 de CI usa Node 22; ambiente testado e .nvmrc usam Node 24. Alinhar a versão ao revisar aquela tarefa, sem modificar o PR #2 nesta refatoração.

# OZ-REF-002 — Estrutura por responsabilidade e remoção de rotas obsoletas

- Base: main 178b874089cfe94ef0096a3ae6e437b9413c325f. Escopo autorizado: refatoração da estrutura e conclusão da retirada do portfólio próprio e de manutenção do orçamento. Mantidos os dez preços públicos, os três planos e inclusões em Serviços, os demais fluxos, logos, fontes e dependências. Quatro entradas MPA; catálogo, orçamento, estilos, layout, componentes de serviços e testes separados. Ver decisão vigente em architecture.md.
- Recuperação: commit normal de reversão na main, sem reescrita de histórico. Não criar branch, PR, tag ou deploy.
- Validação local: Node 24.24.0 / npm 11.21.3; npm ci em cópia limpa, typecheck, npm test (12/12) e build (4 HTMLs) aprovados. Auditoria independente de código: PASS; segurança: PASS delimitado, 60/60 asserções independentes, npm audit zero avisos conhecidos, 148 dependências reportadas, lockfile e 13 arquivos de assets/public preservados byte a byte. QA independente Chromium 158/Playwright: 41/41 cenários, 12 renderizações (1440/390/320 px) e 6 comparações full-page Home/Sobre idênticas ao baseline; navegação, 7 opções de orçamento, 3 mensalidades preservadas em Serviços e excluídas de pré-seleção, geração local sem requisição, ausência de portfólio no build, 404 no servidor estático de teste.
- Limitações: não houve auditoria WCAG integral, Safari/Firefox, dispositivos físicos, pentest ou validação de hospedagem/produção. E-mail e WhatsApp não configurados; formulário prepara dados apenas localmente. Dependências sem avisos conhecidos não implicam ausência de vulnerabilidades desconhecidas. Skills especialistas acessíveis declaram 1.0.0; aplicadas cumulativamente as regras do Gerente Técnico 1.0.1 e AGENTS.md. Não se presume homologação de produção nem aceite final.
