(function(){
  'use strict';
  var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var b=$('.burger'),nav=$('#nav');
  if(b&&nav){
    b.addEventListener('click',function(){var o=nav.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Menüyü kapat':'Menüyü aç')});
    $$('a',nav).forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');b.setAttribute('aria-expanded','false')})});
  }
  var rv=$$('.rv');
  if(/[?&]snap/.test(location.search)){document.documentElement.className+=' snap';rv.forEach(function(el){el.classList.add('in')});rv=[]}
  rv=rv.filter(function(el){if(el.getBoundingClientRect().top<innerHeight*.92){el.classList.add('in');return false}return true});
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.05});
    rv.forEach(function(el){io.observe(el)});
  }else{rv.forEach(function(el){el.classList.add('in')})}
  var y=$('#yil');if(y){y.textContent=new Date().getFullYear()}
})();
