# Próxima etapa: Chrome Web Store

A publicação via GitHub não disponibiliza a extensão automaticamente na Chrome Web Store.

## Pré-requisitos obrigatórios

- Cadastrar o Studio Keppi como desenvolvedor em https://chrome.google.com/webstore/devconsole (pode haver redirecionamento).
- Aceitar o contrato e pagar a **taxa única de registro** (valor exibido pelo Google).
- Ativar autenticação em duas etapas na conta Google de desenvolvedor.
- Submeter a primeira versão manualmente no dashboard da loja.

## Ficha preparada

**Nome:** KEPVEIL | Studio Keppi

**Descrição curta:** Limpeza local de histórico por um clique e proteção opcional contra rastreadores, sem apagar cookies.

**Descrição longa:**
KEPVEIL é uma extensão local para Chrome que alterna rapidamente entre limpeza automática do histórico de visitas recentes e navegação normal. A limpeza tem limite no dia atual. Além disso, oferece bloqueio opcional de rastreadores comerciais, com camadas adicionais, exceções por site, pausa temporária e diagnóstico local. O modo de sessão temporária pode abrir uma janela anônima separada após permissão explícita. O aplicativo não coleta nem envia dados para servidores. Cookies, senhas e logins existentes do navegador normal são preservados. A extensão não impede o monitoramento por redes corporativas, provedores ou administradores do computador.

**Categoria sugerida:** Produtividade. **Idioma:** Português (Brasil).

**URL do código:** https://github.com/StudioKeppi/Kepveil

**URL pública da política de privacidade após GitHub publicar:** https://github.com/StudioKeppi/Kepveil/blob/main/PRIVACY.md

## Verificações para antes da submissão

- Conferir as justificativas de `history`, `browsingData`, `storage`, `alarms`, `windows` e `declarativeNetRequest`.
- Revisar as declarações de coleta de dados, de Limited Use e de finalidade única no dashboard.
- Capturar ao menos **uma imagem real do menu** no Chrome, em 1280x800 ou 640x400, sem URLs pessoais; não substituir por arte fictícia que pareça screenshot.
- Preparar a imagem promocional 440x280 px conforme as regras atuais da loja.
- Enviar o ZIP `RELEASE_CHROME` e aguardar análise/aprovação do Google.

A Chrome Web Store pode reprovar descrições imprecisas ou exigir ajustes. O recurso anti-rastreio não significa invisibilidade na rede.

Documentação oficial:
- https://developer.chrome.com/docs/webstore/register
- https://developer.chrome.com/docs/webstore/prepare
- https://developer.chrome.com/docs/webstore/images
- https://developer.chrome.com/docs/webstore/program-policies/policies
