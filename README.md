# Sahne Kurucu

Owlbear Rodeo eklentisi. Bir `.uvtt` haritasını duvarları, kapıları ve tokenleriyle tek seferde sahneye çevirir. Token listesi yazıyla verilir (`3 zombi`), görsel kullanıcının kendi Owlbear kütüphanesinden gelir. Can ve AC bilgisi Clash!, görüş ve duvarlar Smoke & Spectre ile uyumludur.

Kullanım: boş bir sahne aç, `.uvtt` dosyasını eklentiye bırak.
- **Açık sahneye kur**: harita, duvar ve tokenleri açık sahneye koyar, ikinci sahne oluşturmaz. Sahnede haritanın resmi varsa onu kullanır, yoksa yükleyip listeden seçtirir.
- **Yeni sahne olarak yükle**: haritayı ayrı bir sahne olarak yükler.

Eklenti adresi: `https://enumanscgn.github.io/dnd-sahne-kurucu/manifest.json`

Derleme: `npm install && npm run build`

Canavar tokenleri Clash! kağıdı dolu gelir (statlar, kurtarmalar, hamleler). Clash!'in kendi "Search Monster Data" verisi 2014 sürümüdür, onun yerine `docs/canavar-detay.json` (SRD 5.2.1, 2024, 330 canavar) kullanılır. Dosya `python3 arac/canavar_cikar.py monsters-A-Z.md animals.md` ile üretilir. Tokende canavarın SRD adı `io.github.enumanscgn.sahne/canavar` alanında durur. "Sahnedeki canavarların bilgilerini 2024'e güncelle" eski ya da Clash!'ten elle doldurulmuş tokenleri düzeltir.

Canavar bilgileri System Reference Document 5.2.1'den alınmıştır (Wizards of the Coast LLC, CC-BY-4.0, https://creativecommons.org/licenses/by/4.0/).

## DM Ekranı

Sahne Kurucu'nun parçası (`src/dm`, `docs/dm`), pencere yalnız DM'de açılır. Açık sahnede canavar ya da oyuncu varken haritanın sağında durur, bütün canavarların kağıdını gösterir.

- `arka.js` arka plan sayfası: canavar varsa pencereyi açar, kalmayınca kapatır. `pencere.js` yer ve boy (kapalı ayraç, dar, geniş), tarayıcıda kalır. `ekran.js` arayüz. `liste.js` tokenleri kağıtla eşler.
- Veri `docs/canavar-detay.json`. Eşleme sırası: tokendeki `io.github.enumanscgn.sahne/canavar`, sonra birebir ad, sonra Clash!'te tokene elle yazılmış kağıt. Hiçbiri yoksa DM listeden seçer, seçim tokene yazılır. Clash! Import'unun 2014 değerleri kullanılmaz.
- Zar: `liste.js` içindeki `zarla` hamle metnindeki isabet, hasar ve diğer zarları bulur, kırmızı yazılır, basılınca `src/zar/kural.js` ile atılıp Zar Paneli'nin yayın kanalına gider (Zar Paneli odada açık olmalı). Yalnız saldırı hasarı kritikte iki kat olur, kurtarma zarlı hasar olmaz. "Gizli" ilk açılışta işaretlidir, atışı yalnız DM görür. `test/dm.test.mjs` 330 canavarın bütün zarlarını sınar.
- Can Clash!'in token verisindedir. Cana basınca açılan kutu `canDegis` ile aynı veriye yazar: hasar önce geçici candan gider, can 0'ın altına ve en çok canın üstüne çıkmaz. Görünüş `docs/zar/tema.css` ile ortaktır. Zar sahnesine yerini `hat()` ile bildirir.
- Oyuncular: `oyuncu.js` Zar Paneli'ndeki karakteri haritadaki tokenle eşler (tokendeki `io.github.enumanscgn.sahne/karakter`, yoksa ad, belirsizse eşlemez, DM elle bağlar). `arka.js` yalnız DM'in tarayıcısında kağıttaki en çok canı ve AC'yi tokene yazar (`…/kagitCan` en son yazılan değerler). Şu anki can tokende kalır, seviye atlayınca aradaki fark eklenir. Kağıt ayrıntısı `kagitlar.js` ile Zar Paneli'nin deposundan okunur, DM'in tarayıcısına gelmediyse bekler. Yeni sahneye konan token canı dolu başlar.
- Can çubuğu: `cubuk.js` hesaplar, `arka.js` her tarayıcıda token altına yerel çizer (sahneye kaydedilmez). DM hepsinde `20/52` görür, gizli token soluktur. Oyuncu canavarda yalnız doluluğu görür, sayı görmez; gizli tokende hiçbir şey görmez. Clash!'in kendi çubuğu ayarlarından kapalı olmalı ("Disable HP Bars on Tokens"), yoksa iki çubuk üst üste gelir. Clash!'in "Show HP Numbers instead of Bar" seçeneği kullanılmaz, `/` işaretini bozuk kutu çiziyor.

# Zar Paneli

Aynı depodaki ikinci eklenti (`src/zar`, `docs/zar`). Herkes karakterini seçip düğmeye basar, bonus kendiliğinden eklenir, 3 boyutlu zar ve sonuç odadaki herkesin ekranında çıkar. Sahne Kurucu'dan bağımsızdır, oyuncular onun DM araçlarını görmez.

Eklenti adresi: `https://enumanscgn.github.io/dnd-sahne-kurucu/zar/manifest.json`

