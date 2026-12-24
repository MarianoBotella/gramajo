(function(){
const CLAVE_FAV='gramajo-favoritas';
const favoritas=function(){ try{ const a=JSON.parse(localStorage.getItem(CLAVE_FAV)||'[]'); return Array.isArray(a)?a:[]; }catch(e){ return []; } };
const botonFav=function(n){ const si=favoritas().indexOf(n)>=0; return '<button type="button" class="fav" data-n="'+n+'" aria-pressed="'+si+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C5 15.600 2.500 12 2.500 8.500a5 5 0 0 1 9.500-2.200 5 5 0 0 1 9.500 2.200C21.500 12 19 15.600 12 20.500z"/></svg><span>'+(si?'En favoritas':'Guardar en favoritas')+'</span></button>'; };
function cambiarFav(n){
  const a=favoritas(), i=a.indexOf(n);
  if(i<0) a.push(n); else a.splice(i,1);
  try{ localStorage.setItem(CLAVE_FAV,JSON.stringify(a)); }catch(e){}
}
let traba=null, pidiendo=false;
function pantalla(){
  const quiero=document.body.dataset.vista==='receta'&&!document.hidden;
  if(!quiero){ if(traba){ traba.release().catch(function(){}); traba=null; } return; }
  if(traba||pidiendo||!navigator.wakeLock) return;
  pidiendo=true;
  navigator.wakeLock.request('screen').then(function(w){
    pidiendo=false; traba=w;
    w.addEventListener('release',function(){ if(traba===w) traba=null; });
    pantalla();
  }).catch(function(){ pidiendo=false; });
}

const caja=document.getElementById('f-pag'), pone=function(foco){ const b=caja.querySelector('.fav'); b.outerHTML=botonFav(+b.dataset.n); if(foco) caja.querySelector('.fav').focus({preventScroll:true}); };
caja.addEventListener('click',function(e){ const b=e.target.closest('.fav'); if(b){ cambiarFav(+b.dataset.n); pone(true); } });
document.addEventListener('visibilitychange',pantalla);
pone(false); pantalla();
})();
