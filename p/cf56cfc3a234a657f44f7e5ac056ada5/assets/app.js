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

  /* "şu an açık/kapalı" göstergesi (Türkiye saati); saatler: Pzt-Cmt 08-21, Pazar 09-20 */
  var st=$('#durum');
  if(st&&window.Intl&&Intl.DateTimeFormat){
    try{
      var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Istanbul',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()),g={};
      p.forEach(function(x){g[x.type]=x.value});
      var h=(+g.hour%24)+(+g.minute)/60, sun=g.weekday==='Sun', o=sun?9:8, c=sun?20:21;
      st.hidden=false;
      if(h>=o&&h<c){st.className='status on';st.textContent='Şu an açık · '+c+':00\u2019a kadar'}
      else{st.className='status off';st.textContent='Şu an kapalı'}
    }catch(e){}
  }

  /* form gönderimi assets/randevu.js ile yapılır (ayrıca eklenecek) */

  var y=$('#yil');if(y){y.textContent=new Date().getFullYear()}

  /* kaydırınca beliren bölümler */
  var rv=$$('.rv');
  if(!('IntersectionObserver' in window)||/[?&]static/.test(location.search)){rv.forEach(function(e){e.classList.add('in')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  rv.forEach(function(e){io.observe(e)});
})();
