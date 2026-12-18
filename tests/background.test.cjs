/* Testes simulados, sem alterar o histórico real. Studio Keppi */
'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
process.env.TZ = 'America/Sao_Paulo';
const code = fs.readFileSync(path.join(__dirname, '..', 'background.js'), 'utf8');
const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'manifest.json')));

function sandbox({now = new Date('2026-12-15T09:30:00-03:00').getTime()} = {}) {
  let clock = now;
  class FakeDate extends Date {
    constructor(...args) { super(...(args.length ? args : [clock])); }
    static now() { return clock; }
  }
  const handlers = {};
  const calls = {range: [], downloads: [], cookies: [], icon: [], badge: [], alarm: [], clear: [], windowsOpened:[], windowsRemoved: [], rulesets:[], testMatch:[]};
  const enabledRulesets = new Set();
  const dynamicRules = new Map();
  const session = {};
  const local = {};
  const windows = new Map();
  let allowedIncognito = false;
  const listener = key => ({addListener(fn) {handlers[key] = fn;}});
  const chrome = {
    extension: {
      async isAllowedIncognitoAccess() {return allowedIncognito;}
    },
    declarativeNetRequest: {
      async updateEnabledRulesets(arg) {
        calls.rulesets.push(arg);
        for(const id of (arg.disableRulesetIds || [])) enabledRulesets.delete(id);
        for(const id of (arg.enableRulesetIds || [])) enabledRulesets.add(id);
      },
      async getEnabledRulesets() {return [...enabledRulesets];},
      async getDynamicRules() {return [...dynamicRules.values()];},
      async updateDynamicRules({removeRuleIds=[],addRules=[]}) {
        for(const id of removeRuleIds) dynamicRules.delete(id);
        for(const rule of addRules) dynamicRules.set(rule.id,rule);
      },
      async testMatchOutcome(request) {
        calls.testMatch.push(request);
        const basic=enabledRulesets.has('rastreadores') && request.url.startsWith('https://www.google-analytics.com/') && request.type === 'xmlhttprequest';
        const expanded=enabledRulesets.has('rastreadores-extra') && request.url.startsWith('https://ib.adnxs.com/') && request.type === 'image';
        const experimental=enabledRulesets.has('rastreadores-experimentais') && request.url.startsWith('https://rp.liadm.com/') && request.type === 'image';
        return {matchedRules:basic?[{ruleId:1,rulesetId:'rastreadores'}]:expanded?[{ruleId:1,rulesetId:'rastreadores-extra'}]:experimental?[{ruleId:1,rulesetId:'rastreadores-experimentais'}]:[]};
      }
    },
    windows: {
      async create(arg) {
        calls.windowsOpened.push(arg);
        const win={id:100+calls.windowsOpened.length,incognito:arg.incognito};
        windows.set(win.id,win);return win;
      },
      async getAll() {return Array.from(windows.values());},
      async get(id) {if (!windows.has(id)) throw new Error('Window not found');return windows.get(id);},
      async remove(id) {calls.windowsRemoved.push(id);windows.delete(id);}
    },
    storage: {
      local: {
        async get(key) {return {[key]: local[key]};},
        async set(value) {Object.assign(local,value);}
      },
      session: {
        async get(key) {return {[key]: session[key]};},
        async set(value) {Object.assign(session, value);},
        async remove(key) {delete session[key];}
      },
      onChanged: listener('storageChanged')
    },
    action: {
      onClicked: listener('clicked'),
      async setIcon(arg) {calls.icon.push(arg);},
      async setBadgeText(arg) {calls.badge.push(arg.text);},
      async setBadgeBackgroundColor() {},
      async setBadgeTextColor() {},
      async setTitle() {}
    },
    runtime: {
      onInstalled: listener('installed'),
      onStartup: listener('startup'),
      onMessage: listener('message')
    },
    commands: {onCommand: listener('command')},
    history: {
      onVisited: listener('visited'),
      async deleteRange(value) {calls.range.push(value);},
      async deleteAll() {throw new Error('deleteAll proibido');},
      async deleteUrl() {throw new Error('deleteUrl proibido');}
    },
    alarms: {
      onAlarm: listener('alarm'),
      async create(name, options) {calls.alarm.push({name, options});},
      async clear(name) {calls.clear.push(name);}
    },
    browsingData: {
      async removeDownloads(arg) {calls.downloads.push(arg);},
      async removeCookies(arg) {calls.cookies.push(arg);}
    }
  };
  vm.runInNewContext(code, {chrome, Date: FakeDate, URL, console}, {filename: 'background.js'});
  const flush = () => new Promise(r => setImmediate(() => setImmediate(r)));
  async function send(msg) {
    return new Promise((resolve, reject) => {
      const active = handlers.message(msg, {}, resolve);
      if (active !== true) reject(new Error('Mensagem sem resposta assíncrona'));
    });
  }
  return {chrome, handlers, calls, session, local, windows, dynamicRules, flush, send,
    allowIncognito(value) {allowedIncognito=value;},
    setTime(n) {clock = n;}, getTime() {return clock;}};
}

