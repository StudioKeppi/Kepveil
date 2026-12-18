'use strict';
const {test}=require('node:test'), assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),manifest=require('../manifest.json');
const langs=['pt_BR','en','es','fr','de','it','ru','zh_CN','ja','ko'];
test('ten Chrome locales have valid messages',()=>{
 assert.equal(manifest.version,'6.7.0');
 assert.equal(manifest.default_locale,'en');
 for(const l of langs){const f=JSON.parse(fs.readFileSync(path.join(root,'_locales',l,'messages.json'),'utf8'));for(const k of ['appName','appDescription','actionTitle','toggleDescription','onTitle','offTitle'])assert.ok(f[k]?.message);}
});
test('ten language choices persist locally without remote calls',()=>{
 const html=fs.readFileSync(path.join(root,'opcoes.html'),'utf8');
 const script=fs.readFileSync(path.join(root,'i18n.js'),'utf8');
 assert.equal((html.match(/<option value="(?:pt_BR|en|es|fr|de|it|ru|zh_CN|ja|ko)">/g)||[]).length,10);
 assert.match(script,/chrome.storage.local.set/);
 assert.doesNotMatch(script,/\bfetch\s*\(|XMLHttpRequest|sendBeacon/);
});
