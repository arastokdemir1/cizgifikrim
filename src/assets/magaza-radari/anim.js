/* Hareket: sakin, kritik sönümlü. Yalnız transform/opacity (SSS yüksekliği hariç). prefers-reduced-motion: yalnız yumuşak geçiş. */
(function(){
  var root=document.documentElement;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var params=new URLSearchParams(location.search);
  if(params.get('anim')==='yok'){ root.classList.add('anim-off'); return; }

  /* Kaydırınca görünme: gruplar kendi içinde 70 ms arayla. */
  var groups=[
    ['.sec-head'],['.features .feature'],['.steps .step'],['.plans .plan'],['.founder'],
    ['.signup-intro'],['.form-card'],['.faq details'],['.closing-card']
  ];
  var targets=[];
  groups.forEach(function(g){
    [].forEach.call(document.querySelectorAll(g[0]),function(el,i){
      el.setAttribute('data-reveal','');
      el.style.setProperty('--d',(Math.min(i,5)*70)+'ms');
      targets.push(el);
    });
  });
  if(!('IntersectionObserver' in window)){ targets.forEach(function(el){el.classList.add('in');}); }
  else {
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{rootMargin:'0px 0px -8% 0px',threshold:.12});
    targets.forEach(function(el){ io.observe(el); });
  }
  /* Görünme bitince gecikmeyi kaldır (hover vb. geçişler gecikmesin). */
  document.addEventListener('transitionend',function(e){ if(e.target.hasAttribute&&e.target.hasAttribute('data-reveal')&&e.propertyName==='opacity') e.target.style.removeProperty('--d'); });

  /* SSS: yumuşak yükseklik. Kutunun kendisi canlandırılır (dolgu sıçraması yok); her zaman o anki yükseklikten başlar, yarıda tersine çevrilebilir. */
  [].forEach.call(document.querySelectorAll('.faq details'),function(d){
    var sum=d.querySelector('summary'), body=d.querySelector('p'), anim=null, fade=null, kapaniyor=false;
    function bitir(){ if(anim){anim.cancel();anim=null;} if(fade){fade.cancel();fade=null;} }
    sum.addEventListener('click',function(e){
      if(reduce||!d.animate) return;
      e.preventDefault();
      var simdi=d.offsetHeight;                      /* canlandırma sürerken de ekrandaki gerçek yükseklik */
      var kenar=d.offsetHeight-d.clientHeight;
      bitir();
      d.style.overflow='hidden';
      if(d.open&&!kapaniyor){
        kapaniyor=true; d.classList.add('kapaniyor');
        var hedef=sum.offsetHeight+kenar;
        anim=d.animate({height:[simdi+'px',hedef+'px']},{duration:320,easing:'cubic-bezier(.4,0,.2,1)'});
        fade=body.animate({opacity:[getComputedStyle(body).opacity,0]},{duration:200,easing:'ease-out',fill:'forwards'});
        anim.onfinish=function(){ d.open=false; kapaniyor=false; d.classList.remove('kapaniyor'); bitir(); d.style.overflow=''; };
      } else {
        kapaniyor=false; d.classList.remove('kapaniyor');
        d.open=true;
        var tam=d.offsetHeight;
        anim=d.animate({height:[simdi+'px',tam+'px']},{duration:380,easing:'cubic-bezier(.2,.8,.2,1)'});
        fade=body.animate({opacity:[0,1]},{duration:300,delay:60,easing:'ease-out',fill:'backwards'});
        anim.onfinish=function(){ bitir(); d.style.overflow=''; };
      }
    });
  });

  root.classList.add('anim-ready');
})();
