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

  /* SSS: yumuşak yükseklik. */
  [].forEach.call(document.querySelectorAll('.faq details'),function(d){
    var sum=d.querySelector('summary'), body=d.querySelector('p'), anim=null;
    sum.addEventListener('click',function(e){
      if(reduce||!body.animate) return;
      e.preventDefault();
      if(anim) anim.cancel();
      if(!d.open){
        d.open=true;
        var h=body.offsetHeight;
        anim=body.animate([{height:'0px',opacity:0},{height:h+'px',opacity:1}],{duration:360,easing:'cubic-bezier(.2,.8,.2,1)'});
      } else {
        var h2=body.offsetHeight;
        anim=body.animate([{height:h2+'px',opacity:1},{height:'0px',opacity:0}],{duration:280,easing:'cubic-bezier(.2,.8,.2,1)'});
        anim.onfinish=function(){ d.open=false; anim=null; };
      }
    });
  });

  root.classList.add('anim-ready');
})();
