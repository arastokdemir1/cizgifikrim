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

  /* "Şu an açık" kartında Ankara saati */
  var fmt;
  try{fmt=new Intl.DateTimeFormat('tr-TR',{timeZone:'Europe/Istanbul',hour:'2-digit',minute:'2-digit',hour12:false})}catch(e){}
  var c=$('#clock');
  function tick(){
    if(!c||!fmt)return;
    c.textContent='Saat '+fmt.format(new Date())+' · Tepebaşı';
  }
  tick();setInterval(tick,30000);

  /* form gönderimi assets/randevu.js ile yapılır (ayrıca eklenecek) */

  var y=$('#yil');if(y){y.textContent=new Date().getFullYear()}

  /* kaydırınca beliren bölümler */
  var rv=$$('.rv');
  if(!('IntersectionObserver' in window)||/[?&]static/.test(location.search)||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){rv.forEach(function(e){e.classList.add('in')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  rv.forEach(function(e){io.observe(e)});
})();
