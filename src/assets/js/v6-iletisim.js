/* /tr/iletisim/ (Frontend-2): e-posta kopyalama. Takvim (Cal.com) 2026-12-06 vitrin sadeleşmesinde kaldırıldı. */
/* V6.9 e-posta kopyalama: navigator.clipboard, yoksa gizli metin alanı + execCommand; kısa "Kopyalandı" geri bildirimi (aria-live). */
(function(){
  var d=document.querySelector('[data-kopyala]'); if(!d) return;
  var durum=document.getElementById('v6i-kopya-durum'), t=null;
  function bildir(m){ if(!durum) return; durum.textContent=m; clearTimeout(t); t=setTimeout(function(){durum.textContent=''},2200); }
  function eski(metin){ var a=document.createElement('textarea'); a.value=metin; a.setAttribute('readonly',''); a.style.position='fixed'; a.style.opacity='0'; a.style.top='0'; document.body.appendChild(a); a.select(); var ok=false; try{ ok=document.execCommand('copy'); }catch(e){} document.body.removeChild(a); return ok; }
  d.addEventListener('click',function(){
    var metin=d.getAttribute('data-kopyala');
    if(navigator.clipboard&&window.isSecureContext){ navigator.clipboard.writeText(metin).then(function(){bildir('Kopyalandı')},function(){bildir(eski(metin)?'Kopyalandı':'Kopyalanamadı; adresi seçip kopyalayın')}); }
    else bildir(eski(metin)?'Kopyalandı':'Kopyalanamadı; adresi seçip kopyalayın');
  });
})();
