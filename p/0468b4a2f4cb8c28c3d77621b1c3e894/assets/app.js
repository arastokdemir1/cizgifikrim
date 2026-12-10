(function(){
  var d=document, $$=function(s){return [].slice.call(d.querySelectorAll(s))};
  var statik=/[?&]static/.test(location.search);

  var y=d.getElementById('yil'); if(y){y.textContent=new Date().getFullYear()}

  /* mobil menü: Esc ya da dışarı dokununca kapat */
  var mn=d.querySelector('.mnav');
  if(mn){
    d.addEventListener('keydown',function(e){if(e.key==='Escape'){mn.open=false}});
    d.addEventListener('click',function(e){if(mn.open&&!mn.contains(e.target)){mn.open=false}});
  }

  /* form gönderimi assets/randevu.js ile yapılır (ayrıca eklenecek) */

  /* kaydırınca beliren bölümler */
  var rv=$$('.rv');
  if(!('IntersectionObserver' in window)||statik){
    if(statik){$$('img[loading]').forEach(function(i){i.loading='eager'})}
    return;
  }
  d.documentElement.classList.add('hareket');
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{rootMargin:'0px 0px -5% 0px'});
  rv.forEach(function(e){io.observe(e)});
})();
