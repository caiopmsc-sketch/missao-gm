/* Telas novas da versão 1.0 (usa as funções expostas pelo app.js) */
(function(){
"use strict";
const A = window.APP, C = window.CONTEUDO, {$, esc, rotas} = A;
const E = () => A.E();
const dia = () => Math.floor((Date.now() - new Date().getTimezoneOffset()*60000)/86400000);
const porDia = lista => lista[dia() % lista.length];
const ymd = d => new Date(d.getTime() - d.getTimezoneOffset()*60000).toISOString().slice(0,10);
const pc = v => Math.round(v*100);

/* ---------- tema ---------- */
function tema(){ document.documentElement.dataset.tema = E().cfg.escuro ? "escuro" : "claro"; }

/* ---------- capa ---------- */
rotas.capa = function(){
  A.titulo("Missão GM"); A.abas("capa");
  const [t,ref] = porDia(C.versiculos);
  $("#app").innerHTML = `<section class="capa">
    <div class="sub">MISSÃO GM · BALNEÁRIO CAMBORIÚ</div>
    <h2>DEUS NO CENTRO. DISCIPLINA NO PROCESSO. PROPÓSITO NA MISSÃO.</h2>
    <blockquote>“${esc(t)}”<cite>${esc(ref)}</cite></blockquote>
    <p>Todos os dias você tem uma escolha: permanecer onde está ou dar mais um passo em direção àquilo que Deus colocou em seu coração.</p>
    <p>A aprovação não acontece por acaso. Ela é construída nas pequenas decisões, nas horas de estudo, nas renúncias, na persistência e na coragem de continuar quando ninguém está olhando.</p>
    <p><b>Lembre-se: vale a pena pagar o preço hoje para viver o propósito amanhã.</b></p>
    <p>Não desista. Cada página estudada, cada questão resolvida e cada dificuldade superada aproximam você do seu objetivo.</p>
    <div class="pilares">
      <div><h3>✝️ Espírito</h3><p>Ore, leia a Bíblia, agradeça e peça sabedoria.</p><small>Mateus 6:33 · Josué 1:9 · Provérbios 3:5-6</small></div>
      <div><h3>💪 Corpo</h3><p>Treine, coma bem, beba água e durma.</p><small>1 Coríntios 6:19-20 · 1 Timóteo 4:8</small></div>
      <div><h3>🧠 Mente</h3><p>Estude, revise e resolva questões.</p><small>Romanos 12:2 · 2 Timóteo 1:7 · Provérbios 4:7</small></div>
    </div>
    <p class="lema">${esc(porDia(C.lemas))}</p>
    <button class="btn ouro" data-go="#inicio" id="entrar">Começar a missão de hoje ›</button>
  </section>`;
};

/* ---------- missão do dia (entra no Início) ---------- */
const inicioAntigo = rotas.inicio;
rotas.inicio = function(){
  inicioAntigo();
  const e = E(), h = A.hoje(); e.missao = e.missao || {}; const m = e.missao[h] = e.missao[h] || {};
  const metaQ = e.cfg.metaQ || 15, feitas = e.resp.filter(r => r.d === h).length;
  const itens = [["orar","✝️ Orei e agradeci"],["biblia","📖 Li a Bíblia"],["treino","💪 Fiz atividade física"],["agua","💧 Cuidei da água e do sono"],["estudo","🧠 Estudei uma lição"]];
  const ult = Object.keys(e.dias).filter(d => d < h).sort().pop();
  const parado = ult ? Math.round((new Date(h) - new Date(ult))/86400000) : 0;
  const el = document.createElement("div"); el.className = "card";
  el.innerHTML = `${parado >= 3 ? `<p class="aviso dica">🤝 Que bom ter você de volta! Sem culpa: hoje faça só uma lição e 5 questões. O plano já se ajustou.</p>` : ""}
    <h2>🎯 Missão do dia</h2>
    ${itens.map(([k,n]) => `<label class="linha"><input type="checkbox" data-m="${k}" ${m[k]?"checked":""}><span class="t">${n}</span></label>`).join("")}
    <div class="mini" style="margin-top:8px">Questões hoje: <b>${feitas}/${metaQ}</b> ${feitas>=metaQ?"✅ meta batida!":""}</div><div class="barra"><div style="width:${Math.min(100,pc(feitas/metaQ))}%"></div></div>
    <h3>O que aprendi hoje</h3><textarea id="aprend" style="min-height:70px" placeholder="Explique com suas palavras, como se ensinasse alguém.">${esc(m.aprend||"")}</textarea>`;
  $("#app").prepend(el);
  el.querySelectorAll("[data-m]").forEach(c => c.onchange = () => { m[c.dataset.m] = c.checked; if (c.checked) A.marcaDia(1); A.salvar(); });
  el.querySelector("#aprend").oninput = ev => { m.aprend = ev.target.value; A.salvar(); };
};

/* ---------- plano de estudos ---------- */
function prioridade(l){ const e = E(), m = C.materias.find(x => x.id === l.materia), p = A.progressoMateria(m.id);
  const n = C.licoes.filter(x => x.materia === m.id).length, feito = e.licoes[l.id]?.feito;
  return (m.pontos / n) * (feito ? 0.25 : 1) * (p.acerto === null ? 1 : 1.6 - p.acerto); }
rotas.plano = function(){
  A.titulo("Plano de estudos", true); A.abas("plano");
  const e = E(), min = e.cfg.minDia || 60;
  const fila = C.licoes.filter(l => !e.licoes[l.id]?.feito).sort((a,b) => prioridade(b) - prioridade(a));
  const dias = []; let i = 0;
  for (let d = 0; d < 7 && i < fila.length; d++){ let t = 0; const ls = [];
    while (i < fila.length && (t === 0 || t + fila[i].tempo <= min)){ t += fila[i].tempo; ls.push(fila[i++]); }
    const dt = new Date(); dt.setDate(dt.getDate()+d); dias.push([dt, ls]); }
  $("#app").innerHTML = `<div class="card"><p>A ordem considera o <b>peso no edital</b>, seu <b>acerto</b> e o que ainda falta. Recalcula sozinho.</p>
    <label>Minutos por dia<select id="min">${[30,45,60,90,120,180].map(v=>`<option ${v===min?"selected":""}>${v}</option>`).join("")}</select></label>
    <label>Meta de questões por dia<select id="mq">${[10,15,20,30,50].map(v=>`<option ${v===(e.cfg.metaQ||15)?"selected":""}>${v}</option>`).join("")}</select></label></div>
    ${dias.map(([dt,ls]) => `<div class="card"><h2>${dt.toLocaleDateString("pt-BR",{weekday:"long",day:"2-digit",month:"2-digit"})}</h2>${ls.map(l=>`<div class="linha clic" data-go="#licao/${l.id}"><div class="t"><b>${esc(l.titulo)}</b><div class="mini">${l.tempo} min</div></div>›</div>`).join("")}<div class="mini">+ questões e cartões de revisão</div></div>`).join("") || '<div class="card">🎉 Todas as lições estudadas. Agora é simulado e revisão.</div>'}`;
  $("#min").onchange = ev => { e.cfg.minDia = +ev.target.value; A.salvar(); A.render(); };
  $("#mq").onchange = ev => { e.cfg.metaQ = +ev.target.value; A.salvar(); A.render(); };
};

/* ---------- desempenho ---------- */
function barras(rotulos, vals){ const max = Math.max(1, ...vals);
  return `<div class="graf">${vals.map((v,i)=>`<div><b>${v||""}</b><i style="height:${Math.round(v/max*90)}px"></i><small>${rotulos[i]}</small></div>`).join("")}</div>`; }
rotas.desempenho = function(){
  A.titulo("Desempenho", true); A.abas("desempenho");
  const e = E(), min = Object.values(e.dias).reduce((a,b)=>a+b,0), ac = e.resp.filter(r=>r.ok).length;
  const data = n => { const d = new Date(); d.setDate(d.getDate()-n); return ymd(d); };
  let seq = 0; while (e.dias[data(seq + (e.dias[data(0)]?0:1))]) seq++;
  const ds = Object.keys(e.dias).sort(); let rec = 0, c = 0, ant = null;
  ds.forEach(d => { c = ant && (new Date(d)-new Date(ant)) === 86400000 ? c+1 : 1; rec = Math.max(rec,c); ant = d; });
  const sem = [...Array(7)].map((_,i)=>data(6-i));
  const q4 = [3,2,1,0].map(s => e.resp.filter(r => r.d <= data(s*7) && r.d > data(s*7+7)).length);
  const est = C.licoes.filter(l=>e.licoes[l.id]?.feito).length;
  const mats = C.materias.map(m => ({m, p:A.progressoMateria(m.id)}));
  const indice = mats.reduce((s,{m,p}) => { const cob = p.feitas/p.total, acr = p.nresp >= 5 ? p.acerto : 0; return s + (cob*0.4 + acr*0.6)*m.pontos; }, 0)/10;
  const kpi = (n,v) => `<div class="kpi"><span class="mini">${n}</span><b>${v}</b></div>`;
  $("#app").innerHTML = `<div class="card"><h2>Indicador de preparação: ${pc(indice)}%</h2><div class="barra"><div style="width:${pc(indice)}%"></div></div><p class="mini">40% lições estudadas e 60% acerto (matérias com 5 ou mais respostas), pelo peso do edital. Mede sua evolução; não é chance de aprovação.</p></div>
  <div class="card"><div class="grid2">${kpi("Curso concluído", pc(est/C.licoes.length)+"%")}${kpi("Horas registradas", (min/60).toFixed(1).replace(".",","))}${kpi("Questões", e.resp.length)}${kpi("Acerto", e.resp.length?pc(ac/e.resp.length)+"%":"—")}${kpi("Sequência", seq+" dias")}${kpi("Recorde", rec+" dias")}${kpi("Simulados", e.sims.length)}${kpi("Melhor simulado", e.sims.length?pc(Math.max(...e.sims.map(s=>s.pct)))+"%":"—")}${kpi("Revisões pendentes", A.cardsHoje().length)}</div></div>
  <div class="card"><h2>Últimos 7 dias (minutos)</h2>${barras(sem.map(d=>d.slice(8)), sem.map(d=>e.dias[d]||0))}</div>
  <div class="card"><h2>Últimas 4 semanas (questões)</h2>${barras(["-3","-2","-1","atual"], q4)}</div>
  <div class="card"><h2>Por matéria</h2>${mats.map(({m,p})=>`<div class="linha"><div class="t"><b>${m.icone} ${m.nome}</b><div class="mini">${p.nresp<5?"responda ao menos 5 questões":p.acerto>=0.8?"✅ dominada":p.acerto>=0.6?"🟡 no caminho":"🔴 precisa de reforço"}</div></div><b>${p.acerto===null?"—":pc(p.acerto)+"%"}</b></div>`).join("")}</div>
  ${e.sims.length?`<div class="card"><h2>Tentativas</h2>${e.sims.slice(-8).map((s,i,a)=>`<div class="linha"><div class="t">${esc(s.nome)}<div class="mini">${A.fmtData(s.d)}</div></div><b>${pc(s.pct)}% ${i?(s.pct>=a[i-1].pct?"▲":"▼"):""}</b></div>`).join("")}</div>`:""}`;
};

/* ---------- radar ---------- */
rotas.radar = function(){
  A.titulo("Radar do concurso", true); A.abas("radar");
  const nome = {edital:["✅ CONFIRMADO NO EDITAL","ok"],atencao:["⚠️ ATENÇÃO","aten"],sugestao:["💡 SUGESTÃO","dica"],pendente:["⏳ PENDENTE","pega"]};
  $("#app").innerHTML = `<div class="card"><p class="mini">Última conferência: ${C.radar.atualizado}</p>${C.radar.itens.map(([t,x])=>`<div class="aviso ${nome[t][1]}"><b>${nome[t][0]}</b><br>${esc(x)}</div>`).join("")}
    <p><a class="btn leve" target="_blank" rel="noopener" href="${C.concurso.site}">Ver novidades na FURB ↗</a></p></div>
    <div class="card clic" data-go="#concurso">📋 Cronograma, requisitos e TAF ›</div>`;
};

/* ---------- menu lateral ---------- */
const itens = [["capa","✝️","Propósito"],["inicio","🏠","Missão do dia"],["concursos","📣","Concursos"],["materias","📚","Matérias"],["leis","⚖️","Legislação"],["questoes","📝","Questões"],["revisao","🔁","Revisão"],["plano","🗓️","Plano"],["desempenho","📊","Desempenho"],["radar","📡","Radar"],["mais","☰","Mais"]];
const nav = $("nav#baixo");
nav.innerHTML = itens.map(([k,i,n])=>`<button data-ir="${k}"><span>${i}</span>${n}</button>`).join("") + `<button id="tema"><span>🌓</span>Claro/escuro</button>`;
nav.querySelectorAll("[data-ir]").forEach(b => b.onclick = () => A.ir("#"+b.dataset.ir));
$("#tema").onclick = () => { E().cfg.escuro = !E().cfg.escuro; A.salvar(); tema(); };
tema();
A.seloConcursos && A.seloConcursos();

/* ---------- aviso de versão nova ---------- */
if ("serviceWorker" in navigator && navigator.serviceWorker.controller){
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    const b = document.createElement("button"); b.className = "btn ouro atualizar"; b.textContent = "✨ Nova versão disponível. Atualizar"; b.onclick = () => location.reload(); document.body.appendChild(b); });
}

/* abre na capa uma vez por dia */
if (!location.hash && E().cfg.capaVista !== A.hoje()){ E().cfg.capaVista = A.hoje(); A.salvar(); history.replaceState(null,"","#capa"); }
A.render();
})();
