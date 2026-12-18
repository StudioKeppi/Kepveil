/**
 * KEPVEIL | Studio Keppi, versão 6.7.0
 * Studio Keppi
 *
 * Sem rede, telemetria, deleteAll, exclusão de senhas, fechamento de abas
 * ou dados anteriores à meia-noite local via histórico.
 */
'use strict';
const CHAVE = 'modoAtivadoEm';
const ALARME = 'verificar-visitas-novas';
const CHAVE_SESSAO_TEMPORARIA = 'sessaoTemporariaAutomatica';
const CHAVE_JANELAS = 'janelasTemporariasCriadas';
const CHAVE_ANTIRASTREIO = 'protecaoAntirrastreio';
const REGRAS_ANTIRASTREIO = 'rastreadores';
const REGRAS_ADICIONAIS = 'rastreadores-extra';
const REGRAS_EXPERIMENTAIS = 'rastreadores-experimentais';
const CHAVE_PROTECAO_AMPLIADA = 'protecaoAmpliada';
const CHAVE_EXPERIMENTAL = 'protecaoExperimental';
const CHAVE_SITES_PERMITIDOS = 'sitesPermitidos';
const INICIO_REGRAS_EXCECOES = 11000;
const MAX_SITES_PERMITIDOS = 20;
const CHAVE_PAUSAS = 'pausasTemporariasSites';
const ALARME_PAUSAS = 'expirar-pausas-sites';
const INICIO_REGRAS_PAUSAS = 11100;
const MAX_PAUSAS = 10;
const DURACAO_PAUSA_MS = 60 * 60 * 1000;
let filaEstado = Promise.resolve();
let filaLimpeza = Promise.resolve();

function inicioDoDia(ms = Date.now()) {
  const d = new Date(ms);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}
