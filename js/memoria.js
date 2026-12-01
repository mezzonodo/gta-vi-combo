/* Dati di base da dati/dati.json + salvataggi di ogni utente sul suo telefono.
   Sostituisce google.script.run della versione personale. */
(function(){
var K='gvc_utente_v1', BASE=null;
var pronto=fetch('dati/dati.json',{cache:'no-cache'}).then(function(r){return r.json();}).then(function(d){BASE=d;});
function rd(){try{return JSON.parse(localStorage.getItem(K))||{};}catch(e){return {};}}
function wr(u){localStorage.setItem(K,JSON.stringify(u));}
function U(){var u=rd();['favC','favT','known','rel','edit','del'].forEach(function(k){u[k]=u[k]||{};});u.mine=u.mine||[];return u;}
function withUser(c,u){var o=Object.assign({},c,u.edit[c.id]||{});if(u.rel[c.id])o.affidabilita=u.rel[c.id];o.preferito=!!u.favC[c.id];return o;}
var API={
 getCommands:function(){var u=U();return BASE.comandi.filter(function(c){return !u.del[c.id];}).map(function(c){return withUser(c,u);}).concat(u.mine.map(function(c){return withUser(c,u);}));},
 getTips:function(){var u=U();return BASE.consigli.map(function(t){return Object.assign({},t,{preferito:!!u.favT[t.id],conosciuto:!!u.known[t.id]});});},
 setFavorite:function(id,v){var u=U();u.favC[id]=!!v;wr(u);return true;},
 setTipFavorite:function(id,v){var u=U();u.favT[id]=!!v;wr(u);return true;},
 setTipKnown:function(id,v){var u=U();u.known[id]=!!v;wr(u);return true;},
 setReliability:function(id,v){var u=U();u.rel[id]=v;wr(u);return true;},
 addCommand:function(c){var u=U();c.id='u'+Date.now();u.mine.push(c);wr(u);return c.id;},
 updateCommand:function(c){var u=U();var m=u.mine.filter(function(x){return String(x.id)===String(c.id);})[0];if(m)Object.assign(m,c);else u.edit[c.id]=c;wr(u);return true;},
 deleteCommand:function(id){var u=U();var n=u.mine.length;u.mine=u.mine.filter(function(x){return String(x.id)!==String(id);});if(u.mine.length===n)u.del[id]=true;wr(u);return true;}
};
function runner(ok,ko){var r={withSuccessHandler:function(f){return runner(f,ko);},withFailureHandler:function(f){return runner(ok,f);}};
 Object.keys(API).forEach(function(k){r[k]=function(){var a=arguments;pronto.then(function(){return API[k].apply(null,a);}).then(function(x){ok&&ok(x);},function(e){ko&&ko(e);});};});return r;}
window.google={script:{run:runner(null,null)}};
})();
