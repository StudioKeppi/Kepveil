/** KEPVEIL | Studio Keppi | Studio Keppi */
'use strict';
const elemento = id => document.getElementById(id);
function mostrarAviso(mensagem, erro = false) {
  const aviso = elemento('message');
  aviso.textContent = mensagem;
  aviso.className = `feedback${erro ? ' feedback--error' : ''}`;
  aviso.hidden = false;
}
async function enviar(tipo, extra = {}) {
  const resposta = await chrome.runtime.sendMessage({tipo, ...extra});
  if (!resposta?.ok) throw new Error(resposta?.erro || 'Não foi possível completar a operação.');
  return resposta;
}
function atualizarEstado(ativo) {
  elemento('stateText').textContent = ativo ? 'Limpeza ligada' : 'Limpeza desligada';
  elemento('badge').textContent = ativo ? 'ON' : 'OFF';
  elemento('badge').className = `state-chip${ativo ? ' state-chip--on' : ''}`;
  elemento('stateDot').className = `state-dot${ativo ? ' state-dot--on' : ''}`;
}
elemento('testTracking').addEventListener('click', async () => {
  const botao = elemento('testTracking');
  const aviso = elemento('testTrackingMessage');
  botao.disabled = true;
  aviso.hidden = true;
  try {
    const resposta = await enviar('TESTAR_ANTIRASTREIO');
    const textos = {
      'desligado': 'O anti-rastreio está desligado. Ative a opção e o ON pelo ícone para testar.',
      'confirmado': 'Regra de bloqueio confirmada em teste local simulado. Isso não testa o tráfego corporativo.',
      'nao-confirmado': 'A regra não correspondeu ao teste simulado. Verifique a instalação da extensão.',
      'indisponivel': 'Este Chrome não permite o teste simulado. Confira as requisições bloqueadas em F12 → Network.'
    };
    aviso.className = 'feedback' + (resposta.resultado === 'nao-confirmado' ? ' feedback--error' : '');
    let texto = textos[resposta.resultado] || 'Resposta de diagnóstico não reconhecida.';
    if (resposta.ampliada) texto += resposta.regraExtra
      ? ' Proteção ampliada também confirmada no teste local.'
      : ' A regra ampliada não pôde ser confirmada no teste local.';
    if (resposta.experimental) texto += resposta.regraExperimental
      ? ' Camada experimental também confirmada.'
      : ' Camada experimental não pôde ser confirmada no teste local.';
    aviso.textContent = texto;
  } catch (erro) {
    aviso.className = 'feedback feedback--error';
    aviso.textContent = erro.message || String(erro);
  } finally {
    aviso.hidden = false;
    botao.disabled = false;
  }
});
elemento('clear').addEventListener('click', async () => {
  const periodo = elemento('range').value;
  const downloads = elemento('downloads').checked;
  const intervalo = periodo === 'hoje' ? 'desde 00h de hoje' : periodo === '1h' ? 'da última hora, limitado a hoje' : 'dos últimos 15 minutos, limitado a hoje';
  if (!confirm(`Apagar visitas do histórico ${intervalo}?\n\nRegistros anteriores a hoje NÃO serão selecionados.\n${downloads ? '\nA lista de downloads também será limpa nesse período (os arquivos continuam salvos).' : ''}`)) return;
  elemento('clear').disabled = true;
  elemento('message').hidden = true;
  try {
    await enviar('LIMPAR', {periodo, downloads});
    mostrarAviso('Limpeza concluída para o período escolhido.');
  } catch (erro) {
    mostrarAviso(erro.message || String(erro), true);
  } finally {
    elemento('clear').disabled = false;
  }
});
chrome.storage.onChanged.addListener((mudancas, area) => {
  if (area === 'session' && mudancas.modoAtivadoEm) atualizarEstado(Number.isFinite(mudancas.modoAtivadoEm.newValue));
});
elemento('temporary').addEventListener('change', async () => {
  const caixa = elemento('temporary');
  const habilitar = caixa.checked;
  caixa.disabled = true;
  elemento('temporaryMessage').hidden = true;
  try {
    const resultado = await enviar('CONFIG_SESSAO', {habilitar});
    caixa.checked = resultado.sessaoTemporaria;
    const aviso = elemento('temporaryMessage');
    aviso.hidden = false;
    aviso.className = 'feedback';
    aviso.textContent = 'Preferência salva. Será aplicada na próxima vez que você ligar pelo ícone.';
  } catch (erro) {
    caixa.checked = !habilitar;
    const aviso = elemento('temporaryMessage');
    aviso.hidden = false;
    aviso.className = 'feedback feedback--error';
    aviso.textContent = erro.message || String(erro);
  } finally {
    caixa.disabled = false;
  }
});
elemento('tracking').addEventListener('change', async () => {
  const caixa = elemento('tracking');
  const habilitar = caixa.checked;
  caixa.disabled = true;
  const aviso = elemento('trackingMessage');
  aviso.hidden = true;
  try {
    const resultado = await enviar('CONFIG_ANTIRASTREIO', {habilitar});
    caixa.checked = resultado.protecaoAntirrastreio;
    aviso.className = 'feedback';
    aviso.textContent = habilitar
      ? (resultado.protecaoAtiva ? 'Proteção anti-rastreio ativa enquanto ON.' : 'Preferência salva. A proteção atuará ao ligar ON.')
      : 'Proteção anti-rastreio desativada.';
  } catch (erro) {
    caixa.checked = !habilitar;
    aviso.className = 'feedback feedback--error';
    aviso.textContent = erro.message || String(erro);
  } finally {
    aviso.hidden = false;
    caixa.disabled = false;
  }
});
enviar('ESTADO').then(resposta => {
  atualizarEstado(resposta.ativo);
  elemento('temporary').checked = resposta.sessaoTemporaria;
  elemento('tracking').checked = resposta.protecaoAntirrastreio;
  elemento('expanded').checked = resposta.protecaoAmpliada;
  elemento('experimental').checked = resposta.protecaoExperimental;
  mostrarSites(resposta.sitesPermitidos || []);
  mostrarPausas(resposta.pausasTemporarias || []);
}).catch(erro => mostrarAviso(erro.message || String(erro), true));

