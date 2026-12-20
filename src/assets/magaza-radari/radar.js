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
  var DETAY_VARSAYILAN={"Örnek Kozmetik": {"etiket": "Yeni", "dayanak": "alan adı kaydı 3 gün önce", "reklam": [["Meta piksel", "sayfada"], ["Google Ads etiketi", "yonetici"], ["TikTok", "yok"]], "arac": [["Canlı destek", "var"], ["E-posta pazarlama", "var"], ["Ödeme", "iyzico"]], "pazar": ["Trendyol", "Hepsiburada"], "sosyal": ["Instagram", "TikTok"], "urun": null}, "Deneme Güzellik": {"etiket": "Yeni", "dayanak": "alan adı kaydı 12 gün önce", "reklam": [["Meta piksel", "yonetici"], ["Google Ads etiketi", "yok"], ["TikTok", "yok"]], "arac": [["Canlı destek", "yok"], ["E-posta pazarlama", "var"], ["Ödeme", "PayTR"]], "pazar": [], "sosyal": ["Instagram", "Facebook", "YouTube"], "urun": null}, "Örnek Cilt Bakım": {"etiket": "Olası yeni", "dayanak": "mağazadaki en eski kayıt 5 gün önce; alan adı kaydı bilinmiyor", "reklam": [["Meta piksel", "sayfada"], ["Google Ads etiketi", "sayfada"], ["TikTok", "yok"]], "arac": [["Canlı destek", "var"], ["E-posta pazarlama", "yok"], ["Ödeme", "iyzico"]], "pazar": ["Trendyol"], "sosyal": ["Instagram"], "urun": null}, "Taslak Parfüm": {"etiket": "Olası yeni", "dayanak": "mağazadaki en eski kayıt 40 gün önce; alan adı kaydı bilinmiyor", "reklam": [["Meta piksel", "yok"], ["Google Ads etiketi", "yonetici"], ["TikTok", "yok"]], "arac": [["Canlı destek", "yok"], ["E-posta pazarlama", "var"], ["Ödeme", "iyzico"]], "pazar": ["N11"], "sosyal": ["Instagram", "Facebook"], "urun": null}, "Model Sabun Evi": {"etiket": "İlk görülme", "dayanak": "radarda 75 gün önce ilk görüldü; yeni olduğu kanıtlanmadı", "reklam": [["Meta piksel", "sayfada"], ["Google Ads etiketi", "yok"], ["TikTok", "yok"]], "arac": [["Canlı destek", "yok"], ["E-posta pazarlama", "yok"], ["Ödeme", "PayTR"]], "pazar": [], "sosyal": ["Instagram", "X"], "urun": null}, "Örnek Doğal Bakım": {"etiket": "İlk görülme", "dayanak": "radarda 160 gün önce ilk görüldü; yeni olduğu kanıtlanmadı", "reklam": [["Meta piksel", "yok"], ["Google Ads etiketi", "yok"], ["TikTok", "yok"]], "arac": [["Canlı destek", "var"], ["E-posta pazarlama", "var"], ["Ödeme", "iyzico"]], "pazar": ["Hepsiburada", "Amazon TR"], "sosyal": ["Instagram", "Facebook", "YouTube"], "urun": null}};
  var REKLAM_ETIKET={sayfada:'sayfada var',yonetici:'etiket yöneticisinde tanımlı',yok:'ana sayfa kodunda görünmüyor'};
  var PAZAR_ADLARI=['Trendyol','Hepsiburada','N11','Amazon TR'], SOSYAL_ADLARI=['Instagram','Facebook','TikTok','YouTube','X'];
  var ODEME=['iyzico','PayTR','Param'];
  function hh(str,k){ return hash(str+'|'+k); }
  function subset(list,str,k,p){ return list.filter(function(x,i){ return hh(str,k+i)<p; }); }
  function once(days){ return days===0?'bugün':days+' gün önce'; }
  function uretDetay(name,platform,days){
    var o={etiket:'İlk görülme'}, shop=platform==='Shopify';
    if(days<=60) o.etiket=(shop||hh(name,'e')<.5)?'Yeni':'Olası yeni'; /* Shopify: mağaza içi tarih yok, yalnız alan adı kaydı */
    o.dayanak=o.etiket==='Yeni'?'alan adı kaydı '+once(days):o.etiket==='Olası yeni'?'mağazadaki en eski kayıt '+once(days)+'; alan adı kaydı bilinmiyor':'radarda '+once(days)+' ilk görüldü; yeni olduğu kanıtlanmadı';
    if(platform==='Shopify'){ o.sinirli=true; return o; } /* vitrine istek atılmaz: ek alanlar boş */
    var durum=['sayfada','yonetici','yok','yok'];
    o.reklam=[['Meta piksel',durum[Math.floor(hh(name,'m')*4)]],['Google Ads etiketi',durum[Math.floor(hh(name,'g')*4)]],['TikTok',durum[Math.floor(hh(name,'t')*4)]]];
    o.arac=[['Canlı destek',hh(name,'c')<.45?'var':'yok'],['E-posta pazarlama',hh(name,'p')<.5?'var':'yok'],['Ödeme',ODEME[Math.floor(hh(name,'o')*3)]]];
    o.pazar=subset(PAZAR_ADLARI,name,'z',.28); o.sosyal=subset(SOSYAL_ADLARI,name,'s',.55);
    o.urun=platform==='WooCommerce'?20+Math.floor(hh(name,'u')*480):null; /* yalnız mağaza API'sinden sayı alınabilen altyapıda */
    return o;
  }
  var DATA=[], used={};
  function add(name,platform,sector,city,days,mailp){
    if(used[name]) return; used[name]=1;
    var d=slug(name)+'.example', n=DATA.length+1;
    DATA.push({ad:name,site:d,altyapi:platform,sektor:sector,sehir:city,gun:days,
      eposta:(mailp||MAILP[n%MAILP.length])+'@'+d,
      tel:AREA[city]+' 000 00 '+(n<10?'0'+n:String(n%100).padStart(2,'0')),
      unvan:name+' Ltd. Şti.', instagram:'@'+slug(name), detay:DETAY_VARSAYILAN[name]||uretDetay(name,platform,days)});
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
  var search=$('ara'), sortSel=$('sirala')||{value:'',addEventListener:function(){}}, tbody=$('satirlar'), kartlar=$('kartlar');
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
  function gunSayi(d){ var m=/(\d+) gün önce/.exec(d.dayanak); return m?m[1]+' gün':'bugün'; }
  function c(t,k){ return '<span class="c'+(k?' '+k:'')+'">'+esc(t)+'</span>'; }
  var DURUM_ADI={sayfada:'ana sayfa kodunda bulundu',yonetici:'etiket yöneticisinde olabilir',yok:'ana sayfa kodunda görünmüyor'};
  function cap(t){ return t.charAt(0).toLocaleUpperCase('tr')+t.slice(1); }
  function nk(k,txt,alt){ return '<li class="rv"><i class="nk '+k+'" aria-hidden="true"></i><span class="t">'+esc(txt)+'</span>'+(alt?'<small>'+esc(alt)+'</small>':'')+'</li>'; }
  var CHEVRON='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg>';
  function blok(no,baslik,ne,icerik,karar){ return '<section class="bl"><span class="no">'+no+'</span><h4>'+baslik+'</h4><p class="ne">'+ne+'</p>'+icerik+(karar?'<p class="karar">'+karar+'</p>':'')+'</section>'; }
  function ulas(r){ var d=r.detay, ep=r.eposta||'İletişim sayfası', tl=r.tel||'İletişim sayfası'; return '<dl class="il"><div><dt>E-posta</dt><dd>'+esc(ep).replace('@','<wbr>@')+'</dd></div><div><dt>Telefon</dt><dd>'+esc(tl)+'</dd></div>'+((d.sosyal||[]).indexOf('Instagram')>-1?'<div><dt>Instagram</dt><dd>'+esc(r.instagram)+'</dd></div>':'')+'</dl>'; }
  function bloklar(r,kisa){
    var d=r.detay, yok='<p class="bos">— Bu altyapıda gösterilmiyor.</p>';
    var nedenL=[cap(d.dayanak)+'.']; if(d.etiket!=='İlk görülme') nedenL.push('Radarda ilk görülme: '+once(r.gun)+'.');
    var dy={'Yeni':'Dayanaklar mağazanın yeni olduğunu gösteriyor.','Olası yeni':'Bazı dayanaklar eksik; yeni olma ihtimali var.','İlk görülme':'Yeni açıldığını söyleyemeyiz.'}[d.etiket];
    var b1=blok(1,'Neden yeni görünüyor','Dayanak olarak topladığımız tarihler.','<ul class="ck">'+nedenL.map(function(x){return '<li>'+CHECK+'<span>'+esc(x)+'</span></li>';}).join('')+'</ul>',dy);
    var b2,b3,b4;
    if(d.sinirli){ b2=blok(2,'Reklam veriyor mu','Reklam verdiğini bilmeyiz; yalnız izini görürüz.',yok,''); b3=blok(3,'Hangi araçlar görünüyor','Ana sayfa kodunda görünenler.',yok,''); b4=blok(4,'Nereden ulaşılır','İlk mesajı doğru kanala gönderin.',ulas(r),''); }
    else{
      var n=0; var rl=d.reklam.map(function(x){ if(x[1]!=='yok') n++; return nk(x[1]==='sayfada'?'var':x[1]==='yonetici'?'etiket':'yok',x[0],x[1]==='sayfada'?'':DURUM_ADI[x[1]]); }).join('');
      b2=blok(2,'Reklam veriyor mu','Reklam verdiğini bilmeyiz; yalnız izini görürüz.','<ul class="rl">'+rl+'</ul>',n?n+' reklam izi ana sayfa kodunda bulundu':'Reklam izi ana sayfa kodunda görünmüyor');
      var m=0, al=d.arac.map(function(x){ if(x[1]==='yok'){ m++; return nk('yok',x[0],'kodda görünmüyor'); } return nk('var',x[1]==='var'?x[0]:x[0]+': '+x[1],''); }).join('');
      var ek='<p class="ek"><b>Pazaryeri bağlantısı:</b> '+(d.pazar.length?esc(d.pazar.join(', ')):'görünmüyor')+'</p><p class="ek"><b>Sosyal hesap bağlantısı:</b> '+(d.sosyal.length?esc(d.sosyal.join(', ')):'görünmüyor')+'</p>'+(d.urun!=null?'<p class="ek"><b>Ürün sayısı:</b> '+d.urun+'</p>':'');
      b3=blok(3,'Hangi araçlar görünüyor','Ana sayfa kodunda görünenler; görünmeyen kurulu değil demek değildir.','<ul class="rl">'+al+'</ul>'+ek,m?m+' araç ana sayfa kodunda görünmüyor':'Listelenen araçların hepsi bulundu');
      b4=blok(4,'Nereden ulaşılır','İlk mesajı doğru kanala gönderin.',ulas(r),'');
    }
    return '<div class="bl4'+(kisa?' bl-drawer':'')+'">'+b1+b2+b3+(kisa?'':b4)+'</div>';
  }
  function ozet(d){ return d.sinirli?'—':d.reklam.filter(function(x){return x[1]!=='yok';}).map(function(x){return x[0]+': '+REKLAM_ETIKET[x[1]];}).join(' | ')||'bulunamadı'; }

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

    var shown=current.slice(0,6), html='', kh='';
    shown.forEach(function(r,i){
      var d=r.detay, harf=esc(r.ad.charAt(0).toLocaleUpperCase('tr'));
      var rozet='<span class="new'+(d.etiket==='Olası yeni'?' olasi':d.etiket==='İlk görülme'?' ilk':'')+'">'+esc(d.etiket)+'</span>';
      kh+='<button type="button" class="v-card pn-card'+(firstRender?'':' row-in')+'" data-i="'+i+'" style="--r:'+i+'" aria-haspopup="dialog" aria-label="'+esc(r.ad)+', ayrıntıyı aç"><span class="v-ct"><span class="v-mono" aria-hidden="true">'+harf+'</span><span class="v-chip">'+esc(r.altyapi)+'</span></span>'
        +'<b>'+esc(r.site)+'</b><small>'+esc(r.sektor)+' · '+esc(r.sehir)+'</small><span class="v-cf"><small>'+esc(once(r.gun))+'</small>'+rozet+'</span></button>';
      html+='<tr class="r-main'+(firstRender?'':' row-in')+'" data-i="'+i+'" style="--r:'+i+'"><td class="store"><span class="store-name"><button type="button" class="rowbtn" data-i="'+i+'" aria-haspopup="dialog"><b>'+esc(r.ad)+'</b></button>'+rozet+'</span><span class="s-d">'+esc(r.site)+' · '+esc(r.sektor)+'</span></td>'
        +'<td class="col-plat"><span class="chip">'+esc(r.altyapi)+'</span></td><td class="col-city">'+esc(r.sehir)+'</td>'
        +'<td class="col-mail"><div class="mail"><span>'+esc(r.eposta||'İletişim sayfası')+'</span></div></td>'
        +'<td class="col-phone mono">'+esc(r.tel||'İletişim sayfası')+'</td></tr>';
    });
    if(!shown.length){
      kh='<div class="pn-empty"><b>Bu seçime uyan örnek mağaza yok.</b><p>Filtreleri genişletin ya da aramayı temizleyin.</p><button type="button" class="btn btn-secondary btn-sm" data-act="temizle">Filtreleri temizle</button></div>';
      html='<tr class="empty"><td colspan="5"><b>Bu seçime uyan örnek mağaza yok.</b><p>Filtreleri genişletin ya da aramayı temizleyin.</p><button type="button" class="btn btn-secondary btn-sm" data-act="temizle">Filtreleri temizle</button></td></tr>';
    }
    kartlar.innerHTML=kh;
    tbody.innerHTML=html;
    $('gosterilen').textContent=shown.length?('İlk '+shown.length+' mağaza gösteriliyor'):'Gösterilecek mağaza yok';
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
    tbody.classList.add('is-updating'); kartlar.classList.add('is-updating');
    timer=setTimeout(function(){ render(); tbody.classList.remove('is-updating'); kartlar.classList.remove('is-updating'); }, delay==null?140:delay);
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
  /* ── Görünüm (Kart / Tablo) ── */
  var gKart=$('gor-kart'), gTablo=$('gor-tablo'), tabloKap=document.querySelector('.pn-tablo');
  function gorunum(tablo){
    kartlar.hidden=tablo; tabloKap.hidden=!tablo;
    gKart.setAttribute('aria-pressed',tablo?'false':'true'); gTablo.setAttribute('aria-pressed',tablo?'true':'false');
  }
  gKart.addEventListener('click',function(){ gorunum(false); }); gTablo.addEventListener('click',function(){ gorunum(true); });

  /* ── Ayrıntı çekmecesi (sağdan; açılış yaylı, kapanış 200 ms; azaltılmış harekette yalnız solma) ── */
  var cek=$('cekmece'), scrim=document.querySelector('.pn-scrim'), cekTutucu=null, cekZaman=0;
  document.body.appendChild(scrim); document.body.appendChild(cek); /* sabit konum: dönüştürülmüş üst öğelerden bağımsız */
  var COPY='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 5.5v-2A1.5 1.5 0 0 0 9 2H4a1.5 1.5 0 0 0-1.5 1.5v5A1.5 1.5 0 0 0 4 10.5h1.5"/></svg>';
  var CLOSE='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg>';
  function krow(et,val){ return '<div class="v-cr"><div><small>'+et+'</small><span class="mono">'+esc(val)+'</span></div><button type="button" class="v-cp" data-kopya="'+esc(val)+'" aria-label="'+et+' kopyala">'+COPY+'</button></div>'; }
  function cekDoldur(r){
    var d=r.detay, harf=esc(r.ad.charAt(0).toLocaleUpperCase('tr'));
    var ilk=new Date(Date.now()-r.gun*864e5).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'});
    var ic=krow('E-posta',r.eposta||'İletişim sayfası')+krow('Telefon',r.tel||'İletişim sayfası');
    if(d.sosyal&&d.sosyal.indexOf('Instagram')>-1) ic+=krow('Instagram',r.instagram);
    cek.innerHTML='<div class="v-dh"><span class="v-mono" aria-hidden="true">'+harf+'</span><div><h3 id="cek-baslik">'+esc(r.site)+'</h3><span class="v-chip">'+esc(r.altyapi)+'</span></div><button type="button" class="v-x" data-kapat aria-label="Ayrıntıyı kapat">'+CLOSE+'</button></div>'
      +'<div class="pn-cg"><span class="v-lbl2">GENEL BİLGİLER</span><dl class="pn-dl"><div><dt>Mağaza</dt><dd>'+esc(r.ad)+'</dd></div><div><dt>Sektör</dt><dd>'+esc(r.sektor)+'</dd></div><div><dt>Şehir</dt><dd>'+esc(r.sehir)+'</dd></div><div><dt>İlk görülme</dt><dd>'+esc(ilk)+'</dd></div></dl>'
      +'<span class="v-lbl2">İLETİŞİM</span>'+ic+'<span class="v-lbl2">DAYANAK</span>'+bloklar(r,true)
      +'<p class="detay-not">Ana sayfa kodunda görünmüyor, kullanılmadığı anlamına gelmez; mağazanın etiket yöneticisinde (GTM) kurulu olabilir. Bu görünümdeki veriler örnektir.</p></div>';
  }
  function cekAc(i,tut){
    var r=current[i]; if(!r) return; clearTimeout(cekZaman); cekTutucu=tut||null; cekDoldur(r);
    cek.hidden=false; scrim.hidden=false; void cek.offsetWidth;
    cek.classList.add('is-open'); scrim.classList.add('is-open'); root.classList.add('cek-acik');
    var k=cek.querySelector('[data-kapat]'); if(k) k.focus({preventScroll:true});
  }
  function cekKapat(){
    if(cek.hidden||!cek.classList.contains('is-open')) return;
    cek.classList.remove('is-open'); scrim.classList.remove('is-open'); root.classList.remove('cek-acik');
    clearTimeout(cekZaman); cekZaman=setTimeout(function(){ cek.hidden=true; scrim.hidden=true; },reduce?160:260);
    if(cekTutucu&&document.body.contains(cekTutucu)) cekTutucu.focus({preventScroll:true});
  }
  var kopyaT;
  function kopyala(txt,btn){
    var ok=function(){ btn.classList.add('ok'); clearTimeout(kopyaT); kopyaT=setTimeout(function(){ btn.classList.remove('ok'); },1400); toast('Kopyalandı (örnek veri).'); };
    if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(ok,function(){ toast('Kopyalanamadı.'); }); } else toast('Kopyalanamadı.');
  }
  cek.addEventListener('click',function(e){
    var k=e.target.closest('[data-kapat]'); if(k){ cekKapat(); return; }
    var c=e.target.closest('[data-kopya]'); if(c) kopyala(c.getAttribute('data-kopya'),c);
  });
  scrim.addEventListener('click',cekKapat);
  document.addEventListener('keydown',function(e){
    if(!cek.classList.contains('is-open')) return;
    if(e.key==='Escape'){ e.stopPropagation(); cekKapat(); return; }
    if(e.key==='Tab'){ var f=cek.querySelectorAll('button,[href],input,select,[tabindex]:not([tabindex="-1"])'); if(!f.length) return; var ilk=f[0], son=f[f.length-1];
      if(e.shiftKey&&document.activeElement===ilk){ e.preventDefault(); son.focus(); } else if(!e.shiftKey&&document.activeElement===son){ e.preventDefault(); ilk.focus(); } }
  });
  kartlar.addEventListener('click',function(e){
    var b=e.target.closest('[data-act="temizle"]'); if(b){ resetAll(); sel.altyapi.focus(); return; }
    var k=e.target.closest('.pn-card'); if(k) cekAc(+k.getAttribute('data-i'),k);
  });
  tbody.addEventListener('click',function(e){
    var b=e.target.closest('[data-act="temizle"]'); if(b){ resetAll(); sel.altyapi.focus(); return; }
    var tr=e.target.closest('tr.r-main'); if(!tr) return;
    cekAc(+tr.getAttribute('data-i'),tr.querySelector('.rowbtn'));
  });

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
    var head=['Mağaza','Site','Altyapı','Sektör','Şehir','E-posta','Telefon','Ünvan','Instagram','İlk görülme','Etiket','Dayanak','Reklam izleri','Pazaryeri','Sosyal','Ürün sayısı','Not'];
    var lines=[head.join(';')];
    current.forEach(function(r){
      var d=new Date(today.getTime()-r.gun*864e5);
      lines.push([r.ad,r.site,r.altyapi,r.sektor,r.sehir,r.eposta||'İletişim sayfası',r.tel||'İletişim sayfası',r.unvan,r.instagram,d.toISOString().slice(0,10),r.detay.etiket,r.detay.dayanak,ozet(r.detay),r.detay.sinirli?'—':(r.detay.pazar.join(', ')||'görünmüyor'),r.detay.sinirli?'—':(r.detay.sosyal.join(', ')||'görünmüyor'),r.detay.sinirli||r.detay.urun==null?'—':r.detay.urun,'ÖRNEK VERİ: hayali mağaza'].map(csvCell).join(';'));
    });
    var f=filters(), name='ornek-magaza-radari-'+['altyapi','sektor','sehir','tarih'].map(function(k){return f[k]===TUMU?'tumu':f[k].split(/\s+/).map(slug).filter(Boolean).join('-');}).filter(function(x,i){return !(i===3&&x==='tumu');}).join('-')+'.csv';
    var blob=new Blob(['﻿'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'});
    var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){ URL.revokeObjectURL(a.href); },2000);
    toast('Örnek dosya indirildi. Gerçek liste abonelikle indirilir.');
  });

  render();
  window.__radar={data:DATA,render:render}; /* yalnız önizleme denetimi için */
})();
