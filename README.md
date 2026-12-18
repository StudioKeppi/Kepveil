# KEPVEIL | Studio Keppi

**KEPVEIL** is a privacy-focused, local-first Chrome extension developed by **Studio Keppi**.

Extensão local para Google Chrome (Manifest V3) com **ON/OFF em um clique**, limpeza de histórico **limitada ao dia atual** e anti-rastreio comercial opcional. Interface em português, sem telemetria nem servidores de coleta.

**Status:** v6.6.0, approved for the first public GitHub release. O usuário confirmou o funcionamento básico no Chrome, inclusive em sites comuns; a suíte automatizada utiliza APIs simuladas. Repositório e Chrome Web Store possuem processos de publicação independentes.

## Features / Recursos

- Ícone ON (verde discreto) e OFF (cinza-ardósia), com alternância por clique ou `Ctrl+Shift+6`.
- Remoção de visitas recentes ao histórico durante ON, sem selecionar períodos anteriores a 00h do dia atual.
- Limpeza manual somente de 15 minutos, 1 hora ou hoje. Opcionalmente remove **registros** de downloads, não os arquivos.
- Não remove cookies, senhas, favoritos, cache nem contas antigas.
- Janela anônima temporária opcional, que fecha no OFF; todas as janelas anônimas precisam fechar para encerrar a sessão local.
- Bloqueio opcional de rastreadores conhecidos: 12 regras básicas, 9 extras e 8 experimentais, por domínio de terceiros. Camadas adicionais ficam desativadas por padrão.
- Exceções permanentes por site e pausas de uma hora.
- Comparador HAR **offline** em `tools/comparar_har.html`. Nunca distribua capturas HAR pessoais no repositório.

**Aviso:** esta extensão **não torna o usuário invisível**, não evita monitoramento por empresa, rede, proxy ou contas conectadas e não contorna bloqueios corporativos. O histórico pode continuar em outros serviços e registros externos.

## Instalação local

1. Extraia o ZIP da extensão em uma pasta fixa.
2. No Chrome, entre em `chrome://extensions` e ative **Modo do desenvolvedor**.
3. Clique em **Carregar sem compactação** e selecione a pasta com `manifest.json`.
4. Fixe o ícone na barra de ferramentas. Clique uma vez para ON, outra para OFF.
5. Configurações em **Saiba mais → Opções da extensão**.

## Verificação

Requer Node.js 22 ou superior para os testes locais:

```bash
node --check background.js
node --check opcoes.js
node --test tests/background.test.cjs tests/interface.test.cjs
```

Veja o relatório de publicação em `docs/RELEASE_CHECKLIST.md`.

## Privacidade

Não há coleta nem envio de histórico. Exceções de sites adicionadas pelo usuário guardam apenas o domínio localmente. Os horários de ON, IDs temporários e pausas são usados localmente para o funcionamento. Leia [a política de privacidade](PRIVACY.md).

## Crédito e licença

**Studio Keppi** · [GitHub institucional](https://github.com/StudioKeppi). © 2026 Studio Keppi. Todos os direitos reservados. O código está disponível para inspeção, mas não é open source até o titular optar por uma licença que permita reutilização (ver `LICENSE`).
