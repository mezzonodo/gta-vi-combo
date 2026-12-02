/* Home 1.7: ricerca grande, La mia storia (spuntata a mano), situazioni con sfondo proprio */
(function(){
/* Missioni principali. Elenco NON ufficiale (technerdiness.com, confrontato con redbull.com): nomi e ordine possono cambiare.
   J = solo Jason, L = solo Lucia. */
var STORIA=[
 {n:'Prologo e Capitolo I',t:'Just Like Paradise',m:['Prologue','Gone Fishing','Gear Up','Lab Fees','Just a Scratch','Unwanted Attention','Pipework','Hey Arnold!','Island Dreams','Feng Shui','Coming Home','Clean Up After Donnie','Buck Me','Down to Earth','Day Release','Clear Skies','Swamped','Don Gone','Recalibration','Tourist Trap','Home Sweet Home','Discharge Time']},
 {n:'Capitolo II',t:'Paradise Lost',m:["What's in the Bag?",'Just Moved In',"Girls' Trip",'Moses','Ambulance Chaser','Slam Dunk','Daily Driver','Breakfast Run','Coffee Break','Afternoon Delight','Checking Out']},
 {n:'Capitolo III',t:'Tits Ass Drug Money',m:['Welcome to Vice City',"Dealer's Choice|J",'Dubious Provenance','Mami Knows Best|L','Here, Kitty Kitty|J','Encrypted Hard Drive','Boobie Time|J','Meet the Heders',"Yasmani's Jewelry Jobs",'Car Service|L','Top Billing','First Impressions','Crosstown Traffic|L','Meet Karim|J','Credit Check',"Clonin' Keys, Makin' Gs",'Ride or Die|J','Sinfrontera National Bank','Security Expert','Caught Slipping','Company Property','Safe Word','The Missing Link|L','Cooties','Hidden Charges','Bricked Up','South Leonida Real Estate|L','The Cartel Heist']},
 {n:'Capitolo IV',t:'Vice City, Baby',m:['Ocean Beach','Another Life','Pool Day','Company Cars','Lawyer Up',"It's a Date!",'Party Hard','Photo/Shoot','Making Gainz|L','Blood Sweat and Gear|L','Too Much Baggage|J','Watch It|J','Amateur Hour|L','Cash Injections|L','Dirty Work','Adventures in Babysitting|J','Fresh Evidence|J',"Child's Play",'Power Play|L','Close Surveillance|J','Delivery Method|J','Team Building|L','Fully Catered','Headliners','VCIA Takedown','Tie Up Loose Ends','Sunset','Starting From Zero']},
 {n:'Capitolo V',t:'Top of the World, Ma',m:['Bird in the Hand','Taking Liberties','Doggie Bag','VC Baby','Operation Savage Glory','Honest Abe','Unfinished Business','Protective Custody','The End of the Road']}
];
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
var KS='gvc_storia',ST={cap:0,ok:{},aperti:{}},SITCUR=null,TAB='tip';
try{var s0=JSON.parse(localStorage.getItem(KS)||'null');if(s0&&typeof s0==='object'){ST.cap=Math.max(0,Math.min(STORIA.length-1,+s0.cap||0));ST.ok=s0.ok||{};}}catch(e){}
function salva(){try{localStorage.setItem(KS,JSON.stringify({cap:ST.cap,ok:ST.ok}));}catch(e){}}
function e_(s){return esc(s);}
function mis(x){var p=String(x).split('|');return {nome:p[0],chi:p[1]||''};}
function fatte(i){var n=0;STORIA[i].m.forEach(function(x,j){if(ST.ok[i+'-'+j])n++;});return n;}
function sv(p){return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';}
var I={
 back:sv('<path d="M15 5l-7 7 7 7"/>'),
 srch:sv('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20"/>'),
 ok:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 lock:sv('<rect x="5" y="10.5" width="14" height="10" rx="2.2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>'),
 star:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z"/></svg>',
 pad:sv('<path d="M6 8h12a4 4 0 0 1 3.9 4.9l-.9 4a2.5 2.5 0 0 1-4.3 1.1L14.5 16h-5l-2.2 2a2.5 2.5 0 0 1-4.3-1.1l-.9-4A4 4 0 0 1 6 8z"/><path d="M8 11v3M6.5 12.5h3"/>'),
 chev:sv('<path d="M6 9l6 6 6-6"/>')
};
function sitDati(s){
 return {tp:TIPS.filter(function(t){return s.cats.indexOf(t.categoria)>=0&&!t.conosciuto;}).sort(function(a,b){return (b.preferito?1:0)-(a.preferito?1:0);}),
  cm:DATA.filter(function(d){return s.cats.indexOf(d.categoria)>=0;}).sort(function(a,b){return (b.preferito?1:0)-(a.preferito?1:0);})};
}
function barra(){
 return '<div class="hBar">'+STORIA.map(function(c,i){
  var f=i<ST.cap?100:(i===ST.cap?Math.round(fatte(i)/c.m.length*100):0);
  return '<i style="--f:'+f+'%"></i>';}).join('')+'</div>';
}
function homeHtml(){
 var c=STORIA[ST.cap],nf=fatte(ST.cap);
 var prova=TIPS.filter(function(t){return t.preferito&&!t.conosciuto;}).length+DATA.filter(function(d){return d.preferito;}).length;
 var h='<div class="home">'+
  '<button class="hCerca" data-h="cerca">'+I.srch+'<span>Cosa ti serve? es. seminare la polizia</span></button>'+
  '<button class="hStoria" data-h="storia"><span class="hRiga"><span class="hEt">La mia storia</span><span class="hAgg">tocca per aggiornare ›</span></span>'+
   '<span class="hCap"><b>'+e_(c.n)+'</b> · '+e_(c.t)+'</span>'+barra()+
   '<span class="hSub">'+nf+' di '+c.m.length+' missioni fatte in questo capitolo</span></button>'+
  '<div class="hEt t">Situazioni</div><div class="hPills">'+SIT.map(function(s){var d=sitDati(s);if(!d.tp.length&&!d.cm.length)return '';
   return '<button class="hPill" style="--sc:'+s.col+'" data-h="sit" data-s="'+s.id+'"><span class="hPi">'+catIcon(s.cats[0])+'</span>'+e_(s.nome)+'</button>';}).join('')+'</div>'+
  (prova?'<button class="hProva" data-view="fav">'+I.star+'<span><b>'+prova+(prova===1?' cosa':' cose')+'</b> da provare nella prossima partita</span><span class="hFr">›</span></button>':'')+
  '<div class="hTutti"><button data-view="tips">Tutti i consigli</button><button data-view="cmds">Tutti i comandi</button></div></div>';
 return h;
}
function sitHtml(){
 var s=SIT.filter(function(x){return x.id===SITCUR;})[0];if(!s)return homeHtml();
 var d=sitDati(s);if(!d.tp.length)TAB='cmd';else if(!d.cm.length)TAB='tip';
 var sk=function(t,l,n){return '<button class="hSk '+(t==='cmd'?'t':'y')+(TAB===t?' on':'')+'" data-h="tab" data-t="'+t+'"'+(n?'':' disabled')+'>'+l+' <span class="n">'+n+'</span></button>';};
 var lista=TAB==='tip'?(d.tp.map(tipCard).join('')||'<div class="empty">Li conosci già tutti 👍</div>'):(d.cm.map(cardHtml).join('')||'<div class="empty">Nessun comando qui.</div>');
 return '<div class="hTesta" style="--sc:'+s.col+'"><button class="hInd" data-h="home" aria-label="Torna alla Home">'+I.back+'</button><span class="hTi">'+catIcon(s.cats[0])+'</span><h2>'+e_(s.nome)+'</h2></div>'+
  '<div class="hSchede">'+sk('tip','Consigli',d.tp.length)+sk('cmd','Comandi',d.cm.length)+'</div>'+lista+
  '<button class="hGioca" style="--sc:'+s.col+'" data-h="gioca" data-gc="'+e_(s.gc)+'">'+I.pad+'<span>Apri in modalità gioco</span></button>';
}
function storiaHtml(){
 var h='<div class="home"><div class="hTesta" style="--sc:#ffc64d"><button class="hInd" data-h="home" aria-label="Torna alla Home">'+I.back+'</button><h2>La mia storia</h2></div>'+
  '<p class="hIntro">Spunta le missioni che hai fatto, <b>in qualsiasi ordine</b>. I capitoli dopo restano nascosti, così niente spoiler.</p>';
 STORIA.forEach(function(c,i){
  var nf=fatte(i),tot=c.m.length;
  if(i>ST.cap){h+='<div class="hCapC chiuso"><span class="hCk">'+I.lock+'</span><span class="hCt"><b>'+e_(c.n)+'</b><span>'+tot+' missioni · nome nascosto</span></span></div>';return;}
  var ora=i===ST.cap,ap=ST.aperti[i]!=null?ST.aperti[i]:ora;
  h+='<div class="hCapC'+(ora?' ora':'')+(nf===tot?' fatto':'')+'"><button class="hCapT" data-h="apri" data-i="'+i+'"><span class="hCk">'+(nf===tot?I.ok:'<i style="--f:'+Math.round(nf/tot*100)+'%"></i>')+'</span>'+
   '<span class="hCt"><b>'+e_(c.n)+(ora?' <em>ci sei ora</em>':'')+'</b><span>'+e_(c.t)+' · '+nf+' di '+tot+'</span></span><span class="hCv'+(ap?' su':'')+'">'+I.chev+'</span></button>';
  if(ap){
   h+='<div class="hMis">'+c.m.map(function(x,j){var m=mis(x),k=i+'-'+j,on=!!ST.ok[k];
    return '<button class="hM'+(on?' on':'')+'" data-h="m" data-mk="'+k+'" aria-pressed="'+on+'"><span class="hBox">'+(on?I.ok:'')+'</span><span class="hMn">'+e_(m.nome)+'</span>'+(m.chi?'<span class="hChi '+m.chi+'" title="Solo '+(m.chi==='J'?'Jason':'Lucia')+'">'+(m.chi==='J'?'Jason':'Lucia')+'</span>':'')+'</button>';}).join('')+'</div>';
   if(ora&&i<STORIA.length-1)h+='<button class="hAvanti" data-h="avanti">Sono arrivato al '+e_(STORIA[i+1].n)+' ›</button>';
  }
  h+='</div>';
 });
 if(ST.cap>0)h+='<button class="hDietro" data-h="dietro">Ho sbagliato: torna al '+e_(STORIA[ST.cap-1].n)+'</button>';
 h+='<p class="hNota">La storia non va sempre in fila: alcune missioni sono solo di <b>Jason</b> o solo di <b>Lucia</b> e l’ordine può cambiare da partita a partita. Elenco non ufficiale (technerdiness.com, confrontato con redbull.com): qualche nome può essere diverso. Le missioni secondarie arriveranno in un prossimo aggiornamento.</p></div>';
 return h;
}
/* sfondo: lo stesso tramonto, ma con il colore della situazione */
function sfondo(v){
 var b=document.body,s=v==='sit'?SIT.filter(function(x){return x.id===SITCUR;})[0]:null;
 b.classList.toggle('sitBg',!!s);b.classList.toggle('sitPol',!!s&&s.id==='polizia');
 if(s){b.style.setProperty('--hue',s.hue+'deg');b.style.setProperty('--sc',s.col);}else{b.style.removeProperty('--hue');}
}
window.HOME={
 is:function(v){return v==='home'||v==='storia'||v==='sit';},
 html:function(v){sfondo(v);return v==='storia'?storiaHtml():(v==='sit'?sitHtml():homeHtml());},
 sfondo:sfondo
};
function vai(v){VIEW=v;window.scrollTo(0,0);render();}
document.addEventListener('click',function(ev){
 var b=ev.target.closest('[data-h]');if(!b)return;
 var a=b.getAttribute('data-h');ev.stopImmediatePropagation();
 if(a==='cerca'){var cb=$('cercaBtn');if(cb)cb.click();return;}
 if(a==='home'){vai('home');return;}
 if(a==='storia'){vai('storia');return;}
 if(a==='sit'){SITCUR=b.getAttribute('data-s');TAB='tip';vai('sit');return;}
 if(a==='tab'){TAB=b.getAttribute('data-t');render();return;}
 if(a==='gioca'){var gc=b.getAttribute('data-gc');if(window.apriGioco)window.apriGioco(gc);return;}
 if(a==='m'){var k=b.getAttribute('data-mk');if(ST.ok[k])delete ST.ok[k];else ST.ok[k]=1;salva();render();if(navigator.vibrate)navigator.vibrate(8);return;}
 if(a==='apri'){var i=+b.getAttribute('data-i'),ora=i===ST.cap,cur=ST.aperti[i]!=null?ST.aperti[i]:ora;ST.aperti[i]=!cur;render();return;}
 if(a==='avanti'){ST.aperti={};ST.cap=Math.min(STORIA.length-1,ST.cap+1);salva();window.scrollTo(0,0);render();toast('Benvenuto nel '+STORIA[ST.cap].n);return;}
 if(a==='dietro'){ST.aperti={};ST.cap=Math.max(0,ST.cap-1);salva();window.scrollTo(0,0);render();return;}
});
})();
