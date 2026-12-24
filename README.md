# Tuzun Altında

Tarayıcıda çalışan, hikâyeli birinci şahıs nişancı oyunu. Three.js ile yazıldı; dokular, modeller ve sesler kodla üretilir.

## Çalıştırma

Derleme adımı yok. Klasörü bir yerel sunucuyla aç:

    python3 -m http.server 8123

Sonra http://localhost:8123 adresine git.

## Dosyalar

- `js/world.js`: harita ızgarası, çarpışma, ışın izleme, ışık pişirme, yol bulma
- `js/level.js`: odalar, dekor, kapılar, eşyalar
- `js/story.js`: aşamalar, diyaloglar, kayıt
- `js/entities.js`: düşmanlar ve karakterler
- `js/player.js`: hareket ve silahlar
- `js/audio.js`, `js/fx.js`, `js/textures.js`: ses, efekt, doku
- `js/main.js`: döngü, girdiler, arayüz
- `test/bot.mjs`: bölümü kendi kendine oynayan test (Playwright ve 8123 portunda sunucu ister)

three.js MIT lisanslıdır (`js/three-LICENSE.txt`).
