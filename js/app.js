var PREV='home',TIPS=[],TOPEN=true,COPEN=false,KOPEN=false,VIEW='home';
try{var _co=localStorage.getItem('gta6c_copen');if(_co!==null)COPEN=_co==='1';}catch(e){}
try{var _to=localStorage.getItem('gta6c_topen');if(_to!==null)TOPEN=_to==='1';}catch(e){}
var DATA=[],S={cat:'Tutte',tcat:'Tutti',ch:'Tutti',fav:false,ver:false,tver:false,q:''},EDIT=null,OPEN=null,DET={};
var CATS=['Tutte','Guida','Veicoli','Aerei','Barche','A piedi','Combattimento','Altro'];
var CHARS=['Tutti','Jason','Lucia'];
var TCATS=['Tutti','Soldi','Guida','Veicoli','Aerei','Barche','A piedi','Combattimento','Polizia','Salute','Telefono','Personaggi','Altro'];
var ANG={'su':0,'destra':90,'giu':180,'sinistra':270,'su-destra':45,'giu-destra':135,'giu-sinistra':225,'su-sinistra':315};
function $(id){return document.getElementById(id);}
function tipTxt(x){var s=String(x==null?'':x),i=s.indexOf(':');if(i>1&&i<46)return '<b class="kw">'+esc(s.slice(0,i+1))+'</b>'+esc(s.slice(i+1));return esc(s);}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

/* ---------- Icone tasti ---------- */
var IC={
 tri:'<svg viewBox="0 0 24 24" fill="none" stroke-linejoin="miter"><polygon points="12,4.6 19.8,18.2 4.2,18.2" stroke="#4be3a1" stroke-width="1.9"/></svg>',
 cir:'<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="7.4" stroke="#ff6478" stroke-width="1.9"/></svg>',
 crs:'<svg viewBox="0 0 24 24" fill="none" stroke-linecap="butt"><path d="M6.4 6.4L17.6 17.6M17.6 6.4L6.4 17.6" stroke="#86b0ff" stroke-width="2"/></svg>',
 sqr:'<svg viewBox="0 0 24 24" fill="none"><rect x="5.8" y="5.8" width="12.4" height="12.4" rx=".6" stroke="#ff86dd" stroke-width="1.9"/></svg>'
};
function dpad(d){
 var A={su:[9,2.5,6,7.5],giu:[9,14,6,7.5],sinistra:[2.5,9,7.5,6],destra:[14,9,7.5,6]};
 var s='<svg viewBox="0 0 24 24">';
 for(var k in A){var a=A[k];s+='<rect x="'+a[0]+'" y="'+a[1]+'" width="'+a[2]+'" height="'+a[3]+'" rx="1.5" fill="'+(k===d?'#ffb347':'rgba(255,255,255,.26)')+'"/>';}
 return s+'<rect x="9" y="9" width="6" height="6" fill="rgba(255,255,255,.26)"/></svg>';
}
function stick(ang){
 var s='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.2" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.8)" stroke-width="1.5"/><circle cx="12" cy="12" r="4.8" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="1"/><text x="12" y="14.9" text-anchor="middle" font-size="8.2" font-weight="800" font-family="Inter,Arial,sans-serif" fill="#fbf4ff">L</text>';
 if(ang!=null)s+='<g transform="rotate('+ang+' 12 12)"><path d="M12 .4L15.2 4H8.8Z" fill="#ffb347"/></g>';
 return s+'</svg>';
}

/* ---------- Sequenza testo -> tasti ---------- */
function renderSeq(t){
 var toks=[];
 function K(cls,inner,lab){toks.push('<span class="k '+cls+'" title="'+lab+'">'+inner+'</span>');return '\u0001'+(toks.length-1)+'\u0002';}
 var h=esc(t);
 function M(x){toks.push('<span class="mod">'+x+'</span>');return '\u0001'+(toks.length-1)+'\u0002';}
 function M2(x,c){toks.push('<span class="'+c+'">'+x+'</span>');return '\u0001'+(toks.length-1)+'\u0002';}
 h=h.replace(/doppio tocco/gi,function(){return M('2×');});
 h=h.replace(/premi ripetutamente/gi,function(){return M('ripeti');});
 h=h.replace(/\btieni( premuto)?\b/gi,function(){return M('tieni');});
 h=h.replace(/croce (sinistra|destra|su|giu)(?: o (sinistra|destra|su|giu))?/gi,function(m,a,b){var r=K('i',dpad(a.toLowerCase()),'Croce direzionale');if(b)r+=' o '+K('i',dpad(b.toLowerCase()),'Croce direzionale');return r;});
 h=h.replace(/stick (su-sinistra|su-destra|giu-sinistra|giu-destra|sinistra|destra|su|giu)\b/gi,function(m,d){return K('ks',stick(ANG[d.toLowerCase()]),'Stick sinistro');});
 h=h.replace(/\bstick( sinistro)?\b/gi,function(){return K('ks',stick(null),'Stick sinistro');});
 h=h.replace(/\bcroce\b/g,function(){return K('i',dpad(''),'Croce direzionale');});
 h=h.replace(/\bCroce\b/g,function(){return K('r',IC.crs,'Croce');});
 h=h.replace(/\btriangolo\b/gi,function(){return K('r',IC.tri,'Triangolo');});
 h=h.replace(/\bcerchio\b/gi,function(){return K('r',IC.cir,'Cerchio');});
 h=h.replace(/\bquadrato\b/gi,function(){return K('r',IC.sqr,'Quadrato');});
 h=h.replace(/\b([LR])([123])\b/g,function(m,a,n){var c=n==='1'?'bmp':(n==='2'?'trg':'stk');var lab=n==='1'?'Tasto dorsale':(n==='2'?'Grilletto':'Stick premuto');return K(c,m,m+' - '+lab);});
 h=h.replace(/\b(options|touchpad|create)\b/gi,function(m){var n=m.charAt(0).toUpperCase()+m.slice(1).toLowerCase();return K('',n,n);});
 h=h.replace(/\s*\+\s*/g,function(){return M2('+','op');});
 h=h.replace(/\s+o\s+/g,function(){return M2('o','op or');});
 h=h.replace(/\s*;\s+/g,function(){return M2('›','op then');});
 return h.replace(/\u0001(\d+)\u0002/g,function(m,i){return toks[+i];});
}

