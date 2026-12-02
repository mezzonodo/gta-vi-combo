/* Guida per chi apre l'app la prima volta + finestra Assistenza */
(function(){
var K='gvc_guida_vista';
function $(id){return document.getElementById(id);}
function visto(){try{return localStorage.getItem(K)==='1';}catch(e){return false;}}
function segna(){try{localStorage.setItem(K,'1');}catch(e){}}
var PASSI=[
 {t:'Benvenuto',x:'App compagna per giocare su PS5: tienila sul telefono accanto allo schermo. Qui trovi combinazioni di tasti e consigli di gioco.'},
 {t:'Consigli',x:'Scorri le schede dei consigli. Tocca <b>Lo so</b> per toglierle di mezzo (finiscono in "Già conosciuti") e la <b>stella</b> per salvarle nei Preferiti. <b>Scorri col dito a destra o a sinistra</b> per cambiare categoria.',el:'tabs'},
 {t:'Comandi',x:'Le combinazioni con i tasti disegnati come sul controller. <b>Da verificare</b> vuol dire che non sono ancora sicure. Con <b>+ Nuovo</b> aggiungi le tue.',el:'tabs'},
 {t:'Timer di gioco',x:'L\'<b>orologio</b> nel menu in basso è il timer della partita. Toccalo, scegli ogni quanto vuoi un <b>avviso di pausa</b> e premi <b>Inizia partita</b>. Lo schermo resta acceso e il tempo continua anche se blocchi il telefono.',el:'tabTimer'},
 {t:'Segnala e aggiornamenti',x:'La <b>ricerca</b> grande in Home cerca tra comandi e consigli. Qualcosa non va o hai un\'idea? Tocca <b>Segnala</b>. La <b>campanella</b> accanto riassume gli aggiornamenti di Rockstar. I tuoi preferiti e i tuoi comandi restano solo sul tuo telefono.',el:'aiutoBtn'}
];
var i=0,box,ring;
function crea(){
 box=document.createElement('div');box.className='guida';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-labelledby','gTit');
 box.innerHTML='<div class="gcard"><div class="gpunti" id="gPunti"></div><h2 id="gTit"></h2><p id="gTxt"></p><div class="gazioni"><button class="btn" id="gSalta">Salta</button><button class="btn primary" id="gAvanti">Avanti</button></div></div>';
 ring=document.createElement('div');ring.className='gring';
 document.body.appendChild(ring);document.body.appendChild(box);
 $('gSalta').onclick=chiudi;
 $('gAvanti').onclick=function(){if(i<PASSI.length-1){i++;mostra();}else chiudi();};
 window.addEventListener('resize',function(){if(box.classList.contains('open'))mostra();});
}
function mostra(){
 var p=PASSI[i];$('gTit').textContent=p.t;$('gTxt').innerHTML=p.x;
 $('gPunti').innerHTML=PASSI.map(function(_,k){return '<span class="'+(k===i?'on':'')+'"></span>';}).join('');
 $('gAvanti').textContent=i===PASSI.length-1?'Inizia':'Avanti';
 $('gSalta').style.visibility=i===PASSI.length-1?'hidden':'visible';
 var el=p.el&&$(p.el);
 if(el&&el.offsetParent!==null){var r=el.getBoundingClientRect(),m=6;ring.style.cssText='display:block;left:'+(r.left-m)+'px;top:'+(r.top-m)+'px;width:'+(r.width+2*m)+'px;height:'+(r.height+2*m)+'px';
  box.classList.toggle('basso',r.top<window.innerHeight/2);box.classList.toggle('alto',r.top>=window.innerHeight/2);}
 else{ring.style.display='none';box.classList.remove('basso','alto');}
 $('gAvanti').focus();
}
function apri(){if(!box)crea();i=0;window.scrollTo(0,0);var d=$('dock');if(d)d.classList.remove('hide');box.classList.add('open');setTimeout(mostra,60);}
function chiudi(){segna();box.classList.remove('open');ring.style.display='none';}
window.apriGuida=apri;

/* Assistenza */
function assistenza(){
 var m=$('aiutoModal');
 if(!m){m=document.createElement('div');m.className='modal';m.id='aiutoModal';
  var f=(window.APP&&APP.moduloConsigli)||'';
  m.innerHTML='<div class="sheet tsheet aiutoSheet" role="dialog" aria-modal="true" aria-labelledby="aTit"><h2 id="aTit">Assistenza</h2>'+
  '<p class="asub">Hai trovato un errore, un comando sbagliato o hai un\'idea? Scrivimi, non serve un account.</p>'+
  (f?'<a class="btn primary aBig" href="'+f+'" target="_blank" rel="noopener">Segnala un problema o un\'idea</a>':'<p class="asub">Il modulo per le segnalazioni è in arrivo.</p>')+
  '<button class="btn aBig" id="aGuida">Rivedi la guida</button>'+
  '<p class="asub aNota">Progetto di fan non ufficiale, non collegato a Rockstar Games. I tuoi dati restano solo su questo telefono.</p>'+
  '<div class="actions tact"><button class="btn" id="aChiudi">Chiudi</button></div></div>';
  document.body.appendChild(m);
  m.addEventListener('click',function(e){if(e.target===m)m.classList.remove('open');});
  $('aChiudi').onclick=function(){m.classList.remove('open');};
  $('aGuida').onclick=function(){m.classList.remove('open');apri();};
 }
 m.classList.add('open');
}
$('aiutoBtn').addEventListener('click',function(e){e.stopPropagation();assistenza();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(box&&box.classList.contains('open'))chiudi();var m=$('aiutoModal');if(m)m.classList.remove('open');}});

if(!visto())setTimeout(apri,700);
})();
