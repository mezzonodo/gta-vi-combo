/* Modalità gioco: tastoni a tutto schermo, legata al timer di gioco */
(function(){
var KON='gvc_gioco_on',KSPLIT='gvc_gioco_meta';
var G={vista:'tasti',cat:null,tab:'cmd',split:false,ch:'Tutti',ver:false,pag:0};
try{G.split=localStorage.getItem(KSPLIT)==='1';}catch(e){}
var CAT_G=[['Guida','Guida',['Guida','Veicoli']],['A piedi','A piedi',['A piedi']],['Combattimento','Combatti',['Combattimento']],['Barche','Barche',['Barche']],['Aerei','Aerei',['Aerei']],['Soldi','Soldi',['Soldi']],['Polizia','Polizia',['Polizia']],['Salute','Salute',['Salute']],['Telefono','Telefono',['Telefono']],['Personaggi','Personaggi',['Personaggi']],['Altro','Altro',['Altro']]];
/* categorie nuove nei dati (es. Personaggi, Casa): diventano tastoni da sole, nelle pagine successive */
function catTutte(){var noti={};CAT_G.forEach(function(c){c[2].forEach(function(x){noti[x]=1;});});var extra=[];DATA.concat(TIPS).forEach(function(x){var c=x.categoria;if(c&&!noti[c]){noti[c]=1;extra.push([c,c,[c]]);}});return CAT_G.concat(extra);}
function sv(p,f){return '<svg viewBox="0 0 24 24" aria-hidden="true" '+(f?'fill="currentColor" stroke="none"':'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"')+'>'+p+'</svg>';}
var ICG={
 'Guida':sv('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.3"/><path d="M3.2 11.2c2.6-.8 5.6-1.2 8.8-1.2s6.2.4 8.8 1.2M9.9 13.1 7.3 20.4M14.1 13.1l2.6 7.3"/>'),
 'A piedi':sv('<g transform="rotate(-12 8 15)"><ellipse cx="8" cy="13.2" rx="2.4" ry="3.6"/><ellipse cx="8" cy="19.4" rx="1.8" ry="1.7"/></g><g transform="rotate(10 16 8)"><ellipse cx="16" cy="5.6" rx="2.4" ry="3.6"/><ellipse cx="16" cy="11.8" rx="1.8" ry="1.7"/></g>',1),
 'Combattimento':sv('<path d="M2.5 7.5h17.2l1.3 1.2v3H14.6l-.9 1.8h-3.1l-1.7 6.5H4.6l1.8-6.9-3.9-.1z"/><path d="M10.8 13.4c.3 1 1 1.6 2 1.6M18.2 7.5V5.8"/>'),
 'Barche':sv('<path d="M2 15.2h20l-2.7 4.1H5.2z"/><path d="M4.6 15.2 7.3 12h10.1l2.8 3.2"/><path d="M8.9 12l1.7-2.4h4.7l1.5 2.4M13 9.6V6.4l3.2 1.1"/><path d="M7.5 13.7h1M10.6 13.7h1M13.7 13.7h1"/>'),
 'Aerei':sv('<path d="M12 2.8c.9 0 1.5.8 1.5 1.8v5.2l7.3 4.2v2.1l-7.3-2.3v4.3l2.2 1.6v1.6L12 20.4l-3.7.9v-1.6l2.2-1.6V13.8L3.2 16.1V14l7.3-4.2V4.6c0-1 .6-1.8 1.5-1.8z"/>'),
 'Soldi':sv('<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.8"/><path d="M6 9.5v5M18 9.5v5"/>'),
 'Polizia':sv('<path d="M12 2.8 19 5.5v5.7c0 4.6-3 8.1-7 10-4-1.9-7-5.4-7-10V5.5z"/><path d="m12 8.2 1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4z"/>'),
 'Salute':sv('<path d="M12 20s-7.5-4.4-7.5-10.2A4.3 4.3 0 0 1 12 7.1a4.3 4.3 0 0 1 7.5 2.7C19.5 15.6 12 20 12 20z"/><path d="M6.5 12.5h3l1.2-2.2 1.8 4 1.2-1.8h3.8"/>'),
 'Telefono':sv('<rect x="6.5" y="2.5" width="11" height="19" rx="2.4"/><path d="M10.5 5h3M11 18.5h2"/>'),
 'Personaggi':sv('<circle cx="9" cy="8" r="3.2"/><path d="M3 19.5c.5-3.4 3-5.4 6-5.4s5.5 2 6 5.4"/><circle cx="16.8" cy="9" r="2.6"/><path d="M15.6 14.3c2.7-.2 4.8 1.6 5.4 4.6"/>'),
 'Altro':sv('<rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><circle cx="17" cy="17" r="3.6"/>')
};
var I={
 star:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z"/></svg>',
 home:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 11 12 4l8.5 7"/><path d="M6 9.5V20h4.5v-5.5h3V20H18V9.5"/></svg>',
 x:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 back:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
 split:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M12 4v16"/></svg>',
 one:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7 9h10M7 13h10M7 17h6"/></svg>',
 pad:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12a4 4 0 0 1 3.9 4.9l-.9 4a2.5 2.5 0 0 1-4.3 1.1L14.5 16h-5l-2.2 2a2.5 2.5 0 0 1-4.3-1.1l-.9-4A4 4 0 0 1 6 8z"/><path d="M8 11v3M6.5 12.5h3"/><circle cx="16" cy="12" r=".9" fill="currentColor"/><circle cx="17.7" cy="13.7" r=".9" fill="currentColor"/></svg>'
};
function $g(id){return document.getElementById(id);}
var box=document.createElement('div');box.id='gioco';box.className='gioco';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Modalità gioco');
document.body.appendChild(box);
var btn=document.createElement('button');btn.id='giocaBtn';btn.className='giocaBtn';btn.setAttribute('aria-label','Modalità gioco');btn.innerHTML=I.pad+'<span>Gioca</span>';
document.body.appendChild(btn);
I.bulb=IC2.bulb;
var COL={'Guida':'#3fe0d0','A piedi':'#ff9a3c','Combattimento':'#ff3d8b','Barche':'#6f9bff','Aerei':'#b98bff','Soldi':'#ffc64d','Altro':'#9be36a','Polizia':'#4aa8ff','Salute':'#ff6478','Telefono':'#7ee0ff','Personaggi':'#e39bff','*':'#ffc64d'};
function colore(c){return COL[c]||'#c9b6ff';}
function daProvare(){return TIPS.filter(function(t){return t.preferito&&!t.conosciuto;});}
function cmdStella(){return DATA.filter(function(d){return d.preferito;});}
function largo(){return window.innerWidth>=700;}
function pad2(n){return n<10?'0'+n:''+n;}
function fmtL(ms){var s=Math.max(0,Math.floor(ms/1000));return Math.floor(s/3600)+':'+pad2(Math.floor(s%3600/60))+':'+pad2(s%60);}
function ordina(a){return a.filter(function(x){return x.preferito;}).concat(a.filter(function(x){return !x.preferito;}));}
function elenchi(cat){
 if(cat==='*')return {cm:cmdStella(),tp:daProvare(),nome:'Da provare',ic:I.star};
 var cg=catTutte().filter(function(c){return c[0]===cat;})[0]||[cat,cat,[cat]];
 return {cm:ordina(DATA.filter(function(d){return cg[2].indexOf(d.categoria)>=0;})),tp:ordina(TIPS.filter(function(t){return cg[2].indexOf(t.categoria)>=0&&!t.conosciuto;})),nome:cg[1],ic:ICG[cat]||ICG['Altro']};
}
var MAXC=1,MAXT=1;
function barra(n,max,cl){return '<span class="gBar '+cl+'"><i style="height:'+(n?Math.max(14,Math.round(n/max*100)):0)+'%"></i></span>';}
function conta(e){return (e.cm.length?'<span class="gMini t">'+I.pad+e.cm.length+'</span>':'')+(e.tp.length?'<span class="gMini y">'+I.bulb+e.tp.length+'</span>':'');}
/* colonnine ai bordi del tastone: sinistra comandi (azzurra), destra consigli (gialla); al massimo arrivano a tutta altezza */
function bordi(e){var p=function(n,m){return n?Math.max(8,Math.round(n/m*100)):0;};return '<span class="gEdge l" aria-hidden="true"><i style="height:'+p(e.cm.length,MAXC)+'%"></i></span><span class="gEdge r" aria-hidden="true"><i style="height:'+p(e.tp.length,MAXT)+'%"></i></span>';}
/* anello del timer: si riempie verso l'ora (o verso l'avviso di pausa) e cambia colore */
var TAPPE=[[0,[63,224,208]],[.5,[255,198,77]],[.8,[255,154,60]],[1,[255,61,139]]];
function mix(f){f=Math.max(0,Math.min(1,f));for(var i=1;i<TAPPE.length;i++){if(f<=TAPPE[i][0]){var a=TAPPE[i-1],b=TAPPE[i],k=(f-a[0])/(b[0]-a[0]);return 'rgb('+[0,1,2].map(function(j){return Math.round(a[1][j]+(b[1][j]-a[1][j])*k);}).join(',')+')';}}return 'rgb(255,61,139)';}
function statoT(){var P=(TM.every>0?TM.every:60)*60000,e=elapsed(),tot=e/P;return {on:!!TM.start,fr:tot<1?tot:tot%1,col:TM.start?mix(tot):'rgba(214,198,230,.55)',oltre:tot>=1,min:Math.round(P/60000)};}
function anello(){var s=statoT(),C=2*Math.PI*15;return '<svg class="gRing" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" class="gRb'+(s.oltre?' oltre':'')+'"/><circle cx="18" cy="18" r="15" class="gRf" style="stroke:'+s.col+';stroke-dasharray:'+(C*s.fr).toFixed(1)+' '+C.toFixed(1)+'"/></svg>';}
function aggT(){var el=$g('gTempo');if(!el)return;var s=statoT();el.style.setProperty('--tcol',s.col);el.classList.toggle('fermo',!s.on);el.querySelector('.gRingBox').innerHTML=anello();el.querySelector('.gNum').textContent=s.on?fmtL(elapsed()):'Avvia';el.setAttribute('aria-label',s.on?'Timer: '+fmtL(elapsed())+' (anello: verso '+s.min+' minuti). Tocca per fermarlo':'Timer fermo: tocca per avviarlo');}
function timerHtml(){var s=statoT();return '<button class="gT'+(s.on?'':' fermo')+'" id="gTempo" data-g="timer" style="--tcol:'+s.col+'"><span class="gRingBox">'+anello()+'</span><span class="gNum">'+(s.on?fmtL(elapsed()):'Avvia')+'</span></button>';}
var SCHEDE='';
function sotto(){
 return '<div class="gGiu">'+(G.vista==='cat'?'<button class="gIc" data-g="indietro" aria-label="Indietro">'+I.back+'</button>':'<span class="gIc vuoto"></span>')+
  (G.vista==='cat'?SCHEDE:'<div class="gMezzo">'+(G.punti||'')+'</div>')+
  (G.vista==='cat'&&largo()?'<button class="gIc" data-g="split" aria-label="'+(G.split?'Una colonna':'Metà comandi, metà consigli')+'">'+(G.split?I.one:I.split)+'</button>':'')+
  '<button class="gIc esci" data-g="esci" aria-label="Torna all\'app (il timer continua)">'+I.home+'</button></div>';
}
function disegna(tieni){
 var ls=box.querySelector('.gLista'),st=tieni&&ls?ls.scrollTop:0,h='';
 var pg=box.querySelector('.gPagine');if(pg)G.pag=Math.round(pg.scrollLeft/Math.max(1,pg.clientWidth));
 if(G.vista==='tasti'){
  var tutti=[['*','Da provare']].concat(catTutte()),per=7,pagine=[];
  MAXC=1;MAXT=1;tutti.forEach(function(c){if(c[0]==='*')return;var e=elenchi(c[0]);MAXC=Math.max(MAXC,e.cm.length);MAXT=Math.max(MAXT,e.tp.length);});
  for(var i=0;i<tutti.length;i+=per)pagine.push(tutti.slice(i,i+per));
  h='<div class="gAlto">'+timerHtml()+'</div><div class="gPagine">'+pagine.map(function(p,pi){return '<div class="gGrid'+(pi?' dopo':'')+'">'+p.map(function(c){var e=elenchi(c[0]);
   return '<button class="gTasto'+(c[0]==='*'?' stella':'')+'" style="--gc:'+colore(c[0])+'" data-g="cat" data-gc="'+esc(c[0])+'"><span class="gTi">'+(c[0]==='*'?I.star:(ICG[c[0]]||ICG['Altro']))+'</span><span class="gTl">'+esc(c[1])+'</span><span class="gConta">'+conta(e)+'</span>'+(c[0]==='*'?'':bordi(e))+'</button>';}).join('')+'</div>';}).join('')+'</div>'+
   '';
  G.punti=pagine.length>1?'<div class="gPunti" aria-hidden="true">'+pagine.map(function(p,pi){return '<span'+(pi===G.pag?' class="on"':'')+'></span>';}).join('')+'<span class="gScorri">scorri ›</span></div>':'';
 }else{
  var e=elenchi(G.cat),due=e.cm.length&&e.tp.length,meta=due&&G.split&&largo();
  if(!e.cm.length)G.tab='tip';else if(!e.tp.length)G.tab='cmd';
  var nvC=e.cm.filter(function(d){return d.affidabilita!=='Confermato';}).length,nvT=e.tp.filter(function(t){return t.affidabilita==='Da verificare';}).length;
  var cmF=e.cm.filter(function(d){if(G.ch!=='Tutti'&&d.personaggio!==G.ch&&d.personaggio!=='Entrambi')return false;if(G.ver&&d.affidabilita==='Confermato')return false;return true;});
  var tpF=e.tp.filter(function(t){return !G.ver||t.affidabilita==='Da verificare';});
  var vista=meta?'both':G.tab;
  var pill=function(k,v,l,on){return '<button class="gPill'+(on?' on':'')+(k==='ver'?' w':'')+'" data-g="pill" data-pk="'+k+'" data-pv="'+v+'">'+l+'</button>';};
  var pills='<div class="gPills">'+(vista!=='tip'?pill('ch','Jason','Jason',G.ch==='Jason')+pill('ch','Lucia','Lucia',G.ch==='Lucia'):'')+
   pill('ver','1','⚠ Da verificare <span class="n">'+(vista==='cmd'?nvC:vista==='tip'?nvT:nvC+nvT)+'</span>',G.ver)+'</div>';
  var lc=cmF.map(cardHtml).join('')||'<div class="empty">Nessun comando con questi filtri.</div>',lt=tpF.map(tipCard).join('')||'<div class="empty">Nessun consiglio con questi filtri.</div>';
  var sk=function(t,l,n,ic){var dis=!n||meta;return '<button class="gScheda '+(t==='cmd'?'t':'y')+(G.tab===t&&!meta?' on':'')+(dis?' dis':'')+'" data-g="tab" data-t="'+t+'"'+(dis?' disabled':'')+'><span class="gSi2">'+ic+'</span><span class="gSl">'+l+'</span><span class="n">'+n+'</span></button>';};
  SCHEDE='<div class="gSchede">'+sk('cmd','Comandi',e.cm.length,I.pad)+sk('tip','Consigli',e.tp.length,I.bulb)+'</div>';
  var vuoto=!e.cm.length&&!e.tp.length?'<div class="empty">Tocca ☆ su un comando o un consiglio:<br>lo ritrovi qui da provare in partita.</div>':'';
  h='<div class="gSu" style="--gc:'+colore(G.cat)+'"><div class="gTesta"><div class="gTit"><span class="gTi">'+e.ic+'</span><span>'+esc(e.nome)+'</span></div>'+
   timerHtml()+'</div>'+(vuoto?'':pills)+'</div>'+
   '<div class="gLista"><div class="gIn'+(meta?' meta':'')+'">'+vuoto+
   (meta?'<div class="gCol"><div class="sec t">Comandi · '+cmF.length+'</div>'+lc+'</div><div class="gCol"><div class="sec y">Consigli · '+tpF.length+'</div>'+lt+'</div>':(G.tab==='cmd'?lc:lt))+'</div></div>';
 }
 box.innerHTML=h+sotto();
 var nl=box.querySelector('.gLista');if(nl)nl.scrollTop=st;
 var np=box.querySelector('.gPagine');
 if(np){np.scrollLeft=G.pag*np.clientWidth;np.addEventListener('scroll',function(){var k=Math.round(np.scrollLeft/Math.max(1,np.clientWidth));if(k!==G.pag){G.pag=k;Array.prototype.forEach.call(box.querySelectorAll('.gPunti span:not(.gScorri)'),function(d,i){d.classList.toggle('on',i===k);});var sc=box.querySelector('.gScorri');if(sc)sc.style.opacity=k?0:'';}},{passive:true});}
}
function aperto(){return box.classList.contains('open');}
function apri(cat){
 G.vista='tasti';G.pag=0;
 if(typeof cat==='string'&&cat){G.vista='cat';G.cat=cat;G.tab='tip';G.ch='Tutti';G.ver=false;}
 box.classList.add('open');document.body.classList.add('inGioco');
 try{localStorage.setItem(KON,'1');}catch(e){}

 disegna();
}
function chiudi(){
 box.classList.remove('open');document.body.classList.remove('inGioco');
 try{localStorage.removeItem(KON);}catch(e){}
 render();
}
/* il timer è uno solo: continua dentro e fuori dalla modalità gioco, finché non lo fermi tu */
var _start=startT,_stop=stopT,_render=render;
startT=function(){_start();aggT();};
stopT=function(){_stop();aggT();};
/* stelle, "Lo so", dettagli: usano gli stessi pulsanti dell'app; dopo ogni modifica ridisegno */
render=function(){_render();if(aperto())disegna(true);};
btn.addEventListener('click',function(e){e.stopPropagation();if(!TM.start)_start();apri();});
box.addEventListener('click',function(e){
 var b=e.target.closest('[data-g]');if(!b)return;e.stopPropagation();var a=b.getAttribute('data-g');
 if(a==='esci'){chiudi();return;}
 if(a==='timer'){if(typeof updPanel==='function')updPanel();var tm=$g('tmodal');if(tm)tm.classList.add('open');return;}
 if(a==='pill'){var k=b.getAttribute('data-pk'),v=b.getAttribute('data-pv');if(k==='ver')G.ver=!G.ver;else G.ch=G.ch===v?'Tutti':v;disegna(true);return;}
 if(a==='cat'){G.cat=b.getAttribute('data-gc');G.vista='cat';G.tab=G.cat==='*'?'tip':'cmd';G.ch='Tutti';G.ver=false;disegna();return;}
 if(a==='indietro'){G.vista='tasti';disegna();return;}
 if(a==='tab'){G.tab=b.getAttribute('data-t');disegna();return;}
 if(a==='split'){G.split=!G.split;try{localStorage.setItem(KSPLIT,G.split?'1':'0');}catch(e2){}disegna();return;}
});
setInterval(function(){if(aperto())aggT();},1000);
window.addEventListener('resize',function(){if(aperto()&&G.vista==='cat')disegna(true);});
var prova=0;(function riapri(){
 var on=false;try{on=localStorage.getItem(KON)==='1';}catch(e){}
 if(!on||!TM.start)return;
 if(!DATA.length&&prova++<40){setTimeout(riapri,250);return;}
 apri();
})();
window.apriGioco=apri;
})();
