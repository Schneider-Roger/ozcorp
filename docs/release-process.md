# Processo de integração e release

## Integração
1. Criar branch a partir da versão atual da main, com tarefa e escopo definidos.
2. Executar npm ci, npm run typecheck, npm test, npm run build e npm audit --audit-level=low.
3. Abrir PR com evidências e revisão independente. O CI Code quality / Validate deve passar antes de integrar.
4. Pedir aceite ao proprietário; não realizar merge automático ou deploy.
5. Após integração autorizada, verificar main e CI.

## Versionamento
Usar SemVer (MAJOR.MINOR.PATCH), considerando o estado 0.x atual: major para incompatibilidades, minor para incrementos funcionais e patch para correções compatíveis. Antes da versão 1.0.0, documentar explicitamente mudanças incompatíveis. Atualizar package.json e package-lock.json juntos, registrar mudanças no CHANGELOG.md e criar tag vX.Y.Z somente após a versão ser aprovada e validada.
 
## Publicação e recuperação
Uma release no GitHub não equivale a deploy. Somente publicar no ambiente aprovado mediante autorização própria, com evidências e versão identificada. Reverter alterações por commit de reversão, sem reescrever o histórico da main.

## Proteção recomendada da main
Configurar no GitHub: exigir PR, exigir check Validate quando disponível na main, bloquear exclusão e force push, e definir revisão obrigatória de acordo com a disponibilidade de colaboradores distintos do autor. Não habilitar restrições que bloqueiem o único mantenedor sem um procedimento de recuperação acordado. A configuração administrativa depende de autorização e não é ativada por este documento.

## Dependências
Dependabot propõe PRs semanais para npm e GitHub Actions. Revisar mudanças, licenças, vulnerabilidades e compatibilidade; não habilitar merge automático. A configuração só entra em vigor na branch padrão após integração. O CI falha quando npm audit encontra advisories de baixa gravidade ou superiores.