/* ---------- Sfondo al tramonto ---------- */
function palm(bx,by,tx,ty,s,c){
 var mx=bx+(tx-bx)*0.15,my=(by+ty)/2,w=12*s,w2=6*s;
 var o='<path d="M'+(bx-w)+' '+by+' Q'+(mx-w*0.8)+' '+my+' '+(tx-w2)+' '+ty+' L'+(tx+w2)+' '+ty+' Q'+(mx+w*0.8)+' '+my+' '+(bx+w)+' '+by+' Z" fill="'+c+'"/>';
 var F=[[-185,70],[-165,5],[-110,-60],[-35,-95],[45,-92],[120,-50],[175,15],[190,80],[-80,105],[85,110]];
 F.forEach(function(f){
  var ex=tx+f[0]*s,ey=ty+f[1]*s,dx=ex-tx,dy=ey-ty,L=Math.sqrt(dx*dx+dy*dy)||1,nx=-dy/L,ny=dx/L;
  if(ny>0){nx=-nx;ny=-ny;}
  var cx=tx+dx*0.5,cy=ty+dy*0.5-38*s,lw=24*s;
  o+='<path d="M'+tx+' '+ty+' Q'+(cx+nx*lw)+' '+(cy+ny*lw)+' '+ex+' '+ey+' Q'+(cx-nx*lw*0.15)+' '+(cy-ny*lw*0.15+10*s)+' '+tx+' '+(ty+4*s)+' Z" fill="'+c+'"/>';
 });
 o+='<circle cx="'+(tx-7*s)+'" cy="'+(ty+11*s)+'" r="'+(7*s)+'" fill="'+c+'"/><circle cx="'+(tx+8*s)+'" cy="'+(ty+13*s)+'" r="'+(7*s)+'" fill="'+c+'"/><circle cx="'+(tx+1*s)+'" cy="'+(ty+19*s)+'" r="'+(6*s)+'" fill="'+c+'"/>';
 return o;
}
function buildBg(){
 var HZ=640,seed=11;
 function R(){seed=(seed*9301+49297)%233280;return seed/233280;}
 var ar=window.innerWidth/Math.max(1,window.innerHeight);
 var visW=Math.min(1600,900*ar),x0=800-visW/2,x1=800+visW/2,ps=Math.max(0.5,Math.min(1.15,visW/1300));
 var s='<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg"><defs>'+
  '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1250"/><stop offset=".22" stop-color="#22248f"/><stop offset=".45" stop-color="#6a2aa6"/><stop offset=".66" stop-color="#d1358f"/><stop offset=".84" stop-color="#ff4f74"/><stop offset="1" stop-color="#ff9a45"/></linearGradient>'+
  '<linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff27e"/><stop offset=".55" stop-color="#ffa03c"/><stop offset="1" stop-color="#ff3d8b"/></linearGradient>'+
  '<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a8aa6"/><stop offset=".18" stop-color="#1d4f86"/><stop offset=".5" stop-color="#1a1d55"/><stop offset="1" stop-color="#090722"/></linearGradient>'+
  '<radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff8a5c" stop-opacity=".6"/><stop offset="1" stop-color="#ff8a5c" stop-opacity="0"/></radialGradient>'+
  '<mask id="sm"><rect width="1600" height="900" fill="#fff"/>';
 for(var i=0;i<6;i++){s+='<rect x="0" y="'+(520+i*21)+'" width="1600" height="'+(3+i*2.2)+'" fill="#000"/>';}
 s+='</mask></defs>';
 s+='<rect width="1600" height="'+HZ+'" fill="url(#sky)"/>';
 for(i=0;i<70;i++){s+='<circle cx="'+(R()*1600).toFixed(0)+'" cy="'+(R()*300).toFixed(0)+'" r="'+(0.6+R()*1.2).toFixed(1)+'" fill="#fff" opacity="'+(0.25+R()*0.6).toFixed(2)+'"/>';}
 s+='<ellipse cx="800" cy="560" rx="620" ry="300" fill="url(#glow)"/>';
 s+='<circle cx="800" cy="545" r="195" fill="url(#sun)" mask="url(#sm)"/>';
 s+='<ellipse cx="560" cy="455" rx="240" ry="7" fill="#ff8ab0" opacity=".35"/><ellipse cx="1060" cy="485" rx="300" ry="6" fill="#ff8ab0" opacity=".3"/><ellipse cx="760" cy="420" rx="180" ry="5" fill="#ffb3c8" opacity=".25"/>';
 var x=0;
 while(x<1600){var w=30+R()*60,h=20+R()*90;if(x>560&&x<1040)h*=0.5;s+='<rect x="'+x.toFixed(0)+'" y="'+(HZ-h).toFixed(0)+'" width="'+w.toFixed(0)+'" height="'+h.toFixed(0)+'" fill="#3a1d6e"/>';x+=w+R()*8;}
 x=0;
 while(x<1600){
  var w2=22+R()*48,mid=(x>600&&x<1000),h2=mid?(8+R()*40):(40+R()*210);
  if(R()<0.18){x+=w2*0.6;continue;}
  s+='<rect x="'+x.toFixed(0)+'" y="'+(HZ-h2).toFixed(0)+'" width="'+w2.toFixed(0)+'" height="'+h2.toFixed(0)+'" fill="#170b3a"/>';
  if(h2>150&&R()<0.5)s+='<rect x="'+(x+w2/2-1).toFixed(0)+'" y="'+(HZ-h2-26).toFixed(0)+'" width="2" height="26" fill="#170b3a"/>';
  if(h2>90){for(var j=0;j<5;j++){if(R()<0.55)s+='<rect x="'+(x+4+R()*(w2-10)).toFixed(0)+'" y="'+(HZ-h2+8+R()*(h2-20)).toFixed(0)+'" width="3" height="4" fill="#ffc78a" opacity=".55"/>';}}
  x+=w2+R()*4;
 }
 s+='<rect y="'+HZ+'" width="1600" height="260" fill="url(#sea)"/>';
 for(i=0;i<10;i++){s+='<rect x="'+(800-(170-i*14))+'" y="'+(HZ+6+i*13)+'" width="'+((170-i*14)*2)+'" height="'+(2.5+i*0.4).toFixed(1)+'" rx="2" fill="#ffa060" opacity="'+(0.6-i*0.05).toFixed(2)+'"/>';}
 s+='<path d="M0 900 L0 815 Q300 790 620 820 Q900 846 1200 812 Q1420 792 1600 808 L1600 900 Z" fill="#0b0620"/>';
 var c='#0b0620';
 s+=palm(x0+visW*0.06,905,x0+visW*0.06+60*ps,905-370*ps,ps,c);
 s+=palm(x0+visW*0.17,905,x0+visW*0.17-30*ps,905-280*ps,ps*0.8,c);
 s+=palm(x1-visW*0.07,905,x1-visW*0.07-70*ps,905-400*ps,ps*1.05,c);
 s+=palm(x1-visW*0.19,905,x1-visW*0.19+25*ps,905-260*ps,ps*0.75,c);
 s+='</svg>';
 $('bg').innerHTML=s;
}
var bgT;window.addEventListener('resize',function(){clearTimeout(bgT);bgT=setTimeout(buildBg,250);});

