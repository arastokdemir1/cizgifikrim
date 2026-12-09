(function(){
  'use strict';
  var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var b=$('.burger'),nav=$('#nav');
  if(b&&nav){
    b.addEventListener('click',function(){var o=nav.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Menüyü kapat':'Menüyü aç')});
  }
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav&&nav.classList.contains('open')){nav.classList.remove('open');b.setAttribute('aria-expanded','false');b.focus()}});
  var hs=$('.has-sub'),st=$('.sub-t');
  if(hs&&st){st.addEventListener('click',function(){var o=hs.classList.toggle('open');st.setAttribute('aria-expanded',o?'true':'false')});
    document.addEventListener('click',function(e){if(!hs.contains(e.target)){hs.classList.remove('open');st.setAttribute('aria-expanded','false')}});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'){hs.classList.remove('open');st.setAttribute('aria-expanded','false')}})}
  function ortala(el,w){if(el&&w)w.scrollLeft+=el.getBoundingClientRect().left-w.getBoundingClientRect().left-(w.clientWidth-el.offsetWidth)/2}
  var tb=$('.tabs [aria-current=page]');if(tb)ortala(tb,tb.parentNode);
  var th=$('.thread .on');if(th)ortala(th,th.parentNode);
  document.addEventListener('touchstart',function(){},{passive:true});
  // ürün pencereleri
  $$('[data-ac]').forEach(function(btn){btn.addEventListener('click',function(){var d=document.getElementById(btn.getAttribute('data-ac'));if(d&&d.showModal)d.showModal()})});
  $$('dialog.pen').forEach(function(d){
    d.addEventListener('click',function(e){if(e.target===d)d.close()});
    var k=$('[data-kapat]',d);if(k)k.addEventListener('click',function(){d.close()});
  });
  // teklif formu: ürün/grup ön doldurma
  var f=$('#randevu');
  if(f){
    var q=new URLSearchParams(location.search),kod=q.get('grup'),urun=q.get('urun');
    if(kod){$$('option',f).forEach(function(o){if(o.getAttribute('data-kod')===kod)o.selected=true})}
    if(urun){var t=$('textarea',f);if(t&&!t.value)t.value='Ürün: '+urun+'\n'}
  }
  // beliriş
  var rv=$$('.rv');
  rv.forEach(function(el){var i=0,x=el;while((x=x.previousElementSibling)){if(x.classList.contains('rv'))i++}el.style.transitionDelay=Math.min(i,5)*45+'ms'});
  if(/[?&]snap/.test(location.search)){document.documentElement.className+=' snap';rv.forEach(function(el){el.classList.add('in')});rv=[]}
  rv=rv.filter(function(el){if(el.getBoundingClientRect().top<innerHeight*.94){el.classList.add('in');return false}return true});
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px',threshold:.04});
    rv.forEach(function(el){io.observe(el)});
  }else{rv.forEach(function(el){el.classList.add('in')})}
  // menü: kaydırınca buzlu cam
  var top=$('.top');
  var ticking=false,hero=$('.hero-bg'),steps=$('.steps'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function onScroll(){
    ticking=false;var sy=window.scrollY;
    if(top)top.classList.toggle('scrolled',sy>8);
    if(hero&&!reduce&&innerWidth>900&&sy<innerHeight)hero.style.setProperty('--py',Math.min(60,sy*.2).toFixed(1)+'px');
    if(steps){
      var r=steps.getBoundingClientRect(),vh=innerHeight,p=(vh*.62-r.top)/r.height;p=Math.max(0,Math.min(1,p));
      steps.style.setProperty('--p',p.toFixed(3));
      $$('li',steps).forEach(function(li){var lr=li.getBoundingClientRect();li.classList.toggle('done',lr.top+lr.height/2<vh*.62)});
    }
  }
  addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();
  // sayılar görününce sayarak artar
  var snapMode=/[?&]snap/.test(location.search);
  $$('[data-n]').forEach(function(el){
    var n=+el.getAttribute('data-n');if(reduce||snapMode||!('IntersectionObserver' in window))return;
    el.textContent='0';
    var o=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;o.disconnect();
      var t0=performance.now(),d=1100;(function f(t){var k=Math.max(0,Math.min(1,(t-t0)/d)),e=1-Math.pow(1-k,3);el.textContent=Math.round(n*e);if(k<1)requestAnimationFrame(f)})(t0)},{threshold:.6});
    o.observe(el);
  });
  var y=$('#yil');if(y){y.textContent=new Date().getFullYear()}
})();
