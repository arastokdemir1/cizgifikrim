/* Etkileşimli örnek görünüm. TÜM VERİ HAYALİDİR: adlar "Örnek/Deneme/Model/Taslak …", alan adları .example,
   telefonlar "0xxx 000 00 xx". Sayılar (Sonuç: N) sabit katsayılarla üretilen örnek tahminlerdir, gerçek veri değildir. */
(function(){
  var root=document.getElementById('radar'); if(!root) return;
  var $=function(id){return document.getElementById(id);};
  var TUMU='Tümü';

  /* ── Hayali veri üretimi (deterministik) ── */
  var seed=20261208;
  function rnd(){ seed=(seed*1664525+1013904223)>>>0; return seed/4294967296; }
  function pick(list){ /* list: [[değer, ağırlık], …] */
    var t=0,i; for(i=0;i<list.length;i++) t+=list[i][1];
    var r=rnd()*t; for(i=0;i<list.length;i++){ r-=list[i][1]; if(r<=0) return list[i][0]; } return list[list.length-1][0];
  }
  var PLATFORMS=[['ikas',22],['Shopify',17],['Ticimax',14],['IdeaSoft',12],['T-Soft',9],['WooCommerce',26]];
  var CITIES=[['İstanbul',38],['Ankara',9],['İzmir',9],['Bursa',5],['Antalya',4],['Konya',3],['Adana',3],['Kayseri',2],['Eskişehir',2],['Gaziantep',3]];
  var AREA={'İstanbul':'0212','Ankara':'0312','İzmir':'0232','Bursa':'0224','Antalya':'0242','Konya':'0332','Adana':'0322','Kayseri':'0352','Eskişehir':'0222','Gaziantep':'0342'};
  var SECTORS={
    'Kozmetik':['Kozmetik','Cilt Bakım','Parfüm','Doğal Bakım','Sabun Evi','Güzellik'],
    'Giyim':['Giyim','Butik','Triko','Denim','Ayakkabı','Moda'],
    'Ev & Yaşam':['Ev Tekstili','Dekor','Mutfak','Mobilya','Aydınlatma','Halı'],
    'Gıda':['Kahve','Zeytinyağı','Kuruyemiş','Bal Evi','Çay Evi','Baharat'],
    'Elektronik':['Elektronik','Aksesuar','Bilgisayar','Kulaklık','Akıllı Ev','Kamera'],
    'Anne & Bebek':['Bebe','Oyuncak','Anne Bebek','Bebek Giyim','Bebek Bakım','Puset'],
    'Spor':['Spor','Outdoor','Bisiklet','Fitness','Kamp','Koşu']
  };
  var PREFIX=['Örnek','Deneme','Model','Taslak'];
  var MAILP=['info','iletisim','destek','merhaba','siparis'];
  function slug(t){
    var m={'ç':'c','ğ':'g','ı':'i','i̇':'i','ö':'o','ş':'s','ü':'u','â':'a'};
    return t.toLocaleLowerCase('tr').replace(/[çğıöşüâ]/g,function(c){return m[c]||c;}).replace(/&/g,'').replace(/[^a-z0-9]+/g,'');
  }
  function daysFor(){ return pick([[Math.floor(rnd()*7),15],[8+Math.floor(rnd()*23),20],[31+Math.floor(rnd()*60),25],[91+Math.floor(rnd()*800),40]]); }
  var DATA=[], used={};
  function add(name,platform,sector,city,days,mailp){
    if(used[name]) return; used[name]=1;
    var d=slug(name)+'.example', n=DATA.length+1;
    DATA.push({ad:name,site:d,altyapi:platform,sektor:sector,sehir:city,gun:days,
      eposta:(mailp||MAILP[n%MAILP.length])+'@'+d,
      tel:AREA[city]+' 000 00 '+(n<10?'0'+n:String(n%100).padStart(2,'0')),
      unvan:name+' Ltd. Şti.', instagram:'@'+slug(name)});
  }
  /* Varsayılan görünümün (ikas · Kozmetik · İzmir) satırları: sayfadaki statik satırlarla aynı. */
  [['Örnek Kozmetik',3,'info'],['Deneme Güzellik',12,'merhaba'],['Örnek Cilt Bakım',5,'destek'],['Taslak Parfüm',40,'info'],['Model Sabun Evi',75,'siparis'],['Örnek Doğal Bakım',160,'iletisim']]
    .forEach(function(r){ add(r[0],'ikas','Kozmetik','İzmir',r[1],r[2]); });
  Object.keys(SECTORS).forEach(function(sec){
    var nouns=SECTORS[sec], k=0, tries=0;
    while(k<10 && tries<40){
      var name=PREFIX[(tries*3)%4]+' '+nouns[(tries*5+1)%6]; tries++;
      if(used[name]) continue;
      add(name,pick(PLATFORMS),sec,pick(CITIES),daysFor()); k++;
    }
  });

  /* ── Örnek sayı tahmini: sabit paylar × deterministik oynama. Varsayılan kombinasyon 487 verecek şekilde ölçeklenir. ── */
  var SHARE={ /* Tümü seçiliyken toplam ≈35.000 (örnek); varsayılan görünüm 487. */
    altyapi:{'Shopify':.16,'ikas':.30,'Ticimax':.14,'IdeaSoft':.11,'T-Soft':.08,'WooCommerce':.21},
    sektor:{'Kozmetik':.22,'Giyim':.24,'Ev & Yaşam':.14,'Gıda':.09,'Elektronik':.10,'Anne & Bebek':.06,'Spor':.07},
    sehir:{'İstanbul':.34,'Ankara':.09,'İzmir':.205,'Bursa':.05,'Antalya':.05,'Konya':.03,'Adana':.03,'Kayseri':.02,'Eskişehir':.02,'Gaziantep':.03},
    tarih:{'Son 7 gün':.012,'Son 30 gün':.045,'Son 90 gün':.12}
  };
  function hash(str){ var h=2166136261; for(var i=0;i<str.length;i++){ h^=str.charCodeAt(i); h=Math.imul(h,16777619);} return (h>>>0)/4294967296; }
  function rawEstimate(f){
    var v=1; ['altyapi','sektor','sehir','tarih'].forEach(function(k){ if(f[k]!==TUMU) v*=SHARE[k][f[k]]||.05; });
    return v*(1+(hash(f.altyapi+'|'+f.sektor+'|'+f.sehir+'|'+f.tarih)-.5)*.12);
  }
  var U=487/rawEstimate({altyapi:'ikas',sektor:'Kozmetik',sehir:'İzmir',tarih:TUMU});
  var MAXDAYS={'Son 7 gün':7,'Son 30 gün':30,'Son 90 gün':90};

  /* ── Durum ── */
  var sel={altyapi:$('f-altyapi'),sektor:$('f-sektor'),sehir:$('f-sehir'),tarih:$('f-tarih')};
  var search=$('ara'), sortSel=$('sirala'), tbody=$('satirlar');
  var state={sort:'yeni'};
  function filters(){ return {altyapi:sel.altyapi.value,sektor:sel.sektor.value,sehir:sel.sehir.value,tarih:sel.tarih.value}; }
  function norm(t){ return t.toLocaleLowerCase('tr'); }
  function match(f,q){
    return DATA.filter(function(r){
      return (f.altyapi===TUMU||r.altyapi===f.altyapi)&&(f.sektor===TUMU||r.sektor===f.sektor)&&(f.sehir===TUMU||r.sehir===f.sehir)
        &&(f.tarih===TUMU||r.gun<=MAXDAYS[f.tarih])&&(!q||norm(r.ad).indexOf(q)>-1||norm(r.site).indexOf(q)>-1);
    });
  }
  function sortRows(rows){
    var s=state.sort, c=function(a,b){return a.localeCompare(b,'tr');};
    return rows.slice().sort(function(a,b){
      if(s==='ad-asc') return c(a.ad,b.ad); if(s==='ad-desc') return c(b.ad,a.ad);
      if(s==='sehir-asc') return c(a.sehir,b.sehir)||c(a.ad,b.ad); if(s==='sehir-desc') return c(b.sehir,a.sehir)||c(a.ad,b.ad);
      return a.gun-b.gun;
    });
  }
  var fmt=new Intl.NumberFormat('tr-TR');
  function esc(t){ return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
  var CHECK='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7"/></svg>';
  var current=[];

  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches, shownN=null, countRaf=0;
  function countTo(n){
    var el=$('sonuc-n'), from=shownN==null?n:shownN; shownN=n; cancelAnimationFrame(countRaf);
    if(reduce||from===n||!window.requestAnimationFrame){ el.textContent=fmt.format(n); return; }
    var t0=performance.now(), dur=520;
    (function step(t){ var k=Math.min(1,(t-t0)/dur), e=1-Math.pow(1-k,3); el.textContent=fmt.format(Math.round(from+(n-from)*e)); if(k<1) countRaf=requestAnimationFrame(step); })(t0);
  }
  var firstRender=true;
  function render(){
    var f=filters(), q=norm(search.value.trim());
    var base=match(f,''), rows=q?match(f,q):base;
    current=sortRows(rows);
    var est=0;
    if(rows.length){
      est=Math.round(U*rawEstimate(f));
      if(q) est=Math.round(est*rows.length/Math.max(base.length,1));
      est=Math.max(est,rows.length);
    }
    countTo(est);
    $('sonuc-sr').textContent=firstRender?'':'Sonuç: '+fmt.format(est)+' mağaza (örnek sayı)';
    var parts=['altyapi','sektor','sehir','tarih'].filter(function(k){return f[k]!==TUMU;}).map(function(k){return f[k];});
    if(q) parts.push('“'+search.value.trim()+'”');
    $('sonuc-ozet').textContent=(parts.length?parts.join(' · '):'Tüm mağazalar')+' · örnek sayı';
    Object.keys(sel).forEach(function(k){ sel[k].parentNode.classList.toggle('is-set',sel[k].value!==TUMU); });
    $('f-reset').hidden=!(parts.length);
    var dl=$('indir'); if(rows.length) dl.removeAttribute('aria-disabled'); else dl.setAttribute('aria-disabled','true');

    var shown=current.slice(0,6), html='';
    shown.forEach(function(r,i){
      var cls=(i>=4?'m-hide':'')+(firstRender?'':' row-in');
      html+='<tr class="'+cls.trim()+'" style="--r:'+i+'"><td class="store"><span class="store-name"><b>'+esc(r.ad)+'</b>'+(r.gun<=7?'<span class="new'+(firstRender?'':' pulse')+'">Yeni</span>':'')+'</span><span>'+esc(r.site)+' · '+esc(r.sektor)+'</span></td>'
        +'<td class="col-plat"><span class="chip">'+esc(r.altyapi)+'</span></td><td class="col-city">'+esc(r.sehir)+'</td>'
        +'<td class="col-mail"><div class="mail"><span>'+esc(r.eposta)+'</span><span class="ok">'+CHECK+'doğrulandı</span></div></td>'
        +'<td class="col-phone mono">'+esc(r.tel)+'</td></tr>';
    });
    if(!shown.length){
      html='<tr class="empty"><td colspan="5"><b>Bu seçime uyan örnek mağaza yok.</b><p>Filtreleri genişletin ya da aramayı temizleyin.</p><button type="button" class="btn btn-secondary btn-sm" data-act="temizle">Filtreleri temizle</button></td></tr>';
    }
    tbody.innerHTML=html;
    $('gosterilen').textContent=shown.length?('İlk '+shown.length+' satır gösteriliyor'+(window.matchMedia('(max-width:640px)').matches&&shown.length>4?' (telefonda 4)':'')):'Gösterilecek satır yok';
    document.querySelectorAll('th[data-sort]').forEach(function(th){
      var k=th.getAttribute('data-sort'), v='none';
      if(state.sort===k+'-asc') v='ascending'; else if(state.sort===k+'-desc') v='descending';
      th.setAttribute('aria-sort',v);
    });
    sortSel.value=state.sort;
    firstRender=false;
  }
  var timer;
  function update(delay){
    clearTimeout(timer);
    tbody.classList.add('is-updating');
    timer=setTimeout(function(){ render(); tbody.classList.remove('is-updating'); }, delay==null?140:delay);
  }
  function resetAll(){
    Object.keys(sel).forEach(function(k){ sel[k].value=TUMU; }); search.value=''; update();
  }
  Object.keys(sel).forEach(function(k){ sel[k].addEventListener('change',function(){update();}); });
  search.addEventListener('input',function(){update(160);});
  sortSel.addEventListener('change',function(){ state.sort=sortSel.value; update(); });
  document.querySelectorAll('th[data-sort] .th-sort').forEach(function(btn){
    btn.addEventListener('click',function(){
      var k=btn.parentNode.getAttribute('data-sort');
      state.sort=state.sort===k+'-asc'?k+'-desc':k+'-asc'; update();
    });
  });
  $('f-reset').addEventListener('click',function(){ resetAll(); sel.altyapi.focus(); });
  tbody.addEventListener('click',function(e){ var b=e.target.closest('[data-act="temizle"]'); if(b){ resetAll(); sel.altyapi.focus(); } });

  /* ── Örnek CSV indirme ── */
  var toastTimer;
  function toast(msg){
    var t=$('toast'); $('toast-metin').textContent=msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer=setTimeout(function(){ t.classList.remove('show'); },4200);
  }
  function csvCell(v){ v=String(v); return /[";\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v; }
  $('indir').addEventListener('click',function(){
    if(!current.length){ toast('İndirilecek örnek satır yok. Filtreleri genişletin.'); return; }
    var today=new Date();
    var head=['Mağaza','Site','Altyapı','Sektör','Şehir','E-posta','E-posta durumu','Telefon','Ünvan','Instagram','Açılış tarihi','Not'];
    var lines=[head.join(';')];
    current.forEach(function(r){
      var d=new Date(today.getTime()-r.gun*864e5);
      lines.push([r.ad,r.site,r.altyapi,r.sektor,r.sehir,r.eposta,'doğrulandı (örnek)',r.tel,r.unvan,r.instagram,d.toISOString().slice(0,10),'ÖRNEK VERİ: hayali mağaza'].map(csvCell).join(';'));
    });
    var f=filters(), name='ornek-magaza-radari-'+['altyapi','sektor','sehir','tarih'].map(function(k){return f[k]===TUMU?'tumu':f[k].split(/\s+/).map(slug).filter(Boolean).join('-');}).filter(function(x,i){return !(i===3&&x==='tumu');}).join('-')+'.csv';
    var blob=new Blob(['﻿'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'});
    var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){ URL.revokeObjectURL(a.href); },2000);
    toast('Örnek dosya indirildi. Gerçek liste açılışta.');
  });

  render();
  window.__radar={data:DATA,render:render}; /* yalnız önizleme denetimi için */
})();
