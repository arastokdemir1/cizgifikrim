/* Aydınlatma metni penceresi. */
(function(){
  var $=function(id){return document.getElementById(id);};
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
/* Erken kayıt formu: eski erken kayıt listesine yazar (radar_on_kayit; yayınlanabilir anahtar tarayıcıya açık tasarım).
   İşlev paket ister: 'radar' GÖNDERİLMEZ (kayda eski indirimli fiyatı yazar); kayıtlar p_kaynak='kesif-erken' ile ayrılır, dönen fiyat/sıra gösterilmez. */
(function(){
  var CFG={"url": "https://iekdktdhhryqewvcrnmr.supabase.co", "key": "sb_publishable_EzSoWFjrbPiwoBsK2h33vg_hzRGDy6a", "rpc": "radar_on_kayit"};
  var $=function(id){return document.getElementById(id);};
  var form=$('kayit-formu'); if(!form) return;
  var uyari=$('form-alert'), dugme=$('gonder'), tamam=$('basari'), mesgul=false;
  var alanlar=[['ad',function(v){return v.trim().length>=2;}],['sirket',function(v){return v.trim().length>=2;}],
    ['eposta',function(v){return /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/.test(v.trim());}],['onay',function(){return $('onay').checked;}]];
  function durum(a){var ok=a[1]($(a[0]).value); $(a[0]).setAttribute('aria-invalid',ok?'false':'true'); $(a[0]+'-err').classList.toggle('show',!ok); return ok;}
  alanlar.forEach(function(a){$(a[0]).addEventListener(a[0]==='onay'?'change':'input',function(){ if($(a[0]).getAttribute('aria-invalid')==='true') durum(a); });});
  function uyar(m){uyari.textContent=m; uyari.classList.add('show');}
  function bitti(){form.hidden=true; tamam.classList.add('show'); tamam.focus();}
  var HATA={zaten_kayitli:'Bu e-posta zaten kayıtlı.',kvkk_gerekli:'Devam etmek için aydınlatma metnini okuduğunuzu onaylayın.',gecersiz:'Bilgileri kontrol edin.',cok_istek:'Çok fazla istek, birkaç dakika sonra deneyin.'};
  form.addEventListener('submit',function(e){
    e.preventDefault(); if(mesgul) return; uyari.classList.remove('show');
    var kotu=alanlar.filter(function(a){return !durum(a);});
    if(kotu.length){ $(kotu[0][0]).focus(); return; }
    if($('web').value){ bitti(); return; } /* bal küpü: bot */
    mesgul=true; dugme.setAttribute('aria-disabled','true');
    fetch(CFG.url+'/rest/v1/rpc/'+CFG.rpc,{method:'POST',headers:{apikey:CFG.key,'Content-Type':'application/json'},
      body:JSON.stringify({p_ad:$('ad').value.trim(),p_sirket:$('sirket').value.trim(),p_eposta:$('eposta').value.trim(),p_ilgi:null,p_paket:'baslangic',p_kvkk:true,p_ileti:$('ileti').checked,p_kaynak:'kesif-erken'})
    }).then(function(r){ return r.json().catch(function(){return null;}).then(function(d){ if(!r.ok) throw new Error((d&&d.message)||''); bitti(); }); })
      .catch(function(x){ uyar(HATA[x.message]||'Kaydınız şu an alınamadı. Biraz sonra tekrar deneyin; sorun sürerse hello@cizgifikrim.net adresine yazın.'); })
      .then(function(){ mesgul=false; dugme.removeAttribute('aria-disabled'); });
  });
})();