- Karakterler Owlbear odasında durur (oda verisi, toplam 16 kB). Bu depoda karakter bilgisi yoktur.
- "Gizli at" sonucu ağa hiç göndermez, yalnız atan görür. "Yalnız bende dursun" işaretli düşmanlar DM'in tarayıcısında kalır.
- `kural.js` hesap (5.5e 2024), `panel.js` arayüz, `arka.js` herkeste açık duran dinleyici, `sahne.js` 3 boyutlu zar. Sayı önce `crypto` ile çekilir, animasyon o sayıda durur.
- Sınama: `node --test test/*.mjs`. Yalnız derleme: `./yayinla.sh --derle`. Yayın: `./yayinla.sh "mesaj"`.

- `kagit.js`, `pdf.js`: D&D Beyond'un resmi "Export to PDF" dosyasını tarayıcıda okur, dosya hiçbir yere gönderilmez. Aynı adlı karakter yenilenir, elle eklenen düğme ve silahlar kalır. D&D Beyond sunucusuna istek atılmaz: resmi API yok, kullanım şartları izinsiz veri çekmeyi yasaklıyor.

- Zar sahnesi: `fizik.js` atışı önceden hesaplar, `govde.js` zarın gövdesi, malzemesi ve oyma rakamları, `gurultu.js` duman ve çatlak dokusu, `isik.js` yansıyan oda, `parcacik.js` toz ve kıvılcım, `olay.js` 20 ve 1'in parçaları (alev, kırılma, güneş).
- Zar tipleri `tipler.js` içinde: 1 Duman Taşı (20'de alev ve mühür, 1'de parçalanır), 2 Oyma Kemik (20'de el yazması güneş, 1'de mürekkebe erir, yere iz bırakmaz), 3 Dövme Demir (20'de kızgın damga, 1'de paslanıp dökülür), 4 Karanlık Göz (yalnız DM, 20'de arkasında dev bir göz açılır, 1'de boşluk zarı yutar, perdeleri `karanlik.js`). Temalı beş zar `tema.js` içinde, yüzeyleri ve renkleri `yuzey.js`, 20'nin perdeleri `tema-perde.js` ve `orman.js`: 5 Orman Kalbi (20'de filiz ve çiçek, 1'de kurur), 6 Vampir Kanı (içindeki kan çalkalanır, 20'de kan ayı ve yarasalar, 1'de cam çatlar, kan yaprağa akar), 7 Gölge Hançeri (havada kaybolur, 20'de ortalık loşlaşır, yerden iki gözlü bir gölge tüter, ekrana doğru gelip dağılır, 1'de geriye saplanmış hançer kalır), 8 Gönül Taşı (20'de gül açar, 1'de kalp gibi ikiye kırılır), 9 Ejder Nefesi (20'de ateşten kanatlar, 1'de kül olur). 4 ve sonrasının rengi temanındır, oyuncunun zar rengi yalnız ilk üçünü boyar. Uçuşan yaprak, gül yaprağı ve yarasalar `ucusan.js`. Yeni zar eklemek: `TEMA`, `YUZEY`, `TEMALI`, `ZAR_TIP`, `ZAR_SIRA`, `sahne.html` içindeki `.tN` ve `doku/zar-N.webp`. Panelin "Zarın" bölümünden seçilir, tarayıcıda `ayar.tip` olarak kalır, `gonder` her atışa `tip` ekler, herkes o zarla görür. `arka.js` DM'i 4 ile başlatır, DM olmayanda 4'ü 1'e çevirir. Seçince yalnız seçenin ekranında `deneme` atışı oynar, geçmişe yazılmaz. Sahne önce atılan zarın gölgelendiricilerini derler (`&t=`), öbürlerini boşta. Alev ve ışık oyuncunun renginde yanar, sarı kullanılmaz. Panel resimleri `docs/zar/doku/zar-N.webp`.
- Panel, defter ve kitabın ortak görünüşü `docs/zar/tema.css`. Kural: kırmızı sayı ve zar işareti basılınca zar atar, kahverengi sayı yalnız bilgidir. Parşömen ve deri dokuları `python3 arac/zar-doku.py` ile üretilir (`docs/zar/doku`).
- `pencere.js` Karakter Kağıdı: tek Owlbear penceresi, iki hal. Küçük defter yanda durur ve en sık atılan zarları tutar, kurdeleye ya da isme basınca aynı pencere kitaba dönüşür. Açık kalan defter odaya yeniden girince `arka.js` ile kendiliğinden gelir. Aynı adla yeniden açılan popover taşınır, içi yenilenmez. Yeri, boyu ve yakınlığı tarayıcıda kalır. Owlbear popover'ları (z 1300) her zaman modal'ın (z 1299) üstünde çizer. Bu yüzden zar sahnesi pencerelerin yerini `hat()` üzerinden sorar ve zarı boş yere düşürür (`kural.js` içindeki `bosYer`), yer yoksa kağıt atış süresince solar.
- `paylas.js`: kağıdın uzun metinleri 16 kB'lık odaya sığmaz. Oyuncunun tarayıcısında durur, odada yalnız özeti (`kv`) ve sahibi (`shp`) yazar. DM'in tarayıcısı eksik kağıdı yayın kanalından ister. Kağıdı yalnız sahibi ve DM'in arayüzü gösterir, bu bir görünüş kuralıdır, şifreleme değildir.
- `docs/zar/buyu.json`: SRD 5.2.1 büyü metinleri, `arac/buyu.py` ile üretilir.

3B zar: three.js ve cannon-es (MIT). PDF okuma: pdf.js (Apache-2.0). Yazı tipleri: Manufacturing Consent, Texturina, Alegreya (SIL OFL, `docs/zar/font`). Büyü metinleri: System Reference Document 5.2.1, Wizards of the Coast LLC, CC-BY-4.0.