const localMidnight = () => new Date('2026-12-15T00:00:00-03:00').getTime();

test('manifesto MV3 tem um clique direto, sem popup, sem popup nem permissões de host', () => {
  assert.equal(manifest.manifest_version, 3);
  assert.equal(manifest.action.default_popup, undefined);
  assert.deepEqual(manifest.permissions.sort(), ['alarms','browsingData','declarativeNetRequest','history','storage','windows'].sort());
  assert.equal(manifest.host_permissions, undefined);
  assert.equal(manifest.description, '__MSG_appDescription__');
  assert.match(require('node:fs').readFileSync(require('node:path').join(__dirname, '../_locales/en/messages.json'),'utf8'), /Studio Keppi/);
});

test('click liga e desliga; modo OFF deixa de limpar eventos novos', async () => {
  const s = sandbox();
  s.handlers.clicked(); await s.flush();
  assert.equal((await s.send({tipo:'ESTADO'})).ativo, true);
  assert.ok(s.calls.badge.includes('ON'));
  s.handlers.visited({lastVisitTime: s.getTime()}); await s.flush();
  assert.ok(s.calls.range.length > 0);
  s.handlers.clicked(); await s.flush();
  assert.equal((await s.send({tipo:'ESTADO'})).ativo, false);
  assert.equal(s.calls.badge.at(-1), 'OFF');
  const before = s.calls.range.length;
  s.setTime(s.getTime() + 2_000);
  s.handlers.visited({lastVisitTime: s.getTime()}); await s.flush();
  assert.equal(s.calls.range.length, before);
});

test('toda solicitação de apagar histórico começa hoje ou depois', async () => {
  const s = sandbox({now:new Date('2026-12-15T00:08:00-03:00').getTime()});
  await s.send({tipo:'LIMPAR', periodo:'15min'});
  await s.send({tipo:'LIMPAR', periodo:'1h'});
  await s.send({tipo:'LIMPAR', periodo:'hoje'});
  assert.equal(s.calls.range.length, 3);
  for (const range of s.calls.range) {
    assert.ok(range.startTime >= localMidnight());
    assert.ok(range.endTime > range.startTime);
  }
  assert.equal(s.calls.range[0].startTime, localMidnight());
});

test('período não autorizado falha sem remover dados', async () => {
  const s = sandbox();
  const result = await s.send({tipo:'LIMPAR', periodo:'tudo'});
  assert.equal(result.ok, false);
  assert.equal(s.calls.range.length, 0);
});

test('limpeza manual permite downloads, mas nunca apaga cookies ou dados de sessões antigas', async () => {
  const s = sandbox();
  await s.send({tipo:'LIMPAR', periodo:'hoje', downloads:false, cookies:true});
  assert.equal(s.calls.cookies.length, 0);
  assert.equal(s.calls.downloads.length, 0);
  await s.send({tipo:'LIMPAR', periodo:'hoje', downloads:true, cookies:true});
  assert.equal(s.calls.cookies.length, 0);
  assert.equal(s.calls.downloads.length, 1);
  assert.ok(s.calls.downloads[0].since >= localMidnight());
});

test('a varredura periódica só remove visitas enquanto ON', async () => {
  const s = sandbox();
  s.handlers.alarm({name:'verificar-visitas-novas'}); await s.flush();
  assert.equal(s.calls.range.length, 0);
  s.handlers.clicked(); await s.flush();
  s.setTime(s.getTime() + 60_000);
  s.handlers.alarm({name:'verificar-visitas-novas'}); await s.flush();
  assert.ok(s.calls.range.length > 0);
});

