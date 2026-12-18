/* Testes estáticos do menu Studio Keppi, sem navegação real. */
'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.join(__dirname,'..');
const html = fs.readFileSync(path.join(root,'opcoes.html'),'utf8');
const css = fs.readFileSync(path.join(root,'opcoes.css'),'utf8');
const js = fs.readFileSync(path.join(root,'opcoes.js'),'utf8');
const manifest = JSON.parse(fs.readFileSync(path.join(root,'manifest.json'),'utf8'));
const expectedIconHashes = {
  "icons/off128.png": "9b38974283152ff6b979a271c36686ce0eca82543d808bbef161c81fb1321431",
  "icons/off16.png": "c3ab0206016c773c24e27429f21eca3517c52a9395847cd69fbd02d3b684a9b6",
  "icons/off32.png": "e1e8036b7bee948e57b18e54994ef44476c6ced7c3db13a97691b8650ff72ab1",
  "icons/off48.png": "d3ed6d429612ec5c1f2d9edd6a4cf662571600706f8aebe3e5d9a4eb7ca6e1d1",
  "icons/on128.png": "3a41de3ac3aef4a13a8ab0cb4b1d0d3523e90cbc3a4c262dfca99d6b8549c7cb",
  "icons/on16.png": "1bb075c2e639998b88f0c89bf0bacc9ee916f4fe0ac705561aeb2a8c34903552",
  "icons/on32.png": "2f0cf30809d097859e2a1cc3881a24fbf3a9ad6606ed645ce19cc6ea8a4fa4e3",
  "icons/on48.png": "eff55ad46ee6f57f21d6821b906e1eafee32be37cd4212318de830bbf4f0a642",
};