function mostrarPausas(pausas) {
  const lista = elemento('pauseList');
  lista.replaceChildren();
  if (!pausas.length) {
    const vazio = document.createElement('li'); vazio.className='site-empty';
    vazio.textContent='Nenhuma pausa temporária.'; lista.append(vazio); return;
  }
  for (const pausa of pausas) {
    const item=document.createElement('li');
    const titulo=document.createElement('span');
    const restantes=Math.max(1,Math.ceil((pausa.ate-Date.now())/60000));
    titulo.textContent=`${pausa.dominio} · ${restantes} min restantes`;
    const remover=document.createElement('button');remover.type='button';remover.textContent='Remover';
    remover.addEventListener('click',async()=>{
      remover.disabled=true;
      try {const r=await enviar('EDITAR_PAUSAS',{acao:'remover',dominio:pausa.dominio}); mostrarPausas(r.pausasTemporarias);}
      catch(erro){mostrarAviso(erro.message||String(erro),true);remover.disabled=false;}
    });
    item.append(titulo,remover);lista.append(item);
  }
}
function mostrarSites(sites) {
  const lista = elemento('siteList');
  lista.replaceChildren();
  if (!sites.length) {
    const vazio = document.createElement('li');
    vazio.className = 'site-empty';
    vazio.textContent = 'Nenhum site permitido.';
    lista.append(vazio);
    return;
  }
  for (const dominio of sites) {
    const item = document.createElement('li');
    const titulo = document.createElement('span');
    titulo.textContent = dominio;
    const remover = document.createElement('button');
    remover.type = 'button';
    remover.textContent = 'Remover';
    remover.addEventListener('click', async () => {
      remover.disabled = true;
      try { const r = await enviar('EDITAR_SITES', {acao:'remover', dominio}); mostrarSites(r.sitesPermitidos); }
      catch (erro) { mostrarAviso(erro.message || String(erro), true); remover.disabled = false; }
    });
    item.append(titulo, remover);
    lista.append(item);
  }
}
elemento('expanded').addEventListener('change', async () => {
  const caixa = elemento('expanded');
  const valor = caixa.checked;
  caixa.disabled = true;
  try {
    const r = await enviar('CONFIG_AMPLIADA', {habilitar:valor});
    caixa.checked = r.protecaoAmpliada;
    const aviso = elemento('expandedMessage');
    aviso.textContent = valor ? 'Proteção ampliada habilitada; atua apenas quando o ON e o anti-rastreio estão ligados.' : 'Proteção ampliada desativada.';
    aviso.className = 'feedback'; aviso.hidden = false;
  } catch (erro) {
    caixa.checked = !valor;
    const aviso = elemento('expandedMessage');
    aviso.textContent = erro.message || String(erro);
    aviso.className = 'feedback feedback--error'; aviso.hidden = false;
  } finally {caixa.disabled = false;}
});
elemento('addSite').addEventListener('click', async () => {
  const campo = elemento('siteDomain');
  const btn = elemento('addSite');
  const aviso = elemento('siteMessage');
  btn.disabled = true; aviso.hidden = true;
  try {
    const r = await enviar('EDITAR_SITES',{acao:'adicionar', dominio:campo.value});
    campo.value = '';
    mostrarSites(r.sitesPermitidos);
    aviso.textContent = 'Site adicionado às exceções locais.'; aviso.className = 'feedback';
  } catch (erro) {aviso.textContent = erro.message || String(erro); aviso.className = 'feedback feedback--error';}
  finally {btn.disabled = false; aviso.hidden = false;}
});

// A camada experimental não modifica as preferências do filtro básico e só opera em ON.
elemento('experimental').addEventListener('change', async () => {
  const caixa=elemento('experimental');const habilitar=caixa.checked;
  const aviso=elemento('experimentalMessage');caixa.disabled=true;aviso.hidden=true;
  try {
    const r=await enviar('CONFIG_EXPERIMENTAL',{habilitar});caixa.checked=r.protecaoExperimental;
    aviso.className='feedback';
    aviso.textContent=habilitar ? 'Camada experimental habilitada para os próximos testes. Ativa apenas com ON.' : 'Camada experimental desativada.';
  } catch(erro) {
    caixa.checked=!habilitar;aviso.className='feedback feedback--error';aviso.textContent=erro.message||String(erro);
  } finally {caixa.disabled=false;aviso.hidden=false;}
});
elemento('pauseSite').addEventListener('click',async()=>{
  const campo=elemento('siteDomain');const botao=elemento('pauseSite');const aviso=elemento('siteMessage');
  botao.disabled=true;aviso.hidden=true;
  try {
    const r=await enviar('EDITAR_PAUSAS',{acao:'adicionar',dominio:campo.value});
    campo.value='';mostrarPausas(r.pausasTemporarias);
    aviso.textContent='Anti-rastreio pausado neste site por 1 hora. A pausa expira automaticamente.';
    aviso.className='feedback';
  } catch(erro) {aviso.textContent=erro.message||String(erro);aviso.className='feedback feedback--error';}
  finally {aviso.hidden=false;botao.disabled=false;}
});
