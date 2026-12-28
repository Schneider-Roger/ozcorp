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
