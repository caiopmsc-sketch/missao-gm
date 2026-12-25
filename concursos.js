/* CONCURSOS DO SUL (PR, SC e RS), nível médio.
   Para avisar uma novidade: acrescente um item com "id" novo e mude "atualizado". O app mostra o alerta sozinho.
   ate = último dia de inscrição (AAAA-MM-DD). Depois dessa data o item some. */
(function(){
"use strict";
const AC = "https://www.acheconcursos.com.br/";
const ATUALIZADO = "25/12/2026";
/* grupo: "salario" (salário do nível médio visto na fonte), "conferir" (tem cargo de nível médio), "previsto" (sem edital) */
const L = [
 {id:"bc-gm",uf:"SC",grupo:"salario",nome:"Guarda Municipal de Balneário Camboriú",info:"É o seu concurso: 90 vagas. Inscrições de 05/01 a 03/02/2027, prova em 28/02/2027.",ate:"2027-02-03",url:"https://concursos.furb.br/concurso/595-prefeitura-municipal-de-balneario-camboriu-concurso-publico"},
 {id:"videira",uf:"SC",grupo:"salario",nome:"Prefeitura de Videira",info:"Agente Administrativo II (médio): R$ 3.955,51.",ate:"2027-01-11",url:AC+"concursos-santa-catarina/prefeitura-de-videira-sc-edital-53-cargos-28-8-mil-95573"},
 {id:"paranagua",uf:"PR",grupo:"salario",nome:"Câmara de Paranaguá",info:"Auxiliar Administrativo (médio): a partir de R$ 3.808,38. Taxa de R$ 80.",ate:"2027-01-06",url:"https://tvsimbrasil.com.br/pr/paranagua/concursos/noticia/2026/12/14/camara-paranagua-abre-concurso-salarios-ate-10-mil"},
 {id:"furg",uf:"RS",grupo:"salario",nome:"FURG (Universidade Federal do Rio Grande)",info:"Técnicos administrativos de nível médio/técnico: R$ 3.181,39, mais auxílios.",ate:"2027-01-04",url:AC+"concursos-rio-grande-do-sul/concurso-furg-rs-2026-2027-sai-edital-para-tecnicos-administrativos-95195"},
 {id:"sapucaia-gm",uf:"RS",grupo:"salario",nome:"Guarda Municipal de Sapucaia do Sul",info:"15 vagas, médio: R$ 2.830,59, podendo somar gratificações.",ate:"2027-01-17",url:AC+"concursos-rio-grande-do-sul/concurso-prefeitura-de-sapucaia-do-sul-rs-guarda-municipal-95238"},
 {id:"bombinhas",uf:"SC",grupo:"salario",nome:"Prefeitura de Bombinhas (processo seletivo, temporário)",info:"Agente Administrativo (médio): R$ 2.800,00, cadastro de reserva. Inscrições começam em 04/01/2027.",ate:"2027-02-02",url:AC+"concursos-santa-catarina/prefeitura-de-bombinhas-sc-abre-vagas-de-ate-r-23-mil-com-inscricoes-em-janeiro-95564"},
 {id:"gramado",uf:"RS",grupo:"conferir",nome:"Prefeitura de Gramado",info:"190 vagas, médio e superior. Taxa do médio: R$ 90.",ate:"2027-01-28",url:AC+"concursos-rio-grande-do-sul/concurso-prefeitura-de-gramado-rs-26-27-edital-190-vagas-95580"},
 {id:"sjp",uf:"PR",grupo:"conferir",nome:"Prefeitura de São José dos Pinhais",info:"83 vagas, inclui nível médio.",ate:"2027-02-11",url:AC+"concursos-parana/concurso-sao-jose-do-pinhais-pr-2026-edital-abre-83-vagas-de-ate-r-11-6-mil-95323"},
 {id:"chapeco",uf:"SC",grupo:"conferir",nome:"Prefeitura de Chapecó",info:"91 vagas, inclui nível médio. Prova em 14/02/2027.",ate:"2027-01-07",url:AC+"concursos-santa-catarina/concurso-chapeco-sc-2026-edital-inscricao-94918"},
 {id:"uem",uf:"PR",grupo:"conferir",nome:"UEM (Universidade Estadual de Maringá)",info:"60 vagas de Agente Universitário, inclui nível médio.",ate:"2027-03-04",url:AC+"concursos-parana/concurso-uem-pr-lanca-4-editais-com-60-vagas-95440"},
 {id:"pinhais",uf:"PR",grupo:"conferir",nome:"Prefeitura de Pinhais",info:"47 vagas, inclui nível médio.",ate:"2027-01-07",url:AC+"concursos-parana/concurso-da-prefeitura-de-pinhais-pr-2026-saem-tres-editais-com-47-vagas-95162"},
 {id:"hulha",uf:"RS",grupo:"conferir",nome:"Prefeitura de Hulha Negra",info:"76 vagas, inclui nível médio.",ate:"2027-02-01",url:AC+"concursos-rio-grande-do-sul/concurso-prefeitura-hulha-negra-rs-2026-2027-inscricao-e-aberta-95595"},
 {id:"joinville-gm",uf:"SC",grupo:"previsto",nome:"Guarda Municipal de Joinville",info:"Banca AOCP contratada, ainda sem edital. Sites citam ensino médio e salário-base de R$ 6.873,37; o número de vagas varia entre as fontes.",url:"https://implacavelconcursos.com.br/concurso-gm-joinville-sc-banca-definida-e-salario-de-r-94-mil/"},
 {id:"floripa-gm",uf:"SC",grupo:"previsto",nome:"Guarda Municipal de Florianópolis",info:"FEPESE contratada, ainda sem edital. Fala-se em 50 vagas; as fontes divergem se será nível médio ou superior.",url:"https://concursossc.com.br/concurso-guarda-florianopolis-50-vagas-e-edital-ate-dezembro/"}
];
const A = window.APP, {$, esc, rotas} = A, CH = "missaogm_conc_vistos";
const hojeISO = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset()*60000).toISOString().slice(0,10); };
const ativos = () => L.filter(c => !c.ate || c.ate >= hojeISO());
const vistos = () => { try { return JSON.parse(localStorage.getItem(CH)) || []; } catch(e) { return []; } };
const novos = () => ativos().filter(c => !vistos().includes(c.id));
const dataBR = iso => iso.split("-").reverse().join("/");

