# Referências técnicas consultadas (17/12/2026)

Projetos estudados para o desenho conceitual. **Nenhum código de terceiros foi incorporado.** A funcionalidade nova usa a API pública `chrome.declarativeNetRequest` com regras locais próprias. Antes de integrar código de terceiros em futuras versões, verificar licenças e atribuições.

1. [uBlock Origin Lite](https://github.com/uBlockOrigin/uBOL-home): bloqueador eficiente baseado em Manifest V3, regras declarativas.
2. [Privacy Badger (EFF)](https://github.com/EFForg/privacybadger): bloqueio de rastreamento de terceiros.
3. [Firefox Multi-Account Containers](https://github.com/mozilla/multi-account-containers): separação de sessões por contêiner, capacidade **não disponível do mesmo modo** em uma extensão Chrome comum.
4. [Documentação da API declarativeNetRequest](https://developer.chrome.com/docs/extensions/reference/api/declarativeNetRequest): contrato para regras estáticas e ativação por `updateEnabledRulesets`.

A pesquisa não autoriza alegar anonimato ou proteção contra monitoramento de redes ou dispositivos gerenciados.


### Pesquisa em 17/12/2026
- uBlock Origin: https://github.com/gorhill/uBlock — regras de privacidade e bloqueio eficiente.
- AdGuard Filters: https://github.com/AdguardTeam/AdguardFilters — listas por tipo; NÃO importamos automaticamente o código nem a lista licenciada.
- ClearURLs: https://github.com/ClearURLs/Addon — ideia futura: remover parâmetros conhecidos de URLs **manualmente**, com segurança.
- API oficial: https://developer.chrome.com/docs/extensions/reference/api/declarativeNetRequest — conjunto estático + regras dinâmicas de permissão.
Nenhum código externo copiado. O bloqueio ampliado usa regras locais originais e conservadoras.


### v6.6.0: Diretrizes técnicas
- API oficial Chrome DNR: https://developer.chrome.com/docs/extensions/reference/api/declarativeNetRequest
- uBlock Origin (qualidade e teste de filtros): https://github.com/gorhill/uBlock/wiki/Dashboard:-Filter-lists
- AdGuard Filters: https://github.com/AdguardTeam/AdguardFilters
- Ferramentas listadas apenas como referências de boas práticas. Nenhuma lista alheia foi incluída integralmente.
