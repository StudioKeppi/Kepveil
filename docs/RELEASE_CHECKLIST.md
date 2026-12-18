# Checklist do primeiro lançamento · v6.6.0

Data: 17/12/2026. **Publicação autorizada. Repositório StudioKeppi/Kepveil criado em 17/12/2026; envio do código em andamento.**

## Testes

- [x] Usuário informou que WhatsApp Web, Gmail, YouTube e formulários continuam funcionando.
- [x] Usuário informou que a v6.6.0 funciona corretamente no Chrome.
- [x] Comparação anterior de HAR OFF/ON registrou bloqueios compatíveis com filtro do Chrome; não prova cobertura universal.
- [x] Suite Node com Chrome simulado executada e aprovada.
- [x] Nenhum arquivo `.har` privado incluído no pacote para GitHub.
- [x] Código vigente mantém cookies e registros anteriores ao dia preservados segundo inspeção e testes simulados.
- [ ] Conferir impacto dos 8 filtros experimentais por período maior e em outros sites; opcionais e OFF por padrão.
- [ ] Testar transição da meia-noite e perfis com histórico antigo, se necessário.
- [ ] Revisar manualmente arquivo da política de privacidade com o responsável antes de eventual Chrome Web Store.

## GitHub

- [x] Estrutura pronta, sem dados pessoais nem históricos HAR.
- [x] Documentação, licença conservadora, `.gitignore`, testes e CI preparados.
- [x] Licença padrão conservadora: todos os direitos reservados, conforme planejamento aprovado.
- [x] Autorização explícita recebida em 17/12/2026 para repositório público e release.
- [x] Criar repositório público `StudioKeppi/Kepveil` com visibilidade aprovada pelo responsável.
- [ ] Publicar código, tag `v6.6.0` e ZIP com manifesto na raiz.
- [ ] Validar URL e GitHub Actions após publicação.

## Chrome Web Store (etapa separada)

- [ ] Validar conta de desenvolvedor, autenticação em 2 fatores, ficha pública e política de privacidade.
- [ ] Revisar justificativas das permissões `history`, `storage`, `browsingData`, `alarms`, `windows`, `declarativeNetRequest`.
- [ ] Submeter para revisão conforme políticas vigentes da loja.

Fontes oficiais: https://developer.chrome.com/docs/webstore/program-policies/policies ; https://developer.chrome.com/docs/webstore/cws-dashboard-privacy