A.seloConcursos = function(){
  const b = document.querySelector('nav#baixo [data-ir="concursos"] span'); if (!b) return;
  const n = novos().length; b.innerHTML = "📣" + (n ? `<em class="bolinha">${n}</em>` : "");
};

rotas.concursos = function(){
  A.titulo("Concursos no Sul", true); A.abas("concursos");
  const eraNovo = novos().map(c => c.id), h = new Date(hojeISO());
  const item = c => { const d = c.ate ? Math.round((new Date(c.ate) - h)/86400000) : null;
    return `<div class="card">${eraNovo.includes(c.id)?'<span class="novo">NOVO</span> ':""}<b>${c.uf} · ${esc(c.nome)}</b><p>${esc(c.info)}</p>
      ${c.ate?`<p class="mini">Inscrições até <b>${dataBR(c.ate)}</b> · ${d===0?"último dia!":"faltam "+d+" dias"}</p>`:'<p class="mini">Sem data de inscrição.</p>'}
      <a class="btn leve" target="_blank" rel="noopener" href="${esc(c.url)}">Ver fonte ↗</a></div>`; };
  const bloco = (g, titulo) => { const l = ativos().filter(c => c.grupo === g).sort((a,b) => (a.ate||"9").localeCompare(b.ate||"9")); return l.length ? `<h2>${titulo}</h2>${l.map(item).join("")}` : ""; };
  $("#app").innerHTML = `<div class="card"><p class="mini">Lista conferida em ${ATUALIZADO}. É uma seleção, não são todos os concursos do Sul. As informações vêm na maioria de sites de concursos: <b>confirme no edital oficial antes de pagar a inscrição</b>.</p>
      <div class="aviso aten">PM do Paraná e Brigada Militar do RS não entraram: as fontes indicam exigência de nível superior.</div></div>
    ${bloco("salario","✅ Abertos, com salário do nível médio")}${bloco("conferir","🔎 Abertos: confira o salário do nível médio")}${bloco("previsto","⏳ Previstos (ainda sem edital)")}`;
  localStorage.setItem(CH, JSON.stringify([...new Set([...vistos(), ...L.map(c => c.id)])]));
  A.seloConcursos();
};

/* alerta na tela inicial */
const antes = rotas.inicio;
rotas.inicio = function(){
  antes();
  const n = novos().length; if (!n) return;
  const el = document.createElement("div"); el.className = "card clic aviso dica"; el.dataset.go = "#concursos";
  el.innerHTML = `📣 <b>${n} ${n>1?"novidades":"novidade"} de concursos</b> no PR, SC e RS. Toque para ver ›`;
  $("#app").prepend(el);
};
})();