test('visitas anteriores à ativação, mesmo no dia, não são limpas pelo evento', async () => {
  const s = sandbox();
  s.handlers.clicked(); await s.flush();
  s.handlers.visited({lastVisitTime: s.getTime() - 3600000}); await s.flush();
  assert.equal(s.calls.range.length, 0);
});

test('o código mantém funções destrutivas amplas ausentes', () => {
  assert.doesNotMatch(code, /chrome\.history\.deleteAll\s*\(/);
  assert.doesNotMatch(code, /chrome\.history\.deleteUrl\s*\(/);
  assert.doesNotMatch(code, /chrome\.tabs\.(?:remove|update)\s*\(/);
  assert.doesNotMatch(code, /chrome\.browsingData\.removeCookies\s*\(/);
  assert.doesNotMatch(code, /\bfetch\s*\(/);
});


test('ícone muda de imagem entre OFF e ON em um clique, independentemente do selo', async () => {
  const s = sandbox();
  s.handlers.installed(); await s.flush();
  assert.equal(s.calls.icon.at(-1).path[32], 'icons/off32.png');
  s.handlers.clicked(); await s.flush();
  assert.equal(s.calls.icon.at(-1).path[32], 'icons/on32.png');
  s.handlers.clicked(); await s.flush();
  assert.equal(s.calls.icon.at(-1).path[32], 'icons/off32.png');
});


test('contas antigas são intocáveis: sessão temporária desativada por padrão', async () => {
  const s = sandbox();
  const r=await s.send({tipo:'ESTADO'});
  assert.equal(r.sessaoTemporaria,false);
  s.handlers.clicked(); await s.flush();
  assert.equal(s.calls.windowsOpened.length,0);
  s.handlers.clicked(); await s.flush();
  assert.equal(s.calls.windowsRemoved.length,0);
});

test('não habilita sessão temporária antes da permissão explícita do Chrome', async () => {
  const s=sandbox();
  const r=await s.send({tipo:'CONFIG_SESSAO',habilitar:true});
  assert.equal(r.ok,false);
  assert.equal(s.local.sessaoTemporariaAutomatica,undefined);
});

test('a sessão temporária abre com ON, fecha com OFF e não apaga cookies de contas normais', async () => {
  const s=sandbox();s.allowIncognito(true);
  const set=await s.send({tipo:'CONFIG_SESSAO',habilitar:true});
  assert.equal(set.ok,true);
  s.handlers.clicked();await s.flush();
  assert.equal(s.calls.windowsOpened.length,1);
  assert.equal(s.calls.windowsOpened[0].incognito,true);
  assert.equal(s.session.janelasTemporariasCriadas[0],101);
  s.handlers.clicked();await s.flush();
  assert.deepEqual(s.calls.windowsRemoved,[101]);
  assert.equal(s.session.janelasTemporariasCriadas,undefined);
  assert.equal(s.calls.cookies.length,0);
});

test('OFF nunca fecha janelas normais nem anônimas não criadas pela extensão', async () => {
  const s=sandbox();s.allowIncognito(true);
  await s.send({tipo:'CONFIG_SESSAO',habilitar:true});
  s.handlers.clicked(); await s.flush();
  s.windows.set(201,{id:201,incognito:false});
  s.windows.set(202,{id:202,incognito:true});
  // Simula reutilização de um ID por janela normal antes da desativação.
  s.windows.set(101,{id:101,incognito:false});
  s.handlers.clicked();await s.flush();
  assert.deepEqual(s.calls.windowsRemoved,[]);
  assert.equal(s.windows.has(201),true);
  assert.equal(s.windows.has(202),true);
});

test('rejeita preferência de sessão temporária com tipo incorreto', async () => {
  const s=sandbox();s.allowIncognito(true);
  const r=await s.send({tipo:'CONFIG_SESSAO',habilitar:'true'});
  assert.equal(r.ok,false);
});


test('impede começar sessão temporária se já existe janela anônima compartilhando dados', async () => {
  const s=sandbox();s.allowIncognito(true);
  await s.send({tipo:'CONFIG_SESSAO',habilitar:true});
  s.windows.set(900,{id:900,incognito:true});
  s.handlers.clicked();await s.flush();
  assert.equal((await s.send({tipo:'ESTADO'})).ativo,false);
  assert.equal(s.calls.windowsOpened.length,0);
  assert.equal(s.calls.badge.at(-1),'!');
});


test('anti-rastreio começa desligado e só funciona quando ON com escolha explícita', async () => {
  const s=sandbox();
  assert.equal((await s.send({tipo:'ESTADO'})).protecaoAntirrastreio,false);
  assert.equal((await s.send({tipo:'ESTADO'})).protecaoAtiva,false);
  const cfg=await s.send({tipo:'CONFIG_ANTIRASTREIO',habilitar:true});
  assert.equal(cfg.ok,true);
  assert.equal(cfg.protecaoAtiva,false);
  s.handlers.clicked(); await s.flush();
  assert.equal((await s.send({tipo:'ESTADO'})).protecaoAtiva,true);
  s.handlers.clicked(); await s.flush();
  assert.equal((await s.send({tipo:'ESTADO'})).protecaoAtiva,false);
});

test('preferência ON permite desligar proteção em tempo real sem mudar ON/OFF', async () => {
  const s=sandbox();
  await s.send({tipo:'CONFIG_ANTIRASTREIO',habilitar:true});
  s.handlers.clicked(); await s.flush();
  const changed=await s.send({tipo:'CONFIG_ANTIRASTREIO',habilitar:false});
  assert.equal(changed.protecaoAtiva,false);
  assert.equal((await s.send({tipo:'ESTADO'})).ativo,true);
  assert.equal(s.calls.cookies.length,0);
});

test('não aceita preferência anti-rastreio com tipo inválido', async () => {
  const s=sandbox();
  assert.equal((await s.send({tipo:'CONFIG_ANTIRASTREIO',habilitar:'sim'})).ok,false);
});

test('o reinício sempre desliga regras e limpa o estado ON', async () => {
  const s=sandbox();
  await s.send({tipo:'CONFIG_ANTIRASTREIO',habilitar:true});
  s.handlers.clicked(); await s.flush();
  assert.equal((await s.send({tipo:'ESTADO'})).protecaoAtiva,true);
  s.handlers.startup(); await s.flush();
  assert.equal((await s.send({tipo:'ESTADO'})).ativo,false);
  assert.equal((await s.send({tipo:'ESTADO'})).protecaoAtiva,false);
});


test('diagnóstico simulado responde desligado e não envia requisição quando OFF', async () => {
  const s=sandbox();
  const result=await s.send({tipo:'TESTAR_ANTIRASTREIO'});
  assert.equal(result.ok,true);assert.equal(result.resultado,'desligado');
  assert.equal(s.calls.testMatch.length,0);
});

test('diagnóstico confirma regra simulada somente com ON e anti-rastreio ligado', async () => {
  const s=sandbox();
  await s.send({tipo:'CONFIG_ANTIRASTREIO',habilitar:true});
  s.handlers.clicked();await s.flush();
  const result=await s.send({tipo:'TESTAR_ANTIRASTREIO'});
  assert.equal(result.resultado,'confirmado');
  assert.equal(s.calls.testMatch.length,1);
  assert.equal(s.calls.testMatch[0].url,'https://www.google-analytics.com/g/collect?v=2');
  s.handlers.clicked();await s.flush();
  const off=await s.send({tipo:'TESTAR_ANTIRASTREIO'});
  assert.equal(off.resultado,'desligado');
  assert.equal(s.calls.testMatch.length,1);
});

test('cor do selo muda com o estado sem interromper ON/OFF', async () => {
 const s=sandbox();s.handlers.installed();await s.flush();
 s.handlers.clicked();await s.flush();
 assert.equal(s.calls.badge.at(-1),'ON');
 const r=await s.send({tipo:'ESTADO'});assert.equal(r.ativo,true);
});

test('camada ampliada inicia desligada e ativa somente com ON + anti-rastreio habilitado', async () => {
  const s=sandbox();
  assert.equal((await s.send({tipo:'ESTADO'})).protecaoAmpliada,false);
  let r=await s.send({tipo:'CONFIG_AMPLIADA',habilitar:true});
  assert.equal(r.ok,true);
  assert.deepEqual(await s.chrome.declarativeNetRequest.getEnabledRulesets(),[]);
  await s.send({tipo:'CONFIG_ANTIRASTREIO',habilitar:true});
  s.handlers.clicked();await s.flush();
  assert.ok((await s.chrome.declarativeNetRequest.getEnabledRulesets()).includes('rastreadores-extra'));
  r=await s.send({tipo:'TESTAR_ANTIRASTREIO'});
  assert.equal(r.resultado,'confirmado'); assert.equal(r.regraExtra,true);
  s.handlers.clicked(); await s.flush();
  assert.deepEqual(await s.chrome.declarativeNetRequest.getEnabledRulesets(),[]);
});
test('exceção por site tem prioridade acima dos bloqueios e some ao desligar', async () => {
  const s=sandbox();
  await s.send({tipo:'CONFIG_ANTIRASTREIO',habilitar:true});
  const r=await s.send({tipo:'EDITAR_SITES',acao:'adicionar',dominio:'g1.globo.com'});
  assert.equal(r.ok,true);
  assert.equal(s.dynamicRules.size,0);
  s.handlers.clicked();await s.flush();
  assert.equal(s.dynamicRules.size,1);
  const rule=[...s.dynamicRules.values()][0];
  assert.equal(rule.priority,10);
  assert.equal(rule.action.type,'allow');
  assert.deepEqual([...rule.condition.initiatorDomains],['g1.globo.com']);
  s.handlers.clicked(); await s.flush();
  assert.equal(s.dynamicRules.size,0);
  assert.deepEqual(Array.from((await s.send({tipo:'ESTADO'})).sitesPermitidos),['g1.globo.com']);
});
test('não aceita caracteres perigosos, protocolos, curingas, TLD isolado ou listas grandes', async () => {
  const s=sandbox();
  for(const dominio of ['*.globo.com','com','com.br','bad..host.com','127.0.0.1','a.com/\n','']) {
    const result=await s.send({tipo:'EDITAR_SITES',acao:'adicionar',dominio});
    assert.equal(result.ok,false,dominio);
  }
  for(let i=0;i<20;i++) assert.equal((await s.send({tipo:'EDITAR_SITES',acao:'adicionar',dominio:`site${i}.example.com`})).ok,true);
  assert.equal((await s.send({tipo:'EDITAR_SITES',acao:'adicionar',dominio:'extra.example.com'})).ok,false);
  assert.equal(s.dynamicRules.size,0);
});
test('exceções são removíveis e normalizadas para minúsculas',async () => {
  const s=sandbox();
  await s.send({tipo:'EDITAR_SITES',acao:'adicionar',dominio:' G1.GLOBO.COM '});
  let r=await s.send({tipo:'EDITAR_SITES',acao:'adicionar',dominio:'g1.globo.com'});
  assert.deepEqual(Array.from(r.sitesPermitidos),['g1.globo.com']);
  r=await s.send({tipo:'EDITAR_SITES',acao:'remover',dominio:'g1.globo.com'});
  assert.deepEqual(Array.from(r.sitesPermitidos),[]);
});


test('camada experimental inicia desligada e só funciona com ON e filtro principal', async()=>{
 const s=sandbox();
 assert.equal((await s.send({tipo:'ESTADO'})).protecaoExperimental,false);
 let r=await s.send({tipo:'CONFIG_EXPERIMENTAL',habilitar:true});
 assert.equal(r.ok,true);
 s.handlers.clicked();await s.flush();
 assert.equal((await s.chrome.declarativeNetRequest.getEnabledRulesets()).length,0);
 await s.send({tipo:'CONFIG_ANTIRASTREIO',habilitar:true});
 assert.ok((await s.chrome.declarativeNetRequest.getEnabledRulesets()).includes('rastreadores-experimentais'));
 r=await s.send({tipo:'TESTAR_ANTIRASTREIO'});
 assert.equal(r.regraExperimental,true);
 s.handlers.clicked();await s.flush();
 assert.deepEqual(await s.chrome.declarativeNetRequest.getEnabledRulesets(),[]);
});

test('uma pausa por uma hora é criada no armazenamento da sessão e tem maior prioridade',async()=>{
 const s=sandbox();
 await s.send({tipo:'CONFIG_ANTIRASTREIO',habilitar:true});
 s.handlers.clicked();await s.flush();
 const r=await s.send({tipo:'EDITAR_PAUSAS',acao:'adicionar',dominio:'https://G1.GLOBO.COM/politica?utm_test=teste'});
 assert.equal(r.ok,true);
 assert.equal(s.session.pausasTemporariasSites[0].dominio,'g1.globo.com');
 assert.equal(s.session.pausasTemporariasSites[0].ate,s.getTime()+3600000);
 assert.ok(s.calls.alarm.some(a=>a.name==='expirar-pausas-sites'));
 const rule=[...s.dynamicRules.values()].find(r=>r.id===11100);
 assert.equal(rule.priority,10);
 assert.equal(rule.action.type,'allow');
 assert.deepEqual([...rule.condition.initiatorDomains],['g1.globo.com']);
 assert.equal(s.local.sitesPermitidos,undefined);
});

test('pausa expira automaticamente e não modifica exceções permanentes',async()=>{
 const s=sandbox();
 await s.send({tipo:'CONFIG_ANTIRASTREIO',habilitar:true});
 await s.send({tipo:'EDITAR_SITES',acao:'adicionar',dominio:'permanente.example.com'});
 s.handlers.clicked();await s.flush();
 await s.send({tipo:'EDITAR_PAUSAS',acao:'adicionar',dominio:'transitorio.example.com'});
 assert.equal(s.dynamicRules.size,2);
 s.setTime(s.getTime()+3600001);
 s.handlers.alarm({name:'expirar-pausas-sites'});await s.flush();
 assert.equal(s.dynamicRules.size,1);
 assert.deepEqual(Array.from((await s.send({tipo:'ESTADO'})).sitesPermitidos),['permanente.example.com']);
 assert.equal((await s.send({tipo:'ESTADO'})).pausasTemporarias.length,0);
});

test('OFF não aplica exceção temporária, mas mantém pausa até expiração',async()=>{
 const s=sandbox();
 await s.send({tipo:'CONFIG_ANTIRASTREIO',habilitar:true});
 await s.send({tipo:'EDITAR_PAUSAS',acao:'adicionar',dominio:'x.example.com'});
 assert.equal(s.dynamicRules.size,0);
 s.handlers.clicked();await s.flush();assert.equal(s.dynamicRules.size,1);
 s.handlers.clicked();await s.flush();assert.equal(s.dynamicRules.size,0);
 assert.equal((await s.send({tipo:'ESTADO'})).pausasTemporarias.length,1);
});

test('aceita URL com HTTP/HTTPS sem salvar caminho e rejeita entrada perigosa',async()=>{
 const s=sandbox();
 const r=await s.send({tipo:'EDITAR_SITES',acao:'adicionar',dominio:'https://www.Example.COM:8443/path?tracking=1'});
 assert.equal(r.ok,true);
 assert.deepEqual(Array.from(r.sitesPermitidos),['www.example.com']);
 for(const dominio of ['file:///a.html','https://u:p@teste.com/','https://com.br/a','https://example.com@evil.com/','a.example.com/pasta','*.example.com','https://localhost/','https://127.0.0.1/a','https://bad..example.com/a']) {
  const resultado=await s.send({tipo:'EDITAR_PAUSAS',acao:'adicionar',dominio});
  assert.equal(resultado.ok,false,dominio);
 }
});

test('pausa renova prazo sem duplicar, pode ser removida e limita quantidade',async()=>{
 const s=sandbox();
 await s.send({tipo:'EDITAR_PAUSAS',acao:'adicionar',dominio:'x.example.com'});
 s.setTime(s.getTime()+12345);
 const r=await s.send({tipo:'EDITAR_PAUSAS',acao:'adicionar',dominio:'x.example.com'});
 assert.equal(r.pausasTemporarias.length,1);
 assert.equal(r.pausasTemporarias[0].ate,s.getTime()+3600000);
 for(let i=0;i<9;i++) assert.equal((await s.send({tipo:'EDITAR_PAUSAS',acao:'adicionar',dominio:`s${i}.example.com`})).ok,true);
 assert.equal((await s.send({tipo:'EDITAR_PAUSAS',acao:'adicionar',dominio:'extra.example.com'})).ok,false);
 const rem=await s.send({tipo:'EDITAR_PAUSAS',acao:'remover',dominio:'x.example.com'});
 assert.equal(rem.pausasTemporarias.length,9);
});

test('reinstalar/reiniciar limpa pausas da sessão e todas as regras dinâmicas',async()=>{
 const s=sandbox();
 await s.send({tipo:'CONFIG_ANTIRASTREIO',habilitar:true});
 await s.send({tipo:'EDITAR_PAUSAS',acao:'adicionar',dominio:'x.example.com'});
 s.handlers.clicked();await s.flush();
 assert.equal(s.dynamicRules.size,1);
 s.handlers.startup();await s.flush();
 assert.equal(s.dynamicRules.size,0);
 assert.equal(s.session.pausasTemporariasSites,undefined);
});