function desdeHoje(ms = Date.now()) {
  return Math.max(inicioDoDia(), Number.isFinite(ms) ? ms : inicioDoDia());
}
function emFila(fn) {
  const tarefa = filaLimpeza.then(fn);
  filaLimpeza = tarefa.catch(erro => console.error('[Studio Keppi] Falha na limpeza:', erro));
  return tarefa;
}
async function inicioDoModo() {
  const valores = await chrome.storage.session.get(CHAVE);
  return Number.isFinite(valores[CHAVE]) ? valores[CHAVE] : null;
}
function caminhosIcones(ativo) {
  const prefixo = ativo ? 'on' : 'off';
  return Object.fromEntries([16, 32, 48, 128].map(tamanho => [tamanho, `icons/${prefixo}${tamanho}.png`]));
}
async function sinalizar(ativo) {
  await Promise.all([
    chrome.action.setIcon({path: caminhosIcones(ativo)}),
    chrome.action.setBadgeText({text: ativo ? 'ON' : 'OFF'}),
    chrome.action.setBadgeBackgroundColor({color: ativo ? '#377568' : '#69737D'}),
    chrome.action.setBadgeTextColor({color: '#FFFFFF'}),
    chrome.action.setTitle({title: chrome.i18n?.getMessage?.(ativo ? 'onTitle' : 'offTitle') || `KEPVEIL | ${ativo ? 'ON, limpeza ligada' : 'OFF, navegação normal'} • Studio Keppi`})
  ]);
}
async function apagarVisitas(de, ate = Date.now()) {
  // Limite absoluto: não solicitar a exclusão de visitas anteriores a 00h de hoje.
  const startTime = desdeHoje(de);
  const endTime = Math.min(Date.now() + 1, ate);
  if (endTime <= startTime) return;
  await chrome.history.deleteRange({startTime, endTime});
}
async function varredura() {
  return emFila(async () => {
    const inicio = await inicioDoModo();
    if (inicio !== null) await apagarVisitas(inicio);
  });
}
async function configuracaoTemporaria() {
  const dados = await chrome.storage.local.get(CHAVE_SESSAO_TEMPORARIA);
  return dados[CHAVE_SESSAO_TEMPORARIA] === true;
}
async function configuracaoAntirrastreio() {
  const dados = await chrome.storage.local.get(CHAVE_ANTIRASTREIO);
  return dados[CHAVE_ANTIRASTREIO] === true;
}
async function configuracaoAmpliada() {
  const valores = await chrome.storage.local.get(CHAVE_PROTECAO_AMPLIADA);
  return valores[CHAVE_PROTECAO_AMPLIADA] === true;
}
async function configuracaoExperimental() {
  const valores = await chrome.storage.local.get(CHAVE_EXPERIMENTAL);
  return valores[CHAVE_EXPERIMENTAL] === true;
}
async function lerSitesPermitidos() {
  const valores = await chrome.storage.local.get(CHAVE_SITES_PERMITIDOS);
  return Array.isArray(valores[CHAVE_SITES_PERMITIDOS]) ? valores[CHAVE_SITES_PERMITIDOS] : [];
}
// Colar URL completa ou domínio, sem permitir curingas, IPs ou credenciais embutidas.
function validarDominio(valor) {
  const entrada = String(valor || '').trim();
  if (!entrada || entrada.length > 2048 || /[\\@\s]/.test(entrada)) {
    throw new Error('Informe um domínio ou uma URL HTTP(S) válida.');
  }
  let dominio;
  if (/^https?:\/\//i.test(entrada)) {
    let endereco;
    try { endereco = new URL(entrada); }
    catch { throw new Error('URL inválida; use https://exemplo.com.'); }
    if (!['https:', 'http:'].includes(endereco.protocol) || endereco.username || endereco.password) {
      throw new Error('Apenas URLs HTTP(S) sem credenciais são aceitas.');
    }
    dominio = endereco.hostname.toLowerCase();
  } else {
    if (entrada.includes('/') || entrada.includes(':') || entrada.includes('?') || entrada.includes('#')) {
      throw new Error('Cole uma URL completa ou digite somente o domínio.');
    }
    dominio = entrada.toLowerCase();
  }
  if (dominio.length > 253 || !/^[a-z0-9.-]+$/.test(dominio) ||
      !dominio.includes('.') || dominio.startsWith('.') || dominio.endsWith('.') ||
      dominio.includes('..') || dominio.split('.').some(parte => !parte || parte.length > 63 ||
        parte.startsWith('-') || parte.endsWith('-')) ||
      /^(?:com|net|org|gov|edu|co|ac)\.(?:br|uk|au|jp|nz|in)$/.test(dominio) ||
      /^(?:\d+\.){3}\d+$/.test(dominio)) {
    throw new Error('Digite um domínio de site, por exemplo g1.globo.com.');
  }
  return dominio;
}
async function lerPausasValidas() {
  const valores = await chrome.storage.session.get(CHAVE_PAUSAS);
  const atuais = Array.isArray(valores[CHAVE_PAUSAS]) ? valores[CHAVE_PAUSAS] : [];
  const agora = Date.now();
  const validas = atuais.filter(item => item && Number.isFinite(item.ate) && item.ate > agora &&
    typeof item.dominio === 'string').slice(0, MAX_PAUSAS).map(item => ({
    dominio: validarDominio(item.dominio), ate: item.ate
  }));
  if (validas.length !== atuais.length) await chrome.storage.session.set({[CHAVE_PAUSAS]: validas});
  return validas;
}
async function agendarExpiracao(pausas) {
  await chrome.alarms.clear(ALARME_PAUSAS);
  if (pausas.length) {
    await chrome.alarms.create(ALARME_PAUSAS, {when: Math.min(...pausas.map(item => item.ate))});
  }
}
async function sincronizarExcecoes(ativo) {
  // Uma permissão local não altera filtros de outras extensões ou da rede.
  const existentes = await chrome.declarativeNetRequest.getDynamicRules();
  const ids = existentes.filter(regra =>
    (regra.id >= INICIO_REGRAS_EXCECOES && regra.id < INICIO_REGRAS_EXCECOES + MAX_SITES_PERMITIDOS) ||
    (regra.id >= INICIO_REGRAS_PAUSAS && regra.id < INICIO_REGRAS_PAUSAS + MAX_PAUSAS)
  ).map(regra => regra.id);
  const permitidos = ativo ? await lerSitesPermitidos() : [];
  const pausas = await lerPausasValidas();
  await agendarExpiracao(pausas);
  const base = (dominio, id) => ({
    id, priority: 10, action: {type: 'allow'},
    condition: {initiatorDomains: [validarDominio(dominio)], resourceTypes: ['script','xmlhttprequest','image','ping']}
  });
  const adicionar = ativo ? [
    ...permitidos.slice(0,MAX_SITES_PERMITIDOS).map((dominio,i) => base(dominio,INICIO_REGRAS_EXCECOES+i)),
    ...pausas.map((item,i) => base(item.dominio,INICIO_REGRAS_PAUSAS+i))
  ] : [];
  await chrome.declarativeNetRequest.updateDynamicRules({removeRuleIds:ids,addRules:adicionar});
}
async function aplicarAntirrastreio(ativo) {
  const habilitar = ativo && await configuracaoAntirrastreio();
  const ampliar = habilitar && await configuracaoAmpliada();
  const experimentar = habilitar && await configuracaoExperimental();
  const disponiveis = [REGRAS_ANTIRASTREIO,REGRAS_ADICIONAIS,REGRAS_EXPERIMENTAIS];
  const selecionados = habilitar
    ? [REGRAS_ANTIRASTREIO, ...(ampliar?[REGRAS_ADICIONAIS]:[]), ...(experimentar?[REGRAS_EXPERIMENTAIS]:[])]
    : [];
  await chrome.declarativeNetRequest.updateEnabledRulesets({
    enableRulesetIds: selecionados,
    disableRulesetIds: disponiveis.filter(id => !selecionados.includes(id))
  });
  await sincronizarExcecoes(habilitar);
}
async function antirrastreioRealmenteAtivo() {
  const ativos = await chrome.declarativeNetRequest.getEnabledRulesets();
  return ativos.includes(REGRAS_ANTIRASTREIO);
}
async function verificarAntirrastreio() {
  // Teste de regra local: NÃO envia requisição nem modifica dados do navegador.
  const ativo = (await inicioDoModo()) !== null;
  if (!ativo || !(await configuracaoAntirrastreio()) || !(await antirrastreioRealmenteAtivo())) {
    return {ok: true, resultado: 'desligado'};
  }
  if (typeof chrome.declarativeNetRequest.testMatchOutcome !== 'function') {
    return {ok: true, resultado: 'indisponivel'};
  }
  try {
    const simulado = await chrome.declarativeNetRequest.testMatchOutcome({
      url: 'https://www.google-analytics.com/g/collect?v=2',
      initiator: 'https://studio-keppi-teste.invalid/',
      type: 'xmlhttprequest'
    });
    const encontrado = Array.isArray(simulado?.matchedRules) && simulado.matchedRules.some(
      regra => regra.ruleId === 1 && regra.rulesetId === REGRAS_ANTIRASTREIO
    );
    const ampliada = (await configuracaoAmpliada()) && (await chrome.declarativeNetRequest.getEnabledRulesets()).includes(REGRAS_ADICIONAIS);
    let regraExtra = null;
    if (ampliada) {
      const adicional = await chrome.declarativeNetRequest.testMatchOutcome({
        url: 'https://ib.adnxs.com/ttj',
        initiator: 'https://studio-keppi-teste.invalid/',
        type: 'image'
      });
      regraExtra = Array.isArray(adicional?.matchedRules) && adicional.matchedRules.some(
        regra => regra.ruleId === 1 && regra.rulesetId === REGRAS_ADICIONAIS
      );
    }
    const experimental = (await configuracaoExperimental()) &&
      (await chrome.declarativeNetRequest.getEnabledRulesets()).includes(REGRAS_EXPERIMENTAIS);
    let regraExperimental = null;
    if (experimental) {
      const extra = await chrome.declarativeNetRequest.testMatchOutcome({
        url: 'https://rp.liadm.com/sync',
        initiator: 'https://studio-keppi-teste.invalid/', type: 'image'
      });
      regraExperimental = Array.isArray(extra?.matchedRules) && extra.matchedRules.some(
        regra => regra.ruleId === 1 && regra.rulesetId === REGRAS_EXPERIMENTAIS
      );
    }
    return {ok: true, resultado: encontrado ? 'confirmado' : 'nao-confirmado', ampliada, regraExtra,
      experimental, regraExperimental};
  } catch (erro) {
    console.info('[Studio Keppi] Diagnóstico local indisponível:', String(erro));
    return {ok: true, resultado: 'indisponivel'};
  }
}
async function abrirJanelaTemporaria() {
  const permitido = await chrome.extension.isAllowedIncognitoAccess();
  if (!permitido) {
    throw new Error('Permita o uso no modo anônimo em chrome://extensions → Saiba mais para iniciar uma sessão temporária.');
  }
  // Uma janela anônima preexistente compartilha cookies com janelas anônimas novas.
  // Para garantir que a sessão comece vazia, não iniciar se alguma já estiver aberta.
  const existentes = await chrome.windows.getAll({windowTypes: ['normal']});
  if (existentes.some(janela => janela.incognito === true)) {
    throw new Error('Feche todas as janelas anônimas abertas antes de iniciar uma nova sessão temporária.');
  }
  const janela = await chrome.windows.create({incognito: true, focused: true});
  if (!janela || !Number.isInteger(janela.id) || janela.incognito !== true) {
    throw new Error('O Chrome não confirmou a abertura da janela anônima.');
  }
  const dados = await chrome.storage.session.get(CHAVE_JANELAS);
  const lista = Array.isArray(dados[CHAVE_JANELAS]) ? dados[CHAVE_JANELAS] : [];
  await chrome.storage.session.set({[CHAVE_JANELAS]: [...new Set([...lista, janela.id])]});
  return janela.id;
}
async function fecharJanelasTemporarias() {
  const dados = await chrome.storage.session.get(CHAVE_JANELAS);
  const ids = Array.isArray(dados[CHAVE_JANELAS]) ? dados[CHAVE_JANELAS] : [];
  // Não tocar em janelas anônimas criadas pelo usuário ou em outras janelas normais.
  for (const id of ids) {
    try {
      const janela = await chrome.windows.get(id);
      if (janela?.incognito === true) await chrome.windows.remove(id);
    } catch (erro) {
      // Janela já encerrada ou acesso à janela removido: não interromper o ON/OFF.
      console.info('[Studio Keppi] Janela temporária não está mais acessível:', String(erro));
    }
  }
  await chrome.storage.session.remove(CHAVE_JANELAS);
}
async function mudarModo() {
  const anterior = await inicioDoModo();
  if (anterior === null) {
    if (await configuracaoTemporaria()) await abrirJanelaTemporaria();
    const iniciadoEm = Date.now();
    await chrome.storage.session.set({[CHAVE]: iniciadoEm});
    await chrome.alarms.create(ALARME, {periodInMinutes: 1});
    try { await aplicarAntirrastreio(true); }
    catch (erro) { console.error('[Studio Keppi] Proteção anti-rastreio indisponível:', erro); }
    await sinalizar(true);
    return {ok: true, ativo: true};
  }
  const fim = Date.now();
  await chrome.storage.session.remove(CHAVE);
  await chrome.alarms.clear(ALARME);
  try { await aplicarAntirrastreio(false); }
  catch (erro) { console.error('[Studio Keppi] Falha ao desligar anti-rastreio:', erro); }
  // Finaliza o intervalo iniciado ao ligar, preservando dias anteriores.
  await emFila(() => apagarVisitas(anterior, fim));
  await sinalizar(false);
  await fecharJanelasTemporarias();
  return {ok: true, ativo: false};
}
function alternar() {
  const tarefa = filaEstado.then(mudarModo);
  filaEstado = tarefa.catch(erro => console.error('[Studio Keppi] Falha no botão:', erro));
  return tarefa;
}
function periodoDeHoje(periodo) {
  const agora = Date.now();
  switch (periodo) {
    case '15min': return Math.max(inicioDoDia(agora), agora - 15 * 60000);
    case '1h': return Math.max(inicioDoDia(agora), agora - 60 * 60000);
    case 'hoje': return inicioDoDia(agora);
    default: throw new Error('Período não permitido.');
  }
}
async function limparManual(periodo, downloads) {
  return emFila(async () => {
    const desde = periodoDeHoje(periodo);
    await apagarVisitas(desde);
    if (downloads === true) await chrome.browsingData.removeDownloads({since: desdeHoje(desde)});
    return {ok: true};
  });
}
async function iniciarDesligado() {
  await chrome.storage.session.remove(CHAVE);
  await chrome.storage.session.remove(CHAVE_JANELAS);
  await chrome.alarms.clear(ALARME);
  await chrome.alarms.clear(ALARME_PAUSAS);
  await chrome.storage.session.remove(CHAVE_PAUSAS);
  await aplicarAntirrastreio(false);
  await sinalizar(false);
}
// Os listeners ficam no escopo principal para registrar eventos com service worker suspenso.
chrome.runtime.onInstalled.addListener(() => { void iniciarDesligado().catch(console.error); });
chrome.runtime.onStartup.addListener(() => { void iniciarDesligado().catch(console.error); });
chrome.action.onClicked.addListener(() => {
  void alternar().catch(erro => {
    console.error('[Studio Keppi] Não foi possível alternar o modo:', erro);
    void chrome.action.setBadgeText({text: '!'});
    void chrome.action.setBadgeBackgroundColor({color: '#9E6248'});
    void chrome.action.setTitle({title: `Studio Keppi | ${String(erro.message || erro)} | Abra Opções para ajustar`});
  });
});
chrome.commands.onCommand.addListener(comando => {
  if (comando === 'alternar-modo') void alternar().catch(console.error);
});
chrome.alarms.onAlarm.addListener(alarme => {
  if (alarme.name === ALARME) void varredura().catch(console.error);
  if (alarme.name === ALARME_PAUSAS) {
    void (async () => sincronizarExcecoes((await inicioDoModo()) !== null && await configuracaoAntirrastreio()))().catch(console.error);
  }
});
chrome.history.onVisited.addListener(item => {
  const instante = item.lastVisitTime;
  if (!Number.isFinite(instante)) return;
  void emFila(async () => {
    const inicio = await inicioDoModo();
    if (inicio === null || instante < desdeHoje(inicio) || instante > Date.now() + 1000) return;
    // deleteRange preserva visitas antigas à MESMA URL; deleteUrl apagaria tudo.
    await apagarVisitas(instante - 2, instante + 2);
  }).catch(console.error);
});
chrome.storage.onChanged.addListener((mudancas, area) => {
  if (area === 'session' && mudancas[CHAVE]) {
    void sinalizar(Number.isFinite(mudancas[CHAVE].newValue)).catch(console.error);
  }
});
chrome.runtime.onMessage.addListener((msg, _remetente, responder) => {
  const tratar = async () => {
    switch (msg?.tipo) {
      case 'ESTADO': return {ok: true, ativo: (await inicioDoModo()) !== null, sessaoTemporaria: await configuracaoTemporaria(), acessoAnonimo: await chrome.extension.isAllowedIncognitoAccess(), protecaoAntirrastreio: await configuracaoAntirrastreio(), protecaoAtiva: await antirrastreioRealmenteAtivo(), protecaoAmpliada: await configuracaoAmpliada(),
        protecaoExperimental: await configuracaoExperimental(), sitesPermitidos: await lerSitesPermitidos(),
        pausasTemporarias: await lerPausasValidas()};
      case 'CONFIG_SESSAO': {
        if (typeof msg.habilitar !== 'boolean') throw new Error('Configuração inválida.');
        if (msg.habilitar && !(await chrome.extension.isAllowedIncognitoAccess())) {
          throw new Error('No Chrome, abra chrome://extensions → Saiba mais → Permitir no modo anônimo. Depois ative esta opção.');
        }
        await chrome.storage.local.set({[CHAVE_SESSAO_TEMPORARIA]: msg.habilitar});
        return {ok: true, sessaoTemporaria: msg.habilitar};
      }
      case 'CONFIG_ANTIRASTREIO': {
        if (typeof msg.habilitar !== 'boolean') throw new Error('Configuração inválida.');
        const antigo = await configuracaoAntirrastreio();
        await chrome.storage.local.set({[CHAVE_ANTIRASTREIO]: msg.habilitar});
        try {
          await aplicarAntirrastreio((await inicioDoModo()) !== null);
        } catch (erro) {
          await chrome.storage.local.set({[CHAVE_ANTIRASTREIO]: antigo});
          throw erro;
        }
        return {ok: true, protecaoAntirrastreio: msg.habilitar, protecaoAtiva: await antirrastreioRealmenteAtivo(), protecaoAmpliada: await configuracaoAmpliada(),
        protecaoExperimental: await configuracaoExperimental(), sitesPermitidos: await lerSitesPermitidos(),
        pausasTemporarias: await lerPausasValidas()};
      }
      case 'CONFIG_AMPLIADA': {
        if (typeof msg.habilitar !== 'boolean') throw new Error('Configuração inválida.');
        const antes = await configuracaoAmpliada();
        await chrome.storage.local.set({[CHAVE_PROTECAO_AMPLIADA]: msg.habilitar});
        try { await aplicarAntirrastreio((await inicioDoModo()) !== null); }
        catch (erro) { await chrome.storage.local.set({[CHAVE_PROTECAO_AMPLIADA]: antes});
          await aplicarAntirrastreio((await inicioDoModo()) !== null); throw erro; }
        return {ok: true, protecaoAmpliada: msg.habilitar};
      }
      case 'CONFIG_EXPERIMENTAL': {
        if (typeof msg.habilitar !== 'boolean') throw new Error('Configuração inválida.');
        const anterior = await configuracaoExperimental();
        await chrome.storage.local.set({[CHAVE_EXPERIMENTAL]: msg.habilitar});
        try { await aplicarAntirrastreio((await inicioDoModo()) !== null); }
        catch (erro) {
          await chrome.storage.local.set({[CHAVE_EXPERIMENTAL]: anterior});
          await aplicarAntirrastreio((await inicioDoModo()) !== null);
          throw erro;
        }
        return {ok:true, protecaoExperimental:msg.habilitar};
      }
      case 'EDITAR_PAUSAS': {
        if (msg.acao !== 'adicionar' && msg.acao !== 'remover') throw new Error('Ação inválida.');
        const dominio = validarDominio(msg.dominio);
        const antes = await lerPausasValidas();
        let pausas;
        if (msg.acao === 'adicionar') {
          if (antes.length >= MAX_PAUSAS && !antes.some(item => item.dominio === dominio)) {
            throw new Error('Limite de 10 pausas temporárias.');
          }
          // Renovar o prazo por uma hora, sem impactar outras exceções.
          pausas = [...antes.filter(item => item.dominio !== dominio),
            {dominio, ate: Date.now() + DURACAO_PAUSA_MS}];
        } else {
          pausas = antes.filter(item => item.dominio !== dominio);
        }
        await chrome.storage.session.set({[CHAVE_PAUSAS]:pausas});
        try { await sincronizarExcecoes((await inicioDoModo()) !== null && await configuracaoAntirrastreio()); }
        catch (erro) {
          await chrome.storage.session.set({[CHAVE_PAUSAS]:antes});
          await sincronizarExcecoes((await inicioDoModo()) !== null && await configuracaoAntirrastreio());
          throw erro;
        }
        return {ok:true,pausasTemporarias:pausas};
      }
      case 'EDITAR_SITES': {
        if (msg.acao !== 'adicionar' && msg.acao !== 'remover') throw new Error('Ação inválida.');
        const dominio = validarDominio(msg.dominio);
        const antes = await lerSitesPermitidos();
        let sites = msg.acao === 'adicionar'
          ? [...new Set([...antes, dominio])]
          : antes.filter(item => item !== dominio);
        if (sites.length > MAX_SITES_PERMITIDOS) throw new Error('Limite de 20 sites permitidos.');
        await chrome.storage.local.set({[CHAVE_SITES_PERMITIDOS]: sites});
        try { await sincronizarExcecoes((await inicioDoModo()) !== null && await configuracaoAntirrastreio()); }
        catch (erro) { await chrome.storage.local.set({[CHAVE_SITES_PERMITIDOS]: antes});
          await sincronizarExcecoes((await inicioDoModo()) !== null && await configuracaoAntirrastreio()); throw erro; }
        return {ok: true, sitesPermitidos: sites};
      }
      case 'TESTAR_ANTIRASTREIO': return verificarAntirrastreio();
      case 'LIMPAR': return limparManual(msg.periodo, msg.downloads === true);
      default: throw new Error('Operação não autorizada.');
    }
  };
  void tratar().then(responder).catch(erro => responder({ok: false, erro: String(erro.message || erro)}));
  return true;
});
