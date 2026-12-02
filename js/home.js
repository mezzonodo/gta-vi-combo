/* Home 1.8: ricerca, La mia storia (principali e secondarie), profilo criminale, guide a passi, situazioni con sfondo proprio */
(function(){
var D=window.GVC_STORIA||{capitoli:[],secondarie:[],profilo:[],guide:[]};
var STORIA=D.capitoli,GUIDE=D.guide,PROF=D.profilo;
/* Situazioni: le ricerche più comuni. hue = come cambia il tramonto dietro */
var SIT=[
 {id:'polizia',nome:'Seminare la polizia',cats:['Polizia'],gc:'Polizia',col:'#4aa8ff',hue:-45},
 {id:'soldi',nome:'Fare soldi',cats:['Soldi'],gc:'Soldi',col:'#ffc64d',hue:0},
 {id:'salute',nome:'Più resistenza',cats:['Salute'],gc:'Salute',col:'#ff6478',hue:-18},
 {id:'guida',nome:'Guidare meglio',cats:['Guida','Veicoli'],gc:'Guida',col:'#3fe0d0',hue:-120},
 {id:'combatti',nome:'Vincere gli scontri',cats:['Combattimento'],gc:'Combattimento',col:'#ff3d8b',hue:8},
 {id:'telefono',nome:'Usare il telefono',cats:['Telefono'],gc:'Telefono',col:'#7ee0ff',hue:-100},
 {id:'personaggi',nome:'Jason e Lucia',cats:['Personaggi'],gc:'Personaggi',col:'#e39bff',hue:-35},
 {id:'piedi',nome:'Muoversi a piedi',cats:['A piedi'],gc:'A piedi',col:'#ff9a3c',hue:8}
];

var KS='gvc_storia',KP='gvc_profilo',ST={cap:0,ok:{},aperti:{}},PR={J:0,L:0},SITCUR=null,GCUR=null,GOPEN=false,TAB='tip',STAB='main';
try{var s0=JSON.parse(localStorage.getItem(KS)||'null');if(s0&&typeof s0==='object'){ST.cap=Math.max(0,Math.min(STORIA.length-1,+s0.cap||0));ST.ok=(s0.v===2&&s0.ok)||{};}}catch(e){}
try{var p0=JSON.parse(localStorage.getItem(KP)||'null');if(p0){PR.J=+p0.J||0;PR.L=+p0.L||0;}}catch(e){}
function salva(){try{localStorage.setItem(KS,JSON.stringify({v:2,cap:ST.cap,ok:ST.ok}));}catch(e){}}
function salvaP(){try{localStorage.setItem(KP,JSON.stringify(PR));}catch(e){}}
function e_(s){return esc(s);}
function km(x){return 'm:'+x[0];}
function fatte(i){var n=0;STORIA[i].m.forEach(function(x){if(ST.ok[km(x)])n++;});return n;}
function sv(p){return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';}
var I={
 back:sv('<path d="M15 5l-7 7 7 7"/>'),
 srch:sv('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20"/>'),
 ok:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 lock:sv('<rect x="5" y="10.5" width="14" height="10" rx="2.2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>'),
 star:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z"/></svg>',
 pad:sv('<path d="M6 8h12a4 4 0 0 1 3.9 4.9l-.9 4a2.5 2.5 0 0 1-4.3 1.1L14.5 16h-5l-2.2 2a2.5 2.5 0 0 1-4.3-1.1l-.9-4A4 4 0 0 1 6 8z"/><path d="M8 11v3M6.5 12.5h3"/>'),
 chev:sv('<path d="M6 9l6 6 6-6"/>'),
 passi:sv('<path d="M4 6h3M4 12h3M4 18h3M10 6h10M10 12h10M10 18h10"/>')
};
/* diavoletto del profilo criminale: disegno nostro ispirato alle icone del gioco (colore, corna, espressione per livello; crepa = ultimo avviso) */
var PROFC=[['#ffe3a0','#ffb27a'],['#ffc58e','#ff9a50'],['#d084f6','#8c3fbf'],['#bdbcef','#a9a8e2'],['#8399b2','#6c819b']];
function diavolo(i,big,crepa){var p=PROFC[i]||PROFC[0],c=p[0],h=p[1],k='#3a2c48',o='#3a2c48',
 corna='M5.9 9.2Q4.1 7.2 4.9 4Q6.2 6.4 9.6 6.7zM18.1 9.2Q19.9 7.2 19.1 4Q17.8 6.4 14.4 6.7z',
 testa='<ellipse cx="12" cy="13.6" rx="8.1" ry="7.7"',
 s='<svg class="hDv'+(big?' big':'')+'" viewBox="0 0 24 24" aria-hidden="true">'+
 '<path d="'+corna+'" fill="'+o+'" stroke="'+o+'" stroke-width="2.4" stroke-linejoin="round"/>'+testa+' fill="'+o+'" stroke="'+o+'" stroke-width="2.4"/>'+
 '<path d="'+corna+'" fill="'+h+'"/>'+testa+' fill="'+c+'"/>',f='';
 if(i===0)f='<ellipse cx="8.7" cy="12.4" rx="1.9" ry=".85" fill="'+k+'"/><ellipse cx="15.3" cy="12.4" rx="1.9" ry=".85" fill="'+k+'"/><ellipse cx="12" cy="16.6" rx="1.7" ry=".75" fill="'+k+'"/>';
 else if(i===1)f='<path d="M6.8 11.6l4 1.1-.5 1.3H7.6z" fill="'+k+'" stroke="'+k+'" stroke-width=".7" stroke-linejoin="round"/><path d="M17.2 11.6l-4 1.1.5 1.3h2.7z" fill="'+k+'" stroke="'+k+'" stroke-width=".7" stroke-linejoin="round"/><path d="M9.2 17.4q.6-1.4 2.8-1.4t2.8 1.4" fill="none" stroke="'+k+'" stroke-width="1.5" stroke-linecap="round"/>';
 else if(i===2)f='<path d="M6.6 11l4.3 1.8-.6 1.4H7.5z" fill="'+k+'" stroke="'+k+'" stroke-width=".7" stroke-linejoin="round"/><path d="M17.4 11l-4.3 1.8.6 1.4h2.8z" fill="'+k+'" stroke="'+k+'" stroke-width=".7" stroke-linejoin="round"/><rect x="8.3" y="15.5" width="7.4" height="2.6" rx="1.3" fill="#fff" stroke="'+k+'" stroke-width="1.1"/>';
 else {var e=i===4?'#0d0a12':k;f='<path d="M6.9 11.6l4 1.5-.6 1.3q-2.2.2-3.4-2.8z" fill="'+e+'" stroke="'+e+'" stroke-width=".6" stroke-linejoin="round"/><path d="M17.1 11.6l-4 1.5.6 1.3q2.2.2 3.4-2.8z" fill="'+e+'" stroke="'+e+'" stroke-width=".6" stroke-linejoin="round"/>'+
  (i===3?'<circle cx="9.3" cy="13" r=".75" fill="#ff6a5a"/><circle cx="14.7" cy="13" r=".75" fill="#ff6a5a"/>':'<path d="M7.4 9.6q1.6-2 4-1.4M16.6 9.6q-1.6-2-4-1.4M6.2 15.6q.3 1.6 1.6 2.6M17.8 15.6q-.3 1.6-1.6 2.6" fill="none" stroke="#a9bacd" stroke-width="1.1" stroke-linecap="round" opacity=".85"/>');}
 if(crepa)f+='<path d="M10.2 6.4l1.6 2.6-2.2 1.6 1.7 2.1M13.6 6.3l-.9 2.4 2.4 1.4-1.3 1.6" fill="none" stroke="'+k+'" stroke-width=".9" stroke-linejoin="round" stroke-linecap="round"/>';
 return s+f+'</svg>';}
/* stelle della polizia come nel gioco: vuote (sospetto) o piene (ricercato) */
function stelle(t){var pieno=t==='piene',s='';for(var i=0;i<5;i++){var on=pieno&&i<3;s+='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" fill="'+(on?'#fff':'none')+'" stroke="'+(on?'#fff':'rgba(255,255,255,.75)')+'" stroke-width="1.6" stroke-linejoin="round"/></svg>';}
 return '<span class="hStelle" title="'+(pieno?'Stelle piene: ti cercano':'Stelle vuote: sospetto sconosciuto')+'">'+s+'</span>';}
function sitDati(s){
 return {tp:TIPS.filter(function(t){return s.cats.indexOf(t.categoria)>=0&&!t.conosciuto;}).sort(function(a,b){return (b.preferito?1:0)-(a.preferito?1:0);}),
  cm:DATA.filter(function(d){return s.cats.indexOf(d.categoria)>=0;}).sort(function(a,b){return (b.preferito?1:0)-(a.preferito?1:0);})};
}
function barra(){
 return '<div class="hBar">'+STORIA.map(function(c,i){
  var f=i<ST.cap?100:(i===ST.cap?Math.round(fatte(i)/c.m.length*100):0);
  return '<i style="--f:'+f+'%"></i>';}).join('')+'</div>';
}
function chips(l,cl){return l&&l.length?'<span class="hChips'+(cl?' '+cl:'')+'">'+l.map(function(x){return '<span>'+e_(x)+'</span>';}).join('')+'</span>':'';}
function guidaBtn(g){return '<button class="hGuida" style="--sc:'+g.col+'" data-h="guida" data-g="'+g.id+'">'+I.passi+'<span><b>'+e_(g.t)+'</b><small>'+g.passi.length+' passi</small></span><span class="hFr">›</span></button>';}
function homeHtml(){
 var c=STORIA[ST.cap],nf=fatte(ST.cap),peggio=Math.max(PR.J,PR.L);
 var prova=TIPS.filter(function(t){return t.preferito&&!t.conosciuto;}).length+DATA.filter(function(d){return d.preferito;}).length;
 var gp=GUIDE.filter(function(g){return g.id==='professionale';})[0];
 return '<div class="home">'+
  '<button class="hCerca" data-h="cerca">'+I.srch+'<span>Cosa ti serve? es. polizia, soldi</span></button>'+
  '<button class="hStoria" data-h="storia"><span class="hRiga"><span class="hEt">La mia storia</span><span class="hAgg">tocca per aggiornare ›</span></span>'+
   '<span class="hCap"><b>'+e_(c.n)+'</b> · '+e_(c.t)+'</span>'+barra()+
   '<span class="hSub">'+nf+' di '+c.m.length+' missioni principali fatte</span>'+chips(c.sblocca)+'</button>'+
  '<button class="hProf" data-h="profilo"><span class="hEt r">Il tuo stile</span><span class="hPf">'+diavolo(PR.J)+'<span><small>Jason</small><b>'+e_(PROF[PR.J].n)+'</b></span></span><span class="hPf">'+diavolo(PR.L)+'<span><small>Lucia</small><b>'+e_(PROF[PR.L].n)+'</b></span></span><span class="hFr">›</span></button>'+
  (peggio>=2&&gp?guidaBtn(gp):'')+
  '<div class="hEt t">Guide in pochi passi</div><div class="hGuide">'+GUIDE.filter(function(g){return !(peggio>=2&&g.id==='professionale');}).map(guidaBtn).join('')+'</div>'+
  '<div class="hEt t">Situazioni</div><div class="hPills">'+SIT.map(function(s){var d=sitDati(s);if(!d.tp.length&&!d.cm.length)return '';
   return '<button class="hPill" style="--sc:'+s.col+'" data-h="sit" data-s="'+s.id+'"><span class="hPi">'+catIcon(s.cats[0])+'</span>'+e_(s.nome)+'</button>';}).join('')+'</div>'+
  (prova?'<button class="hProva" data-view="fav">'+I.star+'<span><b>'+prova+(prova===1?' cosa':' cose')+'</b> da provare nella prossima partita</span><span class="hFr">›</span></button>':'')+
  '<div class="hTutti"><button data-view="tips">Tutti i consigli</button><button data-view="cmds">Tutti i comandi</button></div></div>';
}
function passiHtml(g,corto){
 return '<ol class="hPassi">'+g.passi.map(function(p,i){return '<li><span class="hN">'+(i+1)+'</span><div><b>'+e_(p[0])+(p[3]?stelle(p[3]):'')+'</b>'+(corto?'':'<span>'+e_(p[1])+'</span>'+(p[2]?'<span class="seq hSeq">'+renderSeq(p[2])+'</span>':''))+'</div></li>';}).join('')+'</ol>'+
  (!corto&&g.cmd&&g.cmd.length?'<div class="hEt t">Comandi veloci</div><div class="hCmdV">'+g.cmd.map(function(c){return '<div><b>'+e_(c[0])+'</b><span class="seq">'+renderSeq(c[1])+'</span></div>';}).join('')+'</div>':'');
}
function testa(col,tit,ic){return '<div class="hTesta" style="--sc:'+col+'"><button class="hInd" data-h="indietro" aria-label="Indietro">'+I.back+'</button>'+(ic?'<span class="hTi">'+ic+'</span>':'')+'<h2>'+e_(tit)+'</h2></div>';}
function guidaHtml(){
 var g=GUIDE.filter(function(x){return x.id===GCUR;})[0];if(!g)return homeHtml();
 var s=SIT.filter(function(x){return x.id===g.sit;})[0];
 return '<div class="home" style="--sc:'+g.col+'">'+testa(g.col,g.t,I.passi)+'<div class="hBox2">'+passiHtml(g)+'</div>'+
  (g.id==='professionale'?'<button class="hGuida" style="--sc:#ffe3a0" data-h="profilo">'+diavolo(0)+'<span><b>Segna il tuo stile attuale</b><small>Jason e Lucia</small></span><span class="hFr">›</span></button>':'')+
  (s?'<button class="hGuida" style="--sc:'+s.col+'" data-h="sit" data-s="'+s.id+'"><span class="hPi">'+catIcon(s.cats[0])+'</span><span><b>Tutti i consigli: '+e_(s.nome)+'</b></span><span class="hFr">›</span></button>':'')+'</div>';
}
function sitHtml(){
 var s=SIT.filter(function(x){return x.id===SITCUR;})[0];if(!s)return homeHtml();
 var d=sitDati(s);if(!d.tp.length)TAB='cmd';else if(!d.cm.length)TAB='tip';
 var g=GUIDE.filter(function(x){return x.sit===s.id;})[0];
 var sk=function(t,l,n){return '<button class="hSk '+(t==='cmd'?'t':'y')+(TAB===t?' on':'')+'" data-h="tab" data-t="'+t+'"'+(n?'':' disabled')+'>'+l+' <span class="n">'+n+'</span></button>';};
 var lista=TAB==='tip'?(d.tp.map(tipCard).join('')||'<div class="empty">Li conosci già tutti 👍</div>'):(d.cm.map(cardHtml).join('')||'<div class="empty">Nessun comando qui.</div>');
 return testa(s.col,s.nome,catIcon(s.cats[0]))+
  (g?'<div class="hBox2 hInSit'+(GOPEN?' aperto':'')+'" style="--sc:'+g.col+'"><button class="hMosse" data-h="gopen" aria-expanded="'+GOPEN+'"><span class="hEt" style="color:var(--sc)">In '+g.passi.length+' mosse</span><span class="hMx">'+(GOPEN?'Chiudi':'Apri i passi')+'</span><span class="hCv'+(GOPEN?' su':'')+'">'+I.chev+'</span></button>'+passiHtml(g,!GOPEN)+'</div>':'')+
  '<div class="hSchede">'+sk('tip','Consigli',d.tp.length)+sk('cmd','Comandi',d.cm.length)+'</div>'+lista+
  '<button class="hGioca" style="--sc:'+s.col+'" data-h="gioca" data-gc="'+e_(s.gc)+'">'+I.pad+'<span>Apri in modalità gioco</span></button>';
}
function profiloHtml(){
 var riga=function(k,nome){return '<div class="hBox2"><div class="hPRiga"><b>'+nome+'</b><span>'+e_(PROF[PR[k]].n)+'</span></div><div class="hLiv">'+PROF.map(function(p,i){return '<button class="hLv'+(PR[k]===i?' on':'')+'" style="--lc:'+p.col+'" data-h="liv" data-k="'+k+'" data-i="'+i+'" aria-pressed="'+(PR[k]===i)+'" aria-label="'+e_(p.n)+'">'+diavolo(i)+'</button>';}).join('')+'</div><p class="hPx">'+e_(PROF[PR[k]].x)+'</p></div>';};
 var gp=GUIDE.filter(function(g){return g.id==='professionale';})[0];
 return '<div class="home">'+testa('#ffe3a0','Il tuo stile')+
  '<p class="hIntro">Nel gioco Jason e Lucia hanno un <b>profilo criminale</b> a testa: misura quanto sono puliti i tuoi crimini. Lo vedi nel menu (Touchpad). Segnalo qui e ti mostro i consigli giusti.</p>'+
  riga('J','Jason')+riga('L','Lucia')+(gp?guidaBtn(gp):'')+
  '<p class="hAvv">'+diavolo(3,0,1)+'<span><b>Se l’icona Psicopatico si crepa</b> sei all’ultimo avviso: ancora un eccesso e diventi Irrecuperabile per sempre.</span></p>'+
  '<p class="hNota">Livelli e icone da gtabase.com e beebom.com. Uccidere poliziotti, passanti o animali fa salire il livello; minacce e autodifesa no.</p></div>';
}
function missione(x,k,ap){var on=!!ST.ok[k];
 return '<button class="hM'+(on?' on':'')+'" data-h="m" data-mk="'+e_(k)+'" aria-pressed="'+on+'"><span class="hBox">'+(on?I.ok:'')+'</span><span class="hMn"><b>'+e_(x[1])+'</b>'+(x[2]?'<small>'+e_(x[2])+(x[0]!==x[1]?' · '+e_(x[0]):'')+'</small>':'')+'</span>'+(x[3]?'<span class="hChi '+x[3]+'" title="Solo '+(x[3]==='J'?'Jason':'Lucia')+'">'+(x[3]==='J'?'Jason':'Lucia')+'</span>':'')+'</button>';}
function storiaHtml(){
 var h='<div class="home">'+testa('#ffc64d','La mia storia')+
  '<div class="hSchede"><button class="hSk y'+(STAB==='main'?' on':'')+'" data-h="stab" data-t="main">Principale</button><button class="hSk y'+(STAB==='sec'?' on':'')+'" data-h="stab" data-t="sec">Secondarie</button></div>';
 if(STAB==='sec'){
  h+='<p class="hIntro">Le storie dei personaggi arrivano con una <b>chiamata o un messaggio</b>, spesso qualche giorno dopo una missione. Vedi solo quelle dei capitoli che hai raggiunto.</p>';
  STORIA.forEach(function(c,i){if(i>ST.cap)return;var gr=D.secondarie.filter(function(x){return x[0]===i;});if(!gr.length)return;
   var tot=0,ok=0;gr.forEach(function(x){x[2].forEach(function(m){tot++;if(ST.ok['s:'+m[0]])ok++;});});
   var ap=ST.aperti['s'+i]!=null?ST.aperti['s'+i]:i===ST.cap;
   h+='<div class="hCapC'+(i===ST.cap?' ora':'')+'"><button class="hCapT" data-h="apri" data-i="s'+i+'"><span class="hCk">'+(ok===tot?I.ok:'<i style="--f:'+Math.round(ok/tot*100)+'%"></i>')+'</span><span class="hCt"><b>'+e_(c.n)+'</b><span>'+ok+' di '+tot+' secondarie</span></span><span class="hCv'+(ap?' su':'')+'">'+I.chev+'</span></button>';
   if(ap)h+='<div class="hMis">'+gr.map(function(x){return '<div class="hGr">'+e_(x[1])+'</div>'+x[2].map(function(m){return missione([m[0],m[0],'',m[1]],'s:'+m[0]);}).join('');}).join('')+'</div>';
   h+='</div>';});
  return h+'<p class="hNota">Elenco non ufficiale e incompleto (gtabase.com e metaforge.app): alcune possono mancare o avere nomi diversi.</p></div>';
 }
 h+='<p class="hIntro">Spunta le missioni che hai fatto, <b>in qualsiasi ordine</b>. Dei capitoli dopo vedi solo cosa si sblocca, senza nomi né trama.</p>';
 STORIA.forEach(function(c,i){
  var nf=fatte(i),tot=c.m.length;
  if(i>ST.cap){h+='<div class="hCapC chiuso"><div class="hCapT"><span class="hCk">'+I.lock+'</span><span class="hCt"><b>'+e_(c.n)+'</b><span>'+tot+' missioni · nome nascosto</span>'+chips(c.sblocca,'sm')+'</span></div></div>';return;}
  var ora=i===ST.cap,ap=ST.aperti[i]!=null?ST.aperti[i]:ora;
  h+='<div class="hCapC'+(ora?' ora':'')+(nf===tot?' fatto':'')+'"><button class="hCapT" data-h="apri" data-i="'+i+'"><span class="hCk">'+(nf===tot?I.ok:'<i style="--f:'+Math.round(nf/tot*100)+'%"></i>')+'</span>'+
   '<span class="hCt"><b>'+e_(c.n)+'</b><span>'+e_(c.t)+' · '+nf+' di '+tot+'</span>'+(ora?'<em class="hOra">ci sei ora</em>':'')+chips(c.sblocca,'sm')+chips(c.chi,'sm p')+'</span><span class="hCv'+(ap?' su':'')+'">'+I.chev+'</span></button>';
  if(ap){
   h+='<div class="hMis">'+c.m.map(function(x){return missione(x,km(x));}).join('')+'</div>';
   if(ora&&i<STORIA.length-1)h+='<button class="hAvanti" data-h="avanti">Sono arrivato al '+e_(STORIA[i+1].n)+' ›</button>';
  }
  h+='</div>';
 });
 if(ST.cap>0)h+='<button class="hDietro" data-h="dietro">Ho sbagliato: torna al '+e_(STORIA[ST.cap-1].n)+'</button>';
 return h+'<p class="hNota">La storia non va sempre in fila: alcune missioni sono solo di <b>Jason</b> o solo di <b>Lucia</b> e l’ordine può cambiare. Elenco non ufficiale: nomi italiani da gtabase.com (nel gioco possono essere un po’ diversi), confrontati con technerdiness.com e redbull.com.</p></div>';
}
/* sfondo: lo stesso tramonto, ma con il colore della situazione */
function sfondo(v){
 var b=document.body,s=v==='sit'?SIT.filter(function(x){return x.id===SITCUR;})[0]:null;
 if(v==='guida'){var g=GUIDE.filter(function(x){return x.id===GCUR;})[0];if(g&&g.sit)s=SIT.filter(function(x){return x.id===g.sit;})[0];}
 b.classList.toggle('sitBg',!!s);b.classList.toggle('sitPol',!!s&&s.id==='polizia');
 if(s){b.style.setProperty('--hue',s.hue+'deg');b.style.setProperty('--sc',s.col);}else{b.style.removeProperty('--hue');}
}


/* Aggiornamenti Rockstar: pallino nel pulsante in alto finché non li apri */
var AGG=D.aggiornamenti||[],KA='gvc_agg_visto';
function nuovoAgg(){try{return AGG.length&&localStorage.getItem(KA)!==AGG[0].id;}catch(e){return false;}}
function puntino(){var b=document.getElementById('aggBtn');if(b)b.classList.toggle('nuovo',!!nuovoAgg());}
function aggHtml(){try{if(AGG.length)localStorage.setItem(KA,AGG[0].id);}catch(e){}setTimeout(puntino,0);
 return '<div class="home">'+testa('#ff6aa8','Aggiornamenti Rockstar')+
  '<p class="hIntro">Gli aggiornamenti di GTA VI riassunti in pochi punti. Quando ne esce uno nuovo vedi il <b>pallino</b> in alto.</p>'+
  AGG.map(function(a,i){return '<div class="hBox2 hAgg'+(i?'':' ultimo')+'" style="--sc:'+(i?'#9c8cff':'#ff6aa8')+'"><div class="hAggT"><b>Versione '+e_(a.id)+'</b>'+(i?'':'<span class="hOra">ultimo</span>')+'</div><small>'+e_(a.data)+' · '+e_(a.peso)+'</small><ul>'+a.p.map(function(x){return '<li>'+e_(x)+'</li>';}).join('')+'</ul></div>';}).join('')+
  '<p class="hNota">Riassunti da beebom.com, che segue gli aggiornamenti: Rockstar non ha pubblicato note ufficiali.</p></div>';}
(function(){var a=document.getElementById('aiutoBtn');if(!a)return;var b=document.createElement('button');b.id='aggBtn';b.className='iconbtn aggBtn';b.setAttribute('data-h','agg');b.setAttribute('aria-label','Aggiornamenti Rockstar');b.title='Aggiornamenti Rockstar';
 b.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9a6 6 0 0 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9z"/><path d="M10 19a2.2 2.2 0 0 0 4 0"/></svg><span class="pt" aria-hidden="true"></span>';
 a.parentNode.insertBefore(b,a.nextSibling);
 a.innerHTML+='<span class="segL">Segnala</span>';puntino();})();
var VISTE={agg:aggHtml,home:homeHtml,storia:storiaHtml,sit:sitHtml,guida:guidaHtml,profilo:profiloHtml},STORICO=[];
window.HOME={
 is:function(v){return !!VISTE[v];},
 html:function(v){sfondo(v);return VISTE[v]();},
 sfondo:sfondo
};
function vai(v){if(VIEW!==v)STORICO.push(VIEW);VIEW=v;window.scrollTo(0,0);render();}
document.addEventListener('click',function(ev){
 var b=ev.target.closest('[data-h]');if(!b)return;
 var a=b.getAttribute('data-h');ev.stopImmediatePropagation();
 if(a==='cerca'){var cb=$('cercaBtn');if(cb)cb.click();return;}
 if(a==='home'){STORICO=[];vai('home');return;}
 if(a==='indietro'){var p=STORICO.pop();VIEW=(p&&VISTE[p])?p:'home';window.scrollTo(0,0);render();return;}
 if(a==='storia'){vai('storia');return;}
 if(a==='profilo'){vai('profilo');return;}
 if(a==='guida'){GCUR=b.getAttribute('data-g');vai('guida');return;}
 if(a==='sit'){SITCUR=b.getAttribute('data-s');TAB='tip';GOPEN=false;vai('sit');return;}
 if(a==='tab'){TAB=b.getAttribute('data-t');render();return;}
 if(a==='gopen'){GOPEN=!GOPEN;render();return;}
 if(a==='agg'){vai('agg');return;}
 if(a==='stab'){STAB=b.getAttribute('data-t');render();return;}
 if(a==='liv'){PR[b.getAttribute('data-k')]=+b.getAttribute('data-i');salvaP();render();return;}
 if(a==='gioca'){var gc=b.getAttribute('data-gc');if(window.apriGioco)window.apriGioco(gc);return;}
 if(a==='m'){var k=b.getAttribute('data-mk');if(ST.ok[k])delete ST.ok[k];else ST.ok[k]=1;salva();render();if(navigator.vibrate)navigator.vibrate(8);return;}
 if(a==='apri'){var i=b.getAttribute('data-i'),ora=String(i)===String(ST.cap)||i==='s'+ST.cap,cur=ST.aperti[i]!=null?ST.aperti[i]:ora;ST.aperti[i]=!cur;render();return;}
 if(a==='avanti'){ST.aperti={};ST.cap=Math.min(STORIA.length-1,ST.cap+1);salva();window.scrollTo(0,0);render();toast('Benvenuto nel '+STORIA[ST.cap].n);return;}
 if(a==='dietro'){ST.aperti={};ST.cap=Math.max(0,ST.cap-1);salva();window.scrollTo(0,0);render();return;}
});
})();