test('assinatura de produto é Studio Keppi e versão é 6.7.0', () => {
  assert.equal(manifest.version,'6.7.0');
  assert.equal(manifest.description,'__MSG_appDescription__'); assert.match(fs.readFileSync(path.join(root,'_locales/en/messages.json'),'utf8'),/Studio Keppi/);
  assert.match(html,/STUDIO.*KEPPI/);
  for (const content of [html,js,manifest.description, manifest.action.default_title]) {
    assert.doesNotMatch(content,/@endelkeppi/i);
  }
});
test('perfil GitHub conectado está presente sem publicar a extensão', () => {
  assert.equal((html.match(/https:\/\/github\.com\/StudioKeppi/g)||[]).length,2);
  assert.match(html,/rel="noopener noreferrer"/);
});
test('painel contém estado, sessão temporária e limpeza, sem popup ou atalhos de abas', () => {
  assert.equal(manifest.action.default_popup,undefined);
  for(const id of ['stateText','badge','stateDot','range','downloads','temporary','temporaryMessage','tracking','trackingMessage','testTracking','testTrackingMessage','clear','message']) {
    assert.match(html,new RegExp(`id="${id}"`));
  }
  assert.doesNotMatch(html,/Minimizar Chrome|Fechar guia|Trocar aba/);
  assert.match(html,/<option value="hoje" selected>/);
  assert.doesNotMatch(html,/<input id="cookies"/);
  assert.match(html,/pelo ícone na barra do Chrome|abre no ON/i);
});
test('interface utiliza cores institucionais, respeita movimento reduzido e mantém lógica do modo', () => {
  assert.match(css,/#23282D/i);
  assert.match(css,/#377568/i);
  assert.doesNotMatch(css,/#A58A60/i);
  assert.match(css,/@media\(max-width:480px\)/);
  assert.match(js,/enviar\('ESTADO'\)/);
  assert.match(js,/enviar\('LIMPAR'/);
  assert.match(js,/CONFIG_SESSAO/);
  assert.match(js,/stateDot/);
});
test('ícones ON/OFF recoloridos preservam os caminhos e arquivos previstos', () => {
  for(const [file, expected] of Object.entries(expectedIconHashes)) {
    const hash=crypto.createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex');
    assert.equal(hash,expected,file);
  }
});

test('opções abrem incorporadas em Saiba mais, sem nova guia', () => {
  assert.deepEqual(manifest.options_ui,{page:'opcoes.html',open_in_tab:false});
  assert.match(html,/Saiba mais/);
  assert.match(html,/Permitir no modo anônimo/);
});
test('não oferece apagar cookies nem sessões antigas', () => {
  assert.doesNotMatch(html,/<input[^>]*id="cookies"/);
  assert.match(html,/Cookies e contas existentes são preservados/i);
  const bg=fs.readFileSync(path.join(root,'background.js'),'utf8');
  assert.doesNotMatch(bg,/removeCookies|removeCache|removeLocalStorage|deleteAll\(/);
});


test('anti-rastreio só bloqueia terceiros por regras estáticas, opcional e sem host access', () => {
  const rules=JSON.parse(fs.readFileSync(path.join(root,'regras-rastreadores.json'),'utf8'));
  assert.ok(rules.length >= 8);
  assert.equal(manifest.declarative_net_request.rule_resources[0].enabled,false);
  assert.equal(manifest.declarative_net_request.rule_resources[0].id,'rastreadores');
  assert.equal(manifest.host_permissions,undefined);
  for(const rule of rules) {
    assert.equal(rule.action.type,'block');
    assert.equal(rule.condition.domainType,'thirdParty');
    assert.ok(rule.condition.urlFilter.startsWith('||'));
  }
  assert.match(js,/CONFIG_ANTIRASTREIO/);
  assert.match(html,/Não oculta a navegação da rede da empresa/);
});


test('diagnóstico fica no painel e é identificado como teste simulado', () => {
  assert.match(html,/Verificar bloqueio/);
  assert.match(html,/não o monitoramento da empresa/);
  assert.match(js,/TESTAR_ANTIRASTREIO/);
  assert.doesNotMatch(css,/#A58A60/i);
});

test('camada extra é estática, opt-in, restrita a terceiros', () => {
  const rules=JSON.parse(fs.readFileSync(path.join(root,'regras-rastreadores-extra.json'),'utf8'));
  assert.equal(rules.length,9);
  assert.equal(manifest.declarative_net_request.rule_resources[1].enabled,false);
  for (const r of rules) {
    assert.equal(r.action.type,'block');
    assert.equal(r.condition.domainType,'thirdParty');
    assert.equal(r.priority,1);
  }
  assert.match(html,/id="expanded"/);
  assert.match(html,/Sites permitidos/);
  assert.match(js,/CONFIG_AMPLIADA/);
  assert.match(js,/EDITAR_SITES/);
});
test('nenhuma URL de telemetria ou rede externa no código de proteção', () => {
 const bg=fs.readFileSync(path.join(root,'background.js'),'utf8');
 assert.doesNotMatch(bg,/\bfetch\s*\(/);
 assert.doesNotMatch(bg,/XMLHttpRequest|navigator\.sendBeacon/);
 assert.equal(manifest.host_permissions,undefined);
});


test('terceira camada experimental está desligada por padrão e restrita a terceiros',()=>{
 const conjunto=JSON.parse(fs.readFileSync(path.join(root,'regras-rastreadores-experimentais.json'),'utf8'));
 assert.equal(conjunto.length,8);
 assert.equal(manifest.declarative_net_request.rule_resources[2].enabled,false);
 assert.equal(manifest.declarative_net_request.rule_resources[2].id,'rastreadores-experimentais');
 for(const regra of conjunto){
   assert.equal(regra.action.type,'block');assert.equal(regra.condition.domainType,'thirdParty');
   assert.equal(regra.priority,1);assert.ok(regra.condition.urlFilter.startsWith('||'));
 }
 assert.match(html,/id="experimental"/);
 assert.match(js,/CONFIG_EXPERIMENTAL/);
});

test('menu oferece pausa por 1h, exceção permanente e colagem de URL',()=>{
 for(const id of ['pauseSite','pauseList','siteDomain','addSite','siteList']) assert.match(html,new RegExp(`id="${id}"`));
 assert.match(html,/Pausar por 1 hora/);
 assert.match(html,/Permitir sempre/);
 assert.match(js,/EDITAR_PAUSAS/);
 assert.match(js,/mostrarPausas/);
});
