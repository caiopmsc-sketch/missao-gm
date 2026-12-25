/* Base para acrescentar conteúdo. Para criar lição ou questão nova, copie um bloco L(...) ou Q(...) dos arquivos c_*.js */
(function(){
const C = window.CONTEUDO;
C.versao = "1.1 · 25/12/2026";
/* L: lição. Q: questão (a PRIMEIRA alternativa é a certa; o app embaralha). */
window.L = o => {
  const i = C.licoes.findIndex(l => l.id === o.id);
  const l = {id:o.id, materia:o.m, assunto:o.a, titulo:o.t, tempo:o.min||25, base:o.base, resumo:o.r, lei:o.lei||[],
    macetes:(o.mac||[]).map(([t,d])=>({t,d})), fluxo:o.flu ? {titulo:o.flu[0], passos:o.flu.slice(1)} : null,
    exemplo:o.ex||"", juris:[], cards:o.cards||[], video:o.video||o.t,
    simples:o.simples, importa:o.importa, furb:o.furb, alertas:o.al||[], mapa:o.mm, tabela:o.tab};
  if (i>=0) C.licoes[i] = Object.assign(C.licoes[i], l); else C.licoes.push(l);
};
let n = {};
window.Q = (lic, nivel, enun, alts, por) => {
  const l = C.licoes.find(x => x.id === lic); n[lic] = (n[lic]||0)+1;
  const id = `q_${lic}_${n[lic]}`;
  let h = 0; for (const ch of id) h = (h*31 + ch.charCodeAt(0)) >>> 0;
  const ordem = alts.map((_,i)=>i);
  for (let i=ordem.length-1;i>0;i--){ h = (h*1103515245+12345)>>>0; const j = (h>>>16)%(i+1); [ordem[i],ordem[j]]=[ordem[j],ordem[i]]; }
  C.questoes.push({id, origem:"Inédita · estilo FURB", nivel, materia:l.materia, licao:lic, ref:l.titulo, enun,
    alts:ordem.map(i=>alts[i]), certa:ordem.indexOf(0), porque:ordem.map(i=>por[i]), coment:por[0]});
};
/* enriquece as 4 lições que já existiam */
window.EXTRA = (id, o) => { const l = C.licoes.find(x=>x.id===id); Object.assign(l, {simples:o.simples, importa:o.importa, furb:o.furb, alertas:o.al||[], mapa:o.mm, tabela:o.tab}); };

/* Videoaulas: título e canal conferidos na busca do YouTube em 25/12/2026. [id, título, canal, duração] */
C.videos = {
 interp:[["22iA3PPjr7c","Interpretação de textos para concurso","Prof. Álvaro Ferreira","45 min"],["W3XrpIRTgzA","Interpretação e compreensão, com exercícios","Professora Pamba","27 min"]],
 generos:[["h0CKy8IFxh4","Tipos de textos","Prof. Álvaro Ferreira","1h08"],["yiNBsB6hfPo","Figuras de linguagem que mais caem","Prof. Álvaro Ferreira","48 min"]],
 ortografia:[["nWQVPQmxWTk","Acentuação para concurso","Prof. Álvaro Ferreira","40 min"],["JP3kSoWPn3E","Uso dos porquês","Prof. Álvaro Ferreira","23 min"]],
 classes:[["ltrzPijgKi4","Classes de palavras","Prof. Álvaro Ferreira","1h03"],["6zsVwix7Uh0","Colocação pronominal","Prof. Álvaro Ferreira","19 min"]],
 concordancia:[["jLrt7uawnZs","Concordância verbal e nominal, do zero","Professora Pamba","1h01"]],
 regencia:[["1IRO-p95oo0","Regência verbal e nominal","Prof. Álvaro Ferreira","44 min"]],
 pontuacao:[["-uUtlvKifiY","Uso da vírgula","Professor Noslen","24 min"],["huEo6imC5Xw","Vírgula para concurso, com questões","Prof. Álvaro Ferreira","1h15"]],
 sintaxe:[["zRYeauBptu4","Orações coordenadas e subordinadas","Prof. Álvaro Ferreira","1h19"]],
 crase:[["5uMooAjtVis","Crase: as 6 regras mais cobradas","Prof. Álvaro Ferreira","36 min"],["bOwq8PFHuKU","Crase","Português com Letícia","26 min"]],
 brasil:[["z52yzgPMFr8","História para concursos","Estratégia Concursos","4h22"]],
 sc:[["cLboMrRnFi8","Geografia de Santa Catarina","Prof. Samuel Bastos","1h20"],["rnkC2wDKnV0","Conhecimentos regionais de SC","Instituto J&D","54 min"]],
 bc:[["rLWE3rEQ4ko","GM BC: história e geografia","Implacável Concursos","22 min"],["_pC-4SFWlds","Conhecimentos gerais de Balneário Camboriú","Marlos Concursos","59 min"]],
 cidadania:[["iE2v-5l2s64","Organização político-administrativa","Gran Cursos Online","55 min"]],
 atualidades:[["7XV-KVsY2V4","Atualidades: 13 a 19/12/2026","Prof. Márcio Gomes","29 min"],["ULETOKchsA8","Retrospectiva do 1º semestre de 2026","Estratégia Concursos","3h34"]],
 estatutobc:[["P2qH5zx4wBw","Estatuto da GM de Balneário Camboriú","Implacável Concursos","39 min"]],
 eca:[["1MGznw8FQyA","ECA para guarda municipal, aula 1","FZ Concursos","20 min"],["FD0o5PkpwEc","ECA para guarda municipal, aula 2","FZ Concursos","23 min"]],
 idoso:[["kZlZJVye3Uc","Estatuto da Pessoa Idosa, com questões","Professor Flávio Santos","1h30"]],
 pcd:[["sctA6VSPmVc","Estatuto da PcD em 30 minutos","Ricardo Torques","28 min"]],
 l13022:[["qq1ncbdp9Yw","Lei 13.022/2014","Implacável Concursos","43 min"],["dgMltGKbYiU","Estatuto Geral das Guardas","FZ Concursos","19 min"]],
 admatos:[["0Rrk5t5nepQ","Atos administrativos em uma aula","Estratégia Concursos","2h34"]],
 admpoderes:[["ygPoJjgzrho","Poderes administrativos","Focus Concursos","1h03"],["LkpK6hCClcE","Resumo de improbidade","Prof. Herbert Almeida","30 min"]],
 penalgeral:[["EELS-HR3X4I","Crime e imputabilidade (arts. 13 a 28)","Faleiro Concursos","1h02"]],
 pessoa:[["x0AmqeNeG10","Crimes contra a vida para GM","FZ Concursos","26 min"]],
 cp_patrimonio:[["fW7NLaBw8dA","Crimes contra o patrimônio","Focus Concursos","1h03"]],
 apublica:[["hfx-i4qIpEc","Crimes contra a Adm. Pública para GM","FZ Concursos","23 min"],["19a08kug2I0","Crimes contra o Estado Democrático","FZ Concursos","29 min"]],
 cpp_busca:[["yNZz6hVPYG0","Prisão em flagrante, teoria e questões","FZ Concursos","31 min"]],
 inquerito:[["SzreBgHZryc","Prisões em flagrante esquematizadas","Prof. Diego Pureza","30 min"]],
 constfund:[["gSEVWON3QdY","Mapeando o art. 5º","Focus Concursos","1h55"]],
 segpub:[["z9b4hQUK6IU","Art. 144 com a EC 142/2026","Constitucional Sem Complicação","59 min"],["_tHk5pFlnwc","Art. 144 para GCM","FZ Concursos","27 min"]],
 atuacao:[["Y6USP1aQjIw","GM BC: atuação da Guarda Municipal","Implacável Concursos","50 min"]],
 forca:[["Hy2DB6ivvnw","Uso da força e o Decreto 12.341/2024","Focadoemprefeitura","11 min"],["IUSMpOSbLoQ","Uso diferenciado da força","Prof. Ronaldo Jr","24 min"]],
 etica:[["7rNy8ua-JLY","Ética no serviço público","AlfaCon","26 min"]]
};
C.videos.l13022 && (C.videos.lc104 = C.videos.estatutobc);

C.versiculos = [
 ["Mas buscai primeiro o reino de Deus, e a sua justiça, e todas estas coisas vos serão acrescentadas.","Mateus 6:33"],
 ["Esforça-te, e tem bom ânimo; não temas, nem te espantes, porque o Senhor teu Deus é contigo, por onde quer que andares.","Josué 1:9"],
 ["Confia no Senhor de todo o teu coração, e não te estribes no teu próprio entendimento. Reconhece-o em todos os teus caminhos, e ele endireitará as tuas veredas.","Provérbios 3:5-6"],
 ["Ou não sabeis que o nosso corpo é o templo do Espírito Santo, que habita em vós?","1 Coríntios 6:19"],
 ["Transformai-vos pela renovação do vosso entendimento.","Romanos 12:2"],
 ["Porque Deus não nos deu o espírito de temor, mas de fortaleza, e de amor, e de moderação.","2 Timóteo 1:7"],
 ["A sabedoria é a coisa principal; adquire pois a sabedoria.","Provérbios 4:7"],
 ["Confia ao Senhor as tuas obras, e teus pensamentos serão estabelecidos.","Provérbios 16:3"],
 ["Correi de tal maneira que o alcanceis.","1 Coríntios 9:24"],
 ["E, tudo quanto fizerdes, fazei-o de todo o coração, como ao Senhor.","Colossenses 3:23"]
];
C.lemas = ["Não espere sentir vontade. Desenvolva disciplina para cumprir aquilo que você decidiu.","Seu futuro é construído pelas escolhas que você faz hoje.","Faça o que precisa ser feito, mesmo quando for difícil.","Vale a pena pagar o preço hoje para viver o propósito amanhã.","A aprovação se constrói quando ninguém está olhando.","Um dia de cada vez, sem pular o dia de hoje.","A fé dá força e caráter; o estudo faz a parte que é sua."];

C.radar = {atualizado:"25/12/2026", itens:[
 ["edital","Edital n.º 001/2026 publicado em 14/12/2026. Na página da FURB não havia retificações em 25/12/2026."],
 ["edital","Inscrições: 05/01 a 03/02/2027, taxa R$ 150,00. Prova objetiva: 28/02/2027, portões fecham às 8h00."],
 ["edital","50 questões, 5 alternativas, 4 horas. Aprovação com nota mínima 6,00."],
 ["edital","O edital NÃO lista Matemática, Raciocínio Lógico, Informática nem Legislação de Trânsito como matérias. Do trânsito, aparece a competência da guarda."],
 ["atencao","EC 142, de 03/12/2026, mudou o art. 144 da Constituição (polícias municipais, ouvidorias, controle pelo Ministério Público). É anterior ao edital: vale estudar."],
 ["sugestao","Sugestão (não é confirmação): as provas antigas de BC, como a FEPESE 2014, ajudam no estilo dos temas, mas a banca agora é a FURB."],
 ["edital","Lei Orgânica de BC: lição completa incluída. O art. 84 trata da Guarda Municipal (lei complementar, concurso público)."]
]};
})();
