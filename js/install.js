// Telefonda "ana ekrana ekle" kartı. itch.io çerçevesinde, bilgisayarda ve zaten uygulama olarak açıldığında görünmez.
import { lang } from './lang.js';
const phone = matchMedia('(pointer: coarse)').matches && !matchMedia('(any-pointer: fine)').matches;
const app = navigator.standalone || ['standalone', 'fullscreen'].some(m => matchMedia(`(display-mode: ${m})`).matches);
let framed = true; try { framed = window.top !== window.self; } catch { }
if (phone && !app && !framed) {
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), en = lang === 'en';
  const steps = ios
    ? en ? ['Open this page in Safari.', 'Tap Share. If you don\'t see it, tap the three dots first.', 'Choose <b>Add to Home Screen</b>, then tap <b>Add</b>.', 'Start the game from its new icon.']
      : ['Bu sayfayı Safari\'de aç.', '<b>Paylaş</b> düğmesine bas. Görünmüyorsa önce üç noktaya bas.', '<b>Ana Ekrana Ekle</b>\'yi seç, sonra <b>Ekle</b>\'ye bas.', 'Oyunu ana ekrandaki simgesinden başlat.']
    : en ? ['Open the browser menu (three dots).', 'Choose <b>Add to Home screen</b> or <b>Install app</b>.', 'Start the game from its new icon.']
      : ['Tarayıcı menüsünü aç (üç nokta).', '<b>Ana ekrana ekle</b> ya da <b>Uygulamayı yükle</b>\'yi seç.', 'Oyunu ana ekrandaki simgesinden başlat.'];
  const d = document.createElement('div'); d.id = 'inst';
  d.innerHTML = `<div><img src="icon-180.png" alt=""><h2>${en ? 'Play it full screen' : 'Tam ekran oyna'}</h2><p>${en ? 'Add the game to your home screen and it opens like an app.' : 'Oyunu ana ekranına ekle, uygulama gibi açılsın.'}</p><ol>${steps.map(s => `<li>${s}</li>`).join('')}</ol><button class="p" data-add hidden>${en ? 'Add to home screen' : 'Ana ekrana ekle'}</button><button data-skip>${en ? 'Play in the browser' : 'Tarayıcıda oyna'}</button></div>`;
  document.body.append(d); d.querySelector('[data-skip]').onclick = () => d.remove();
  // Android Chrome kendi yükleme penceresini sunarsa tek dokunuş yeter.
  const add = d.querySelector('[data-add]'); let ask = null;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; add.hidden = false; d.querySelector('ol').hidden = true; });
  add.onclick = async () => { if (!ask) return; ask.prompt(); const r = await ask.userChoice; if (r.outcome === 'accepted') d.remove(); };
  addEventListener('appinstalled', () => d.remove());
}
