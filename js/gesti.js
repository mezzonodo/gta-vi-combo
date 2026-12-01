/* Scorrimento laterale del dito: categoria precedente / successiva (Consigli e Comandi) */
(function(){
var x0=null,y0=0,t0=0;
function cats(){
 if(VIEW==='tips')return {k:'tcat',l:TCATS.filter(function(c){return c==='Tutti'||c===S.tcat||TIPS.some(function(t){return t.categoria===c;});})};
 if(VIEW==='cmds')return {k:'cat',l:CATS};
 return null;
}
function bloccato(el){return document.querySelector('.modal.open,.alarm.open,.guida.open,.gioco.open')||(el.closest&&el.closest('.bar,.sub,#tabs,input,textarea,select,.modal'));}
document.addEventListener('touchstart',function(e){if(e.touches.length!==1||bloccato(e.target)){x0=null;return;}x0=e.touches[0].clientX;y0=e.touches[0].clientY;t0=Date.now();},{passive:true});
document.addEventListener('touchend',function(e){
 if(x0===null)return;var t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;x0=null;
 if(Math.abs(dx)<70||Math.abs(dx)<Math.abs(dy)*1.8||Date.now()-t0>700)return;
 var c=cats();if(!c)return;var i=c.l.indexOf(S[c.k]);if(i<0)i=0;
 var j=dx<0?i+1:i-1;if(j<0||j>=c.l.length)return;
 S[c.k]=c.l[j];OPEN=null;render();window.scrollTo({top:0});
 var L=document.getElementById('list');if(L){L.classList.remove('swL','swR');void L.offsetWidth;L.classList.add(dx<0?'swL':'swR');}
},{passive:true});
})();
