# Política de privacidade | KEPVEIL

Última atualização: 17 de dezembro de 2026. Responsável: **Studio Keppi**.

## Tratamento de dados

A extensão usa as APIs locais do Chrome para consultar e apagar registros de visitas do histórico durante o modo ON. A limpeza manual também pode apagar registros de downloads do período selecionado. Não remove os arquivos baixados.

O software **não transmite histórico, URLs, contas, cookies ou dados dos sites para servidores**. Não contém coleta remota, anúncios, analytics ou telemetria. O link do GitHub só é aberto quando acionado pelo usuário.

## Informações guardadas no Chrome

- `chrome.storage.session`: horário de ativação, IDs das janelas temporárias e pausas de exceção, necessárias às funções enquanto ativas.
- `chrome.storage.local`: preferências de sessão temporária, bloqueio e domínios incluídos voluntariamente em exceções permanentes. Uma URL informada para exceção é reduzida ao hostname; o caminho e a consulta não são gravados.
- Não é armazenado um histórico próprio de navegação.

## Cookies e sessões

Não apagamos cookies, senhas, cache, localStorage, IndexedDB ou logins do perfil normal. A janela anônima opcional usa o isolamento oferecido pelo Chrome e só é iniciada após permissão. Para encerrar a sessão anônima local, todas as janelas anônimas precisam ser fechadas. Encerrar a sessão local não equivale necessariamente a revogar sessões remotas de um serviço, como WhatsApp Web.

## Limitações e transparência

O anti-rastreio é limitado a regras locais opcionais para solicitações de terceiros. Pode interferir em recursos de páginas. Não garante anonimato, não esconde o tráfego de administradores ou redes corporativas e não contorna controle de acesso. As APIs e o comportamento do Chrome podem variar por versão. Arquivos HAR exportados pelo usuário podem conter informações sensíveis: analise localmente e não publique.

## Declaração de uso limitado

O uso de informações obtidas por APIs do Google Chrome segue os requisitos aplicáveis da Chrome Web Store User Data Policy, incluindo as restrições de Limited Use. Informações acessadas permanecem no dispositivo e são usadas unicamente para fornecer os recursos solicitados pelo usuário.

## Contato

Projeto e informações institucionais: https://github.com/StudioKeppi