/* ---------- Elenco ---------- */
function count(cat){return DATA.filter(function(d){return cat==='Tutte'||d.categoria===cat;}).length;}
function chipBtn(key,v,label,on,n,extra){return '<button class="chip'+(on?' on':'')+(extra?' '+extra:'')+'" data-k="'+key+'" data-v="'+esc(v)+'"><span>'+label+'</span>'+(n!=null?'<span class="n">'+n+'</span>':'')+'</button>';}
function renderFilters(){
 var nv=DATA.filter(function(d){return d.affidabilita!=='Confermato';}).length;
 function tb(k,val,label,on,extra){return '<button class="tb'+(on?' on':'')+(extra?' '+extra:'')+'" data-k="'+k+'" data-v="'+esc(val)+'">'+label+'</button>';}
 function lab(c){return esc(c==='Combattimento'?'Combatti':c);}
 function pill(k,v,l,on,w){return '<button class="gPill'+(on?' on':'')+(w?' w':'')+'" data-k="'+k+'" data-v="'+esc(v)+'">'+l+'</button>';}
 var h='';
 if(VIEW==='tips'){
  var act=TIPS.filter(function(t){return !t.conosciuto;});
  var nvt=TIPS.filter(function(t){return !t.conosciuto&&t.affidabilita==='Da verificare'&&(S.tcat==='Tutti'||t.categoria===S.tcat);}).length;
  h='<div class="bar pl">'+pill('tver','1','⚠ Da verificare <span class="n">'+nvt+'</span>',S.tver,1)+'</div><div class="bar">'+TCATS.filter(function(c){return c==='Tutti'||c===S.tcat||TIPS.some(function(t){return t.categoria===c;});}).map(function(c){
   var n=c==='Tutti'?act.length:act.filter(function(t){return t.categoria===c;}).length;
   return tb('tcat',c,lab(c)+(n?' <span class="n">'+n+'</span>':''),S.tcat===c,'y');}).join('')+'</div>';
 }else if(VIEW==='cmds'){
  var nvc=DATA.filter(function(d){return d.affidabilita!=='Confermato'&&(S.cat==='Tutte'||d.categoria===S.cat);}).length;
  h='<div class="bar pl">'+pill('ch','Jason','Jason',S.ch==='Jason')+pill('ch','Lucia','Lucia',S.ch==='Lucia')+pill('ver','1','⚠ Da verificare <span class="n">'+nvc+'</span>',S.ver,1)+'</div><div class="bar">'+CATS.map(function(c){var n=count(c);return tb('cat',c,lab(c)+' <span class="n">'+n+'</span>',S.cat===c,'t');}).join('')+'</div>';
 }
 var sb=$('subbars'),keep=VIEW+'|'+Array.prototype.map.call(sb.querySelectorAll('.bar'),function(b){return b.scrollLeft;}).join(',');
 sb.innerHTML=h;
 if(sb.getAttribute('data-was')===keep.split('|')[0]){var sl=keep.split('|')[1].split(',');Array.prototype.forEach.call(sb.querySelectorAll('.bar'),function(b,i){b.scrollLeft=+sl[i]||0;});}
 sb.setAttribute('data-was',VIEW);
 var onb=sb.querySelectorAll('.bar .tb.on');Array.prototype.forEach.call(onb,function(t){var b=t.parentNode,l=t.offsetLeft-b.offsetLeft,r=l+t.offsetWidth;if(l<b.scrollLeft||r>b.scrollLeft+b.clientWidth)b.scrollTo({left:Math.max(0,l-16),behavior:'smooth'});});
 var hd0=document.querySelector('header');if(hd0)hd0.classList.toggle('srch',VIEW==='srch');
 document.querySelector('.sub').style.display=h?'':'none';
 var nf=DATA.filter(function(d){return d.preferito;}).length+TIPS.filter(function(t){return t.preferito;}).length;
 var tOn=function(v){return VIEW===v||(v==='home'&&window.HOME&&HOME.is(VIEW))||(v==='home'&&(VIEW==='tips'||VIEW==='cmds'));};
 $('tabs').innerHTML='<button class="tab'+(tOn('home')?' on':'')+'" data-view="home" aria-label="Home" title="Home">'+IC2.home+'<span>Home</span></button>'+
  '<button class="tabGioca" data-view="gioca" aria-label="Modalità gioco"><span class="tgL">Gioca</span><span class="tgT" id="tgT">'+(TM.start?fmt(elapsed()):'')+'</span></button>'+
  '<button class="tab'+(tOn('fav')?' on':'')+'" data-view="fav" aria-label="Preferiti" title="Preferiti">'+IC2.star+'<span>Preferiti</span>'+(nf?'<span class="bd">'+nf+'</span>':'')+'</button>';
}
function cmdList(mode){
 var q=S.q.toLowerCase().trim();
 var rows=DATA.filter(function(d){
  if(mode==='cmds'){
   if(S.cat!=='Tutte'&&d.categoria!==S.cat)return false;
   if(S.ch!=='Tutti'&&d.personaggio!==S.ch&&d.personaggio!=='Entrambi')return false;
   if(S.ver&&d.affidabilita==='Confermato')return false;
  }
  if(mode==='fav'&&!d.preferito)return false;
  if(mode==='srch'&&(!q||(d.azione+' '+d.sequenza+' '+d.note+' '+d.categoria).toLowerCase().indexOf(q)<0))return false;
  return true;
 });
 rows.sort(function(a,b){return (b.preferito?1:0)-(a.preferito?1:0);});
 return rows;
}
function render(){
 renderFilters();
 var h;
 if(window.HOME){if(HOME.is(VIEW)){$('list').innerHTML=HOME.html(VIEW);$('addBtn').style.display='none';$('dock').classList.remove('hide');dockH();return;}HOME.sfondo(VIEW);}
 if(VIEW==='tips'){h=tipsHtml(tipsList('tips'));}
 else if(VIEW==='cmds'){var r=cmdList('cmds');
  h='<button class="addRow" data-add="1">+ Aggiungi comando</button>'+(r.length?r.map(cardHtml).join(''):'<div class="empty">Nessun comando con questi filtri.</div>');}
 else{
  var tl=tipsList(VIEW),cl=cmdList(VIEW);
  if(VIEW==='srch'&&!S.q.trim())h='<div class="empty">Scrivi qui sopra cosa cerchi:<br>comandi e consigli insieme.</div>';
  else if(!tl.length&&!cl.length)h='<div class="empty">'+(VIEW==='fav'?'Nessun preferito ancora.<br>Tocca ☆ su un consiglio o su un comando.':'Nessun risultato.')+'</div>';
  else h=(tl.length?'<div class="sec y">Consigli · '+tl.length+'</div>'+tl.map(tipCard).join(''):'')+(cl.length?'<div class="sec t">Comandi · '+cl.length+'</div>'+cl.map(cardHtml).join(''):'');
 }
 $('list').innerHTML=h;
 $('addBtn').style.display='none';
 $('dock').classList.remove('hide');
 dockH();
}
function dockH(){var d=$('dock');if(!d)return;var s=document.querySelector('.sub'),h=d.offsetHeight;if(s&&s.style.display!=='none'&&getComputedStyle(s).position==='absolute')h+=s.offsetHeight;document.documentElement.style.setProperty('--dockh',h+'px');}
window.addEventListener('resize',dockH);
var lastY=0;window.addEventListener('scroll',function(){var y=window.scrollY,d=$('dock');if(!d)return;if(VIEW!=='srch'&&y>80&&y>lastY+6)d.classList.add('hide');else if(y<lastY-6||y<80)d.classList.remove('hide');lastY=y;},{passive:true});
function cardHtml(d){

  var ok=d.affidabilita==='Confermato',id=esc(d.id),det=!!DET[id],long=isLong(d.sequenza);
  var who=(d.personaggio&&d.personaggio!=='Entrambi')?'<span class="ib who" title="Solo '+esc(d.personaggio)+'">'+esc(String(d.personaggio).charAt(0))+'</span>':'';
  var xtra='<div class="xtra">'+(d.note?'<div class="note">'+esc(d.note)+'</div>':'')+
   '<div class="cacts"><button class="btn sm'+(ok?'':' good')+'" data-act="ver" data-id="'+id+'">'+(ok?'Segna da verificare':'✓ Segna confermato')+'</button>'+
   '<button class="btn sm" data-act="edit" data-id="'+id+'">Modifica</button>'+
   '<button class="btn sm danger" data-act="del" data-id="'+id+'">Elimina</button></div></div>';
  return '<div class="card c2'+(long?' long':'')+(det?' open':'')+'" data-card="'+id+'">'+
   '<div class="title">'+esc(d.azione)+'</div>'+
   '<div class="seq">'+renderSeq(d.sequenza)+'</div>'+
   '<div class="meta2">'+
    '<span class="ib" title="'+esc(d.categoria)+'">'+catIcon(d.categoria)+'</span>'+
    '<span class="ib '+(ok?'ok':'warn')+'" title="'+(ok?'Confermato':'Da verificare')+'">'+(ok?IC2.ok:IC2.warn)+'</span>'+who+
    '<button class="ab star'+(d.preferito?' on':'')+'" data-fav="'+id+'" aria-label="Preferito">'+(d.preferito?'★':'☆')+'</button>'+
   '</div>'+
   (det?xtra:'')+'</div>';

}
function isLong(t){
 var s=String(t||'');
 var keys=(s.match(/croce|stick|triangolo|cerchio|quadrato|\b[LR][123]\b|options|touchpad|create/gi)||[]).length;
 var rest=s.replace(/doppio tocco|premi ripetutamente|tieni( premuto)?|croce (sinistra|destra|su|giu)( o (sinistra|destra|su|giu))?|stick( sinistro)?( (su-sinistra|su-destra|giu-sinistra|giu-destra|sinistra|destra|su|giu))?|croce|triangolo|cerchio|quadrato|\b[LR][123]\b|options|touchpad|create|poi|[;+]/gi,'').replace(/\s/g,'');
 return keys>3||rest.length>3;
}
function svgI(p){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';}
var IC2={
 ok:svgI('<circle cx="12" cy="12" r="8.5"/><path d="M8 12.5l2.8 2.8L16 9.8"/>'),
 warn:svgI('<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.8c0 1.7-2.4 2.1-2.4 3.6M12 17h.01"/>'),
 info:svgI('<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8h.01"/>')
};
function catIcon(c){
 var P={
  'Polizia':'<path d="M12 2.8 19 5.5v5.7c0 4.6-3 8.1-7 10-4-1.9-7-5.4-7-10V5.5z"/><path d="m12 8.2 1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4z"/>',
  'Salute':'<path d="M12 20s-7.5-4.4-7.5-10.2A4.3 4.3 0 0 1 12 7.1a4.3 4.3 0 0 1 7.5 2.7C19.5 15.6 12 20 12 20z"/><path d="M6.5 12.5h3l1.2-2.2 1.8 4 1.2-1.8h3.8"/>',
  'Telefono':'<rect x="6.5" y="2.5" width="11" height="19" rx="2.4"/><path d="M10.5 5h3M11 18.5h2"/>',
  'Personaggi':'<circle cx="9" cy="8" r="3.2"/><path d="M3 19.5c.5-3.4 3-5.4 6-5.4s5.5 2 6 5.4"/><circle cx="16.8" cy="9" r="2.6"/><path d="M15.6 14.3c2.7-.2 4.8 1.6 5.4 4.6"/>',
  'Guida':'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2"/><path d="M3.8 10.5h6.3M13.9 10.5h6.3M12 14v6.4"/>',
  'Veicoli':'<path d="M5 15.5v-3.5l2-5h10l2 5v3.5"/><path d="M3.5 15.5h17M5 12h14"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/>',
  'A piedi':'<circle cx="13.5" cy="4.5" r="1.8"/><path d="M10 21l2.5-6.5-2-3 1.2-4 3 3.2 3 1M8.5 12l2.2-4.3M13.5 15l3 6"/>',
  'Aerei':'<path d="M12 3c.9 0 1.5.7 1.5 1.6V10l7 4v2l-7-2v4l2 1.5V21l-3.5-1-3.5 1v-1.5l2-1.5v-4l-7 2v-2l7-4V4.6C10.5 3.7 11.1 3 12 3z"/>',
  'Barche':'<path d="M3 14.5h18l-2.5 4.5h-13z"/><path d="M12 3v11.5M12 4.5l6 8h-6"/>',
  'Soldi':'<circle cx="12" cy="12" r="8.5"/><path d="M14.8 9.2c-.5-.9-1.6-1.4-2.8-1.4-1.6 0-2.8.8-2.8 2s1.2 1.7 2.8 2.1 2.8.9 2.8 2.1-1.2 2-2.8 2c-1.3 0-2.4-.6-2.9-1.5M12 6v1.8M12 16.2V18"/>',
  'Combattimento':'<path d="M7 11V8.5a2 2 0 0 1 4 0V11M11 10.5V7.5a2 2 0 0 1 4 0v3M15 10.5V9a2 2 0 0 1 4 0v4a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6v-1.5a2 2 0 0 1 4 0"/>'
 };
 return svgI(P[c]||'<circle cx="6" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18" cy="12" r="1.3"/>');
}
function find(id){return DATA.filter(function(x){return String(x.id)===String(id);})[0];}
function toast(t){var el=$('toast');el.textContent=t;el.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(function(){el.style.display='none';},2400);}
function load(){
 google.script.run.withSuccessHandler(function(d){DATA=d||[];render();})
  .withFailureHandler(function(e){$('list').innerHTML='<div class="empty">Errore di caricamento: '+esc(e.message)+'</div>';}).getCommands();
}
document.addEventListener('click',function(e){
 if(e.target.closest('[data-add]')){openModal(null);return;}
 if($('modal').classList.contains('open'))return;
 var c=e.target.closest('[data-k]');
 if(c){var k=c.getAttribute('data-k');var cv=c.getAttribute('data-v');if(k==='fav'||k==='ver'||k==='tver')S[k]=!S[k];else if(k==='ch'&&S.ch===cv&&cv!=='Tutti')S.ch='Tutti';else S[k]=cv;OPEN=null;render();return;}
 var f=e.target.closest('[data-fav]');
 if(f){var d=find(f.getAttribute('data-fav'));if(!d)return;d.preferito=!d.preferito;render();
  google.script.run.withFailureHandler(function(){d.preferito=!d.preferito;render();toast('Preferito non salvato');}).setFavorite(d.id,d.preferito);return;}
 var tf=e.target.closest('[data-tfav]');
 if(tf){var tv=TIPS.filter(function(x){return String(x.id)===tf.getAttribute('data-tfav');})[0];if(!tv)return;tv.preferito=!tv.preferito;render();google.script.run.withFailureHandler(function(){tv.preferito=!tv.preferito;render();toast('Preferito non salvato');}).setTipFavorite(tv.id,tv.preferito);return;}
 var tkn=e.target.closest('[data-tknow]');
 if(tkn){var tk=TIPS.filter(function(x){return String(x.id)===tkn.getAttribute('data-tknow');})[0];if(!tk)return;tk.conosciuto=!tk.conosciuto;render();toast(tk.conosciuto?'Spostato in Già conosciuti':'Riportato tra i consigli');google.script.run.withFailureHandler(function(){tk.conosciuto=!tk.conosciuto;render();toast('Modifica non salvata');}).setTipKnown(tk.id,tk.conosciuto);return;}
 var vw=e.target.closest('[data-view]');
 if(vw&&vw.getAttribute('data-view')==='gioca'){e.stopPropagation();if(window.apriGioco)window.apriGioco();return;}
 if(vw&&vw.getAttribute('data-view')==='timer'){e.stopPropagation();updPanel();$('tmodal').classList.add('open');return;}
 if(vw){if(VIEW!=='srch')PREV=VIEW;VIEW=vw.getAttribute('data-view');if(VIEW!=='srch'){try{localStorage.setItem('gta6c_view',VIEW);}catch(e4){}}window.scrollTo(0,0);render();if(VIEW==='srch')$('q').focus();return;}
 var ko=e.target.closest('[data-kopen]');
 if(ko){KOPEN=!KOPEN;render();return;}
 var cm=e.target.closest('[data-cmds]');
 if(cm){COPEN=!COPEN;try{localStorage.setItem('gta6c_copen',COPEN?'1':'0');}catch(e3){}render();return;}
 var tp=e.target.closest('[data-tips]');
 if(tp){TOPEN=!TOPEN;try{localStorage.setItem('gta6c_topen',TOPEN?'1':'0');}catch(e2){}render();return;}
 var dt=e.target.closest('[data-det]');
 if(dt){var di=dt.getAttribute('data-det');DET[di]=!DET[di];render();return;}
 var m=e.target.closest('[data-more]');
 if(m){var mid=m.getAttribute('data-more');OPEN=(String(OPEN)===mid)?null:mid;render();return;}
 var a=e.target.closest('[data-act]');
 if(a){
  var d2=find(a.getAttribute('data-id')),act=a.getAttribute('data-act');OPEN=null;
  if(!d2){render();return;}
  if(act==='edit'){render();openModal(d2);return;}
  if(act==='ver'){
   var old=d2.affidabilita;d2.affidabilita=(old==='Confermato')?'Da verificare':'Confermato';render();
   toast(d2.affidabilita==='Confermato'?'Segnato come confermato':'Segnato da verificare');
   google.script.run.withFailureHandler(function(){d2.affidabilita=old;render();toast('Modifica non salvata');}).setReliability(d2.id,d2.affidabilita);return;
  }
  if(act==='del'){
   render();
   if(!window.confirm('Eliminare "'+d2.azione+'"? Non si può annullare.'))return;
   DATA=DATA.filter(function(x){return x!==d2;});render();toast('Comando eliminato');
   google.script.run.withFailureHandler(function(){toast('Eliminazione non riuscita');load();}).deleteCommand(d2.id);return;
  }
 }
 var cd=e.target.closest('[data-card]');
 if(cd&&!e.target.closest('.xtra')){var ci=cd.getAttribute('data-card');DET[ci]=!DET[ci];render();return;}
 if(OPEN!=null&&!e.target.closest('.menu')){OPEN=null;render();}
});
$('q').addEventListener('input',function(){S.q=this.value;render();});
var SRCH_IC='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20"/></svg>';
$('qx').addEventListener('click',function(e){e.stopPropagation();if($('q').value){$('q').value='';S.q='';render();$('q').focus();}else{chiudiRicerca();}});
function chiudiRicerca(){$('q').blur();VIEW=PREV||'tips';window.scrollTo(0,0);render();}
$('cercaBtn').addEventListener('click',function(e){e.stopPropagation();if(VIEW==='srch'){chiudiRicerca();return;}PREV=VIEW;VIEW='srch';window.scrollTo(0,0);render();$('q').focus();});
$('q').addEventListener('keydown',function(e){if(e.key==='Enter')this.blur();});

/* ---------- Controller virtuale ---------- */
var PARTS=[],MOD='';
var MODS=[['','Tocco'],['Doppio tocco ','Doppio'],['Tieni ','Tieni'],['Premi ripetutamente ','Ripetuto']];
function renderMods(){$('mods').innerHTML=MODS.map(function(m){return '<button class="'+(MOD===m[0]?'on':'')+'" data-mod="'+m[0]+'">'+m[1]+'</button>';}).join('');}
function pb(name,inner,cls){return '<button class="pb '+cls+'" data-btn="'+name+'" aria-label="'+name+'" title="'+name+'">'+inner+'</button>';}
function buildPad(){
 $('shL').innerHTML=pb('L2','L2','trg')+pb('L1','L1','bmp');
 $('shR').innerHTML=pb('R2','R2','trg')+pb('R1','R1','bmp');
 var E='<span></span>';
 $('dpad').innerHTML=E+pb('croce su',dpad('su'),'dp')+E+pb('croce sinistra',dpad('sinistra'),'dp')+E+pb('croce destra',dpad('destra'),'dp')+E+pb('croce giu',dpad('giu'),'dp')+E;
 $('face').innerHTML=E+pb('Triangolo',IC.tri,'fb')+E+pb('Quadrato',IC.sqr,'fb')+E+pb('Cerchio',IC.cir,'fb')+E+pb('Croce',IC.crs,'fb')+E;
 $('mid').innerHTML=pb('Touchpad','Touchpad','pill')+pb('Create','Create','pill')+pb('Options','Options','pill');
 $('sticks').innerHTML=pb('L3','L3','stk')+'<span class="sdir"><span class="stl">Stick sx</span>'+pb('stick su',stick(0),'st')+pb('stick giu',stick(180),'st')+pb('stick sinistra',stick(270),'st')+pb('stick destra',stick(90),'st')+'</span>'+pb('R3','R3','stk');
}
function seqText(){return PARTS.join('');}
function renderPreview(){var t=seqText();$('preview').innerHTML=t?renderSeq(t):'<span style="opacity:.75">Tocca i tasti del controller</span>';}
function isJoin(p){return p==='; '||p===' + ';}
function lastIsBtn(){return PARTS.length>0&&!isJoin(PARTS[PARTS.length-1]);}
$('modal').addEventListener('click',function(e){
 var m=e.target.closest('[data-mod]');
 if(m){MOD=m.getAttribute('data-mod');renderMods();return;}
 var b=e.target.closest('[data-btn]');
 if(b){
  if(lastIsBtn())PARTS.push('; ');
  PARTS.push(MOD+b.getAttribute('data-btn'));
  MOD='';renderMods();renderPreview();
  b.classList.add('hit');setTimeout(function(){b.classList.remove('hit');},140);
  if(navigator.vibrate)navigator.vibrate(10);
  return;
 }
 var j=e.target.closest('[data-join]');
 if(j){if(!PARTS.length)return;if(!lastIsBtn())PARTS.pop();PARTS.push(j.getAttribute('data-join'));renderPreview();return;}
 if(e.target===$('modal'))closeModal();
});
$('undo').addEventListener('click',function(){PARTS.pop();renderPreview();});
$('clear').addEventListener('click',function(){PARTS=[];renderPreview();});
function openModal(d){
 EDIT=d||null;MOD='';
 $('mTitle').textContent=d?'Modifica comando':'Nuovo comando';
 $('fCat').innerHTML=CATS.slice(1).map(function(c){return '<option>'+c+'</option>';}).join('');
 $('fAzione').value=d?d.azione:'';
 $('fNote').value=d?d.note:'';
 $('fChar').value=d?(d.personaggio||'Entrambi'):'Entrambi';
 $('fRel').value=d?(d.affidabilita==='Confermato'?'Confermato':'Da verificare'):'Da verificare';
 $('fCat').value=d?d.categoria:(S.cat!=='Tutte'?S.cat:'Guida');
 PARTS=d&&d.sequenza?[d.sequenza]:[];
 renderMods();renderPreview();$('modal').classList.add('open');
}
function closeModal(){$('modal').classList.remove('open');EDIT=null;}
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if($('modal').classList.contains('open'))closeModal();else if(OPEN!=null){OPEN=null;render();}}});
$('addBtn').addEventListener('click',function(e){e.stopPropagation();openModal(null);});
$('cancel').addEventListener('click',closeModal);
$('save').addEventListener('click',function(){
 var az=$('fAzione').value.trim();
 while(PARTS.length&&!lastIsBtn())PARTS.pop();
 var sq=seqText();
 if(!az){toast('Scrivi il nome dell\'azione');return;}
 if(!sq){toast('Componi la sequenza con i tasti');return;}
 var obj={id:EDIT?EDIT.id:null,categoria:$('fCat').value,azione:az,sequenza:sq,personaggio:$('fChar').value,affidabilita:$('fRel').value,note:$('fNote').value.trim()};
 var btn=this,isEdit=!!EDIT;btn.disabled=true;btn.textContent='Salvataggio...';
 var done=function(){btn.disabled=false;btn.textContent='Salva comando';};
 var run=google.script.run.withSuccessHandler(function(){done();closeModal();toast(isEdit?'Comando aggiornato':'Comando salvato');load();})
  .withFailureHandler(function(err){done();toast('Errore: '+err.message);});
 if(isEdit)run.updateCommand(obj);else run.addCommand(obj);
});

