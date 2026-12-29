/* Missão GM — app de estudos do Calebe (protótipo) */
(function(){
"use strict";
const C = window.CONTEUDO;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const LETRAS = ["a","b","c","d","e"];
const MAT = Object.fromEntries(C.materias.map(m => [m.id, m]));
const LIC = Object.fromEntries(C.licoes.map(l => [l.id, l]));
const Q = Object.fromEntries(C.questoes.map(q => [q.id, q]));

/* ---------------- estado (salvo no aparelho) ---------------- */
const CHAVE = "missaogm_v1";
const padrao = () => ({licoes:{}, resp:[], erros:{}, cards:{}, sims:[], taf:[], notas:{}, cfg:{alertaTreino:true, alertaSim:false}, dias:{}});
let E;
try { E = Object.assign(padrao(), JSON.parse(localStorage.getItem(CHAVE) || "{}")); } catch(e){ E = padrao(); }
const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(E)); } catch(e){ toast("Não consegui salvar no aparelho."); } };
const ymd = d => new Date(d.getTime() - d.getTimezoneOffset()*60000).toISOString().slice(0,10);
const hoje = () => ymd(new Date());
const marcaDia = (min=1) => { E.dias[hoje()] = (E.dias[hoje()]||0) + min; salvar(); };

/* ---------------- fotos (IndexedDB) ---------------- */
let dbP = null;
function db(){
  if (dbP) return dbP;
  dbP = new Promise((ok, falha) => {
    if (!window.indexedDB) return falha("sem indexeddb");
    const r = indexedDB.open("missaogm_fotos", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("fotos", {keyPath:"id"});
    r.onsuccess = () => ok(r.result); r.onerror = () => falha(r.error);
  });
  return dbP;
}
async function fotoSalvar(rec){ const d = await db(); return new Promise((ok,f)=>{ const t=d.transaction("fotos","readwrite"); t.objectStore("fotos").put(rec); t.oncomplete=ok; t.onerror=()=>f(t.error); }); }
async function fotoListar(licao){ const d = await db(); return new Promise((ok,f)=>{ const r=d.transaction("fotos").objectStore("fotos").getAll(); r.onsuccess=()=>ok(r.result.filter(x=>!licao||x.licao===licao).sort((a,b)=>a.data<b.data?1:-1)); r.onerror=()=>f(r.error); }); }
async function fotoApagar(id){ const d = await db(); return new Promise((ok,f)=>{ const t=d.transaction("fotos","readwrite"); t.objectStore("fotos").delete(id); t.oncomplete=ok; t.onerror=()=>f(t.error); }); }
function reduzir(arquivo){
  return new Promise((ok, falha) => {
    const img = new Image(); const url = URL.createObjectURL(arquivo);
    img.onload = () => { const max = 1400, k = Math.min(1, max/Math.max(img.width, img.height));
      const c = document.createElement("canvas"); c.width = Math.round(img.width*k); c.height = Math.round(img.height*k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      c.toBlob(b => b ? ok(b) : falha("falha"), "image/jpeg", 0.8); };
    img.onerror = () => falha("imagem inválida"); img.src = url;
  });
}

/* ---------------- utilidades ---------------- */
function toast(t){ const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2200); }
function saudacao(){ const h = new Date().getHours(); return h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite"; }
function diasPara(iso){ return Math.max(0, Math.ceil((new Date(iso) - new Date()) / 86400000)); }
function embaralhar(a){ a = a.slice(); for (let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function fmtData(iso){ const [y,m,d] = iso.slice(0,10).split("-"); return `${d}/${m}/${y}`; }
const reAlerta = new RegExp("(?<![\\p{L}])(" + C.palavrasAlerta.slice().sort((a,b)=>b.length-a.length).map(p=>p.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|") + ")(?![\\p{L}])", "giu");
function alertar(txt, ligado){ const s = esc(txt); if (!ligado) return s; return s.replace(reAlerta, m => `<mark class="alerta" title="${esc(C.alertaDicas[m.toLowerCase()]||"Palavra de alerta: confira a regra.")}">${m}</mark>`); }
function destacar(texto, destaques, verbos){
  let s = esc(texto);
  const marca = (lista, cls) => (lista||[]).slice().sort((a,b)=>b.length-a.length).forEach(p => {
    const re = new RegExp("(?<![\\p{L}>])(" + esc(p).replace(/[.*+?^${}()|[\]\\]/g,"\\$&") + ")(?![\\p{L}])", "u");
    s = s.replace(re, `<mark class="${cls}">$1</mark>`);
  });
  marca(verbos, "verbo"); marca(destaques, "dest");
  return s;
}

/* ---------------- voz (leitura em áudio) ---------------- */
let falando = false;
function falar(texto, botao){
  if (!("speechSynthesis" in window)) return toast("Este aparelho não tem leitura em voz.");
  const sy = window.speechSynthesis;
  if (falando){ sy.cancel(); falando = false; if (botao) botao.textContent = "🔊 Ouvir"; return; }
  const limpo = texto.replace(/<[^>]+>/g,"").replace(/§/g,"parágrafo").replace(/\bArt\./g,"Artigo").replace(/\bnº/g,"número").replace(/\(\.\.\.\)/g,"");
  const partes = limpo.match(/[^.;:]+[.;:]?/g) || [limpo];
  const voz = sy.getVoices().find(v => /pt[-_]BR/i.test(v.lang)) || sy.getVoices().find(v => /^pt/i.test(v.lang));
  falando = true; if (botao) botao.textContent = "⏹ Parar";
  partes.forEach((p, i) => { const u = new SpeechSynthesisUtterance(p.trim()); u.lang = "pt-BR"; u.rate = 0.95; if (voz) u.voice = voz;
    if (i === partes.length-1) u.onend = () => { falando = false; if (botao) botao.textContent = "🔊 Ouvir"; };
    sy.speak(u); });
  marcaDia(1);
}

/* ---------------- revisão espaçada ---------------- */
const INTERVALOS = [1, 3, 7, 15, 30, 60];
function todosCards(){ const r = []; C.licoes.forEach(l => (l.cards||[]).forEach((c,i) => r.push({k:`${l.id}#${i}`, licao:l.id, f:c[0], v:c[1]}))); return r; }
function cardsHoje(){ const h = hoje(); return todosCards().filter(c => { const s = E.cards[c.k]; return s && s.due <= h; }); }
function liberarCards(licaoId){ (LIC[licaoId].cards||[]).forEach((c,i) => { const k=`${licaoId}#${i}`; if (!E.cards[k]) E.cards[k] = {n:0, due:hoje()}; }); salvar(); }
function avaliarCard(k, lembrou){ const s = E.cards[k] || {n:0}; s.n = lembrou ? Math.min(s.n+1, INTERVALOS.length-1) : 0;
  const d = new Date(); d.setDate(d.getDate() + (lembrou ? INTERVALOS[s.n] : 0)); s.due = lembrou ? ymd(d) : hoje(); E.cards[k] = s; salvar(); }

/* ---------------- progresso ---------------- */
function progressoMateria(mid){
  const ls = C.licoes.filter(l => l.materia === mid); const total = ls.length || 1;
  const feitas = ls.filter(l => E.licoes[l.id]?.feito).length;
  const resp = E.resp.filter(r => Q[r.q]?.materia === mid); const ac = resp.filter(r => r.ok).length;
  return {feitas, total, disp: ls.length, acerto: resp.length ? ac/resp.length : null, nresp: resp.length};
}
function progressoGeral(){ // % de cobertura do edital pesado pelos pontos
  let s = 0; C.materias.forEach(m => { const p = progressoMateria(m.id); s += (p.feitas / p.total) * m.pontos; }); return s / 10;
}
function notaProjetada(){ // usa % de acerto por matéria (quando houver) e pesos do edital
  let n = 0, cob = 0; C.materias.forEach(m => { const p = progressoMateria(m.id); if (p.acerto !== null){ n += p.acerto * m.pontos; cob += m.pontos; } });
  return cob ? {nota: n, cobertura: cob} : null;
}

/* ---------------- navegação ---------------- */
const rotas = {};
let pilha = [];
function ir(hash){ location.hash = hash; }
function titulo(t, voltar){ $("#topo h1").textContent = t; $("#topo .voltar").style.display = voltar ? "block" : "none"; }
function abas(nome){ document.querySelectorAll("nav#baixo button").forEach(b => b.classList.toggle("on", b.dataset.ir === nome)); }
window.addEventListener("hashchange", render);
function render(){
  if (window.speechSynthesis && falando){ speechSynthesis.cancel(); falando = false; }
  const [rota, ...args] = (location.hash.replace(/^#\/?/,"") || "inicio").split("/");
  const fn = rotas[rota] || rotas.inicio;
  window.scrollTo(0,0);
  fn(...args.map(decodeURIComponent));
}

/* ================= TELAS ================= */

rotas.inicio = function(){
  titulo("Missão GM"); abas("inicio");
  const d = diasPara(C.concurso.prova);
  const pg = progressoGeral(); const np = notaProjetada();
  const proxLic = C.licoes.find(l => !E.licoes[l.id]?.feito);
  const ch = cardsHoje().length;
  const nErros = Object.keys(E.erros).length;
  const ultSim = E.sims[E.sims.length-1];
  const fezHoje = E.dias[hoje()] || 0;
  const metas = [];
  if (proxLic) metas.push({ic:"📖", t:proxLic.titulo, s:`${MAT[proxLic.materia].nome} · ${proxLic.tempo} min`, go:`#licao/${proxLic.id}`});
  metas.push({ic:"📝", t:"10 questões", s:"Treino com correção na hora · 20 min", go:"#treino/misto"});
  if (ch) metas.push({ic:"🔁", t:`${ch} cartões para revisar`, s:"Revisão espaçada · 5 min", go:"#revisao"});
  if (nErros) metas.push({ic:"❗", t:`Caderno de erros (${nErros})`, s:"Refazer o que errou", go:"#erros"});
  const fr = C.frases[Math.floor(Date.now()/86400000) % C.frases.length].replace(/\{nome\}/g, C.nome);
  const boasVindas = !E.cfg.vistoGuia ? `<div class="card" style="border:2px solid var(--ouro)"><h2>👋 ${esc(C.nome)}, este app é seu!</h2>
    <p>Seu pai montou cada lição pensando em você e na sua <b>aprovação na Guarda Municipal de Balneário Camboriú</b>. Tudo aqui segue o edital da FURB: lei seca, macetes, fluxogramas, questões e simulados com a nota pelos pesos da prova.</p>
    <p class="mini">Seu progresso fica salvo <b>neste aparelho</b>. Dá para instalar com ícone na tela: veja em <b>Mais › Como usar no celular e no notebook</b>.</p>
    <div style="display:flex;gap:8px"><button class="btn leve" data-go="#guia" style="flex:1">Como usar</button><button class="btn ouro" id="okGuia" style="flex:1">Bora! 💪</button></div></div>` : "";
  const frase = `<div class="card frase"><div class="ola">${saudacao()}, ${esc(C.nome)}! 💪</div><div class="txt">“${esc(fr)}”</div></div>`;
  $("#app").innerHTML = `${boasVindas}${frase}
  <div class="card">
    <div class="mini">Prova objetiva · GM Balneário Camboriú · FURB</div>
    <div style="display:flex;align-items:flex-end;gap:10px;margin:6px 0 2px"><div class="grande">${d}</div><div style="padding-bottom:4px"><b>dias</b><div class="mini">28/02/2027 · 8h15</div></div></div>
    <div class="mini" style="margin-top:8px">Edital estudado (pesado pela nota)</div>
    <div class="barra"><div style="width:${Math.round(pg*100)}%"></div></div>
    <div class="mini">${Math.round(pg*100)}% · ${fezHoje ? "✅ você já estudou hoje" : "ainda não estudou hoje"}</div>
  </div>
  <div class="card"><h2>Meta de hoje</h2>
    ${metas.map(m => `<div class="linha clic" data-go="${m.go}"><div class="ic">${m.ic}</div><div class="t"><b>${esc(m.t)}</b><div class="mini">${esc(m.s)}</div></div><div>›</div></div>`).join("")}
  </div>
  <div class="card"><h2>Como você está</h2>
    <div class="grid2">
      <div class="kpi"><span class="mini">Nota projetada</span><b>${np ? np.nota.toFixed(2).replace(".",",") : "—"}</b><span class="mini">${np ? (np.cobertura<10 ? "parcial: falta treinar matérias" : (np.nota>=6 ? "acima do corte (6,0)" : "abaixo do corte (6,0)")) : "responda questões"}</span></div>
      <div class="kpi"><span class="mini">Último simulado</span><b>${ultSim ? Math.round(ultSim.pct*100)+"%" : "—"}</b><span class="mini">${ultSim ? esc(ultSim.nome) : "nenhum ainda"}</span></div>
    </div>
    <div style="margin-top:10px">${C.materias.map(m => { const p = progressoMateria(m.id); return `<div class="linha"><div class="ic">${m.icone}</div><div class="t"><b>${m.nome}</b> <span class="mini">· ${m.questoes} questões · ${m.pontos.toFixed(2).replace(".",",")} pts</span><div class="barra" style="margin-top:4px"><div style="width:${Math.round(p.feitas/p.total*100)}%;background:${m.cor}"></div></div></div><div class="mini" style="min-width:52px;text-align:right">${p.acerto!==null ? Math.round(p.acerto*100)+"% acerto" : ""}</div></div>`; }).join("")}</div>
  </div>
  <div class="card clic" data-go="#concurso"><div class="linha" style="border:0;padding:0"><div class="ic">📋</div><div class="t"><b>Edital, cronograma e TAF</b><div class="mini">Tudo do concurso de BC 2026 em uma tela</div></div><div>›</div></div></div>`;
  const og = $("#okGuia"); if (og) og.onclick = () => { E.cfg.vistoGuia = true; salvar(); render(); };
};

rotas.guia = function(){
  titulo("Como usar", true); abas("mais");
  E.cfg.vistoGuia = true; salvar();
  const online = location.protocol.startsWith("http");
  $("#app").innerHTML = online ? `
  <div class="card"><h2>📱 Instalar no celular (Android)</h2><ol>
    <li>Abra o link do app no <b>Chrome</b>.</li>
    <li>Toque em <b>⋮</b> (canto de cima) › <b>Adicionar à tela inicial</b> › <b>Instalar</b>.</li>
    <li>Pronto: o ícone <b>Missão GM</b> aparece na tela do celular e abre como um aplicativo, até sem internet.</li></ol></div>
  <div class="card"><h2>💻 Instalar no notebook</h2><ol>
    <li>Abra o link no <b>Chrome</b> ou no <b>Edge</b>.</li>
    <li>Clique no ícone de instalar, no fim da barra de endereço (um monitor com uma setinha), ou em <b>⋮ › Transmitir, salvar e compartilhar › Instalar página como app</b>.</li>
    <li>O app ganha atalho na área de trabalho e no menu Iniciar.</li></ol></div>
  <div class="card"><h2>✨ Atualiza sozinho</h2><p>Sempre que o app ganhar lições ou correções, a versão nova chega sozinha: basta abrir com internet. Seu progresso continua.</p></div>
  <div class="card"><h2>🔄 Celular e notebook juntos</h2>
    <p>Cada aparelho guarda o próprio progresso. Para levar de um para o outro: <b>Mais › Exportar progresso</b> em um e <b>Importar</b> no outro (manda o arquivinho pelo WhatsApp para você mesmo).</p></div>
  <div class="card"><h2>🔊 Ouvir a lei</h2><p class="mini">O botão "Ouvir" usa a voz do próprio aparelho. Se ficar mudo, confira se o volume de mídia está ligado.</p></div>` : `
  <div class="card"><h2>📱 No celular (Android)</h2><ol>
    <li>No WhatsApp, toque no arquivo <b>MISSAO-GM.html</b> e depois em <b>⋮ › Salvar</b> (ou "Baixar"). Ele vai para a pasta <b>Downloads</b>.</li>
    <li>Abra o app <b>Arquivos</b> (ou "Meus Arquivos"), vá em <b>Downloads</b>, toque no arquivo e escolha <b>Chrome</b>.</li>
    <li>Na próxima vez, abra do <b>mesmo jeito</b>. Se abrir por dentro do WhatsApp, o progresso pode não aparecer.</li></ol></div>
  <div class="card"><h2>💻 No notebook</h2><ol>
    <li>Baixe o arquivo e mova para uma pasta fixa, por exemplo <b>Documentos › Missão GM</b>.</li>
    <li>Dê dois cliques. Ele abre no Chrome ou no Edge, sem precisar de internet.</li></ol></div>
  <div class="card"><h2>🔄 Celular e notebook juntos</h2>
    <p>Cada aparelho guarda o próprio progresso. Para levar de um para o outro: <b>Mais › Exportar progresso</b> em um e <b>Importar</b> no outro.</p></div>`;
};

rotas.concurso = function(){
  titulo("Concurso GM BC 2026", true); abas("mais");
  const c = C.concurso;
  $("#app").innerHTML = `
  <div class="card"><span class="tag ouro">${esc(c.edital)}</span>
    <h2 style="margin-top:8px">${esc(c.nome)}</h2>
    <div>${esc(c.vagas)}</div><div class="mini">${esc(c.salario)}</div>
    <p style="margin:10px 0 0"><a class="btn leve" href="${c.site}" target="_blank" rel="noopener">Abrir o edital oficial (FURB) ↗</a></p>
  </div>
  <div class="card"><h2>Prova objetiva</h2><div class="mini">${esc(c.prova_obj)}</div>
    <table class="tab" style="margin-top:8px"><tr><th>Matéria</th><th>Questões</th><th>Valor</th><th>Pontos</th></tr>
    ${C.materias.map(m=>`<tr><td>${m.icone} ${m.nome}</td><td>${m.questoes}</td><td>${m.valor.toFixed(2).replace(".",",")}</td><td><b>${m.pontos.toFixed(2).replace(".",",")}</b></td></tr>`).join("")}
    </table>
    <p class="mini">💡 Uma questão de Específicos vale 2,5 vezes uma de Português. Estude pelo peso.</p>
  </div>
  <div class="card"><h2>Requisitos</h2><ul>${c.requisitos.map(r=>`<li>${esc(r)}</li>`).join("")}</ul></div>
  <div class="card"><h2>Cronograma</h2>${c.cronograma.map(([d,e])=>`<div class="linha"><div style="min-width:118px" class="mini"><b>${esc(d)}</b></div><div class="t">${esc(e)}</div></div>`).join("")}</div>
  <div class="card clic" data-go="#taf"><h2>🏃 Teste físico (TAF) · 04/04/2027</h2>${c.taf.map(t=>`<div class="linha"><div class="t">${esc(t.teste)}</div><b>${esc(t.indice)}</b></div>`).join("")}<p class="mini">Índices masculinos, de 18 a 34 anos. Toque para registrar seus treinos ›</p></div>`;
};

rotas.materias = function(){
  titulo("Matérias"); abas("materias");
  $("#app").innerHTML = C.materias.map(m => { const p = progressoMateria(m.id);
    return `<div class="card"><div style="display:flex;align-items:center;gap:10px"><div style="font-size:28px">${m.icone}</div><div style="flex:1"><h2 style="margin:0">${m.nome}</h2><div class="mini">${m.questoes} questões × ${m.valor.toFixed(2).replace(".",",")} = <b>${m.pontos.toFixed(2).replace(".",",")} pontos</b> (${Math.round(m.pontos*10)}% da nota)</div></div></div>
    <div class="barra" style="margin:10px 0 4px"><div style="width:${Math.round(p.feitas/p.total*100)}%;background:${m.cor}"></div></div>
    ${C.licoes.filter(l => l.materia===m.id).map(l => `<div class="linha clic" data-go="#licao/${l.id}"><div class="ic">${E.licoes[l.id]?.feito ? "✅" : "📖"}</div><div class="t"><b>${esc(l.titulo)}</b><div class="mini">${esc(l.assunto)} · ${l.tempo} min · ${C.questoes.filter(q=>q.licao===l.id).length} questões</div></div><div>›</div></div>`).join("")}    </div>`; }).join("");
};

rotas.licao = async function(id, secao){
  const l = LIC[id]; if (!l) return ir("#materias");
  titulo(l.titulo, true); abas("materias");
  secao = secao || "resumo";
  const st = E.licoes[id] = E.licoes[id] || {leituras:{}};
  if (!st.aberta){ st.aberta = hoje(); salvar(); }
  const secoes = [["resumo","Resumo"]];
  if (l.lei.length) secoes.push(["lei","Lei seca"]);
  if (l.mapa) secoes.push(["mapa","Mapa mental"]);
  if (l.macetes.length) secoes.push(["macetes","Macetes"]);
  if (l.fluxo) secoes.push(["fluxo","Fluxograma"]);
  if (l.exemplo) secoes.push(["patrulha","Na prática"]);
  if (l.juris.length) secoes.push(["juris","STF/STJ"]);
  secoes.push(["video","Videoaula"],["questoes","Questões"],["notas","Anotações"]);
  let corpo = "";
  const AVISO = {atencao:["⚠️ ATENÇÃO","aten"],edital:["🎯 CAI NA PROVA","ok"],pegadinha:["🪤 PEGADINHA DA BANCA","pega"],memorize:["🧠 MEMORIZE","memo"],dica:["💡 DICA DO PROFESSOR","dica"],fundamento:["⚖️ FUNDAMENTO LEGAL","memo"]};
  const tabela = l.tabela ? `<div class="card"><h2>Compare</h2><table class="tab">${l.tabela.map((r,i)=>`<tr>${r.map(c=>i?`<td>${esc(c)}</td>`:`<th>${esc(c)}</th>`).join("")}</tr>`).join("")}</table></div>` : "";
  if (secao === "resumo") corpo = `${l.simples?`<div class="card"><h2>Em palavras simples</h2><p>${esc(l.simples)}</p><h3>Por que importa</h3><p>${esc(l.importa||"")}</p>${l.furb?`<h3>Como atacar na prova</h3><p>${esc(l.furb)}</p>`:""}</div>`:""}
      <div class="card"><div class="mini">📌 ${esc(l.base)}</div><ul class="resumo">${l.resumo.map(r=>`<li>${r}</li>`).join("")}</ul>
      <button class="btn leve" id="ouvirResumo">🔊 Ouvir</button></div>
      ${(l.alertas||[]).map(([t,x])=>`<div class="aviso ${AVISO[t][1]}"><b>${AVISO[t][0]}</b><br>${esc(x)}</div>`).join("")}${tabela}
      <div class="card"><h2>✍️ Fixe agora</h2><p>Feche os olhos e explique este assunto em 1 minuto, como se ensinasse um amigo. Depois faça as questões.</p><button class="btn ouro cheio" data-go="#treino/licao:${id}">Fazer as questões</button></div>`;
  if (secao === "mapa") corpo = `<div class="card mapa"><div class="centro">${esc(l.mapa[0])}</div><div class="ramos">${l.mapa[1].map(([r,f])=>`<div><b>${esc(r)}</b><span>${esc(f)}</span></div>`).join("")}</div></div>`;
  if (secao === "lei") corpo = `<div class="card"><div class="mini">📌 Leia, leia, leia. <mark class="verbo">Amarelo forte</mark> = verbo do crime · <mark class="dest">amarelo claro</mark> = palavra que cai na prova.</div>
      ${l.lei.map((a,i) => `<div class="artigo"><div class="cab"><b>${esc(a.art)}</b><div class="acoes"><button data-ouvir="${i}">🔊 Ouvir</button><button data-li="${i}">✔ Li (${st.leituras[i]||0})</button></div></div><div>${destacar(a.texto, a.destaque, a.verbos)}</div></div>`).join("")}
      <p class="mini">Trechos selecionados da fonte indicada no resumo; (...) marca cortes. Leia a íntegra na lei.</p></div>`;
  if (secao === "macetes") corpo = `<div class="card">${l.macetes.map(m=>`<div class="macete"><b>${esc(m.t)}</b><div>${m.d}</div></div>`).join("")}</div>`;
  if (secao === "fluxo") corpo = `<div class="card"><h2>${esc(l.fluxo.titulo)}</h2><div class="fluxo">${l.fluxo.passos.map((p,i)=>`${i?'<div class="s">↓</div>':""}<div class="p">${esc(p)}</div>`).join("")}</div></div>`;
  if (secao === "patrulha") corpo = `<div class="card"><div class="patrulha">🚓 ${l.exemplo}</div></div>`;
  if (secao === "juris") corpo = `<div class="card"><p class="mini">O que não está escrito na lei, mas cai na prova.</p>${l.juris.map(j=>`<div class="juris"><div class="f">${esc(j.fonte)}</div><div>${j.texto}</div></div>`).join("")}</div>`;
  if (secao === "video") corpo = `<div class="card"><h2>🎬 Videoaulas</h2>${(C.videos[id]||[]).map(([v,t,c,d])=>`<a class="linha" href="https://www.youtube.com/watch?v=${v}" target="_blank" rel="noopener"><div class="ic">▶️</div><div class="t"><b>${esc(t)}</b><div class="mini">${esc(c)} · ${d}</div></div></a>`).join("") || '<p class="mini">Ainda sem aula específica conferida para este assunto.</p>'}
      <p><a class="btn leve" href="https://www.youtube.com/results?search_query=${encodeURIComponent(l.video+" concurso")}" target="_blank" rel="noopener">Procurar mais aulas ↗</a></p>
      <p class="mini">Aulas de terceiros: se algo divergir da lei atual, vale a lei.</p></div>`;
  if (secao === "questoes"){ const qs = C.questoes.filter(q=>q.licao===id);
    corpo = `<div class="card"><h2>${qs.length} questões deste assunto</h2><p class="mini">Inéditas no estilo da FURB, com comentário.</p><button class="btn ouro cheio" data-go="#treino/licao:${id}">Começar treino</button></div>`; }
  if (secao === "notas") corpo = `<div class="card"><h2>✍️ Minhas anotações</h2>
      <textarea id="nota" placeholder="Escreva aqui o que você entendeu com suas palavras...">${esc(E.notas[id]||"")}</textarea>
      <div class="mini" id="notaOk"> </div>
      <h3>📷 Fotos do caderno</h3><p class="mini">Escreveu no caderno? Tire uma foto da página e ela fica guardada aqui.</p>
      <label class="btn leve">📷 Adicionar foto<input type="file" accept="image/*" capture="environment" id="foto" hidden></label>
      <div class="fotos" id="fotos"></div></div>`;
  $("#app").innerHTML = `<div class="secao-tabs">${secoes.map(([k,n])=>`<button class="${k===secao?"on":""}" data-go="#licao/${id}/${k}">${n}</button>`).join("")}</div>
    ${corpo}
    <div class="card">${st.feito ? `<div class="mini">✅ Lição concluída em ${fmtData(st.feito)}. Os cartões de revisão já estão liberados.</div>` : `<button class="btn cheio" id="concluir">Marcar lição como estudada ✔</button><div class="mini" style="margin-top:6px">Isso libera os cartões de revisão desta lição.</div>`}</div>`;
  const tabOn = document.querySelector(".secao-tabs .on"); if (tabOn) tabOn.scrollIntoView({inline:"center", block:"nearest"});
  const ouvR = $("#ouvirResumo"); if (ouvR) ouvR.onclick = () => falar(l.resumo.join(" "), ouvR);
  document.querySelectorAll("[data-ouvir]").forEach(b => b.onclick = () => falar(l.lei[b.dataset.ouvir].art + ". " + l.lei[b.dataset.ouvir].texto, b));
  document.querySelectorAll("[data-li]").forEach(b => b.onclick = () => { const i=b.dataset.li; st.leituras[i]=(st.leituras[i]||0)+1; salvar(); marcaDia(2); b.textContent = `✔ Li (${st.leituras[i]})`; toast("Leitura contada. Ler, ler, ler!"); });
  const cc = $("#concluir"); if (cc) cc.onclick = () => { st.feito = hoje(); liberarCards(id); marcaDia(l.tempo); toast("Lição concluída! Cartões liberados."); render(); };
  const nt = $("#nota"); if (nt){ let t; nt.oninput = () => { clearTimeout(t); t = setTimeout(()=>{ E.notas[id]=nt.value; salvar(); $("#notaOk").textContent="Salvo ✔"; }, 500); }; }
  const fi = $("#foto"); if (fi){
    const mostrar = async () => { try { const fs = await fotoListar(id); $("#fotos").innerHTML = fs.map(f=>`<img data-foto="${f.id}" src="${URL.createObjectURL(f.blob)}" alt="Foto do caderno">`).join("") || '<div class="mini">Nenhuma foto ainda.</div>';
        document.querySelectorAll("[data-foto]").forEach(im => im.onclick = () => abrirVisor(im.src, im.dataset.foto, mostrar)); } catch(e){ $("#fotos").innerHTML = '<div class="mini">Fotos indisponíveis neste navegador.</div>'; } };
    fi.onchange = async () => { const f = fi.files[0]; if (!f) return; try { const b = await reduzir(f); await fotoSalvar({id:"f"+Date.now(), licao:id, blob:b, data:new Date().toISOString()}); toast("Foto guardada ✔"); mostrar(); } catch(e){ toast("Não consegui guardar a foto."); } fi.value=""; };
    mostrar(); }
};
function abrirVisor(src, id, depois){ const v = $("#visor"); v.innerHTML = `<img src="${src}"><button class="btn" style="position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:var(--erro)" id="apagaFoto">Apagar foto</button>`; v.style.display = "flex";
  v.onclick = e => { if (e.target.id === "apagaFoto"){ if (confirm("Apagar esta foto?")) fotoApagar(id).then(()=>{ v.style.display="none"; depois(); }); } else v.style.display = "none"; }; }

/* -------- banco de questões / treino -------- */
rotas.questoes = function(){
  titulo("Questões e simulados"); abas("questoes");
  const nInedit = C.questoes.filter(q=>q.origem.startsWith("Inédita")).length, nReal = C.questoes.length - nInedit;
  $("#app").innerHTML = `
  <div class="card"><h2>⏱️ Simulados</h2><p class="mini">Com tempo e sem ver a resposta até o fim, como na prova. O tempo é proporcional: 4 h para 50 questões, ou seja, 4min48s por questão.</p>
    <div class="linha clic" data-go="#simulado/completo"><div class="ic">🏆</div><div class="t"><b>Simulado completo · formato da prova (50)</b><div class="mini">10 Português, 5 Gerais, 10 Legislação, 25 Específicos · 4 h</div></div><div>›</div></div>
    <div class="linha clic" data-go="#simulado/nivel"><div class="ic">🔥</div><div class="t"><b>Alto nível</b><div class="mini">Só médias e difíceis</div></div><div>›</div></div>
    <div class="linha clic" data-go="#simulado/revisao"><div class="ic">🔁</div><div class="t"><b>Revisão</b><div class="mini">Erros e lições já estudadas</div></div><div>›</div></div>
    ${C.materias.map(m=>`<div class="linha clic" data-go="#simulado/mat:${m.id}"><div class="ic">${m.icone}</div><div class="t"><b>Simulado de ${m.nome}</b></div><div>›</div></div>`).join("")}    <div class="linha clic" data-go="#simulado/real"><div class="ic">📜</div><div class="t"><b>Prova real GM BC 2014 (FEPESE) · ${nReal} questões</b><div class="mini">Só as questões que continuam valendo pelo edital de 2026</div></div><div>›</div></div>
    <div class="linha clic" data-go="#simulado/tudo"><div class="ic">🎯</div><div class="t"><b>Simulado geral · ${C.questoes.length} questões</b><div class="mini">Tudo misturado</div></div><div>›</div></div>
  </div>
  <div class="card"><h2>📝 Treino rápido</h2><p class="mini">Correção e comentário na hora, questão por questão.</p>
    <div class="linha clic" data-go="#treino/misto"><div class="ic">🔀</div><div class="t"><b>10 questões misturadas</b></div><div>›</div></div>
    ${C.materias.map(m=>{ const n=C.questoes.filter(q=>q.materia===m.id).length; return n ? `<div class="linha clic" data-go="#treino/mat:${m.id}"><div class="ic">${m.icone}</div><div class="t"><b>${m.nome}</b><div class="mini">${n} questões</div></div><div>›</div></div>` : ""; }).join("")}
  </div>
  <div class="card clic" data-go="#erros"><div class="linha" style="border:0;padding:0"><div class="ic">❗</div><div class="t"><b>Caderno de erros</b><div class="mini">${Object.keys(E.erros).length} questões para refazer. Cada uma sai depois de 2 acertos seguidos.</div></div><div>›</div></div></div>
  <div class="card clic" data-go="#alerta"><div class="linha" style="border:0;padding:0"><div class="ic">⚠️</div><div class="t"><b>Palavras de alerta</b><div class="mini">SEMPRE, NUNCA, SOMENTE, EXCETO… as pegadinhas da banca</div></div><div>›</div></div></div>`;
};

const explica = (q, r) => q.porque ? q.alts.map((a,i)=>`<div class="pq"><b>${i===q.certa?"✅":i===r?"❌":"▫️"} ${LETRAS[i]})</b> ${esc(q.porque[i])}</div>`).join("") : esc(q.coment);
let sessao = null; // {tipo:"treino"|"sim", lista:[ids], i, resp:{}, inicio, limite, nome}
function iniciar(tipo, ids, nome){ sessao = {tipo, lista: ids, i:0, resp:{}, escolha:{}, inicio: Date.now(), limite: tipo==="sim" ? Math.round(ids.length*4.8*60) : 0, nome}; }
rotas.treino = function(filtro){
  let ids;
  if (filtro === "misto") ids = embaralhar(C.questoes.map(q=>q.id)).slice(0,10);
  else if (filtro?.startsWith("mat:")) ids = embaralhar(C.questoes.filter(q=>q.materia===filtro.slice(4)).map(q=>q.id));
  else if (filtro?.startsWith("licao:")) ids = C.questoes.filter(q=>q.licao===filtro.slice(6)).map(q=>q.id);
  else if (filtro === "erros") ids = embaralhar(Object.keys(E.erros).filter(id=>Q[id]));
  else ids = embaralhar(C.questoes.map(q=>q.id)).slice(0,10);
  if (!ids.length) { toast("Nenhuma questão aqui."); return ir("#questoes"); }
  iniciar("treino", ids, "Treino"); location.replace("#q");
};
rotas.simulado = function(tipo){
  const mat = tipo?.startsWith("mat:") ? tipo.slice(4) : null;
  const nome = mat ? "Simulado de " + MAT[mat].nome : ({completo:"Simulado completo", nivel:"Simulado de alto nível", revisao:"Simulado de revisão", real:"Prova real GM BC 2014"}[tipo] || "Simulado");
  let base;
  if (mat) base = C.questoes.filter(q=>q.materia===mat);
  else if (tipo==="real") base = C.questoes.filter(q=>q.origem.startsWith("FEPESE"));
  else if (tipo==="nivel") base = C.questoes.filter(q=>q.nivel==="médio"||q.nivel==="difícil");
  else if (tipo==="revisao") base = C.questoes.filter(q=>E.erros[q.id]!==undefined || (q.licao && E.licoes[q.licao]?.feito));
  else base = C.questoes;
  const sortear = max => tipo==="completo"
    ? C.materias.flatMap(m => embaralhar(base.filter(q=>q.materia===m.id)).slice(0,m.questoes))
    : embaralhar(base).slice(0,max);
  const ordem = {por:0, ger:1, leg:2, esp:3};
  titulo(nome, true); abas("questoes");
  if (!base.length){ $("#app").innerHTML = '<div class="card vazio">Estude uma lição ou responda questões para liberar este simulado.</div>'; return; }
  $("#app").innerHTML = `<div class="card"><h2>${esc(nome)}</h2>
    ${tipo==="completo" ? "<p>50 questões · 4 horas</p>" : `<label>Quantidade de questões<select id="qtd">${[10,20,30,50,base.length].filter((v,i,a)=>v<=base.length && a.indexOf(v)===i).sort((a,b)=>a-b).map(v=>`<option>${v}</option>`).join("") || `<option>${base.length}</option>`}</select></label>`}
    <ul><li>Cronômetro de 4min48s por questão.</li><li>Gabarito só no final.</li><li>A nota usa os pesos do edital.</li></ul>
    <label class="linha" style="border:0"><input type="checkbox" id="alertSim" style="width:auto" ${E.cfg.alertaSim?"checked":""}> <span class="t">Destacar palavras de alerta (na prova real não tem!)</span></label>
    <button class="btn ouro cheio" id="vai">Começar</button></div>`;
  $("#vai").onclick = () => { E.cfg.alertaSim = $("#alertSim").checked; salvar();
    const ids = sortear(+($("#qtd")?.value || 50)).sort((a,b)=>ordem[a.materia]-ordem[b.materia]).map(q=>q.id);
    iniciar("sim", ids, nome); location.replace("#q"); };
};let relogio = null;
rotas.q = function(){
  if (!sessao) return ir("#questoes");
  const s = sessao, q = Q[s.lista[s.i]], sim = s.tipo === "sim";
  const alerta = sim ? E.cfg.alertaSim : E.cfg.alertaTreino;
  titulo(`${sim ? "Simulado" : "Treino"} · ${s.i+1}/${s.lista.length}`, true); abas("questoes");
  const respondida = s.resp[q.id] !== undefined && !sim;
  const r = sim || respondida ? s.resp[q.id] : s.escolha[q.id]; // no treino, a escolha só vale depois de confirmar
  $("#app").innerHTML = `
  ${sim ? `<div class="card" style="display:flex;justify-content:space-between;align-items:center;padding:10px 16px"><span class="mini">${MAT[q.materia].nome}</span><span class="relogio" id="rel">--:--</span></div>` : ""}
  <div class="card">
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px"><span class="tag">${MAT[q.materia].icone} ${MAT[q.materia].nome}</span><span class="tag ${q.origem.startsWith("Inédita")?"ouro":"ok"}">${esc(q.origem)}</span></div>
    <div class="q-enun">${alertar(q.enun, alerta)}</div>
    <div id="alts">${q.alts.map((a,i)=>{ let cls = ""; if (respondida){ if (i===q.certa) cls="certa"; else if (i===r) cls="errada"; if (i===r) cls+=" minha"; } else if (r===i) cls="sel";
      return `<button class="alt ${cls}" data-alt="${i}" aria-pressed="${r===i}" ${respondida?"disabled":""}><span class="l">${LETRAS[i]})</span><span>${alertar(a, alerta)}</span></button>`; }).join("")}</div>
    ${!sim && !respondida ? `<button class="btn ouro cheio" id="confirmar" style="margin-top:6px" ${r===undefined?"disabled":""}>Confirmar resposta</button>` : ""}
    ${respondida ? `<div class="coment"><b>${r===q.certa ? "✅ Acertou!" : "❌ Resposta: "+LETRAS[q.certa].toUpperCase()}</b><div style="margin-top:4px">${explica(q, r)}</div>${q.ref?`<div class="mini" style="margin-top:6px">📌 ${esc(q.ref)}</div>`:""}${q.alerta?`<div class="mini">⚠️ Palavras de alerta: ${esc(q.alerta)}</div>`:""}${q.licao?`<p style="margin:8px 0 0"><a href="#licao/${q.licao}">Rever a lição ›</a></p>`:""}</div>` : ""}
  </div>
  <div style="display:flex;gap:8px">
    <button class="btn leve" id="ant" ${s.i===0?"disabled":""}>‹ Anterior</button>
    <button class="btn ${sim||respondida?"ouro":"leve"}" id="prox" style="flex:1">${s.i===s.lista.length-1 ? (sim?"Entregar simulado":"Ver resultado") : "Próxima ›"}</button>
  </div>
  ${sim ? `<p class="mini" style="text-align:center;margin-top:12px">Respondidas: <span id="nresp">${Object.keys(s.resp).length}</span>/${s.lista.length}</p>` : ""}`;
  document.querySelectorAll("[data-alt]").forEach(b => b.onclick = () => {
    const i = +b.dataset.alt; (sim ? s.resp : s.escolha)[q.id] = i;
    // só marca a alternativa, sem redesenhar a tela nem voltar ao topo
    document.querySelectorAll("[data-alt]").forEach(x => { const on = x === b; x.classList.toggle("sel", on); x.setAttribute("aria-pressed", on); });
    if (sim) $("#nresp").textContent = Object.keys(s.resp).length; else $("#confirmar").disabled = false;
  });
  const conf = $("#confirmar"); if (conf) conf.onclick = () => {
    const i = s.escolha[q.id]; if (i === undefined || s.resp[q.id] !== undefined) return;
    s.resp[q.id] = i; registrar(q.id, i===q.certa);
    const y = window.scrollY; rotas.q(); window.scrollTo(0, y); // mostra a correção no mesmo lugar da tela
  };
  $("#ant").onclick = () => { s.i--; render(); };
  $("#prox").onclick = () => {
    if (!sim && s.resp[q.id] === undefined && s.escolha[q.id] !== undefined) return toast("Toque em Confirmar resposta primeiro.");
    if (s.i < s.lista.length-1){ s.i++; render(); } else finalizar(); };
  clearInterval(relogio);
  if (sim){ const tick = () => { const rest = s.limite - Math.floor((Date.now()-s.inicio)/1000); const el = $("#rel"); if (!el) return clearInterval(relogio);
      if (rest <= 0){ clearInterval(relogio); toast("Tempo esgotado!"); finalizar(); return; }
      el.textContent = `⏱ ${String(Math.floor(rest/3600)).padStart(1,"0")}:${String(Math.floor(rest%3600/60)).padStart(2,"0")}:${String(rest%60).padStart(2,"0")}`; el.style.color = rest < 300 ? "var(--erro)" : ""; };
    tick(); relogio = setInterval(tick, 1000); }
};
function registrar(id, ok){
  E.resp.push({q:id, ok, d:hoje()});
  if (ok){ if (E.erros[id] !== undefined){ E.erros[id]++; if (E.erros[id] >= 2) delete E.erros[id]; } }
  else E.erros[id] = 0;
  marcaDia(2); salvar();
}
function finalizar(){
  clearInterval(relogio);
  const s = sessao; if (!s) return ir("#questoes");
  if (s.tipo === "sim") s.lista.forEach(id => registrar(id, s.resp[id] === Q[id].certa));
  const por = {}; s.lista.forEach(id => { const m = Q[id].materia; por[m] = por[m] || {a:0,t:0}; por[m].t++; if (s.resp[id] === Q[id].certa) por[m].a++; });
  const ac = s.lista.filter(id => s.resp[id] === Q[id].certa).length, pct = ac / s.lista.length;
  let nota = 0, cob = 0; C.materias.forEach(m => { if (por[m.id]){ nota += por[m.id].a/por[m.id].t * m.pontos; cob += m.pontos; } });
  const notaEsc = cob ? nota / cob * 10 : 0;
  if (s.tipo === "sim"){ E.sims.push({nome:s.nome, d:hoje(), pct, nota:notaEsc, min: Math.round((Date.now()-s.inicio)/60000)}); salvar(); }
  sessao = null; ir("#resultado");
  setTimeout(() => {
    titulo("Resultado", true); abas("questoes");
    $("#app").innerHTML = `<div class="card" style="text-align:center"><div class="mini">${esc(s.nome)}</div><div class="grande" style="margin:8px 0">${ac}/${s.lista.length}</div><div><b>${Math.round(pct*100)}% de acerto</b></div>
      ${s.tipo==="sim" ? `<div class="kpi" style="margin-top:12px"><span class="mini">Nota na escala da prova (pesos do edital, só nas matérias que caíram)</span><b style="color:${notaEsc>=6?"var(--ok)":"var(--erro)"}">${notaEsc.toFixed(2).replace(".",",")}</b><span class="mini">${notaEsc>=6 ? "Acima do corte de 6,0 ✅" : "Abaixo do corte de 6,0. Bora revisar!"}</span></div>` : ""}</div>
      <div class="card"><h2>Por matéria</h2>${Object.entries(por).map(([m,v])=>`<div class="linha"><div class="ic">${MAT[m].icone}</div><div class="t">${MAT[m].nome}<div class="barra"><div style="width:${Math.round(v.a/v.t*100)}%;background:${MAT[m].cor}"></div></div></div><b>${v.a}/${v.t}</b></div>`).join("")}</div>
      ${s.tipo==="sim" ? `<div class="card"><h2>Gabarito comentado</h2>${s.lista.map((id,n)=>{ const q=Q[id], r=s.resp[id], ok=r===q.certa;
        return `<details style="border-bottom:1px solid var(--linha);padding:8px 0"><summary>${ok?"✅":"❌"} <b>${n+1}.</b> ${esc(q.enun.split("\n")[0].slice(0,80))}…</summary>
          <div class="mini" style="margin-top:6px">Sua resposta: <b>${r===undefined?"em branco":LETRAS[r].toUpperCase()}</b> · Gabarito: <b>${LETRAS[q.certa].toUpperCase()}</b></div><div class="coment">${explica(q, r)}</div></details>`; }).join("")}</div>` : ""}
      <div style="display:flex;gap:8px"><button class="btn leve" data-go="#questoes" style="flex:1">Voltar</button>${Object.keys(E.erros).length?`<button class="btn ouro" data-go="#erros" style="flex:1">Caderno de erros</button>`:""}</div>`;
  }, 0);
}
rotas.resultado = function(){};

rotas.erros = function(){
  titulo("Caderno de erros", true); abas("questoes");
  const ids = Object.keys(E.erros).filter(id=>Q[id]);
  $("#app").innerHTML = ids.length ? `<div class="card"><p>Questões que você errou. Cada uma sai daqui depois de <b>2 acertos seguidos</b>.</p><button class="btn ouro cheio" data-go="#treino/erros">Refazer ${ids.length} questões</button></div>
    <div class="card">${ids.map(id=>`<div class="linha"><div class="ic">${MAT[Q[id].materia].icone}</div><div class="t">${esc(Q[id].enun.split("\n")[0].slice(0,90))}…<div class="mini">${esc(Q[id].ref||"")} · acertos seguidos: ${E.erros[id]}/2</div></div></div>`).join("")}</div>`
    : `<div class="card vazio">🎉 Nenhum erro pendente.<br>Faça questões para alimentar o caderno.</div>`;
};

rotas.alerta = function(){
  titulo("Palavras de alerta", true); abas("questoes");
  const ent = Object.entries(C.alertaDicas);
  $("#app").innerHTML = `<div class="card"><h2>⚠️ Técnica para a prova</h2><ol><li>Ache as palavras absolutas (sempre, nunca, todos, nenhum, somente…).</li><li><b>Pare</b> quando encontrar uma delas.</li><li>Pergunte: <b>"Existe exceção na lei?"</b> Se existir, a alternativa pode estar errada.</li></ol>
    <p class="mini">Palavra absoluta <b>não</b> significa que a alternativa está errada. É só um sinal para conferir a regra. Quando aparecer <b>EXCETO, INCORRETA, NÃO, FALSA</b>, marque a palavra antes de ler as alternativas.</p>
    <label class="linha" style="border:0"><input type="checkbox" id="altr" style="width:auto" ${E.cfg.alertaTreino?"checked":""}> <span class="t">Destacar essas palavras nos treinos</span></label></div>
    <div class="card">${ent.map(([p,d])=>`<div class="linha"><b style="min-width:150px;text-transform:uppercase;color:var(--erro)">${esc(p)}</b><div class="t mini">${esc(d)}</div></div>`).join("")}</div>`;
  $("#altr").onchange = e => { E.cfg.alertaTreino = e.target.checked; salvar(); toast("Preferência salva"); };
};

/* -------- revisão (cartões) -------- */
rotas.revisao = function(){
  titulo("Revisão"); abas("revisao");
  const fila = cardsHoje(); const liberados = Object.keys(E.cards).length;
  if (!fila.length){ $("#app").innerHTML = `<div class="card vazio">${liberados ? "✅ Revisão de hoje concluída!<br>Os próximos cartões voltam nos próximos dias." : "Conclua uma lição para liberar os cartões de revisão."}</div>
     <div class="card"><h2>Como funciona</h2><p>Cada cartão volta depois de <b>1, 3, 7, 15, 30 e 60 dias</b>. Se você esquecer, ele volta amanhã. É assim que o conteúdo fica na memória até a prova.</p><p class="mini">${liberados} cartões liberados.</p></div>`; return; }
  let i = 0, virado = false;
  const mostra = () => { const c = fila[i]; if (!c){ toast("Revisão concluída!"); return render(); }
    $("#app").innerHTML = `<div class="mini" style="margin-bottom:8px">Cartão ${i+1} de ${fila.length} · ${esc(LIC[c.licao].titulo)}</div>
      <div class="flash ${virado?"verso":""}" id="fl">${esc(virado ? c.v : c.f)}</div>
      <p class="mini" style="text-align:center">${virado ? "Você lembrou?" : "Pense na resposta e toque no cartão para virar"}</p>
      ${virado ? `<div style="display:flex;gap:8px"><button class="btn leve" id="nao" style="flex:1">😕 Não lembrei</button><button class="btn ouro" id="sim" style="flex:1">😎 Lembrei</button></div>` : ""}`;
    $("#fl").onclick = () => { virado = !virado; mostra(); };
    if (virado){ $("#nao").onclick = () => { avaliarCard(c.k,false); i++; virado=false; marcaDia(1); mostra(); }; $("#sim").onclick = () => { avaliarCard(c.k,true); i++; virado=false; marcaDia(1); mostra(); }; } };
  mostra();
};

/* -------- mais -------- */
rotas.mais = function(){
  titulo("Mais"); abas("mais");
  const dias = Object.keys(E.dias).length, min = Object.values(E.dias).reduce((a,b)=>a+b,0);
  $("#app").innerHTML = `
  <div class="card clic" data-go="#guia"><div class="linha" style="border:0;padding:0"><div class="ic">❓</div><div class="t"><b>Como usar no celular e no notebook</b><div class="mini">Abrir, salvar o progresso e passar de um aparelho para o outro</div></div><div>›</div></div></div>
  <div class="card clic" data-go="#concurso"><div class="linha" style="border:0;padding:0"><div class="ic">📋</div><div class="t"><b>Edital, cronograma e requisitos</b></div><div>›</div></div></div>
  <div class="card clic" data-go="#taf"><div class="linha" style="border:0;padding:0"><div class="ic">🏃</div><div class="t"><b>Treino do TAF</b><div class="mini">Registre flexões, abdominais, shuttle run e corrida</div></div><div>›</div></div></div>
  <div class="card clic" data-go="#notas"><div class="linha" style="border:0;padding:0"><div class="ic">✍️</div><div class="t"><b>Todas as anotações e fotos</b></div><div>›</div></div></div>
  <div class="card clic" data-go="#alerta"><div class="linha" style="border:0;padding:0"><div class="ic">⚠️</div><div class="t"><b>Palavras de alerta</b></div><div>›</div></div></div>
  <div class="card"><h2>📊 Seu histórico</h2><div class="grid2"><div class="kpi"><span class="mini">Dias de estudo</span><b>${dias}</b></div><div class="kpi"><span class="mini">Questões respondidas</span><b>${E.resp.length}</b></div></div>
    ${E.sims.length ? `<h3>Simulados</h3>${E.sims.slice().reverse().map(s=>`<div class="linha"><div class="t">${esc(s.nome)}<div class="mini">${fmtData(s.d)} · ${s.min} min</div></div><b>${Math.round(s.pct*100)}%</b></div>`).join("")}` : ""}</div>
  <div class="card"><h2>💾 Cópia de segurança</h2><p class="mini">Seu progresso fica guardado só neste aparelho. Exporte de vez em quando para não perder, por exemplo ao trocar de celular.</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn leve" id="exp">Exportar progresso</button><label class="btn leve">Importar<input type="file" accept=".json,application/json" id="imp" hidden></label></div></div>
  <p class="mini" style="text-align:center">Missão GM · versão ${esc(C.versao)}<br>Feito pelo seu pai, para você, ${esc(C.nome)}. Acredito em você! 💪</p>`;
  $("#exp").onclick = () => { const b = new Blob([JSON.stringify(E)], {type:"application/json"}); const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = `missao-gm-progresso-${hoje()}.json`; a.click(); };
  $("#imp").onchange = async e => { try { const d = JSON.parse(await e.target.files[0].text()); if (!d.licoes) throw 0; if (confirm("Substituir o progresso deste aparelho pelo do arquivo?")){ E = Object.assign(padrao(), d); salvar(); toast("Progresso importado ✔"); render(); } } catch(_) { toast("Arquivo inválido."); } };
};

rotas.notas = async function(){
  titulo("Anotações", true); abas("mais");
  let fotos = []; try { fotos = await fotoListar(); } catch(e){}
  const ids = C.licoes.filter(l => (E.notas[l.id]||"").trim() || fotos.some(f=>f.licao===l.id));
  $("#app").innerHTML = ids.length ? ids.map(l=>`<div class="card clic" data-go="#licao/${l.id}/notas"><h2>${esc(l.titulo)}</h2><div style="white-space:pre-line">${esc((E.notas[l.id]||"").slice(0,300))}</div><div class="mini">📷 ${fotos.filter(f=>f.licao===l.id).length} foto(s)</div></div>`).join("")
    : `<div class="card vazio">Nenhuma anotação ainda.<br>Abra uma lição e use a aba "Anotações".</div>`;
};

rotas.taf = function(){
  titulo("Treino do TAF", true); abas("mais");
  const c = C.concurso;
  $("#app").innerHTML = `<div class="card"><p>Prova física em <b>04/04/2027</b> (${diasPara("2027-04-04T08:00:00-03:00")} dias). Registre seus treinos e acompanhe se já bate o índice.</p></div>
  ${c.taf.map((t,ti)=>{ const regs = E.taf.filter(r=>r.t===ti); const ult = regs[regs.length-1]; const bate = ult ? (t.maior ? ult.v >= t.meta : ult.v <= t.meta) : null;
    const max = Math.max(t.meta, ...regs.map(r=>r.v)) * (t.maior?1.1:1.3);
    return `<div class="card"><div style="display:flex;justify-content:space-between;gap:8px"><h2 style="margin:0">${esc(t.teste)}</h2>${bate===null?"":bate?'<span class="tag ok">bate o índice ✅</span>':'<span class="tag" style="background:var(--erroc);color:var(--erro)">abaixo do índice</span>'}</div>
      <div class="mini">Índice: <b>${esc(t.indice)}</b>${ult?` · último: <b>${String(ult.v).replace(".",",")} ${t.unidade}</b> (${fmtData(ult.d)})`:""}</div>
      ${regs.length>1 ? `<svg viewBox="0 0 300 80" style="width:100%;height:80px;margin-top:6px"><line x1="0" x2="300" y1="${80-t.meta/max*75}" y2="${80-t.meta/max*75}" stroke="#c9a227" stroke-dasharray="4"/><polyline fill="none" stroke="#14457a" stroke-width="2.5" points="${regs.slice(-12).map((r,i,a)=>`${a.length>1?i/(a.length-1)*296+2:150},${80-r.v/max*75}`).join(" ")}"/></svg>` : ""}
      <div style="display:flex;gap:8px;margin-top:8px"><input type="number" step="${t.unidade==="s"?"0.1":"1"}" inputmode="decimal" placeholder="Resultado (${t.unidade})" id="taf${ti}"><button class="btn" data-taf="${ti}">Salvar</button></div></div>`; }).join("")}`;
  document.querySelectorAll("[data-taf]").forEach(b => b.onclick = () => { const ti = +b.dataset.taf; const v = parseFloat(($("#taf"+ti).value||"").replace(",", ".")); if (isNaN(v)) return toast("Digite um número.");
    E.taf.push({t:ti, v, d:hoje()}); salvar(); toast("Treino registrado ✔"); render(); });
};

/* ---------------- eventos globais ---------------- */
document.addEventListener("click", e => { const g = e.target.closest("[data-go]"); if (g){ e.preventDefault(); ir(g.dataset.go); } });
$("#topo .voltar").onclick = () => { if (sessao && location.hash === "#q" && !confirm("Sair? O que já respondeu fica salvo só nos treinos.")) return; history.length > 1 ? history.back() : ir("#inicio"); };
document.querySelectorAll("nav#baixo button").forEach(b => b.onclick = () => ir("#" + b.dataset.ir));
if ("speechSynthesis" in window) speechSynthesis.getVoices();
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(()=>{});
window.APP = {$, esc, falar, rotas, render, ir, titulo, abas, salvar, hoje, marcaDia, fmtData, cardsHoje, progressoMateria, E:()=>E};
})();
