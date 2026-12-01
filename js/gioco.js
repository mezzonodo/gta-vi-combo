/* Modalità gioco: tastoni a tutto schermo, legata al timer di gioco */
(function(){
var KON='gvc_gioco_on',KSPLIT='gvc_gioco_meta';
var G={vista:'tasti',cat:null,tab:'cmd',split:false};
try{G.split=localStorage.getItem(KSPLIT)==='1';}catch(e){}
var CAT_G=[['Guida','Guida',['Guida','Veicoli']],['A piedi','A piedi',['A piedi']],['Combattimento','Combatti',['Combattimento']],['Barche','Barche',['Barche']],['Aerei','Aerei',['Aerei']],['Soldi','Soldi',['Soldi']]];
function sv(p,f){return '<svg viewBox="0 0 24 24" aria-hidden="true" '+(f?'fill="currentColor" stroke="none"':'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"')+'>'+p+'</svg>';}
var ICG={
 'Guida':sv('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.3"/><path d="M3.2 11.2c2.6-.8 5.6-1.2 8.8-1.2s6.2.4 8.8 1.2M9.9 13.1 7.3 20.4M14.1 13.1l2.6 7.3"/>'),
 'A piedi':sv('<g transform="rotate(-12 8 15)"><ellipse cx="8" cy="13.2" rx="2.4" ry="3.6"/><ellipse cx="8" cy="19.4" rx="1.8" ry="1.7"/></g><g transform="rotate(10 16 8)"><ellipse cx="16" cy="5.6" rx="2.4" ry="3.6"/><ellipse cx="16" cy="11.8" rx="1.8" ry="1.7"/></g>',1),
 'Combattimento':sv('<path d="M2.5 7.5h17.2l1.3 1.2v3H14.6l-.9 1.8h-3.1l-1.7 6.5H4.6l1.8-6.9-3.9-.1z"/><path d="M10.8 13.4c.3 1 1 1.6 2 1.6M18.2 7.5V5.8"/>'),
 'Barche':sv('<path d="M2 15.2h20l-2.7 4.1H5.2z"/><path d="M4.6 15.2 7.3 12h10.1l2.8 3.2"/><path d="M8.9 12l1.7-2.4h4.7l1.5 2.4M13 9.6V6.4l3.2 1.1"/><path d="M7.5 13.7h1M10.6 13.7h1M13.7 13.7h1"/>'),
 'Aerei':sv('<path d="M12 2.8c.9 0 1.5.8 1.5 1.8v5.2l7.3 4.2v2.1l-7.3-2.3v4.3l2.2 1.6v1.6L12 20.4l-3.7.9v-1.6l2.2-1.6V13.8L3.2 16.1V14l7.3-4.2V4.6c0-1 .6-1.8 1.5-1.8z"/>'),
 'Soldi':sv('<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.8"/><path d="M6 9.5v5M18 9.5v5"/>')
};
var I={
 star:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z"/></svg>',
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
var COL={'Guida':'#3fe0d0','A piedi':'#ff9a3c','Combattimento':'#ff3d8b','Barche':'#6f9bff','Aerei':'#b98bff','Soldi':'#ffc64d','*':'#ffc64d'};
function daProvare(){return TIPS.filter(function(t){return t.preferito&&!t.conosciuto;});}
function cmdStella(){return DATA.filter(function(d){return d.preferito;});}
function largo(){return window.innerWidth>=700;}
function pad2(n){return n<10?'0'+n:''+n;}
function fmtL(ms){var s=Math.max(0,Math.floor(ms/1000));return Math.floor(s/3600)+':'+pad2(Math.floor(s%3600/60))+':'+pad2(s%60);}
function ordina(a){return a.filter(function(x){return x.preferito;}).concat(a.filter(function(x){return !x.preferito;}));}
function elenchi(cat){
 if(cat==='*')return {cm:cmdStella(),tp:daProvare(),nome:'Da provare',ic:I.star};
 var cg=CAT_G.filter(function(c){return c[0]===cat;})[0];
 return {cm:ordina(DATA.filter(function(d){return cg[2].indexOf(d.categoria)>=0;})),tp:ordina(TIPS.filter(function(t){return cg[2].indexOf(t.categoria)>=0&&!t.conosciuto;})),nome:cg[1],ic:ICG[cat]};
}
function conta(e){return (e.cm.length?'<span class="gMini t">'+I.pad+e.cm.length+'</span>':'')+(e.tp.length?'<span class="gMini y">'+I.bulb+e.tp.length+'</span>':'');}
function sotto(){
 return '<div class="gGiu">'+(G.vista==='cat'?'<button class="gIc" data-g="indietro" aria-label="Torna ai tastoni">'+I.back+'</button>':'<span class="gIc vuoto"></span>')+
  '<div class="gT" id="gTempo"><span class="pdot"></span><span>'+fmtL(elapsed())+'</span></div>'+
  (G.vista==='cat'&&largo()?'<button class="gIc" data-g="split" aria-label="'+(G.split?'Una colonna':'Metà comandi, metà consigli')+'">'+(G.split?I.one:I.split)+'</button>':'')+
  '<button class="gIc esci" data-g="esci" aria-label="Esci e ferma il timer">'+I.x+'</button></div>';
}
function disegna(tieni){
 var ls=box.querySelector('.gLista'),st=tieni&&ls?ls.scrollTop:0,h='';
 if(G.vista==='tasti'){
  h='<div class="gGrid">'+[['*','Da provare']].concat(CAT_G).map(function(c){var e=elenchi(c[0]);
   return '<button class="gTasto'+(c[0]==='*'?' stella':'')+'" style="--gc:'+COL[c[0]]+'" data-g="cat" data-gc="'+esc(c[0])+'"><span class="gTi">'+(c[0]==='*'?I.star:ICG[c[0]])+'</span><span class="gTl">'+esc(c[1])+'</span><span class="gConta">'+conta(e)+'</span></button>';}).join('')+'</div>';
 }else{
  var e=elenchi(G.cat),due=e.cm.length&&e.tp.length,meta=due&&G.split&&largo();
  if(!e.cm.length)G.tab='tip';else if(!e.tp.length)G.tab='cmd';
  var lc=e.cm.map(cardHtml).join(''),lt=e.tp.map(tipCard).join('');
  var vuoto=!e.cm.length&&!e.tp.length?'<div class="empty">Tocca ☆ su un comando o un consiglio:<br>lo ritrovi qui da provare in partita.</div>':'';
  h='<div class="gSu" style="--gc:'+COL[G.cat]+'"><div class="gTit"><span class="gTi">'+e.ic+'</span><span>'+esc(e.nome)+'</span></div>'+
   (due&&!meta?'<div class="gSw"><button class="tb t'+(G.tab==='cmd'?' on':'')+'" data-g="tab" data-t="cmd">Comandi<span class="n">'+e.cm.length+'</span></button><button class="tb y'+(G.tab==='tip'?' on':'')+'" data-g="tab" data-t="tip">Consigli<span class="n">'+e.tp.length+'</span></button></div>':'')+'</div>'+
   '<div class="gLista"><div class="gIn'+(meta?' meta':'')+'">'+vuoto+
   (meta?'<div class="gCol"><div class="sec t">Comandi · '+e.cm.length+'</div>'+lc+'</div><div class="gCol"><div class="sec y">Consigli · '+e.tp.length+'</div>'+lt+'</div>':(G.tab==='cmd'?lc:lt))+'</div></div>';
 }
 box.innerHTML=h+sotto();
 var nl=box.querySelector('.gLista');if(nl)nl.scrollTop=st;
}
function aperto(){return box.classList.contains('open');}
function apri(){
 G.vista='tasti';
 box.classList.add('open');document.body.classList.add('inGioco');
 try{localStorage.setItem(KON,'1');}catch(e){}
 var tm=$g('tmodal');if(tm)tm.classList.remove('open');
 disegna();
}
function chiudi(){
 box.classList.remove('open');document.body.classList.remove('inGioco');
 try{localStorage.removeItem(KON);}catch(e){}
 render();
}
/* timer e modalità gioco vanno insieme */
var _start=startT,_stop=stopT,_render=render;
startT=function(){_start();if(!aperto())apri();};
stopT=function(){_stop();if(aperto())chiudi();};
/* stelle, "Lo so", dettagli: usano gli stessi pulsanti dell'app; dopo ogni modifica ridisegno */
render=function(){_render();if(aperto())disegna(true);};
btn.addEventListener('click',function(e){e.stopPropagation();if(!TM.start)_start();apri();});
box.addEventListener('click',function(e){
 var b=e.target.closest('[data-g]');if(!b)return;e.stopPropagation();var a=b.getAttribute('data-g');
 if(a==='esci'){stopT();return;}
 if(a==='cat'){G.cat=b.getAttribute('data-gc');G.vista='cat';G.tab=G.cat==='*'?'tip':'cmd';disegna();return;}
 if(a==='indietro'){G.vista='tasti';disegna();return;}
 if(a==='tab'){G.tab=b.getAttribute('data-t');disegna();return;}
 if(a==='split'){G.split=!G.split;try{localStorage.setItem(KSPLIT,G.split?'1':'0');}catch(e2){}disegna();return;}
});
setInterval(function(){var el=$g('gTempo');if(el&&TM.start)el.lastChild.textContent=fmtL(elapsed());},1000);
window.addEventListener('resize',function(){if(aperto()&&G.vista==='cat')disegna(true);});
var prova=0;(function riapri(){
 var on=false;try{on=localStorage.getItem(KON)==='1';}catch(e){}
 if(!on||!TM.start)return;
 if(!DATA.length&&prova++<40){setTimeout(riapri,250);return;}
 apri();
})();
window.apriGioco=apri;
})();
