'use strict';
{
  const VERSAO = '2026-12-28.6';
  const $ = id => document.getElementById(id);

  // ---------- armazenamento local ----------
  const LS = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sem armazenamento */ } }
  };
  const PADRAO = { raio: 120, wiki: true, voz: '', vel: 1 };
  const cfg = Object.assign({}, PADRAO, LS.get('gj.cfg', {}));
  const salvarCfg = () => LS.set('gj.cfg', cfg);
  let narrados = LS.get('gj.narrados', {});           // id -> momento em que foi narrado
  const REPETIR_APOS = 8 * 3600e3;                    // não repete o mesmo lugar por 8 horas

  const lugares = (window.LUGARES || []).map(l => Object.assign({ fonte: 'roteiro' }, l));

  const st = {
    iniciado: false, real: null, sim: null, watchId: null, wake: null, gpsMsg: '',
    fila: [], atual: null, ultimo: null, partes: [], idx: 0, pausado: false, token: 0,
    wiki: new Map(), wikiUlt: null, buscando: false, wikiMsg: '', vozes: []
  };

  // ---------- utilidades ----------
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function dist(a, b) {
    const R = 6371000, r = Math.PI / 180;
    const dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function fmtDist(m) {
    if (m < 1000) return Math.max(10, Math.round(m / 10) * 10) + ' m';
    if (m < 100000) return (m / 1000).toFixed(m < 10000 ? 1 : 0).replace('.', ',') + ' km';
    return Math.round(m / 1000).toLocaleString('pt-BR') + ' km';
  }
  const posicao = () => st.sim || st.real;
  const recente = id => narrados[id] && Date.now() - narrados[id] < REPETIR_APOS;
  const todos = () => lugares.concat([...st.wiki.values()]);
  const achar = id => todos().find(l => l.id === id);

  // Tira os macrons (ō, ū) que atrapalham a voz e divide em frases curtas.
  const paraFala = t => t.normalize('NFD').replace(/\u0304/g, '').normalize('NFC');
  const frases = t => (t.match(/[^.!?…]+[.!?…]*["”']?\s*/g) || [t]).map(s => s.trim()).filter(Boolean);
  const textoDe = item => item.texto;

  // ---------- voz ----------
  const temVoz = 'speechSynthesis' in window;

  function carregarVozes() {
    if (!temVoz) return;
    const todas = speechSynthesis.getVoices();
    const pt = todas.filter(v => /^pt/i.test(v.lang));
    // Ordem: português do Brasil primeiro, depois a melhor qualidade (Premium > Aprimorada > padrão).
    pt.sort((a, b) => (/br/i.test(b.lang) - /br/i.test(a.lang)) || (qualidade(b) - qualidade(a)) || a.name.localeCompare(b.name));
    // Chave única de cada voz, mesmo quando o iPhone repete nome e identificador.
    const vistos = {};
    st.vozes = pt.map(v => { const n = (vistos[v.voiceURI] = (vistos[v.voiceURI] || 0) + 1); return { v, chave: v.voiceURI + '#' + n }; });
    const nomes = {};
    st.vozes.forEach(x => { const k = x.v.name + x.v.lang; nomes[k] = (nomes[k] || 0) + 1; });
    const cont = {};
    const sel = $('voz');
    sel.innerHTML = st.vozes.length
      ? st.vozes.map(x => {
          const k = x.v.name + x.v.lang;
          const q = ['', ' · Aprimorada', ' · Premium'][qualidade(x.v)];
          const extra = !q && nomes[k] > 1 ? ` · opção ${(cont[k] = (cont[k] || 0) + 1)}` : '';
          return `<option value="${esc(x.chave)}">${esc(x.v.name)} (${esc(x.v.lang)})${q}${extra}</option>`;
        }).join('')
      : '<option value="">Voz padrão do aparelho</option>';
    const e = escolhida();
    if (e) sel.value = e.chave;
  }
  function qualidade(v) {
    const s = (v.voiceURI + ' ' + v.name).toLowerCase();
    return /premium/.test(s) ? 2 : /enhanced|aprimorad/.test(s) ? 1 : 0;
  }
  function escolhida() {
    return st.vozes.find(x => x.chave === cfg.voz)
      || st.vozes.find(x => x.v.voiceURI === cfg.voz)
      || st.vozes.find(x => /pt[-_]br/i.test(x.v.lang))
      || st.vozes[0] || null;
  }
  function vozEscolhida() { const e = escolhida(); return e ? e.v : null; }

  function pararFala() {
    st.token++;
    if (temVoz) speechSynthesis.cancel();
  }

  function enfileirar(item, agora) {
    if (!item) return;
    if (!agora && (st.atual && st.atual.id === item.id)) return;
    st.fila = st.fila.filter(i => i.id !== item.id);
    if (agora) {
      st.fila.unshift(item);
      pararFala();
      st.atual = null;
      st.pausado = false;
      setTimeout(proximo, 80);
    } else {
      st.fila.push(item);
      if (!st.atual && !st.pausado) proximo();
    }
    render();
  }

  function proximo() {
    if (st.atual || st.pausado) return;
    const item = st.fila.shift();
    if (!item) { render(); return; }
    st.atual = item;
    st.ultimo = item;
    narrados[item.id] = Date.now();
    LS.set('gj.narrados', narrados);
    const intro = item.fonte === 'wiki' ? `Perto de você: ${item.nome}. ` : `${item.nome}. `;
    st.partes = frases(paraFala(intro + textoDe(item)));
    st.idx = 0;
    render();
    falarParte();
  }

  function falarParte() {
    if (!st.atual || st.pausado) return;
    if (!temVoz) { st.atual = null; render(); return; }
    if (st.idx >= st.partes.length) {
      const t = ++st.token;
      st.atual = null;
      render();
      setTimeout(() => { if (t === st.token) proximo(); }, 1200);
      return;
    }
    const u = new SpeechSynthesisUtterance(st.partes[st.idx]);
    u.lang = 'pt-BR';
    const v = vozEscolhida();
    if (v) u.voice = v;
    u.rate = cfg.vel;
    const t = ++st.token;
    u.onend = () => { if (t !== st.token) return; st.idx++; falarParte(); };
    u.onerror = e => {
      if (t !== st.token || e.error === 'interrupted' || e.error === 'canceled') return;
      st.idx++; falarParte();
    };
    speechSynthesis.speak(u);
  }

  function pausarOuContinuar() {
    if (st.pausado) {
      st.pausado = false;
      if (st.atual) falarParte(); else proximo();
    } else if (st.atual) {
      st.pausado = true;
      pararFala();
    }
    render();
  }
  function pular() { st.pausado = false; pararFala(); st.atual = null; proximo(); render(); }
  function repetir() { const it = st.atual || st.ultimo; if (it) enfileirar(it, true); }

  // ---------- GPS ----------
  function iniciarGPS() {
    if (!('geolocation' in navigator)) { st.gpsMsg = 'Este navegador não oferece GPS.'; render(); return; }
    st.gpsMsg = 'Procurando sinal do GPS…';
    st.watchId = navigator.geolocation.watchPosition(p => {
      st.real = { lat: p.coords.latitude, lon: p.coords.longitude, acc: p.coords.accuracy };
      st.gpsMsg = '';
      if (!st.sim) atualizar();
      else render();
    }, e => {
      if (e.code === 1) st.gpsMsg = 'Localização negada. Veja "GPS negado?" nas dicas, no fim da página.';
      else if (e.code === 2) st.gpsMsg = 'GPS indisponível no momento. Tentando de novo…';
      else st.gpsMsg = 'Procurando sinal do GPS…';
      render();
    }, { enableHighAccuracy: true, maximumAge: 5000, timeout: 30000 });
  }
  function pararGPS() {
    if (st.watchId != null) navigator.geolocation.clearWatch(st.watchId);
    st.watchId = null;
  }

  async function manterTelaAcesa() {
    try { if ('wakeLock' in navigator && !st.wake) { st.wake = await navigator.wakeLock.request('screen'); st.wake.addEventListener('release', () => { st.wake = null; }); } }
    catch { st.wake = null; }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && st.iniciado) manterTelaAcesa();
  });

  function iniciar() {
    if (st.iniciado) { encerrar(); return; }
    st.iniciado = true;
    // Pede ao iPhone para tratar o som como reprodução (ajuda com o modo silencioso).
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* sem suporte */ }
    // A primeira fala precisa acontecer dentro do toque, para liberar o som no iPhone.
    if (temVoz) {
      const u = new SpeechSynthesisUtterance('Guia iniciado. Boa viagem!');
      u.lang = 'pt-BR'; const v = vozEscolhida(); if (v) u.voice = v; u.rate = cfg.vel;
      speechSynthesis.speak(u);
    }
    manterTelaAcesa();
    if (!st.sim) iniciarGPS();
    atualizar();
  }
  function encerrar() {
    st.iniciado = false;
    pararGPS();
    pararFala();
    st.fila = []; st.atual = null; st.pausado = false;
    if (st.wake) { st.wake.release().catch(() => {}); st.wake = null; }
    render();
  }

  // ---------- verificar o que está perto ----------
  const pertoDoRoteiro = w => lugares.some(l => dist(l, w) < Math.max(100, l.raio || 0));

  function verificar() {
    const p = posicao();
    if (!st.iniciado || !p || p.acc > 100) return;
    const naFila = id => (st.atual && st.atual.id === id) || st.fila.some(i => i.id === id);
    lugares
      .map(l => ({ l, d: dist(p, l) }))
      .filter(x => x.d <= (x.l.raio || cfg.raio) && !recente(x.l.id) && !naFila(x.l.id))
      .sort((a, b) => a.d - b.d)
      .forEach(x => enfileirar(x.l));
    if (cfg.wiki && st.fila.length < 2) {
      const w = [...st.wiki.values()]
        .map(l => ({ l, d: dist(p, l) }))
        .filter(x => x.d <= cfg.raio && !recente(x.l.id) && !naFila(x.l.id) && !pertoDoRoteiro(x.l))
        .sort((a, b) => a.d - b.d)[0];
      if (w) enfileirar(w.l);
    }
  }

  // ---------- Wikipédia ----------
  function limpar(t, n) {
    let s = t, antes;
    do { antes = s; s = s.replace(/\s*\([^()]*\)/g, '').replace(/\s*\[[^\[\]]*\]/g, ''); } while (s !== antes);
    s = s.replace(/\s+/g, ' ').replace(/\s+([,.;:])/g, '$1').trim();
    return frases(s).slice(0, n).join(' ');
  }

  async function buscarWiki() {
    const p = posicao();
    if (!cfg.wiki || !p || st.buscando || p.acc > 300) return;
    if (st.wikiUlt && dist(p, st.wikiUlt) < 200 && Date.now() - st.wikiUlt.t < 5 * 60e3) return;
    st.buscando = true;
    const url = 'https://pt.wikipedia.org/w/api.php?' + new URLSearchParams({
      action: 'query', format: 'json', formatversion: '2', origin: '*',
      generator: 'geosearch', ggscoord: `${p.lat}|${p.lon}`, ggsradius: '1500', ggslimit: '20',
      prop: 'coordinates|extracts|pageimages', exintro: '1', explaintext: '1', exlimit: '20',
      piprop: 'thumbnail|name', pithumbsize: '640', pilimit: '20'
    });
    try {
      const r = await fetch(url);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json();
      const paginas = (j.query && j.query.pages) || [];
      for (const pg of paginas) {
        const c = pg.coordinates && pg.coordinates[0];
        if (!c || !pg.extract || /^(Estação|Linha|Lista) /i.test(pg.title)) continue;
        const texto = limpar(pg.extract, 5);
        if (texto.length < 40) continue;
        st.wiki.set('w' + pg.pageid, {
          id: 'w' + pg.pageid, nome: pg.title, lat: c.lat, lon: c.lon, fonte: 'wiki',
          texto,
          url: 'https://pt.wikipedia.org/?curid=' + pg.pageid,
          foto: pg.thumbnail ? { src: pg.thumbnail.source, arquivo: pg.pageimage || '' } : null
        });
      }
      for (const [k, w] of st.wiki) if (dist(p, w) > 5000) st.wiki.delete(k);
      st.wikiUlt = { lat: p.lat, lon: p.lon, t: Date.now() };
      st.wikiMsg = paginas.length ? '' : 'Nenhum artigo da Wikipédia em português marcado aqui perto.';
    } catch {
      st.wikiMsg = 'Não consegui consultar a Wikipédia agora (sem internet?). Os lugares do roteiro continuam funcionando.';
      st.wikiUlt = { lat: p.lat, lon: p.lon, t: Date.now() - 4 * 60e3 }; // tenta de novo em 1 minuto
    } finally {
      st.buscando = false;
      verificar();
      render();
    }
  }

  function atualizar() {
    verificar();
    buscarWiki();
    render();
  }

  // ---------- fotos ----------
  // Busca na Wikipédia em inglês a foto de cada lugar do roteiro: pelo título (campo wiki) ou,
  // sem título, pelo artigo com foto mais próximo das coordenadas. Guarda o resultado no celular.
  const FOTOS = 'gj.fotos.v1';
  const fotos = LS.get(FOTOS, {});
  let buscandoFotos = false;
  const fotoDe = item => item.foto || (fotos[item.id] && fotos[item.id].src ? fotos[item.id] : null);
  const API_EN = 'https://en.wikipedia.org/w/api.php?';
  const BASE_FOTO = { action: 'query', format: 'json', formatversion: '2', origin: '*', piprop: 'thumbnail|name', pithumbsize: '640' };

  async function buscarFotos() {
    if (buscandoFotos) return;
    const faltam = lugares.filter(l => !fotos[l.id] || (!fotos[l.id].src && Date.now() - fotos[l.id].t > 864e5));
    if (!faltam.length) { aquecerFotos(); return; }
    buscandoFotos = true;
    try {
      const comTitulo = faltam.filter(l => l.wiki);
      for (let i = 0; i < comTitulo.length; i += 40) {
        const lote = comTitulo.slice(i, i + 40);
        const r = await fetch(API_EN + new URLSearchParams(Object.assign({}, BASE_FOTO, {
          prop: 'pageimages', pilimit: '50', redirects: '1', titles: lote.map(l => l.wiki).join('|')
        })));
        const j = await r.json();
        const q = j.query || {};
        const mapa = {};
        (q.normalized || []).concat(q.redirects || []).forEach(n => { mapa[n.from] = n.to; });
        const final = t => { let x = t; for (let k = 0; k < 4 && mapa[x]; k++) x = mapa[x]; return x; };
        const pags = {};
        (q.pages || []).forEach(p => { pags[p.title] = p; });
        lote.forEach(l => { const p = pags[final(l.wiki)]; if (p && p.thumbnail) fotos[l.id] = { src: p.thumbnail.source, arquivo: p.pageimage || '' }; });
      }
      for (const l of faltam.filter(l => !(fotos[l.id] && fotos[l.id].src))) {
        const r = await fetch(API_EN + new URLSearchParams(Object.assign({}, BASE_FOTO, {
          prop: 'pageimages|coordinates', pilimit: '10', generator: 'geosearch',
          ggscoord: `${l.lat}|${l.lon}`, ggsradius: '300', ggslimit: '10'
        })));
        const j = await r.json();
        const ps = ((j.query && j.query.pages) || []).filter(p => p.thumbnail && p.coordinates && p.coordinates[0]);
        ps.sort((a, b) => dist(l, a.coordinates[0]) - dist(l, b.coordinates[0]));
        fotos[l.id] = ps[0] ? { src: ps[0].thumbnail.source, arquivo: ps[0].pageimage || '' } : { t: Date.now() };
      }
      LS.set(FOTOS, fotos);
      aquecerFotos();
    } catch { /* sem internet: tenta de novo na próxima abertura */ }
    finally { buscandoFotos = false; render(); }
  }

  // Baixa as fotos em segundo plano para ficarem guardadas (o sw.js as mantém no celular).
  let aquecidas = false;
  function aquecerFotos() {
    if (aquecidas) return;
    aquecidas = true;
    Object.values(fotos).forEach(f => { if (f.src) { const im = new Image(); im.src = f.src; } });
  }
  const creditoFoto = f => f.arquivo ? 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(f.arquivo.replace(/ /g, '_')) : 'https://commons.wikimedia.org';

  // ---------- desenho da tela ----------
  function linha(item, d) {
    const tocando = st.atual && st.atual.id === item.id;
    const partes = [];
    if (item.cidade) partes.push(esc(item.cidade));
    if (d != null) partes.push(fmtDist(d));
    if (recente(item.id)) partes.push('<span class="ouvido">já ouvido</span>');
    const tag = item.fonte === 'wiki' ? '<span class="tag">Wikipédia</span>' : '';
    const f = fotoDe(item);
    const mini = `<div class="mini">${f ? `<img src="${esc(f.src)}" alt="" loading="lazy" onerror="this.remove()">` : ''}</div>`;
    return `<li class="${tocando ? 'tocando' : ''}">${mini}
      <div class="info"><div class="nome">${esc(item.nome)}${tag}</div><div class="meta">${partes.join(' · ')}</div></div>
      <button type="button" data-ouvir="${esc(item.id)}">${tocando ? 'Tocando' : 'Ouvir'}</button></li>`;
  }

  function render() {
    const p = posicao();

    // status
    let s;
    if (st.sim) s = `Modo teste: você está "em" ${st.sim.nome}.`;
    else if (!st.iniciado) s = 'Toque em "Iniciar passeio" para começar.';
    else if (st.gpsMsg) s = st.gpsMsg;
    else if (p) s = p.acc > 100 ? `GPS impreciso (±${Math.round(p.acc)} m). Aguardando sinal melhor…` : `GPS ativo, precisão de ±${Math.round(p.acc)} m.`;
    else s = 'Procurando sinal do GPS…';
    $('status').textContent = s;

    const b = $('btnIniciar');
    b.textContent = st.iniciado ? 'Encerrar passeio' : 'Iniciar passeio';
    b.classList.toggle('ativo', st.iniciado);

    // narração atual
    const it = st.atual || st.ultimo;
    $('agora').hidden = !it;
    if (it) {
      $('agoraRotulo').textContent = st.atual ? (st.pausado ? 'Pausado' : 'Narrando agora') : 'Última narração';
      $('agoraNome').textContent = it.nome;
      const f = fotoDe(it);
      const fig = $('agoraFigura');
      if (f) {
        if ($('agoraFoto').getAttribute('src') !== f.src) $('agoraFoto').src = f.src;
        $('agoraCredito').href = creditoFoto(f);
        fig.hidden = false;
      } else fig.hidden = true;
      $('agoraTexto').textContent = textoDe(it);
      $('btnPausa').textContent = st.pausado ? 'Continuar' : 'Pausar';
      $('btnPausa').disabled = !st.atual;
      $('btnPular').disabled = !st.atual && !st.fila.length;
      $('fila').textContent = st.fila.length ? 'A seguir: ' + st.fila.map(i => i.nome).join(', ') : '';
    }

    // perto de você
    if (p) {
      const perto = todos()
        .filter(l => l.fonte === 'roteiro' || !pertoDoRoteiro(l))
        .map(l => ({ l, d: dist(p, l) }))
        .filter(x => x.d <= 3000)
        .sort((a, b) => a.d - b.d)
        .slice(0, 15);
      $('perto').innerHTML = perto.map(x => linha(x.l, x.d)).join('');
      $('pertoVazio').hidden = perto.length > 0;
      $('pertoVazio').textContent = 'Nenhum lugar conhecido num raio de 3 km.';
    }
    $('wikiInfo').textContent = cfg.wiki ? st.wikiMsg : '';

    // roteiro por cidade
    const cidades = [...new Set(lugares.map(l => l.cidade))];
    $('roteiro').innerHTML = cidades.map(c => `<h3 class="cidade">${esc(c)}</h3><ul class="lista">${
      lugares.filter(l => l.cidade === c).map(l => linha(l, p ? dist(p, l) : null)).join('')
    }</ul>`).join('');
  }

  // ---------- ajustes ----------
  function montarAjustes() {
    $('raio').value = String(cfg.raio);
    $('wiki').checked = cfg.wiki;
    $('vel').value = String(cfg.vel);
    $('velValor').textContent = cfg.vel.toFixed(2).replace('.', ',') + '×';
    const cidades = [...new Set(lugares.map(l => l.cidade))];
    $('sim').innerHTML = '<option value="">Desligado (usar o GPS do celular)</option>' + cidades.map(c =>
      `<optgroup label="${esc(c)}">${lugares.filter(l => l.cidade === c).map(l => `<option value="${esc(l.id)}">${esc(l.nome)}</option>`).join('')}</optgroup>`
    ).join('');
    $('versao').textContent = ' Versão ' + VERSAO + '.';
  }

  $('raio').addEventListener('change', e => { cfg.raio = Number(e.target.value); salvarCfg(); verificar(); render(); });
  $('wiki').addEventListener('change', e => { cfg.wiki = e.target.checked; salvarCfg(); if (cfg.wiki) { st.wikiUlt = null; buscarWiki(); } render(); });
  $('voz').addEventListener('change', e => { cfg.voz = e.target.value; salvarCfg(); });
  $('btnTestarVoz').addEventListener('click', () => {
    if (!temVoz) return;
    if (st.atual) st.pausado = true;
    pararFala();
    const u = new SpeechSynthesisUtterance('Olá! Esta é a voz que vai narrar o passeio pelo Japão. Bem-vindos a Quioto!');
    u.lang = 'pt-BR'; const v = vozEscolhida(); if (v) u.voice = v; u.rate = cfg.vel;
    speechSynthesis.speak(u);
    render();
  });
  $('vel').addEventListener('input', e => { cfg.vel = Number(e.target.value); $('velValor').textContent = cfg.vel.toFixed(2).replace('.', ',') + '×'; salvarCfg(); });
  $('sim').addEventListener('change', e => {
    const l = lugares.find(x => x.id === e.target.value);
    st.sim = l ? { lat: l.lat, lon: l.lon, acc: 5, nome: l.nome } : null;
    st.wikiUlt = null;
    if (st.iniciado) {
      if (st.sim) pararGPS(); else if (st.watchId == null) iniciarGPS();
    }
    atualizar();
  });
  $('btnEsquecer').addEventListener('click', () => {
    narrados = {}; LS.set('gj.narrados', narrados);
    $('btnEsquecer').textContent = 'Pronto: os lugares serão narrados de novo';
    verificar(); render();
  });

  $('btnIniciar').addEventListener('click', iniciar);
  $('btnPausa').addEventListener('click', pausarOuContinuar);
  $('btnPular').addEventListener('click', pular);
  $('btnRepetir').addEventListener('click', repetir);
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-ouvir]');
    if (!b) return;
    const item = achar(b.dataset.ouvir);
    if (st.atual && item && st.atual.id === item.id) return;
    enfileirar(item, true);
  });

  // ---------- partida ----------
  montarAjustes();
  if (temVoz) {
    carregarVozes();
    speechSynthesis.addEventListener ? speechSynthesis.addEventListener('voiceschanged', carregarVozes) : (speechSynthesis.onvoiceschanged = carregarVozes);
  } else {
    $('status').textContent = 'Este navegador não tem síntese de voz. Use o Safari no iPhone.';
  }
  render();
  buscarFotos();

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}
