# Decisões congeladas nesta etapa

## Produto
- Nome: **KEPVEIL**; assinatura de linha: **Studio Keppi**.
- Assinatura institucional atual: **Studio Keppi** na interface, na documentação e na descrição. Perfil GitHub: **https://github.com/StudioKeppi**.
- Ferramenta local, sem backend, sem analytics, sem conta e sem coleta de dados.

## Usabilidade
- Botão ON/OFF = clique no próprio ícone da extensão.
- Estado visível por selo `ON`/`OFF` e **cor claramente distinta no próprio ícone** (ON champanhe aceso; OFF grafite/cinza apagado).
- Sem popup. Painel de opções exclusivamente por **botão direito → Opções**.
- Atalho `Ctrl+Shift+6`, alterável pelo usuário.
- Não adicionar fechar guia, minimizar ou trocar guia.

## Limpeza
- Modo ON: apagar visitas a partir da ativação. Ao desligar, executar varredura final.
- Limpeza manual: 15 min, 1 h ou hoje; todos limitados à meia-noite local.
- NÃO chamar `chrome.history.deleteAll()` nem `chrome.history.deleteUrl()`.
- Lista de downloads é removível manualmente (sem excluir arquivos físicos).
- **Excluir cookies não é permitido na v6.2.0**; versões antigas permitiam com confirmação, mas poderiam prejudicar logins anteriores. A solução escolhida é isolamento de nova sessão em janela anônima.
- Desligar a limpeza não restaura registros anteriores.

## Identidade
- Base de trabalho: grafite `#242424`, champanhe `#A58A60`, branco/papel.
- Desenho minimalista, tipografia de sistema, sem depender de fontes externas.
- O logotipo oficial Studio Keppi **não foi alterado nem substituído**; ícone H/ específico deste utilitário.

## Lançamento
- Etapa atual = **pré-publicação local**.
- Proibido informar que está no GitHub antes da publicação real.
- Próximas etapas: teste real em Chrome, auditoria manual de comportamento, revisão de licenciamento, decisão sobre visibilidade do repositório e autorização para publicação.

## Decisão de 15/12/2026 — v6.1.0

- Substituir a assinatura individual antiga pela marca institucional **Studio Keppi** em todos os elementos da versão vigente.
- Referenciar o perfil GitHub existente `https://github.com/StudioKeppi` no menu, sem publicar este app ainda.
- Refazer somente o menu de opções: composição editorial, tipografia sóbria, campos claros, divisórias e ausência de cartões com sombras.
- Preservar lógica do motor de limpeza, acionamento ON/OFF diretamente no ícone e imagens dos ícones para os dois estados.
- Continuar enviando **ZIP da extensão**, **ZIP completo com histórico** e registro de testes.

## Decisão de 17/12/2026 — v6.2.0

- Proteger rigorosamente contas existentes antes do ON: **não** usar limpeza seletiva de cookies como aproximação para diferenciar logins do dia.
- Criar opção adicional, DESLIGADA por padrão, para abrir janela temporária anônima ao ativar o ícone.
- Solicitar habilitação **Permitir no modo anônimo** no Chrome antes de configurar.
- Proibir início com outra janela anônima aberta, para evitar compartilhar o mesmo armazenamento.
- Ao desligar, fechar **apenas** a janela criada pela extensão. Se outras janelas anônimas forem abertas depois, deverão ser encerradas manualmente; a limpeza só ocorre quando todas fecharem.
- Não prometer logout remoto do WhatsApp: revogação do dispositivo é ação separada no aplicativo do celular.
- Preservar ON/OFF, paleta e ícones aprovados; histórico máximo até meia-noite; pacote completo e ZIP avulso; publicação GitHub somente após autorização.

## Decisão de 17/12/2026 — v6.2.1
- Usuário mostrou a tela do Chrome com o botão **Saiba mais** e pediu acesso às preferências por essa página.
- Solução: definir `options_ui.open_in_tab=false`, para mostrar as preferências incorporadas em `chrome://extensions`.
- Usuário confirmou manter o comportamento atual de cookies: **sem limpeza de cookies**, para não alterar contas existentes.
- Nenhuma mudança no mecanismo de ON/OFF e nas imagens coloridas do ícone.

### 17/12/2026 — Privacidade reforçada (v6.3.0)
- Usuário pediu estudar projetos do GitHub para criar ferramenta de privacidade avançada.
- Solução implementada: antirrastreio local e opcional durante ON.
- Não implementar evasão de bloqueios, ocultação de atividade de administrador, nem desativação de controles instalados.
- Não modificar cookies e logins anteriores; não publicar GitHub antes dos testes e autorização.


### 17/12/2026 · Identidade 6.4
O usuário rejeitou a aparência “novo rico”. Adotada paleta utilitária neutra (#23282D, #69737D, #F5F6F5) com verde reservado ao estado ON (#377568). Abandonado o dourado champanhe. Preservar comportamento ON/OFF e histórico limitado ao dia. A verificação interna é exclusivamente para regras antirrastreio, não para controles corporativos.


### Decisão de 17/12/2026 — expansão conservadora
- Novos bloqueios são **opcionais**. Mantêm-se os 12 domínios originais como base, sem bloqueio genérico de redes sociais/serviços de login.
- Exceções são apenas da própria extensão, geridas localmente e sem coleta de URLs.
- Não ativar mudanças em links de login ou remoção de parâmetros automaticamente, para evitar links quebrados.
- Proibido prometer invisibilidade corporativa.

## Decisões da v6.6.0

- Preservar filtros básicos e ampliados sem alteração e nova camada desligada por padrão.
- Exceções por site temporárias ou permanentes, sem telemetria nem host permissions.
- Não bloquear scripts de 1ª parte do site automaticamente; reduzir incompatibilidade.
- Não publicar no GitHub sem aprovação e testes reais.

## 17/12/2026 · Identidade internacional

Nome público adotado: **KEPVEIL**, por Studio Keppi. Nenhuma mudança funcional foi autorizada nesta etapa. Repositório criado: https://github.com/StudioKeppi/Kepveil. Confirmar disponibilidade de marca antes de alegar exclusividade.
