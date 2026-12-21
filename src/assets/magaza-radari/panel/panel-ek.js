/* Panel ek betiği (panel dosyasına dokunulmaz; panelden ÖNCE çalışır): tanıtım sayfasında çerçeve içindeyse dönüş bağlantısı gizlenir; başlangıç teması Açık. */
try { if (window.self !== window.top) document.documentElement.classList.add('gomulu'); } catch (e) { document.documentElement.classList.add('gomulu'); }
try {
  var depo = window.localStorage, ANAHTAR = 'mr.durum.v1', ISARET = 'mr.demo.tema-acik-v1';
  if (!depo.getItem(ISARET)) {
    var s = null; try { s = JSON.parse(depo.getItem(ANAHTAR)); } catch (e) { s = null; }
    if (!s || typeof s !== 'object') s = {};
    if (s.tema !== 'koyu' && s.tema !== 'acik') { s.tema = 'acik'; depo.setItem(ANAHTAR, JSON.stringify(s)); }
    depo.setItem(ISARET, '1');
  }
} catch (e) { /* depo yoksa panel bellek yedeğiyle Otomatik açılır */ }
