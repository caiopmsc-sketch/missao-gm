/* ABA LEGISLAÇÃO: texto oficial só dos artigos prioritários, com marcações, macetes, significados e exemplos.
   Os dados vêm de c_legis.js, gerado por "05 - LEGISLACAO/gerar.py". */
(function(){
"use strict";
const A = window.APP, L = window.LEGIS, {$, esc, rotas} = A, E = () => A.E();
const POR = Object.fromEntries(L.leis.map(l => [l.id, l]));
const MAT = {leg:["📘","Legislação","10 questões · 2,00 pontos"], esp:["🚓","Conhecimentos Específicos","25 questões · 6,25 pontos"]};
const estrelas = p => `<span class="estr" title="Prioridade ${p} de 3" aria-label="Prioridade ${p} de 3">${"★".repeat(p)}<i>${"★".repeat(3-p)}</i></span>`;
const limpo = h => String(h).replace(/<[^>]+>/g,"");
const norma = s => limpo(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const chave = (l,i) => `${l.id}:${i.lei||""}${i.art}`;
const lidos = () => E().leis || (E().leis = {});
const arts = l => l.itens.filter(i => !i.q);
const nLidos = l => arts(l).filter(i => lidos()[chave(l,i)]).length;
const nomeArt = i => i.q ? i.t : `Art. ${i.art}${/^\d$/.test(i.art)?"º":""}${i.lei?" · "+i.lei:""}`;

/* índice de busca: título, texto, macetes, significados */
L.leis.forEach(l => l.itens.forEach(i => i.busca = norma([nomeArt(i), i.t, JSON.stringify([i.txt,i.mac,i.sig,i.itens,i.cai,i.pega,i.ex,i.nota]).replace(/","/g," ")].join(" "))));
const acha = (i, termo) => norma(termo).split(/\s+/).filter(Boolean).every(p => i.busca.includes(p));

/* ---------- quadros (macetes, tabelas, pirâmide) ---------- */
/* origem do macete: nome da fonte, '*' = circula sem fonte achada, vazio = criado para o app */
const origem = o => `<span class="orig ${o ? (o === "*" ? "comum" : "curso") : ""}">${o ? (o === "*" ? "👥 Comum entre concurseiros" : "🎓 Já usado: " + esc(o)) : "💡 Criado para o app"}</span>`;
const bloco = (cls, tit, html) => `<div class="lx ${cls}"><b class="tt">${tit}</b>${html}</div>`;
function piramide(i){
  const niveis = i.itens.slice().reverse(), larg = [52.8,60,68.1,77.4,88,100];
  return `<div class="pira" role="list" aria-label="Pirâmide, do topo para a base">${niveis.map((n,k)=>`<button role="listitem" data-nivel="${n.n}" style="width:${larg[k]}%;background:${n.cor}"><b>${n.n}. ${esc(n.nome)}</b></button>`).join("")}</div>
  <p class="mini" style="text-align:center">Base = ameaça menor. Topo = último recurso. Toque em um nível para ver o exemplo.</p>
  ${i.itens.map(n=>`<div class="nivel" id="nivel${n.n}" style="border-color:${n.cor}"><b class="tt">${n.n}. ${esc(n.nome)}</b>
    <p><b>Quando:</b> ${esc(n.conduta)}</p><p>🚓 <b>Exemplo:</b> ${esc(n.ex)}</p><p>🧠 ${esc(n.lembre)}</p></div>`).join("")}`;
}
function quadro(i){
  let h = "";
  if (i.tipo === "piramide") h = piramide(i);
  else if (i.tipo === "tabela") h = `<div class="rola"><table class="tab"><tr>${i.itens[0].map(c=>`<th>${esc(c)}</th>`).join("")}</tr>${i.itens.slice(1).map(r=>`<tr>${r.map((c,k)=>k?`<td>${esc(c)}</td>`:`<td><b>${esc(c)}</b></td>`).join("")}</tr>`).join("")}</table></div>`;
  else if (i.tipo === "fluxo") h = `<div class="fluxo">${i.itens.map((p,k)=>`${k?'<div class="s">↓</div>':""}<div class="p"><b>${k+1}.</b> ${esc(p)}</div>`).join("")}</div>`;
  else if (i.tipo === "cartoes") h = `<div class="sigla">${i.itens.map(c=>`<b>${c.l}</b>`).join("")}</div>${i.itens.map(c=>`<div class="letra"><div class="l">${c.l}</div><div><b>${esc(c.nome)}</b><p>${esc(c.sig)}</p><p>🚓 <b>Exemplo:</b> ${esc(c.ex)}</p>${c.cai?`<p class="caiu">🎯 ${esc(c.cai)}</p>`:""}</div></div>`).join("")}`;
  else if (i.tipo === "lista") h = i.itens.map(([n,s,x])=>`<div class="item"><b>${esc(n)}</b><p>${esc(s)}</p><p class="mini">🚓 ${esc(x)}</p></div>`).join("");
  return h + (i.nota ? bloco("memo","🧠 Guarde isto",`<p>${esc(i.nota)}</p>${i.org ? origem(i.org) : ""}`) : "");
}

/* ---------- artigo ---------- */
function corpo(l, i){
  if (i.q) return quadro(i);
  return `<div class="lei-txt">${i.txt.map(([n,t]) => n === "corte" ? `<p class="corte" title="trecho da lei que não foi selecionado">(...)</p>` : n === "sub" ? `<p class="subt">${t}</p>` : `<p class="n${n}">${t}</p>`).join("")}</div>
    ${i.mudou ? bloco("mudou","🆕 Mudou, atenção",`<p>${esc(i.mudou)}</p>`) : ""}
    ${(i.mac||[]).map(([a,b,o]) => bloco("memo","🧠 Macete",`<p class="mac">${esc(a)}</p>${b?`<p>${b}</p>`:""}${origem(o)}`)).join("")}
    ${i.sig ? bloco("sig","📖 O que significa",`<dl>${i.sig.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl>`) : ""}
    ${i.ex ? bloco("ex","🚓 Na rua",`<p>${esc(i.ex)}</p>`) : ""}
    ${i.cai ? bloco("cai","🎯 Como cai",`<p>${esc(i.cai)}</p>`) : ""}
    ${i.pega ? bloco("pega","⚠️ Pegadinha",`<p>${esc(i.pega)}</p>`) : ""}
    <div class="lx-acoes"><button class="btn leve" data-ouvir>🔊 Ouvir</button><button class="btn ${lidos()[chave(l,i)]?"ouro":""}" data-li>${lidos()[chave(l,i)]?"✓ Lido":"Marcar como lido"}</button></div>`;
}
const LEG = `<p class="legenda"><mark class="dest">mais cobrado</mark> <mark class="verbo">verbo que trocam</mark> <mark class="prazo">número ou prazo</mark> <mark class="salvo">exceção ou proibição</mark></p>`;

/* ---------- tela de uma lei ---------- */
rotas.lei = function(id, abrir){
  const l = POR[id]; if (!l) return A.ir("#leis");
  A.titulo(l.nome, true); A.abas("leis");
  const nq = window.CONTEUDO.questoes.filter(q => q.licao === l.licao).length, temLic = window.CONTEUDO.licoes.some(x => x.id === l.licao);
  let filtro = "tudo";
  $("#app").innerHTML = `<div class="card"><h2>${l.icone} ${esc(l.nome)}</h2><p>${esc(l.intro)}</p>
      <div class="barra"><div id="lp"></div></div><p class="mini" id="lt"></p>${LEG}
      <p class="mini">Fonte: ${esc(l.fonte)}. O sinal (...) mostra onde um trecho foi pulado.</p>
      <div class="lx-acoes">${nq?`<button class="btn ouro" data-go="#treino/licao:${l.licao}">📝 ${nq} questões</button>`:""}${temLic?`<button class="btn leve" data-go="#licao/${l.licao}">📚 Ver a lição</button>`:""}</div></div>
    <input id="busca" type="search" placeholder="Buscar nesta lei: palavra ou artigo" aria-label="Buscar nesta lei">
    <div class="secao-tabs" id="filtros"><button data-f="tudo" class="on">Tudo</button><button data-f="p3">★★★ Mais cobrados</button><button data-f="falta">Falta ler</button><button data-f="quadros">Quadros e macetes</button><button data-abre>Abrir todos</button></div>
    <div id="lista">${l.itens.map((i,k)=>`<details class="card lei-art" data-k="${k}"><summary><span class="t"><b>${i.q?"📌 ":""}${esc(nomeArt(i))}</b>${i.q?"":`<small>${esc(i.t)}</small>`}</span><span class="ok"></span>${estrelas(i.p)}</summary><div class="corpo"></div></details>`).join("")}</div>
    <p class="vazio" id="nada" hidden>Nada encontrado com esse filtro.</p>`;
  const ds = [...document.querySelectorAll(".lei-art")];
  const marca = () => { const n = nLidos(l), t = arts(l).length; $("#lp").style.width = Math.round(n/t*100)+"%"; $("#lt").textContent = `${n} de ${t} artigos lidos`;
    ds.forEach(d => { const i = l.itens[d.dataset.k]; d.querySelector(".ok").textContent = !i.q && lidos()[chave(l,i)] ? "✅" : ""; }); };
  const monta = d => { const c = d.querySelector(".corpo"); if (c.innerHTML) return; const i = l.itens[d.dataset.k]; c.innerHTML = corpo(l, i);
    c.querySelectorAll("[data-nivel]").forEach(b => b.onclick = () => { const n = $("#nivel"+b.dataset.nivel); n.scrollIntoView({block:"center",behavior:"smooth"}); n.classList.add("pisca"); setTimeout(()=>n.classList.remove("pisca"),1200); });
    const o = c.querySelector("[data-ouvir]"), li = c.querySelector("[data-li]");
    if (o) o.onclick = () => A.falar(i.txt.filter(t=>t[0]!=="corte").map(t=>limpo(t[1])).join(" "), o);
    if (li) li.onclick = () => { const k = chave(l,i); if (lidos()[k]) delete lidos()[k]; else { lidos()[k] = A.hoje(); A.marcaDia(1); } A.salvar();
      li.textContent = lidos()[k] ? "✓ Lido" : "Marcar como lido"; li.classList.toggle("ouro", !!lidos()[k]); marca(); }; };
  ds.forEach(d => { d.ontoggle = () => d.open && monta(d); });
  const filtra = () => { const t = $("#busca").value; let n = 0;
    ds.forEach(d => { const i = l.itens[d.dataset.k];
      const v = acha(i,t) && (filtro==="tudo" || (filtro==="p3" && i.p===3) || (filtro==="falta" && !i.q && !lidos()[chave(l,i)]) || (filtro==="quadros" && (i.q || i.mac)));
      d.hidden = !v; if (v) n++; }); $("#nada").hidden = n > 0; };
  $("#busca").oninput = filtra;
  document.querySelectorAll("#filtros [data-f]").forEach(b => b.onclick = () => { filtro = b.dataset.f; document.querySelectorAll("#filtros [data-f]").forEach(x => x.classList.toggle("on", x===b)); filtra(); });
  $("#filtros [data-abre]").onclick = ev => { const abre = ds.some(d => !d.hidden && !d.open); ds.forEach(d => { if (!d.hidden){ if (abre) monta(d); d.open = abre; } }); ev.target.textContent = abre ? "Fechar todos" : "Abrir todos"; };
  marca();
  const alvo = ds[abrir !== undefined ? +abrir : l.itens.findIndex(i => i.q)] ;
  if (alvo){ monta(alvo); alvo.open = true; if (abrir !== undefined) setTimeout(() => alvo.scrollIntoView({block:"start"}), 60); }
};

/* ---------- lista de leis e mapa da prova ---------- */
rotas.leis = function(aba){
  A.titulo("Legislação"); A.abas("leis");
  const mapa = aba === "mapa", m = L.mapa;
  const lista = () => Object.keys(MAT).map(k => `<div class="card"><h2>${MAT[k][0]} ${MAT[k][1]}</h2><p class="mini">${MAT[k][2]} no edital</p>
    ${L.leis.filter(l=>l.mat===k).map(l=>{ const n=nLidos(l), t=arts(l).length; return `<div class="linha clic" data-go="#lei/${l.id}"><div class="ic">${l.icone}</div><div class="t"><b>${esc(l.nome)}</b><div class="mini">${t} artigos · ${arts(l).filter(i=>i.p===3).length} mais cobrados · ${n} lidos</div><div class="barra" style="height:6px;margin-top:5px"><div style="width:${Math.round(n/t*100)}%"></div></div></div><div>›</div></div>`; }).join("")}</div>`).join("");
  const atalho = (id, tipo, nome) => { const k = POR[id].itens.findIndex(i => i.q && i.t.startsWith(tipo)); return `<button class="btn ouro" data-go="#lei/${id}/${k}">${nome}</button>`; };
  $("#app").innerHTML = `<div class="secao-tabs"><button class="${mapa?"":"on"}" data-go="#leis">⚖️ Leis e artigos</button><button class="${mapa?"on":""}" data-go="#leis/mapa">🎯 O que cai na prova</button></div>` + (mapa ?
    `<div class="aviso aten"><b>Leia antes.</b> ${esc(m.aviso)}</div>
    ${m.provas.map(p=>`<div class="card"><h2>${esc(p.t)}</h2><ul class="resumo">${p.i.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}
    <div class="card"><h2>A prova em números</h2><div class="rola"><table class="tab"><tr><th>Matéria</th><th>Questões</th><th>Cada uma</th><th>Pontos</th></tr>${m.materias.map(x=>`<tr><td><b>${esc(x.nome)}</b></td><td>${x.q}</td><td>${x.valor}</td><td>${x.pts}</td></tr>`).join("")}</table></div><p class="mini">50 questões, 10 pontos. Precisa de pelo menos 6,00. Específicos e Legislação somam 8,25.</p></div>
    ${m.materias.map(x=>`<div class="card"><h2>${esc(x.nome)}</h2><p class="mini">${x.q} questões · ${x.pts} pontos</p>${x.temas.map(([t,s,p,id])=>`<div class="linha ${id?"clic":""}" ${id?`data-go="#lei/${id}"`:""}><div class="t"><b>${esc(t)}</b><div class="mini">${esc(s)}</div></div>${estrelas(p)}${id?"<div>›</div>":""}</div>`).join("")}</div>`).join("")}` :
    `<div class="card"><h2>Só o que importa de cada lei</h2><p>Texto oficial dos artigos com mais chance de cair, já marcados, com macete, significado das palavras e exemplo na rua.</p>${LEG}
      <div class="lx-acoes">${atalho("adm","LIMPE","🧠 LIMPE")}${atalho("forca","Pirâmide","🔺 Pirâmide da força")}</div>
      <p class="mini">Textos conferidos em ${esc(L.atualizado)}. O edital cita as leis inteiras: a seleção é por prioridade, não é garantia. ★★★ = estude primeiro.</p>
      <p class="mini">Macetes: <span class="orig curso">🎓 Já usado</span> achado em curso, site ou comentário de concurseiro. <span class="orig">💡 Criado para o app</span> feito para o Calebe.</p></div>
    <input id="busca" type="search" placeholder="Buscar em todas as leis: algema, 45 dias, flagrante..." aria-label="Buscar em todas as leis"><div id="res"></div><div id="todas">${lista()}</div>`);
  const b = $("#busca"); if (!b) return;
  b.oninput = () => { const t = b.value.trim(), on = t.length > 1; $("#todas").hidden = on; if (!on) return $("#res").innerHTML = "";
    const r = []; L.leis.forEach(l => l.itens.forEach((i,k) => acha(i,t) && r.push([l,i,k])));
    $("#res").innerHTML = `<div class="card"><h2>${r.length} resultado${r.length===1?"":"s"}</h2>${r.slice(0,60).map(([l,i,k])=>`<div class="linha clic" data-go="#lei/${l.id}/${k}"><div class="ic">${l.icone}</div><div class="t"><b>${esc(nomeArt(i))}</b><div class="mini">${i.q?"":esc(i.t)+" · "}${esc(l.nome)}</div></div>${estrelas(i.p)}</div>`).join("") || '<p class="vazio">Tente outra palavra.</p>'}</div>`; };
};
})();
