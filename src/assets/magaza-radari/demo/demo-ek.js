/* Demo tanıtım sayfasında iframe içindeyse dön bağlantısı gizlenir (yalnız tek başına açılışta görünür). */
try { if (window.self !== window.top) document.documentElement.classList.add('gomulu'); } catch (e) { document.documentElement.classList.add('gomulu'); }