/* ---------- Consigli ---------- */
IC2.pad=svgI('<path d="M7.5 8h9a4.5 4.5 0 0 1 4.3 3.2l1 3.6a2.6 2.6 0 0 1-4.5 2.3L15.5 15h-7l-1.8 2.1a2.6 2.6 0 0 1-4.5-2.3l1-3.6A4.5 4.5 0 0 1 7.5 8z"/><path d="M8 10.5v3M6.5 12h3"/><circle cx="15.5" cy="11" r=".6"/><circle cx="17.3" cy="12.8" r=".6"/>');
IC2.bulb=svgI('<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>');
IC2.star=svgI('<path d="M12 3.2l2.7 5.5 6 .9-4.4 4.2 1 6-5.3-2.8-5.3 2.8 1-6-4.4-4.2 6-.9z"/>');
IC2.home=svgI('<path d="M3.5 11 12 4l8.5 7"/><path d="M6 9.5V20h4.5v-5.5h3V20H18V9.5"/>');
IC2.srch=svgI('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20"/>');
function tipsList(mode){
 var q=S.q.toLowerCase().trim();
 return TIPS.filter(function(t){
  if(mode==='tips'&&S.tcat!=='Tutti'&&t.categoria!==S.tcat)return false;
  if(mode==='tips'&&S.tver&&t.affidabilita!=='Da verificare')return false;
  if(mode==='fav'&&!t.preferito)return false;
  if(mode==='srch'&&(!q||(t.testo+' '+t.tasti+' '+t.categoria).toLowerCase().indexOf(q)<0))return false;
  return true;
 });
}
function tipCard(t){
 var id=esc(t.id);
 return '<div class="tcard'+(t.preferito?' fav':'')+'">'+
  '<div class="tt">'+tipTxt(t.testo)+(t.affidabilita==='Da verificare'?' <span class="tq">da verificare</span>':'')+(t.fonte&&/^https:\/\//.test(t.fonte)?' <a class="fonte" href="'+esc(t.fonte)+'" target="_blank" rel="noopener noreferrer">fonte</a>':'')+'</div>'+
  '<div class="tc-bot"><span class="ib sm" title="'+esc(t.categoria)+'">'+catIcon(t.categoria)+'</span><div class="seq tk2">'+(t.tasti?renderSeq(t.tasti):'')+'</div><div class="tc-act">'+
  '<button class="tknow" data-tknow="'+id+'">'+(t.conosciuto?'↺ Riporta':'✓ Lo so')+'</button>'+
  '<button class="tstar'+(t.preferito?' on':'')+'" data-tfav="'+id+'" aria-label="Consiglio preferito">'+(t.preferito?'★':'☆')+'</button></div></div></div>';
}
function tipsHtml(list){
 if(!list.length)return '<div class="empty">Nessun consiglio qui.</div>';
 var act=list.filter(function(t){return !t.conosciuto;}),known=list.filter(function(t){return t.conosciuto;});
 act.sort(function(x,y){return (y.preferito?1:0)-(x.preferito?1:0);});
 var hh=act.map(tipCard).join('');
 if(!act.length)hh='<div class="empty">Li conosci già tutti 👍</div>';
 if(known.length){
  hh+='<div class="tknown'+(KOPEN?' open':'')+'"><button class="tkh" data-kopen="1">✓ Già conosciuti <span class="kn">'+known.length+'</span><span class="tchev">'+(KOPEN?'▴':'▾')+'</span></button>'+(KOPEN?known.map(function(t){
   return '<button class="tmini" data-tknow="'+esc(t.id)+'"><span class="tdot"></span><span class="tmt">'+esc(t.testo)+'</span><span class="tback">↺ Riporta</span></button>';
  }).join(''):'')+'</div>';
 }
 return hh;
}
function loadTips(){google.script.run.withSuccessHandler(function(t){TIPS=t||[];render();}).withFailureHandler(function(){}).getTips();}

/* ---------- Timer di gioco ---------- */
var TM={start:null,every:60,next:null},WL=null,ACX=null,wakeMsg='';
var NOWAKE='Qui non riesco a tenere acceso lo schermo. Su iPhone: Impostazioni > Schermo e luminosità > Blocco automatico > Mai, mentre giochi.';
try{var _s=JSON.parse(localStorage.getItem('gta6c_tm')||'null');if(_s&&typeof _s==='object')TM=_s;}catch(e){}
function lsSet(){try{localStorage.setItem('gta6c_tm',JSON.stringify(TM));}catch(e){}}
function pad(n){return n<10?'0'+n:''+n;}
function fmt(ms){var s=Math.max(0,Math.floor(ms/1000)),h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h+':'+pad(m);}
function fmtH(ms){var m=Math.round(ms/60000),hh=Math.floor(m/60),r=m%60;return (hh?hh+(hh===1?' ora':' ore'):'')+(hh&&r?' e ':'')+(r||!hh?r+' min':'');}
function elapsed(){return TM.start?Date.now()-TM.start:0;}
var CLK_IC='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/></svg>';
function updPanel(){$('tEl').textContent=fmt(elapsed(),true);var d=new Date();$('tNow').textContent='Ora attuale '+d.getHours()+':'+pad(d.getMinutes());var go=$('tGo');go.textContent=TM.start?'■ Termina partita':'▶ Inizia partita';go.className='btn '+(TM.start?'stop':'primary');$('tEvery').value=String(TM.every||0);$('tWake').textContent=TM.start?(wakeMsg||'Sto provando a tenere acceso lo schermo…'):'Avviando la partita provo anche a tenere acceso lo schermo.';}
function updBtn(){var g=$('tgT');if(g)g.textContent=TM.start?fmt(elapsed()):'';var b=$('tabTimer');if(b){b.classList.toggle('run',!!TM.start);var t=b.querySelector('.tt');if(t)t.textContent=TM.start?fmt(elapsed()):'Timer';}if($('tmodal').classList.contains('open'))updPanel();}
async function wake(on){
 if(on){
  if(!('wakeLock' in navigator)){wakeMsg=NOWAKE;updBtn();return;}
  try{WL=await navigator.wakeLock.request('screen');wakeMsg='Schermo sempre acceso: attivo.';WL.addEventListener('release',function(){WL=null;});}catch(e){wakeMsg=NOWAKE;}
 }else{try{if(WL)await WL.release();}catch(e){}WL=null;wakeMsg='';}
 updBtn();
}
function beep(){try{if(!ACX)return;var o=ACX.createOscillator(),g=ACX.createGain();o.type='sine';o.frequency.value=880;o.connect(g);g.connect(ACX.destination);var t=ACX.currentTime;g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.35,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.6);o.start(t);o.stop(t+.65);}catch(e){}}
function alarm(){$('aTxt').textContent='Stai giocando da '+fmtH(elapsed())+'.';$('alarm').classList.add('open');if(navigator.vibrate)navigator.vibrate([350,150,350,150,350]);beep();setTimeout(beep,750);setTimeout(beep,1500);}
function startT(){TM.start=Date.now();TM.next=TM.every>0?TM.start+TM.every*60000:null;lsSet();try{ACX=ACX||new (window.AudioContext||window.webkitAudioContext)();if(ACX.resume)ACX.resume();}catch(e){}wake(true);updBtn();}
function stopT(){TM.start=null;TM.next=null;lsSet();wake(false);updBtn();}
function tick(){if(!TM.start)return;if(TM.next&&Date.now()>=TM.next){while(TM.next<=Date.now())TM.next+=TM.every*60000;lsSet();alarm();}updBtn();}
setInterval(tick,1000);
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'){tick();if(TM.start&&!WL)wake(true);}});
$('tGo').addEventListener('click',function(){if(TM.start)stopT();else startT();updPanel();});
$('tEvery').addEventListener('change',function(){TM.every=+this.value;TM.next=(TM.start&&TM.every>0)?Date.now()+TM.every*60000:null;lsSet();});
$('tClose').addEventListener('click',function(){$('tmodal').classList.remove('open');});
$('tmodal').addEventListener('click',function(e){if(e.target===this)this.classList.remove('open');});
$('aOk').addEventListener('click',function(){$('alarm').classList.remove('open');});
$('aStop').addEventListener('click',function(){$('alarm').classList.remove('open');stopT();});
if(TM.start){wake(true);}updBtn();
buildBg();buildPad();render();load();loadTips();
if(window.ResizeObserver)new ResizeObserver(dockH).observe($('dock'));
