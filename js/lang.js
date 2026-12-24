// Dil desteği: Türkçe kaynak metin anahtardır; karşılığı yoksa Türkçe kalır. Rakamlı metinlerde rakamlar # ile aranır.
const EN = {
  // arayüz
  "Tuzun Altında": "Beneath the Salt", "Kaydedildi": "Saved", "KORO": "CHOIR", "sağlık": "health", "zırh": "armor", "Kapatmak için E veya tıkla": "Press E or click to close",
  "Ateş": "Fire", "İtme": "Push", "Zıpla": "Jump", "Eğil": "Crouch", "Kullan": "Use", "Doldur": "Reload", "Silah": "Weapon", "Fener": "Light",
  "Tuz katmanları oyuluyor, ışıklar hesaplanıyor...": "Carving the salt, lighting the halls...",
  "Tuz Gölü'nün 640 metre altında, on bir yıldır aynı üç nota duyuluyor. Bu sabah cevap vereceksin.": "For eleven years, the same three notes have sounded 640 meters beneath Lake Tuz. This morning, you answer.",
  "Devam et": "Continue", "Yeni oyun": "New game", "Kolay": "Easy", "Normal": "Normal", "Zor": "Hard", "Kontroller": "Controls", "Ayarlar": "Settings", "Duraklatıldı": "Paused", "Son kayıttan başla": "Restart from last save", "Ana menü": "Main menu", "Yankın kaldı": "Only your echo remains", "Geri": "Back",
  "Yankı, sesten önce geldi": "The echo came before the sound", "Birinci bölümün sonu. Dr. Deniz Aras 640 metre yukarı çıktı. Göl bıraktığı yerde değildi.": "End of Chapter One. Dr. Deniz Aras rode 640 meters up. The lake was not where it had been.",
  "Süre": "Time", "Kırılan düşman": "Enemies shattered", "Ölüm": "Deaths", "Zorluk": "Difficulty",
  "Devamı gelsin mi?": "Want more?", "İkinci bölümü oynar mısın?": "Would you play Chapter Two?", "Evet, hemen": "Yes, right now", "Belki": "Maybe", "Hayır": "No", "Zorluk nasıldı?": "How was the difficulty?", "Kolaydı": "Too easy", "Tam kararında": "Just right", "Zordu": "Too hard", "Kontroller nasıldı?": "How were the controls?", "Rahattı": "Comfortable", "İdare eder": "Okay", "Zorladı": "Awkward", "En sevdiğin ya da takıldığın yer": "Your favorite part, or where you got stuck", "Cevabımı kopyala": "Copy my answers",
  "Kopyalandı. Mesaja yapıştırıp gönderebilirsin.": "Copied. Paste it into a message or comment.", "Kopyalanamadı. Metin yukarıdaki kutuda, oradan seçip kopyala.": "Couldn't copy. The text is in the box above; select it and copy it from there.",
  "Tuzun Altında, 1. bölüm": "Beneath the Salt, Chapter 1", "Devam": "Chapter Two", "Not": "Notes", "Oyun": "Game", "dk": "min", "ölüm": "deaths", "dokunmatik": "touchscreen", "touchpad modu": "touchpad mode", "klavye ve fare": "keyboard and mouse",
  "Tam ekran": "Full screen", "Tam ekrandan çık": "Exit full screen", "Dil": "Language", "Touchpad modu": "Touchpad mode", "Bakış hassasiyeti": "Look sensitivity", "Ses düzeyi": "Volume", "Görüş açısı": "Field of view", "Görüntü kalitesi": "Graphics quality", "Yüksek": "High", "Orta": "Medium", "Düşük": "Low", "İstasyon anonsunu seslendir": "Spoken station announcements", "Dikey bakışı ters çevir": "Invert vertical look",
  "Hareket": "Move", "Bakış": "Look", "Fare, touchpad veya ok tuşları": "Mouse, touchpad or arrow keys", "Sol tık veya Enter": "Left click or Enter", "İtme dalgası (Rezonatör)": "Push wave (Resonator)", "Sağ tık veya V": "Right click or V", "Kullan, konuş": "Use, talk", "Boşluk": "Space", "C veya Ctrl": "C or Ctrl", "Sessiz yürü": "Walk quietly", "Şarjör doldur": "Reload", "El feneri": "Flashlight", "Silah seç": "Switch weapon", "1–4, tekerlek, Q": "1–4, wheel, Q", "Duraklat": "Pause", "P veya Esc": "P or Esc",
  "Oyun açılamadı. Tarayıcında WebGL 2 (donanım hızlandırma) kapalı olabilir. Ayrıntı: ": "The game couldn't start. WebGL 2 (hardware acceleration) may be turned off in your browser. Details: ",
  "Tuz seni içine aldı.": "The salt took you in.", "Notalar devam ediyor.": "The notes go on.", "Yankın on bir yıl önce duyuldu.": "Your echo was heard eleven years ago.", "Elektrik yüklü tuzlu su.": "Electrified brine.",
  // görevler
  "Soyunma odasından koruyucu giysiyi al": "Get the protective suit from the locker room", "Kontrol odasında Prof. Nermin Soykan ile konuş": "Talk to Prof. Nermin Soykan in the control room", "Rezonans direklerini en pesten en tize doğru çal": "Strike the resonance pylons from lowest to highest", "Odadan çıkmanın bir yolunu bul": "Find a way out of the chamber", "Mağarayı geçip jeneratöre ulaş": "Cross the cave to the generator", "İki sigortayı bul ve jeneratörü çalıştır": "Find the two fuses and start the generator", "Jeneratör dairesini savun": "Defend the generator room", "Jeneratör dairesini savun (#/#)": "Defend the generator room (#/#)", "Akustik laboratuvarı araştır": "Search the acoustics lab", "Lobiye çık ve asansöre ulaş": "Get up to the lobby and reach the elevator", "KORO'yu sustur": "Silence the CHOIR", "Asansöre bin": "Get in the elevator", "Işığa doğru yürü": "Walk toward the light", "Sigortaları panoya tak, sonra kolu indir": "Fit the fuses in the panel, then pull the lever",
  // kullanma ve bildirimler
  "Ekranı oku": "Read the screen", "Kemal ile konuş": "Talk to Kemal", "Barış ile konuş": "Talk to Barış", "Prof. Soykan ile konuş": "Talk to Prof. Soykan", "Selin ile konuş": "Talk to Selin", "Koruyucu giysiyi giy": "Put on the protective suit", "# Hz direğini çal": "Strike the # Hz pylon", "Sigortalar takılı": "Fuses in place", "Sigortayı tak": "Insert the fuse", "Sigorta gerekli (#/#)": "Fuse needed (#/#)", "Jeneratör çalışıyor": "Generator running", "Jeneratör kolunu indir": "Pull the generator lever", "Asansörü çalıştır": "Start the elevator", "Basılı tut: sağlık istasyonu": "Hold: health station", "Basılı tut: giysi şarjı": "Hold: suit charger", "İstasyon boş": "Station empty",
  "Koruyucu giysi": "Protective suit", "El feneri: F": "Flashlight: F", "Sigorta takıldı": "Fuse inserted", "Enerji yok": "No power", "Pano #/# sigorta": "Panel: #/# fuses", "Asansörün içine gir": "Step inside the elevator", "Sigorta": "Fuse", "#/# bulundu": "#/# found", "Kalkan düştü": "Shield down", "Şimdi KORO'ya ateş et": "Shoot the CHOIR now",
  "İlk yardım çantası": "First aid kit", "+# sağlık": "+# health", "Giysi bataryası": "Suit battery", "+# zırh": "+# armor", "Tabanca mermisi": "Pistol rounds", "Tüfek fişeği": "Shotgun shells", "Rezonans hücresi": "Resonance cell", "Jeolog çekici": "Geologist's hammer", "Tabanca": "Pistol", "Pompalı tüfek": "Pump shotgun", "Rezonatör": "Resonator", "Sağ tık: itme dalgası": "Right click: push wave",
  // tabelalar
  "DERİN TUZ ARAŞTIRMA İSTASYONU": "DEEP SALT RESEARCH STATION", "Tuz Gölü · # m": "Lake Tuz · # m", "REZONANS KANADI  ↑": "RESONANCE WING  ↑", "SOYUNMA ODASI  →": "LOCKER ROOM  →", "JENERATÖR ÇIKIŞI": "GENERATOR EXIT", "ASANSÖR": "ELEVATOR", "KORUYUCU GİYSİ": "PROTECTIVE SUIT", "BU ALANDA": "IN THIS AREA", "ISLIK ÇALMAK YASAKTIR": "WHISTLING IS PROHIBITED", "DİNLENME": "BREAK ROOM", "# YIL. # NOTA.": "# YEARS. # NOTES.", "Bugün cevap veriyoruz!": "Today we answer!", "MENÜ": "MENU", "Mercimek · Tuzlu ayran · Tuz": "Lentil soup · Salty ayran · Salt", "DENEY #": "EXPERIMENT #", "Cevap Testi": "Answer Test", "REZONANS ODASI": "RESONANCE CHAMBER", "KONTROL ODASI": "CONTROL ROOM", "BAKIM  →  MAĞARA  →  JENERATÖR": "MAINTENANCE  →  CAVE  →  GENERATOR", "DİKKAT": "CAUTION", "YÜKSEK GERİLİM · TUZLU SU": "HIGH VOLTAGE · BRINE", "ANA SİGORTA PANOSU": "MAIN FUSE PANEL", "DEPO": "STORAGE", "AKUSTİK LAB": "ACOUSTICS LAB", "LOBİ": "LOBBY",
  // konuşmacılar
  "İSTASYON": "STATION", "OPERATÖR": "OPERATOR", "KEMAL": "KEMAL", "NERMİN": "NERMIN", "SELİN": "SELIN", "BARIŞ": "BARIŞ", "DR. ARAS": "DR. ARAS",
  // ekran metinleri
  "Deney 4015 · Cevap Testi": "Experiment 4015 · Answer Test",
  "Sinyal ilk kez 11 yıl önce, istasyon açılmadan üç gün önce kaydedildi. Üç nota: 220, 330, 440 hertz. Her 73 saatte bir, tuzun içinden.\n\nBugüne kadar yalnızca dinledik. Bugün aynı üç notayı kristale geri çalacağız.\n\nOlası sonuç: Hiçbir şey.\nPersonelin çoğu buna oynadı.": "The signal was first recorded 11 years ago, three days before the station opened. Three notes: 220, 330, 440 hertz. Every 73 hours, from inside the salt.\n\nUntil now we have only listened. Today we play the same three notes back to the crystal.\n\nLikely outcome: nothing.\nMost of the staff have money on it.",
  "Dinlenme odası · Duyuru": "Break room · Notice",
  "Tuz sıçrayan önlükler çamaşır makinesine ATILMAZ.\n\nAsansör sırasında ıslık çalan arkadaşımız: Üç notayı sen de biliyorsun, biz de biliyoruz, tuz da biliyor. Lütfen yapma.\n\nKemal": "Salt-stained lab coats do NOT go in the washing machine.\n\nTo whoever keeps whistling in the elevator line: you know the three notes, we know the three notes, the salt knows the three notes. Please stop.\n\nKemal",
  "Ses kaydı · N. Soykan · Bugün 09.47": "Audio log · N. Soykan · Today, 09:47",
  "Dalga biçimlerini üst üste koydum. On bir yıldır dinlediğimiz sinyal ile Deniz'in bu sabah direklerde çalacağı üç nota... aynı kayıt.\n\nBenzer değil. Aynı. Direğin üstündeki o küçük çizik sesi bile var.\n\nTuz bize hiç seslenmedi. Biz bugün çaldık ve yankısı on bir yıl önceye düştü.\n\nTesti durdurmam gerekirdi. Ama testi durdurursam, on bir yıl önce ne duyduk?": "I overlaid the waveforms. The signal we've listened to for eleven years and the three notes Deniz will play on the pylons this morning... are the same recording.\n\nNot similar. The same. Even the tiny scratch on the pylon is there.\n\nThe salt never called to us. We played today, and the echo landed eleven years ago.\n\nI should have stopped the test. But if I stop it, what did we hear eleven years ago?",
  // diyalog
  "Yankı, sesten önce gelmiş.": "The echo came before the sound.",
  "Giysin soyunma odasında hocam, sağdaki kapı. Onsuz içeri almıyorlar.": "Your suit's in the locker room, Doctor. Door on the right. They won't let you in without it.",
  "Bugün tuz bir tuhaf. Sabahtan beri duvarlar uğulduyor.": "The salt's acting strange today. The walls have been humming since morning.",
  "Annem arayıp duruyor. \"Yerin altı serin midir?\" diyor. Serin anne, serin.": "My mother keeps calling. \"Is it cool down there?\" Yes, Mom. It's cool.",
  "Yakışmış hocam. Astronot gibi oldunuz.": "Suits you, Doctor. You look like an astronaut.",
  "Nermin Hoca bekliyor. Koridorun sonu.": "Professor Soykan's waiting. End of the corridor.",
  "On bir yıldır aynı üç nota. Bir kere de dördüncüyü çalsa ya.": "Eleven years of the same three notes. Would it kill it to try a fourth?",
  "Hiçbir şey olmayacağına bir tepsi baklava oynadım.": "I bet a whole tray of baklava that nothing happens.",
  "Ayranı ısıtma demişler. Kim ayranı ısıtır?": "The sign says don't microwave the ayran. Who microwaves ayran?",
  "Deniz, nihayet. On bir yıldır bu anı bekliyoruz.": "Deniz, at last. We've waited eleven years for this.",
  "Aşağıda üç rezonans direği var. En pes notadan en tize doğru çalacaksın: 220, 330, 440.": "There are three resonance pylons down there. Strike them from the lowest note to the highest: 220, 330, 440.",
  "Tuzun bize söylediği cümleyi ona geri söyleyeceğiz. Hepsi bu.": "We'll say back to the salt what it has been saying to us. That's all.",
  "Merdivenden aşağı. En pes notadan başla.": "Down the stairs. Start with the lowest note.",
  "Bir şey olursa camın arkasındayız. Cam çok kalın.": "If anything happens, we're behind the glass. It's very thick glass.",
  "Bir jeolog çekici. Hiç yoktan iyidir.": "A geologist's hammer. Better than nothing.",
  "Sondaj ekibinin tüfeği. Yarasalar için demişlerdi.": "The drill crew's shotgun. They said it was for bats.",
  "Dur, vurma! İnsanım ben. Bacağım kırık ama insanım.": "Wait, don't hit me! I'm human. Broken leg, but human.",
  "Asansör kilitli. Enerji gelmeden yukarı çıkış yok. Jeneratör mağaranın öbür ucunda.": "The elevator's locked. No power, no way up. The generator's on the far side of the cave.",
  "Al, bekçinin tabancası. Kapıyı da ben açarım.": "Here, the guard's pistol. I'll get the door for you.",
  "İki sigorta lazım. Biri depoda, birini de mağaradaki adacığa düşürmüştük.": "You need two fuses. One's in storage, and we dropped the other on the little island in the cave.",
  "Beni merak etme. Şu suya düşme yeter, içinde kopuk kablo var.": "Don't worry about me. Just stay out of that water. There's a live cable in it.",
  "Uzun boylu olanlara dikkat. Vurunca yer değiştiriyorlar.": "Watch out for the tall ones. Hit them and they shift somewhere else.",
  "İkisi de yerinde. Şimdi jeneratörün kolunu indir!": "Both in. Now pull the generator lever!",
  "Birinci nota tuttu. Kristal... kıpırdadı mı?": "First note's holding. Did the crystal... just move?",
  "Harika. Sonuncuyu çal, Deniz.": "Wonderful. Play the last one, Deniz.",
  "Sıra bozuldu. En pesten başla: 220, sonra 330, sonra 440.": "Wrong order. Start from the lowest: 220, then 330, then 440.",
  "Bir saniye. Kristal cevap veriyor. Notalar... bizden önce mi başladı?": "One second. The crystal is answering. Did the notes... start before ours?",
  "Kapatın! Kapatın şunu!": "Shut it down! Shut it down!",
  "Yine kristal çıkardı! Düğümleri kırın hocam!": "It's growing more crystals! Break the nodes, Doctor!",
  "Derin Tuz Araştırma İstasyonu'na hoş geldiniz. Derinlik: altı yüz kırk metre.": "Welcome to the Deep Salt Research Station. Depth: six hundred and forty meters.",
  "Bugünkü kaza sayısı: sıfır. Lütfen böyle kalsın.": "Accidents today: zero. Please keep it that way.",
  "Günaydın Deniz Hocam. Nermin Hoca sizi soruyor, test bugünmüş.": "Good morning, Dr. Aras. Professor Soykan's asking for you. I hear the test is today.",
  "Önce giysinizi alın. Soyunma odası lobinin sağında.": "Get your suit first. The locker room's to the right of the lobby.",
  "Koruyucu giysi etkin. Yaşam bulguları normal.": "Protective suit active. Vital signs normal.",
  "Koridor kapısını açtım hocam. Kontrol odası dümdüz ileride.": "I've opened the corridor door, Doctor. The control room's straight ahead.",
  "Dikkat. Ana enerji kesildi. Tahliye asansörü kilitlendi.": "Warning. Main power lost. Evacuation elevator locked.",
  "Nermin Hoca? Kimse var mı?": "Nermin? Is anyone there?",
  "Kapı çökmüş. Batı duvarında bir yarık açılmış.": "The doorway's collapsed. There's a crack in the west wall.",
  "Arkandan geliyorlar! Tünele bak!": "They're coming up behind you! Watch the tunnel!",
  "Jeneratör dairesindesin. İki sigorta yanmış. Yedeğin biri yandaki depoda.": "You're in the generator room. Two fuses are blown. There's a spare in storage next door.",
  "Öbürü mağarada, suyun ortasındaki adacıkta. Tahta kasayla düşürmüştük.": "The other's in the cave, on the island in the middle of the water. We dropped it there, crate and all.",
  "Ana enerji geri geldi. Asansör lobiye çağrıldı.": "Main power restored. Elevator called to the lobby.",
  "Oldu! Ama sesi duydular. Hepsi sana geliyor!": "You did it! But they heard the noise. They're all coming for you!",
  "Bitti mi? Bitti. Laboratuvar kapısı açıldı, lobiye oradan çıkılıyor.": "Is it over? It's over. The lab door's open. That's your way up to the lobby.",
  "Nermin Hoca orada bir silah üzerinde çalışıyordu. Silah demezdi gerçi.": "Professor Soykan was working on a weapon in there. Not that she'd call it one.",
  "Rezonatör. Tuza kendi notasını geri veriyor.": "The Resonator. It gives the salt back its own note.",
  "Hocam, duyuyor musunuz? Yukarıdayım, asansörü tutuyorum. Lobide bir şey var. Çok büyük bir şey.": "Doctor, can you hear me? I'm up top, holding the elevator. There's something in the lobby. Something very big.",
  "Lobide hocam! Üç kristal düğümü kırmadan ona dokunamıyorsunuz.": "It's in the lobby, Doctor! You can't touch it until you break the three crystal nodes.",
  "Çekiyorum hocam. Sıkı tutunun.": "Bringing you up, Doctor. Hold on tight.",
  "Kemal, sinyal on bir yıl önce başlamıştı, değil mi?": "Kemal, the signal started eleven years ago, didn't it?",
  "Öyle derler hocam. Neden?": "So they say, Doctor. Why?",
  "Çünkü onu bu sabah ben çaldım.": "Because I played it this morning.",
  "Hocam, ben yukarıdayım ama... göl nerede?": "Doctor, I'm up here, but... where's the lake?",
  "Göl burada, Kemal. Biz geç kaldık.": "The lake is here, Kemal. We're the ones who are late.",
  "Hoş geldiniz hocam. Soyunma odası sağda, giysi askıda.": "Welcome, Doctor. Locker room's on the right, suit's on the rack.",
  "Deniz! Gel, bir dakika konuşalım.": "Deniz! Come here, let's talk for a minute.",
  "Beni duyuyorsun değil mi? Direklerin üstünde frekansları yazıyor.": "You can hear me, right? The frequencies are marked above the pylons.",
  "Tuzun içinde bir şeyler yürüyor.": "Something is walking inside the salt.",
  "Kim var orada? Arka taraftayım!": "Who's there? I'm in the back!",
  "Yürüme yolu kopuk. Koşup atlaman gerekecek. Suya basma!": "The walkway's broken. You'll have to run and jump. Don't touch the water!",
  "Sustu! Hocam sustu! Asansör iniyor, binin hemen!": "It's quiet! Doctor, it's gone quiet! The elevator's coming down, get in!",
  "O şey direklerle aynı sesi çıkarıyor! Önce köşedeki kristalleri kırın hocam!": "That thing's making the same sound as the pylons! Break the crystals in the corners first, Doctor!",
};
const parse = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const kayitli = parse('tuz-ayar'), sec = l => l === 'tr' || l === 'en' ? l : null;
// Sıra: adres (#en, kayıt yapılamayan tarayıcılar için), kayıtlı seçim, dil seçeneğinden önceki kayıtlar (Türkçe), tarayıcı dili.
export const lang = sec(location.hash.slice(1)) || sec(kayitli?.lang) || (kayitli || parse('tuz-kayit') ? 'tr' : /^tr\b/i.test(navigator.language || '') ? 'tr' : 'en');
export const missing = new Set(); const memo = new Map();
export function tr(s) {
  if (lang === 'tr' || !s || typeof s !== 'string') return s; let r = memo.get(s); if (r !== undefined) return r;
  r = EN[s]; if (r === undefined) { const n = s.match(/\d+/g), k = n && EN[s.replace(/\d+/g, '#')]; if (k) { let i = 0; r = k.replace(/#/g, () => n[i++]); } else { r = s; if (/\p{L}{3}/u.test(s)) missing.add(s); } }
  if (memo.size > 2000) memo.clear(); memo.set(s, r); return r;
}
/* sayfadaki durağan metinler */
document.documentElement.lang = lang; document.title = tr('Tuzun Altında');
if (lang !== 'tr') { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode, s = n.data.trim(); if (!s || n.parentElement.closest('script,style,[data-raw]')) continue; n.data = n.data.replace(s, () => tr(s)); } }
