/* Modalità gioco: tastoni a tutto schermo, legata al timer di gioco */
(function(){
var KON='gvc_gioco_on',KSPLIT='gvc_gioco_meta';
var G={vista:'prov',cat:null,i:0,split:false};
try{G.split=localStorage.getItem(KSPLIT)==='1';}catch(e){}
var CAT_G=[['Guida','Guida'],['A piedi','A piedi'],['Combattimento','Combatti'],['Veicoli','Veicoli'],['Barche','Barche'],['Aerei','Aerei']];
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

function daProvare(){return TIPS.filter(function(t){return t.preferito&&!t.conosciuto;});}
function cmdStella(){return DATA.filter(function(d){return d.preferito;});}
function largo(){return window.innerWidth>=700;}
function tempo(){return '<div class="gT" id="gTempo"><span class="pdot"></span>'+fmt(elapsed())+'</div>';}
function barra(sx,titolo){
 return '<div class="gBar">'+(sx||'')+(titolo||'')+'<div class="gSp"></div>'+tempo()+
  (G.vista==='cat'&&largo()?'<button class="gIc" data-g="split" aria-label="'+(G.split?'Tutto intero':'Metà comandi, metà consigli')+'">'+(G.split?I.one:I.split)+'</button>':'')+
  '<button class="gIc" data-g="esci" aria-label="Esci e ferma il timer">'+I.x+'</button></div>';
}
function rigaCmd(d){return '<div class="gRow'+(d.preferito?' gStar':'')+'"><div class="gAz">'+(d.preferito?'<span class="gSi">'+I.star+'</span>':'')+esc(d.azione)+'</div><div class="seq gSeq">'+renderSeq(d.sequenza||'')+'</div></div>';}
function rigaTip(t){return '<div class="gRow gTip'+(t.preferito?' gStar':'')+'"><div class="gAz">'+(t.preferito?'<span class="gSi">'+I.star+'</span>':'')+tipTxt(t.testo)+'</div>'+(t.tasti?'<div class="seq gSeq">'+renderSeq(t.tasti)+'</div>':'')+'</div>';}
function ordina(a){return a.filter(function(x){return x.preferito;}).concat(a.filter(function(x){return !x.preferito;}));}

function disegna(){
 var h='';
 if(G.vista==='prov'){
  var L=daProvare();
  if(!L.length){G.vista='tasti';return disegna();}
  if(G.i>=L.length)G.i=0;
  var t=L[G.i];
  h=barra('<div class="gConta">'+I.star+'<span>'+(G.i+1)+'/'+L.length+'</span></div>')+
   '<div class="gCard"><div class="gCat">'+catIcon(t.categoria)+'</div><div class="gTxt">'+tipTxt(t.testo)+'</div>'+(t.tasti?'<div class="seq gSeq">'+renderSeq(t.tasti)+'</div>':'')+'</div>'+
   '<div class="gDue">'+(L.length>1?'<button class="gB sec" data-g="dopo">Prossimo →</button>':'')+'<button class="gB ok" data-g="provato" data-id="'+esc(t.id)+'">✓ Provato</button></div>'+
   '<button class="gB big" data-g="salta">Salta, vai ai comandi</button>';
 }else if(G.vista==='tasti'){
  var n=daProvare().length+cmdStella().length;
  h=barra()+'<div class="gGrid">'+
   '<button class="gTasto stella" data-g="cat" data-c="*"><span class="gTi">'+I.star+'</span><span class="gTl">Da provare</span>'+(n?'<span class="gN">'+n+'</span>':'')+'</button>'+
   CAT_G.map(function(c){return '<button class="gTasto" data-g="cat" data-c="'+esc(c[0])+'"><span class="gTi">'+catIcon(c[0])+'</span><span class="gTl">'+c[1]+'</span></button>';}).join('')+'</div>';
 }else{
  var stella=G.cat==='*';
  var cm=stella?cmdStella():ordina(DATA.filter(function(d){return d.categoria===G.cat;}));
  var tp=stella?daProvare():ordina(TIPS.filter(function(t){return t.categoria===G.cat&&!t.conosciuto;}));
  var nome=stella?'Da provare':(CAT_G.filter(function(c){return c[0]===G.cat;})[0]||[0,G.cat])[1];
  var ic=stella?I.star:catIcon(G.cat);
  var colC='<div class="gCol">'+(cm.length?'<div class="gSec">'+I.pad+'</div>'+cm.map(rigaCmd).join(''):'')+'</div>';
  var colT='<div class="gCol">'+(tp.length?'<div class="gSec y">'+IC2.bulb+'</div>'+tp.map(rigaTip).join(''):'')+'</div>';
  var vuoto=!cm.length&&!tp.length?'<div class="gVuoto">'+I.star+'<p>Tocca la stella su un comando o un consiglio per vederlo qui.</p></div>':'';
  h=barra('<button class="gIc" data-g="indietro" aria-label="Torna ai tastoni">'+I.back+'</button>','<div class="gTit"><span class="gTi">'+ic+'</span>'+esc(nome)+'</div>')+
   '<div class="gLista'+(G.split&&largo()?' meta':'')+'">'+vuoto+colC+colT+'</div>';
 }
 box.innerHTML=h;box.scrollTop=0;
 var ls=box.querySelector('.gLista');if(ls)ls.scrollTop=0;
}
function apri(){
 G.vista=daProvare().length?'prov':'tasti';G.i=0;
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
var _start=startT,_stop=stopT;
startT=function(){_start();if(!box.classList.contains('open'))apri();};
stopT=function(){_stop();if(box.classList.contains('open'))chiudi();};
btn.addEventListener('click',function(e){e.stopPropagation();if(!TM.start)_start();apri();});
box.addEventListener('click',function(e){
 e.stopPropagation();
 var b=e.target.closest('[data-g]');if(!b)return;var a=b.getAttribute('data-g');
 if(a==='esci'){stopT();return;}
 if(a==='dopo'){G.i++;disegna();return;}
 if(a==='salta'){G.vista='tasti';disegna();return;}
 if(a==='provato'){var id=b.getAttribute('data-id');var t=TIPS.filter(function(x){return String(x.id)===id;})[0];
  if(t){t.preferito=false;google.script.run.withFailureHandler(function(){t.preferito=true;toast('Modifica non salvata');}).setTipFavorite(t.id,false);}
  if(!daProvare().length)G.vista='tasti';disegna();return;}
 if(a==='cat'){G.cat=b.getAttribute('data-c');G.vista='cat';disegna();return;}
 if(a==='indietro'){G.vista='tasti';disegna();return;}
 if(a==='split'){G.split=!G.split;try{localStorage.setItem(KSPLIT,G.split?'1':'0');}catch(e2){}disegna();return;}
});
setInterval(function(){var el=$g('gTempo');if(el&&TM.start)el.innerHTML='<span class="pdot"></span>'+fmt(elapsed());},1000);
window.addEventListener('resize',function(){if(box.classList.contains('open')&&G.vista==='cat')disegna();});
/* riapre la modalità se il timer era acceso */
var prova=0;(function riapri(){
 var on=false;try{on=localStorage.getItem(KON)==='1';}catch(e){}
 if(!on||!TM.start)return;
 if(!DATA.length&&prova++<40){setTimeout(riapri,250);return;}
 apri();
})();
window.apriGioco=apri;
})();
