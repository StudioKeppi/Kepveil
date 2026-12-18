# KEPVEIL v6.6.0 | Studio Keppi

Primeiro lançamento público da extensão para Chrome (Manifest V3).

## Principais recursos

- Liga/desliga por um clique no ícone, com indicação visual verde/cinza.
- Limpeza do histórico de visitas somente do dia atual, respeitando meia-noite local.
- Antirrastreio opcional com 12 regras essenciais, 9 ampliadas e 8 experimentais.
- Exceções permanentes para sites e pausas temporárias de 1 hora.
- Sessão temporária anônima opcional e separada do perfil normal.
- Opção de limpeza manual do histórico por intervalo e registros de download do período.
- Menu editorial minimalista, idioma português e diagnóstico de bloqueio local.

## Privacidade e limites

- Sem envio de dados a servidores. Não apaga cookies, senhas ou logins do perfil normal.
- Não oferece anonimato perante redes corporativas, provedores, sites ou programas de monitoramento.
- A proteção extra e experimental são opcionais; sites podem apresentar incompatibilidades.

## Testes

46 testes automatizados locais aprovados; o usuário relatou funcionamento adequado em sites e teste de bloqueio com relatórios HAR. Os testes de rede não comprovam eficácia universal nem substituem revisão da Chrome Web Store.

## Instalação

1. Baixe o ZIP anexo ao Release (e não o ZIP do código-fonte).
2. Extraia em uma pasta fixa.
3. Abra `chrome://extensions`, ative **Modo do desenvolvedor** e use **Carregar sem compactação**.
4. Selecione a pasta extraída que contém `manifest.json` e fixe o ícone.

Código e aviso legal: consulte `README.md`, `PRIVACY.md` e `LICENSE`.
