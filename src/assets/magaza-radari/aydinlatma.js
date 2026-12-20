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
