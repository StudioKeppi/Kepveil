## 6.6.0 · 17/12/2026

- Terceira camada de 8 bloqueios de terceiros, separada e opt-in.
- Exceções por uma hora com expiração automática e opção permanente.
- Colar URL completa no campo de exceções.
- Diagnóstico local ampliado, sem coletar tráfego.
- Correções de documentação e novos testes unitários.

## 6.2.1 · 17/12/2026 · candidata local, ainda não publicada
- Acesso às opções dentro de **Saiba mais → Opções da extensão**, sem abrir nova guia (manifest `options_ui.open_in_tab=false`).
- Layout readequado ao painel incorporado, mantendo identidade editorial Studio Keppi.
- Cookies e sessões antigas continuam preservados; mecanismo ON/OFF e ícones aprovados inalterados.

# Histórico de versões · Studio Keppi

## 6.2.0 · 17/12/2026 · candidata local, ainda não publicada

- Inclusão de **Sessão temporária**, opcional, em janela anônima, sem alterar logins antigos do Chrome normal.
- ON pode abrir a janela anônima (somente após autorização explícita), OFF encerra a janela criada pela extensão.
- Não inicia a sessão caso já haja outra janela anônima aberta, pois compartilharia os mesmos dados.
- Removida a exclusão manual de cookies, que poderia desconectar contas antigas alteradas hoje.
- Preservados ícones ON/OFF byte a byte, interface editorial, GitHub institucional e assinatura Studio Keppi.
- **20 testes automatizados aprovados**; teste real no Chrome pendente; GitHub não publicado.

# Histórico de versões

## 6.1.0 · 15/12/2026
- Nova interface de opções, mais contida e alinhada ao Studio Keppi.
- Marca atualizada para **Studio Keppi** em todo o produto vigente, sem assinatura individual anterior.
- Link do perfil oficial conectado no GitHub: https://github.com/StudioKeppi.
- Preservados os comportamentos, as imagens ON/OFF, o modo sem popup e a limpeza restrita ao dia atual.
- Documentação e testes atualizados; **sem publicar no GitHub nesta etapa**.

## 6.0.1 · 15/12/2026 · correção visual local, não publicada
- Restaurada distinção clara de cores **no próprio ícone**: ON champanhe preenchido, OFF grafite/cinza apagado.
- Mantidos ON/OFF com 1 clique, sem popup e selo de estado.
- Nenhuma alteração na lógica ou no alcance da limpeza de histórico/cookies/downloads.
- Novo teste automatizado confirma alternância real de imagens ON/OFF por clique.
- Pedido realizado após o usuário confirmar que a v6.0 funciona corretamente.

## 6.0.0 · 15/12/2026 · candidata local, não publicada
- Interface das opções repaginada com a linguagem gráfica Studio Keppi, grafite e champanhe.
- Ícones ON/OFF redesenhados, preservando o gesto de um clique na barra.
- Adicionada documentação de privacidade, decisões, QA, plano para GitHub e histórico completo de decisões conhecido.
- Mantidas as regras de limpeza limitadas a hoje e as opções manuais de cookies/downloads.
- Removido qualquer controle de minimizar/fechar guias (já ausente da v5.0).
- Revisão e oito testes automatizados de comportamento com APIs simuladas.

## 5.0.0 · 17/11/2026
- ON/OFF direto no ícone, sem popup; opções no menu do botão direito.
- Interface de opções para limpeza manual limitada ao dia atual.

## 4.0.0 · 17/11/2026
- Interface simplificada e cookies opcionais, com aviso sobre sessões anteriores.

## 3.0.0 · 17/11/2026
- Limite temporal do dia atual e funções rápidas de guias na versão intermediária.

## 2.0.0 · 17/11/2026
- Crédito de autoria e experimentação de atalhos e limpeza adicional.

## 1.0.0 · 17/11/2026
- Protótipo inicial de limpeza automática do histórico local.

## 6.3.0 · 17/12/2026
- Modo opt-in de bloqueio de rastreadores de terceiros quando ON.
- Integração de regras locais Manifest V3.
- Preservação total dos ícones, sessões normais e comportamento principal.
- Melhor documentação das limitações corporativas e pesquisa GitHub.


## 6.4.0 · 17/12/2026
- Substituição da paleta champanhe por grafite/ardósia/off-white/verde. Tipografia e hierarquia utilitária sem ornamentação.
- Diagnóstico local de regra de bloqueio de terceiros adicionado ao menu, com fallback honesto.
- Ícones recoloridos mantendo o desenho e troca de estado; nenhuma mudança na limpeza ou cookies.


## 6.5.0 — 17/12/2026
- Segunda camada de anti-rastreio **opt-in**, com nove domínios adicionais de publicidade observados no HAR OFF e de uso conhecido em rastreamento comercial.
- Lista local de até 20 sites permitidos para mitigar incompatibilidades, sem afetar políticas empresariais ou outros bloqueadores.
- Diagnóstico interno verifica também o conjunto ampliado, quando ativo.
- Ferramenta HTML local para comparar HAR e relatório agregado do experimento do g1.
- Mantidos: funcionamento sem popup, ícones ON/OFF, design sóbrio, assinatura Studio Keppi e Github institucional. Nada publicado.
