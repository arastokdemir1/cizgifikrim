(function(){
  var d=document, $=function(s,c){return (c||d).querySelector(s)}, $$=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};

  /* mobil menü */
  var top=$('#top'), mb=$('.menu-btn');
  if(mb){
    mb.addEventListener('click',function(){
      var o=top.classList.toggle('menu-open');
      mb.setAttribute('aria-expanded',o);
      mb.setAttribute('aria-label',o?'Menüyü kapat':'Menüyü aç');
    });
    $$('.drawer a').forEach(function(a){a.addEventListener('click',function(){top.classList.remove('menu-open');mb.setAttribute('aria-expanded','false')})});
  }

  /* acil rehber sekmeleri */
  var tabs=$$('[role=tab]');
  function sel(t){
    tabs.forEach(function(x){
      var on=x===t;
      x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;
      $('#'+x.getAttribute('aria-controls')).hidden=!on;
    });
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){sel(t)});
    t.addEventListener('keydown',function(e){
      var n=null;
      if(e.key==='ArrowRight'||e.key==='ArrowDown')n=tabs[(i+1)%tabs.length];
      if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=tabs[(i-1+tabs.length)%tabs.length];
      if(n){e.preventDefault();sel(n);n.focus()}
    });
  });

  /* form gönderimi assets/randevu.js ile yapılır (ayrıca eklenecek) */

  var y=$('#yil');if(y){y.textContent=new Date().getFullYear()}

  /* kaydırınca beliren bölümler */
  var rv=$$('.rv');
  if(!('IntersectionObserver' in window)||/[?&]static/.test(location.search)){rv.forEach(function(e){e.classList.add('in')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  rv.forEach(function(e){io.observe(e)});
})();
