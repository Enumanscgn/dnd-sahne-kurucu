# Sahne Kurucu

Owlbear Rodeo eklentisi. Bir `.uvtt` haritasını duvarları, kapıları ve tokenleriyle tek seferde sahneye çevirir. Token listesi yazıyla verilir (`3 zombi`), görsel kullanıcının kendi Owlbear kütüphanesinden gelir. Can ve AC bilgisi Clash!, görüş ve duvarlar Smoke & Spectre ile uyumludur.

Kullanım: boş bir sahne aç, `.uvtt` dosyasını eklentiye bırak.
- **Açık sahneye kur**: harita, duvar ve tokenleri açık sahneye koyar, ikinci sahne oluşturmaz. Sahnede haritanın resmi varsa onu kullanır, yoksa yükleyip listeden seçtirir.
- **Yeni sahne olarak yükle**: haritayı ayrı bir sahne olarak yükler.

Eklenti adresi: `https://enumanscgn.github.io/dnd-sahne-kurucu/manifest.json`

Derleme: `npm install && npm run build`

Canavar can ve AC değerleri System Reference Document 5.2.1'den alınmıştır (Wizards of the Coast LLC, CC-BY-4.0, https://creativecommons.org/licenses/by/4.0/).

# Zar Paneli

Aynı depodaki ikinci eklenti (`src/zar`, `docs/zar`). Herkes karakterini seçip düğmeye basar, bonus kendiliğinden eklenir, 3 boyutlu zar ve sonuç odadaki herkesin ekranında çıkar. Sahne Kurucu'dan bağımsızdır, oyuncular onun DM araçlarını görmez.

Eklenti adresi: `https://enumanscgn.github.io/dnd-sahne-kurucu/zar/manifest.json`

- Karakterler Owlbear odasında durur (oda verisi, toplam 16 kB). Bu depoda karakter bilgisi yoktur.
- "Gizli at" sonucu ağa hiç göndermez, yalnız atan görür. "Yalnız bende dursun" işaretli düşmanlar DM'in tarayıcısında kalır.
- `kural.js` hesap (5.5e 2024), `panel.js` arayüz, `arka.js` herkeste açık duran dinleyici, `sahne.js` 3 boyutlu zar. Sayı önce `crypto` ile çekilir, animasyon o sayıda durur.
- Sınama: `node --test test/*.mjs`. Yalnız derleme: `./yayinla.sh --derle`. Yayın: `./yayinla.sh "mesaj"`.

- `kagit.js`, `pdf.js`: D&D Beyond'un resmi "Export to PDF" dosyasını tarayıcıda okur, dosya hiçbir yere gönderilmez. Aynı adlı karakter yenilenir, elle eklenen düğme ve silahlar kalır. D&D Beyond sunucusuna istek atılmaz: resmi API yok, kullanım şartları izinsiz veri çekmeyi yasaklıyor.

3B zar: three.js ve cannon-es (MIT). PDF okuma: pdf.js (Apache-2.0).
