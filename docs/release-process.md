# Processo de integração e release

## Integração
1. Trabalhar em cópia local da versão atual da main, com tarefa e escopo definidos.
2. Executar npm ci, npm run typecheck, npm test, npm run build e npm audit --audit-level=low.
3. Obter revisão independente aplicável e autorização expressa do proprietário para registrar a alteração na main.
4. Gravar somente o incremento autorizado por commit comum, sem force push. Não criar branches, PRs, merges ou deploy sem autorização específica.
5. Verificar main e CI após o commit. Se houver falha, comunicar e corrigir ou reverter com autorização.

## Versionamento
Usar SemVer (MAJOR.MINOR.PATCH); antes de 1.0.0, documentar mudanças incompatíveis. Atualizar package.json e package-lock.json juntos quando pertinente, registrar mudanças no CHANGELOG.md e criar tag vX.Y.Z somente após aprovação e validação.

## Publicação e recuperação
Uma release no GitHub não equivale a deploy. Publicar somente mediante autorização própria, com evidências e versão identificada. Reverter por commit, sem reescrever o histórico da main.

## Proteção recomendada da main
Bloquear exclusão e force push. Não exigir PR se isso contrariar o fluxo direto autorizado pelo proprietário. Definir controles administrativos e recuperação somente por decisão específica; nenhuma proteção é ativada por este documento.

## Dependências
Atualizações de versão do Dependabot estão desativadas no repositório para evitar a geração de branches e PRs. Revisar dependências e vulnerabilidades manualmente e pelo CI, sem atualização automática. O CI falha quando npm audit encontra avisos de baixa gravidade ou superiores. Alertas de segurança podem permanecer ativos; a criação de PRs de segurança depende também das configurações administrativas do GitHub e deve permanecer desativada salvo autorização específica.
