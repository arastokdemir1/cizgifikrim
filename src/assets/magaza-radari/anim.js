/* Hareket: sakin, kritik sönümlü. Yalnız transform/opacity (SSS yüksekliği hariç). prefers-reduced-motion: yalnız yumuşak geçiş. */
(function(){
  var root=document.documentElement;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var params=new URLSearchParams(location.search);
  if(params.get('anim')==='yok'){ root.classList.add('anim-off'); return; }

  var hdr=document.querySelector('.header');
  function hdrH(){ return hdr?hdr.offsetHeight:0; }

  /* Başlıkları kelimelere böl (ekran okuyucu özgün metni tek parça okur). */
  [].forEach.call(document.querySelectorAll('.sec-head h2,.signup-intro h2,.closing-card h2'),function(h){
    if(h.children.length) return;
    var txt=h.textContent.trim(), words=txt.split(/\s+/);
    var sr=document.createElement('span'); sr.className='sr-only'; sr.textContent=txt;
    var vis=document.createElement('span'); vis.setAttribute('aria-hidden','true');
    words.forEach(function(w,i){
      if(i) vis.appendChild(document.createTextNode(' '));
      var o=document.createElement('span'); o.className='w';
      var n=document.createElement('span'); n.className='wi'; n.style.setProperty('--wi',i); n.textContent=w;
      o.appendChild(n); vis.appendChild(o);
    });
    h.textContent=''; h.appendChild(sr); h.appendChild(vis); h.classList.add('h-split');
    var head=h.parentNode; if(head.classList.contains('sec-head')) head.style.setProperty('--pd',(words.length*40+200)+'ms');
  });

  /* Kaydırınca görünme: başlık önce, içerik ardından kademeli. */
  var groups=[
    ['.sec-head',0],['.features .feature',160],['.steps .step',160],['.plans .plan',140],['.founder',0],
    ['.signup-intro',0],['.form-card',120],['.faq details',160],['.closing-card',0]
  ];
  var PLAN_SIRA=[0,240,110];              /* orta (Önerilen) kart en son */
  var targets=[], plansAt=0;
  groups.forEach(function(g){
    [].forEach.call(document.querySelectorAll(g[0]),function(el,i){
      el.setAttribute('data-reveal','');
      var d=g[0]==='.plans .plan'?g[1]+(PLAN_SIRA[i]||i*90):g[1]+Math.min(i,5)*70;
      el.style.setProperty('--d',d+'ms');
      targets.push(el);
    });
  });
  function show(el){
    if(el.classList.contains('plan')&&!plansAt) plansAt=performance.now();
    if(el.classList.contains('founder')){
      var since=plansAt?performance.now()-plansAt:1e9;
      el.style.setProperty('--d',(since<900?Math.max(0,620-since):0)+'ms');   /* bant kartlardan sonra kayar */
    }
    el.classList.add('in');
  }
  if(!('IntersectionObserver' in window)){ targets.forEach(show); }
  else {
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ show(e.target); io.unobserve(e.target);} });
    },{rootMargin:'0px 0px -8% 0px',threshold:.12});
    targets.forEach(function(el){ io.observe(el); });
  }
  /* Görünme bitince gecikmeyi kaldır, üzerine gelme geçişine geç. */
  document.addEventListener('transitionend',function(e){
    var t=e.target; if(!t.hasAttribute||!t.hasAttribute('data-reveal')||e.propertyName!=='opacity') return;
    t.style.removeProperty('--d'); t.classList.add('done');
  });

  /* Sayfa içi gezinme: yumuşak kaydırma (≈600 ms), başlık altına gizlenmez, varınca başlık bir kez belirir. */
  var scrolling=null;
  function ease(t){ return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2; }
  function stopScroll(){ if(scrolling){ cancelAnimationFrame(scrolling.raf); scrolling=null; } }
  ['wheel','touchstart','keydown'].forEach(function(ev){ window.addEventListener(ev,stopScroll,{passive:true}); });
  function scrollToEl(el,done){
    var y=el===document.body?0:Math.max(0,el.getBoundingClientRect().top+scrollY-hdrH()-16);
    var inner=el!==document.body&&el.querySelector(':scope > .wrap > .sec-head, :scope > .wrap.signup');
    if(inner) y=Math.max(0,inner.getBoundingClientRect().top+scrollY-hdrH()-32);
    stopScroll();
    var y0=scrollY, dy=y-y0;
    if(reduce||Math.abs(dy)<2){ window.scrollTo({top:y,behavior:'instant'}); done&&done(); return; }
    var dur=Math.min(800,Math.max(480,420+Math.abs(dy)*.06)), t0=performance.now();
    scrolling={raf:0};
    (function step(now){
      var k=Math.min(1,(now-t0)/dur);
      window.scrollTo({top:y0+dy*ease(k),behavior:'instant'});
      if(k<1&&scrolling) scrolling.raf=requestAnimationFrame(step); else { scrolling=null; done&&done(); }
    })(t0);
  }
  [].forEach.call(document.querySelectorAll('a[href^="#"]:not([data-kvkk])'),function(a){
    var id=a.getAttribute('href').slice(1);
    var el=id==='ust'?document.body:document.getElementById(id);
    if(!el||el.tagName==='DIALOG') return;
    a.addEventListener('click',function(e){
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.button) return;
      e.preventDefault();
      var fromPlan=a.hasAttribute('data-plan');
      if(history.pushState) history.pushState(null,'',id==='ust'?location.pathname+location.search:'#'+id);
      scrollToEl(el,function(){
        if(el===document.body) return;
        el.classList.remove('arrive'); void el.offsetWidth; el.classList.add('arrive');
        setTimeout(function(){ el.classList.remove('arrive'); },1000);
        if(fromPlan){
          var fc=el.querySelector('.form-card');
          if(fc&&!reduce){ fc.classList.remove('glow'); void fc.offsetWidth; fc.classList.add('glow'); setTimeout(function(){fc.classList.remove('glow');},1500); }
        } else {
          if(!el.hasAttribute('tabindex')) el.setAttribute('tabindex','-1');
          el.focus({preventScroll:true});
        }
      });
    });
  });
  root.style.scrollBehavior='auto';   /* CSS yumuşak kaydırma JS ile çakışmasın */

  /* Yapışkan başlık: hero geçilince küçülür; menüde etkin bölüm çizgisi; maket paralaksı. Tek pasif kaydırma dinleyicisi + rAF. */
  var nav=document.querySelector('.nav'), ind=null, links=[];
  if(nav){
    ind=document.createElement('span'); ind.className='nav-ind'; ind.setAttribute('aria-hidden','true'); nav.appendChild(ind);
    links=[].slice.call(nav.querySelectorAll('a.nav-link'));
  }
  var secs=['neden','nasil','fiyat','kayit','sss'].map(function(id){ return document.getElementById(id); }).filter(Boolean);
  var heroEnd=document.querySelector('.hero .actions');
  var active=null, ticking=false;
  function setActive(id){
    if(id===active) return; active=id;
    var link=null;
    links.forEach(function(l){ var on=l.getAttribute('href')==='#'+id; if(on){ link=l; l.setAttribute('aria-current','location'); } else l.removeAttribute('aria-current'); });
    placeInd(link);
  }
  function placeInd(link){
    if(!ind) return;
    if(!link||!link.offsetWidth){ ind.classList.remove('on'); return; }
    var w=Math.max(8,link.offsetWidth-28);
    ind.style.transform='translateX('+(link.offsetLeft+14)+'px) scaleX('+w+')';
    ind.classList.add('on');
  }
  function frame(){
    ticking=false;
    /* Önce tüm ölçümler, sonra yazmalar: yazmadan sonra okumak her karede ek stil hesabı zorlar. */
    var hh=hdrH(), kompakt=hdr&&heroEnd?heroEnd.getBoundingClientRect().bottom<hh:false;
    var line=innerHeight*.38, cur=null;
    secs.forEach(function(s){ if(s.getBoundingClientRect().top<=line) cur=s.id; });
    if(hdr&&heroEnd) hdr.classList.toggle('is-compact',kompakt);
    setActive(cur);
  }
  function onScroll(){ if(!ticking){ ticking=true; requestAnimationFrame(frame); } }
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',function(){ var a=active; active=null; setActive(a); onScroll(); },{passive:true});
  frame();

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

  /* Düğme ışığı imleci izler. */
  if(window.matchMedia&&matchMedia('(hover:hover)').matches){
    document.addEventListener('pointermove',function(e){
      var b=e.target.closest&&e.target.closest('.btn'); if(!b) return;
      var r=b.getBoundingClientRect();
      b.style.setProperty('--mx',(e.clientX-r.left)+'px'); b.style.setProperty('--my',(e.clientY-r.top)+'px');
    },{passive:true});
  }

  root.classList.add('anim-ready');
})();
/* Panel çerçevesi: dar ekranda iframe kaydırmayı yakalamasın; "Panelde gez" ile etkinleşir. */
(function(){
  var b=document.getElementById('panel-gez'), f=document.getElementById('panel-iframe'); if(!b||!f) return;
  b.addEventListener('click',function(){
    var on=b.getAttribute('aria-pressed')!=='true';
    b.setAttribute('aria-pressed',String(on)); f.classList.toggle('etkin',on); b.textContent=on?'Sayfayı kaydır':'Panelde gez';
  });
})();
