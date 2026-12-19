/* Erken kayıt formu + canlı kontenjan + aydınlatma metni penceresi.
   Ayar build.py tarafından kaynak/ayar.json'dan gömülür. Anahtar "publishable": tarayıcıya açık tasarım; yalnız iki RPC'ye yetkili. */
(function(){
  var CFG={"url": "https://iekdktdhhryqewvcrnmr.supabase.co", "key": "sb_publishable_EzSoWFjrbPiwoBsK2h33vg_hzRGDy6a", "rpcKontenjan": "radar_kontenjan", "rpcKayit": "radar_on_kayit"};
  var $=function(id){return document.getElementById(id);};
  var form=$('kayit-formu'), success=$('basari'), alertBox=$('form-alert'), submitBtn=$('gonder'), nameInput=$('ad');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var KONTENJAN=10, quotaFull=false, busy=false;

  function rpc(name, body, timeoutMs){
    var ctrl=('AbortController' in window)?new AbortController():null;
    var t=ctrl?setTimeout(function(){ctrl.abort();},timeoutMs||15000):null;
    return fetch(CFG.url+'/rest/v1/rpc/'+name,{
      method:'POST',
      headers:{'apikey':CFG.key,'Content-Type':'application/json','Accept':'application/json'},
      body:JSON.stringify(body||{}),
      signal:ctrl?ctrl.signal:undefined
    }).then(function(res){
      if(t) clearTimeout(t);
      return res.json().catch(function(){return null;}).then(function(data){
        if(!res.ok){ var e=new Error((data&&data.message)||('http_'+res.status)); e.code=(data&&data.message)||''; throw e; }
        return data;
      });
    });
  }

  /* ── Kontenjan çubukları ── */
  var bars=[].slice.call(document.querySelectorAll('[data-kota]'));
  var erkenCopyDefault=[].map.call(document.querySelectorAll('[data-erken-copy]'),function(el){return el.innerHTML;});
  function setQuota(dolu, kalan, kontenjan){
    kontenjan=kontenjan||KONTENJAN; KONTENJAN=kontenjan;
    dolu=Math.max(0,Math.min(kontenjan,dolu|0)); kalan=Math.max(0,kalan|0);
    var full=kalan===0, ratio=dolu/kontenjan;
    bars.forEach(function(b){
      b.querySelector('[data-kota-text]').innerHTML=full
        ? '<b>Kontenjan doldu</b> · erken kayıt fiyatı sona erdi'
        : 'Erken kayıt kontenjanı: <b>'+dolu+' / '+kontenjan+'</b> doldu · <b>'+kalan+'</b> yer kaldı';
      var tr=b.querySelector('.kota-track');
      tr.setAttribute('aria-valuemax',String(kontenjan)); tr.setAttribute('aria-valuenow',String(dolu));
      tr.setAttribute('aria-valuetext',full?'Kontenjan doldu':dolu+' / '+kontenjan+' doldu, '+kalan+' yer kaldı');
      b.style.setProperty('--oran',String(ratio));
      b.hidden=false;
      b.classList.toggle('is-full',full);
    });
    applyFull(full);
    observeBars();
  }
  function applyFull(full){
    if(full===quotaFull) return; quotaFull=full;
    [].forEach.call(document.querySelectorAll('[data-erken-copy]'),function(el,i){
      el.innerHTML=full?'<strong>Erken kayıt kontenjanı doldu; Radar 749 TL/ay\'dan.</strong>':erkenCopyDefault[i];
    });
    [].forEach.call(document.querySelectorAll('[data-erken-cta]'),function(a){ a.textContent=full?'Kayıt ol · Radar 749 TL/ay':'Erken kayıt · Radar ilk 12 ay 399 TL'; });
    var fy=document.querySelector('[data-fiyat]'), fn=document.querySelector('[data-fiyat-not]');
    if(fy){ fy.textContent=full?'749 TL':'399 TL'; }
    if(fn){ fn.hidden=full; }
    var sm=document.querySelector('[data-radio-s]');
    if(sm){ sm.textContent=full?'749 TL/ay · ayda en fazla 2.000 indirme':'399 TL/ay (ilk 10 kayıt, indirim kuponuyla, ilk 12 ay) · ayda en fazla 2.000 indirme'; }
  }
  /* Dolum animasyonu: çubuk görünür olunca bir kez. */
  var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('is-filled'); io.unobserve(e.target);} });
  },{threshold:.4}):null;
  function observeBars(){ bars.forEach(function(b){ if(io&&!reduce&&!b.classList.contains('is-filled')) io.observe(b); else b.classList.add('is-filled'); }); }
  rpc(CFG.rpcKontenjan,{},8000).then(function(d){
    if(d&&typeof d.dolu==='number'&&typeof d.kalan==='number') setQuota(d.dolu,d.kalan,d.kontenjan);
  }).catch(function(){ /* fail-soft: çubuklar gizli kalır */ });

  /* ── CTA: seçeneği işaretle, forma kaydır, ilk alana odaklan ── */
  [].forEach.call(document.querySelectorAll('a[data-plan]'),function(a){
    a.addEventListener('click',function(){
      var r=form.querySelector('input[name="plan"][value="'+a.getAttribute('data-plan')+'"]');
      if(r) r.checked=true;
      setTimeout(function(){ if(!success.classList.contains('show')) nameInput.focus({preventScroll:true}); },450);
    });
  });

  /* ── Doğrulama ── */
  var emailRe=/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/;
  var emailErr=$('eposta-err'), emailErrDefault=emailErr.textContent;
  var checks=[
    {el:$('ad'),err:'ad-err',ok:function(v){return v.trim().length>=2;}},
    {el:$('sirket'),err:'sirket-err',ok:function(v){return v.trim().length>=2;}},
    {el:$('eposta'),err:'eposta-err',ok:function(v){return emailRe.test(v.trim());}},
    {el:$('onay'),err:'onay-err',ok:function(){return $('onay').checked;}}
  ];
  function setState(c,valid){ c.el.setAttribute('aria-invalid',valid?'false':'true'); $(c.err).classList.toggle('show',!valid); }
  checks.forEach(function(c){
    var ev=c.el.type==='checkbox'?'change':'input';
    c.el.addEventListener(ev,function(){ if(c.el===checks[2].el) emailErr.textContent=emailErrDefault; if(c.el.getAttribute('aria-invalid')==='true') setState(c,c.ok(c.el.value)); });
    if(c.el.type!=='checkbox') c.el.addEventListener('blur',function(){ if(c.el.value) setState(c,c.ok(c.el.value)); });
  });
  function showAlert(msg){ alertBox.textContent=msg; alertBox.classList.add('show'); }
  function setBusy(on){
    busy=on;
    submitBtn.classList.toggle('is-busy',on);
    if(on){ submitBtn.setAttribute('aria-disabled','true'); submitBtn.querySelector('.btn-label').textContent='Gönderiliyor…'; }
    else { submitBtn.removeAttribute('aria-disabled'); submitBtn.querySelector('.btn-label').textContent='Kaydımı oluştur'; }
  }
  /* Form ⇄ başarı: eski içerik solar, kart yüksekliği yumuşakça yeni içeriğe uyar, yeni içerik belirir. */
  var card=form.parentNode, swapping=false;
  function swap(from,to,done){
    var show=function(el){ if(el===success) success.classList.add('show'); else form.hidden=false; };
    var hide=function(el){ if(el===success) success.classList.remove('show'); else form.hidden=true; };
    if(!card.animate||swapping){ hide(from); show(to); done&&done(); return; }
    swapping=true;
    var out=from.animate({opacity:[1,0]},{duration:reduce?200:160,easing:'ease-out'});
    out.onfinish=function(){
      var h0=card.offsetHeight; hide(from); show(to); var h1=card.offsetHeight;
      if(!reduce&&Math.abs(h1-h0)>2){
        card.style.overflow='hidden';
        var ha=card.animate({height:[h0+'px',h1+'px']},{duration:460,easing:'cubic-bezier(.2,.8,.2,1)'});
        ha.onfinish=function(){ card.style.overflow=''; };
      }
      to.animate(reduce?{opacity:[0,1]}:{opacity:[0,1],transform:['translateY(8px)','none']},{duration:reduce?250:420,delay:reduce?0:120,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'});
      swapping=false; done&&done();
    };
  }
  var ERR={
    zaten_kayitli:'Bu e-posta zaten kayıtlı.',
    kvkk_gerekli:'Devam etmek için aydınlatma metnini okuduğunuzu onaylayın.',
    gecersiz:'Bilgileri kontrol edin.',
    cok_istek:'Çok fazla istek, birkaç dakika sonra deneyin.'
  };
  var PAKET={baslangic:{ad:'Başlangıç',fiyat:249},radar:{ad:'Radar',fiyat:749},ajans:{ad:'Ajans',fiyat:1499}};
  var tl=new Intl.NumberFormat('tr-TR');
  function showSuccess(paket, sira, fiyat, email){
    var p=PAKET[paket]||PAKET.radar, text, label;
    if(paket==='hp'){ text='Kaydınız alındı. Hesabınızı açıp “Paketi satın al” düğmesiyle Shopier üzerinden ödeme yapabilirsiniz.'; label='Kayıt'; }
    else if(paket==='radar'&&sira){ text='Erken kayıt sıranız: '+sira+'/'+KONTENJAN+'. Radar ilk 12 ay ayda 399 TL (indirim kuponuyla). İndirim kodunuz hesabınızın panelinde görünür. Hesabınızı açıp “Paketi satın al” düğmesiyle Shopier üzerinden ödeme yapabilirsiniz.'; label='Radar · erken kayıt sırası '+sira; }
    else if(paket==='radar'){ text='Kontenjan dolduğu için kaydınız Radar 749 TL/ay\'dan alındı. Hesabınızı açıp “Paketi satın al” düğmesiyle Shopier üzerinden ödeme yapabilirsiniz.'; label='Radar · 749 TL/ay'; }
    else { var f=tl.format(typeof fiyat==='number'?fiyat:p.fiyat); text=p.ad+' paketi için kaydınız alındı ('+f+' TL/ay). Hesabınızı açıp “Paketi satın al” düğmesiyle Shopier üzerinden ödeme yapabilirsiniz.'; label=p.ad+' · '+f+' TL/ay'; }
    $('basari-baslik').textContent='Teşekkürler!'; $('basari-metin').textContent=text;
    $('basari-plan').textContent=label; $('basari-eposta').textContent=email;
    swap(form,success,function(){ success.focus(); });
  }

  form.addEventListener('submit',function(ev){
    ev.preventDefault();
    if(busy) return;
    alertBox.classList.remove('show');
    var firstBad=null, bad=0;
    checks.forEach(function(c){ var v=c.ok(c.el.value); setState(c,v); if(!v){bad++; if(!firstBad) firstBad=c.el;} });
    if(firstBad){ showAlert(bad===1?'Bir alanı düzeltmeniz gerekiyor.':bad+' alanı düzeltmeniz gerekiyor.'); firstBad.focus(); return; }
    var paket=(form.querySelector('input[name="plan"]:checked')||{}).value||'radar';
    var email=$('eposta').value.trim();
    /* Bal küpü: bot doldurduysa istek atma, başarı göster. */
    if($('web').value){ setBusy(true); setTimeout(function(){ setBusy(false); showSuccess('hp',null,null,email); },600); return; }
    var kaynak=null; try{ kaynak=(new URLSearchParams(location.search).get('kaynak')||'').trim().slice(0,60)||null; }catch(e){}
    setBusy(true);
    rpc(CFG.rpcKayit,{p_ad:$('ad').value.trim(),p_sirket:$('sirket').value.trim(),p_eposta:email,p_ilgi:$('ilgi').value.trim()||null,p_paket:paket,p_kvkk:true,p_ileti:$('ileti').checked,p_kaynak:kaynak})
      .then(function(d){
        setBusy(false);
        if(d&&typeof d.kalan==='number') setQuota(KONTENJAN-d.kalan,d.kalan,KONTENJAN);
        showSuccess((d&&d.paket)||paket,d&&d.sira,d&&d.aylik_fiyat,email);
      })
      .catch(function(err){
        setBusy(false);
        var code=err&&err.code;
        if(code==='zaten_kayitli'){ emailErr.textContent=ERR[code]; setState(checks[2],false); showAlert(ERR[code]); $('eposta').focus(); return; }
        if(code==='kvkk_gerekli'){ setState(checks[3],false); showAlert(ERR.kvkk_gerekli); return; }
        if(ERR[code]){ showAlert(ERR[code]); return; }
        showAlert('Kaydınız şu an alınamadı. Bağlantınızı kontrol edip tekrar deneyin; sorun sürerse hello@cizgifikrim.net adresine yazın.');
      });
  });

  /* ── Aydınlatma metni penceresi ── */
  var dlg=$('aydinlatma'), opener=null;
  [].forEach.call(document.querySelectorAll('[data-kvkk]'),function(a){
    a.addEventListener('click',function(e){
      if(!dlg||!dlg.showModal) return; /* eski tarayıcı: bağlantı #aydinlatma'ya gider */
      e.preventDefault(); opener=a; dlg.showModal(); dlg.querySelector('.kvkk-body').scrollTop=0;
    });
  });
  if(dlg){
    [].forEach.call(dlg.querySelectorAll('[data-kvkk-kapat]'),function(b){ b.addEventListener('click',function(){ dlg.close(); }); });
    dlg.addEventListener('click',function(e){ if(e.target===dlg) dlg.close(); });
    dlg.addEventListener('close',function(){ if(opener) opener.focus(); });
  }
})();
