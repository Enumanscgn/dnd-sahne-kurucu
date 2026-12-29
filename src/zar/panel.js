import OBR from '@owlbear-rodeo/sdk';
import { STAT, STAT_TR, BECERI, TARIF, bosKarakter, duzelt, coz, at, yenidenAt, kritikMi, bonus, kisa, isaret, buyuDC, formul, dokum } from './kural.js';
import { eslesen, birlestir, fark } from './kagit.js';
import { ONEK, el, cizim as ciziz, zarIs, isabetB, hasarB, kurtS, dcS, soyle, dene, gonder, pencereAc, ZAR_TIP, tipim } from './arayuz.js';
import { ayrintiKoy } from './paylas.js';
import { oku, yaz, hat, SURE } from './depo.js';
const $ = i => document.getElementById(i);
let dm = false, ben = '', oyuncular = [], oda = {}, sec = '', yon = 0, krit = false, taslak = null, sonAtis = null, mesgul = false;
const ayar = () => oku('ayar', {}), ayarla = o => yaz('ayar', { ...ayar(), ...o });

// Karakterler odada durur (herkes gorur). DM'in gizli dusmanlari yalniz kendi tarayicisinda.
const gizliler = () => dm ? oku('gizli', []).map(duzelt).filter(Boolean) : [];
const tum = () => [...Object.entries(oda).filter(([k]) => k.startsWith(ONEK)).map(([, v]) => duzelt(v)).filter(Boolean).sort((a, b) => a.ad.localeCompare(b.ad, 'tr')), ...gizliler().map(k => ({ ...k, gizli: true }))];
const hepsi = () => tum().filter(k => dm || !k.shp || k.shp === ben); // oyuncu yalniz kendininkini ve sahipsizleri gorur
const K = () => hepsi().find(k => k.id === sec) || null;
async function kaydet(k, gizli) {
  const t = duzelt(k), G = oku('gizli', []).filter(x => x.id !== t.id);
  if (!gizli) {
    const b = new Blob([JSON.stringify({ ...await OBR.room.getMetadata(), [ONEK + t.id]: t })]).size; if (b > 15500) throw new Error('Odada yer kalmadı. Kullanılmayan bir karakteri sil');
    await OBR.room.setMetadata({ [ONEK + t.id]: t });
  } else { if (!yaz('gizli', [...G, t])) throw new Error('Tarayıcı kaydetmeye izin vermedi'); if (oda[ONEK + t.id]) await OBR.room.setMetadata({ [ONEK + t.id]: undefined }); return; }
  yaz('gizli', G);
}

// ---- atis
async function yolla(r) {
  if (mesgul) return; mesgul = true;
  try { r.gizli = dm && $('gizli').checked; await gonder(r); } finally { setTimeout(() => { mesgul = false; }, 350); }
  const b = ayar().hizli ? 0 : SURE;
  setTimeout(() => { sonAtis = r; if (r.sal) krit = kritikMi(r); ciz(); }, b);
}
const atisYap = dene(async tarif => {
  const k = K(), r = at(tarif(), k, { yon, ek: $('ek').value, krit }); await yolla(r);
  if (r.tur === 'd20') { yon = 0; if (!$('sabit').checked) $('ek').value = ''; ayarla({ ek: $('ek').value }); ciz(); }
});
const dugme = (ad, alt, tarif, c = '') => el('button', { className: 'at ' + c, onclick: () => atisYap(tarif) }, el('span', {}, ad), alt ? zarIs(alt) : null);
const guvenliKisa = f => { try { return kisa(f()); } catch { return '?'; } };
// Zar cizimleri: [dis cizgi, ic cizgiler, sayinin y yeri]
const SEKIL = { 4: ['M20 4L37 34H3z', '', 29], 6: ['M7 7h26v26H7z', '', 24.5], 8: ['M20 2l17 18-17 18L3 20z', 'M3 20h34', 17.5], 10: ['M20 3l17 15v5L20 37 3 23v-5z', 'M20 3l9 19-9 6-9-6zM3 23l8-1m26 1l-8-1m-9 6v9', 21.5], 12: ['M20 2l13 5 5 13-5 13-13 5-13-5-5-13 5-13z', 'M20 10l10 7-4 12H14l-4-12zM20 2v8m18 10l-8-3m3 16l-7-4M7 33l7-4M2 20l8-3', 25], 20: ['M20 2l16 9v18l-16 9-16-9V11z', 'M20 9l11 18H9zM20 2v7M4 11l16-2 16 2M4 29l5-2-5-16m32 18l-5-2 5-16M9 27l11 11 11-11', 25], 100: ['M20 3l17 15v5L20 37 3 23v-5z', 'M20 3l9 19-9 6-9-6zM3 23l8-1m26 1l-8-1m-9 6v9', 21.5] };
const zarSekli = d => { const [a, b, y] = SEKIL[d]; return ciziz('svg', { viewBox: '0 0 40 40', 'aria-hidden': 'true' }, ciziz('path', { d: a, class: 'dis' }), ciziz('path', { d: b, class: 'ic' }), ciziz('text', { x: 20, y, style: d === 100 ? 'font-size:9.5px' : d > 9 ? 'font-size:11px' : '' }, d === 100 ? '%' : String(d))); };

// Zar secimi: uc zar herkese, dorduncusu yalniz DM'e. Secince yalniz secenin ekraninda bir deneme atisi oynar
function tipCiz() { $('tipler').replaceChildren(...Object.entries(ZAR_TIP).filter(([t]) => dm || t !== '4').map(([t, ad]) => el('button', { title: `Atışların herkeste ${ad} ile görünür`, onclick: () => tipSec(+t) }, el('img', { src: `doku/zar-${t}.webp`, alt: '', width: 72, height: 72 }), el('span', {}, ad)))); [...$('tipler').children].forEach((b, i) => b.setAttribute('aria-pressed', String(tipim() === i + 1))); $('tipler').classList.toggle('dort', dm); }
const tipSec = dene(async t => { ayarla({ tip: t }); tipCiz(); if (!ayar().hizli) await gonder({ ...at(TARIF.serbest(null, '1d20')), ...(K() && { renk: K().renk }), kim: 'Deneme', ne: ZAR_TIP[t], gizli: true, deneme: true }); });

function ciz() {
  const L = hepsi(), k = K(); if (!k && sec) { sec = ''; yaz('sec', ''); }
  $('kim').replaceChildren(el('option', { value: '' }, L.length ? 'Karakterini seç' : 'Zar Paneli'), ...L.map(x => el('option', { value: x.id }, (x.ad || 'Adsız') + (x.gizli ? ' (gizli)' : '')))); $('kim').value = sec;
  $('duzenle').hidden = $('pdfB').hidden = $('kagitAc').hidden = !k; $('karsila').hidden = !!k; $('k').hidden = !k; $('kritikKutu').checked = krit;
  for (const b of $('yon').children) b.setAttribute('aria-pressed', String(+b.dataset.y === yon));
  if (k) {
    document.body.style.setProperty('--r', k.renk);
    const B = f => isaret(bonus(f())); document.body.classList.toggle('krit', krit);
    $('sal').replaceChildren(...k.sal.map(a => { const ad = a.ad || 'Saldırı'; return el('div', { className: 'cift' }, a.kurt ? kurtS(ad, a.kurt) : isabetB(ad, B(() => TARIF.saldiri(k, a)), () => atisYap(() => TARIF.saldiri(K(), a))), a.zar ? hasarB(ad, guvenliKisa(() => TARIF.hasar(k, a)), () => atisYap(() => TARIF.hasar(K(), a))) : null); }),
      ...(k.buyu ? [el('div', { className: 'cift' }, isabetB('Büyü saldırısı', B(() => TARIF.buyu(k)), () => atisYap(() => TARIF.buyu(K()))), dcS(buyuDC(k)))] : []));
    if (!k.sal.length && !k.buyu) $('sal').append(el('small', {}, 'Silah yok. Kalem düğmesinden ekle.'));
    $('ozelB').hidden = !k.ozel.length; $('ozel').replaceChildren(...k.ozel.map(o => el('div', { className: 'cift' }, el('div', { className: 'at' }, el('span', {}, o.ad || 'Yetenek')), hasarB(o.ad || 'Yetenek', guvenliKisa(() => TARIF.ozel(k, o)), () => atisYap(() => TARIF.ozel(K(), o)), o.tur === 'hasar' ? 'hasar' : ''))));
    $('cok').replaceChildren(dugme('Sıra zarı', B(() => TARIF.inisiyatif(k)), () => TARIF.inisiyatif(K())), dugme('Ölüm zarı', ' ', () => TARIF.olum(K())));
    $('stat').replaceChildren(...STAT.map(s => el('div', { title: STAT_TR[s] }, el('button', { className: 'ust1', onclick: () => atisYap(() => TARIF.stat(K(), s)) }, el('span', {}, s), zarIs(B(() => TARIF.stat(k, s)))), el('button', { className: 'kurt' + (k.kur.includes(s) ? ' usta' : ''), title: `${STAT_TR[s]} kurtarma (saving throw)`, onclick: () => atisYap(() => TARIF.kurtarma(K(), s)) }, 'kurtarma', el('em', { className: 'z' }, B(() => TARIF.kurtarma(k, s)))))));
    $('bec').replaceChildren(...BECERI.map(([b, , tr]) => { const d = dugme(b, B(() => TARIF.beceri(k, b)), () => TARIF.beceri(K(), b), k.bec[b] >= 1 ? 'usta' + (k.bec[b] > 1 ? ' cok' : '') : ''); d.firstChild.append(el('small', {}, tr)); return d; }));
  }
  const now = Date.now(), g = oku('gecmis', []).filter(r => r.an <= now);
  $('ilham').hidden = !(sonAtis && sonAtis.tur === 'd20' && !sonAtis.ilham && sonAtis.zar.some(z => z.d === 20));
  $('gecmis').replaceChildren(...g.slice(0, 15).map(r => { const at = r.zar.filter(z => z.b).map(z => z.g || z.s), x = el('div', { className: 'g' + (r.isik > 0 ? ' iyi' : r.isik < 0 ? ' kotu' : ''), title: dokum(r) }, el('div', {}, r.kim ? el('b', {}, r.kim + '  ') : null, r.ne + (r.krit ? ', kritik' : '') + (r.gizli ? ' (gizli)' : '')), el('div', { className: 'f' }, formul(r), at.length ? ` (diğer zar ${at.join(', ')})` : '', r.son ? ' ' + r.son.replace('!', '') : ''), el('strong', {}, String(r.toplam).replace('-', '−'))); x.style.setProperty('--r', r.renk); return x; }), ...(g.length ? [] : [el('small', {}, 'Henüz zar atılmadı.')]));
}

// ---- duzenleme
const alan = (ad, x) => el('label', { className: 'alan' }, el('span', {}, ad), x);
const kutu = (v, f, o = {}) => el('input', { value: v, oninput: e => f(e.target.value), ...o });
const sayi = (v, f, az = -99, cok = 99) => kutu(v, x => f(parseInt(x, 10) || 0), { type: 'number', min: az, max: cok });
const tik = (ad, v, f) => el('label', { className: 'tik' }, el('input', { type: 'checkbox', checked: v, onchange: e => f(e.target.checked) }), ad);
const secim = (v, L, f) => { const s = el('select', { onchange: e => f(e.target.value) }, ...L.map(([a, b]) => el('option', { value: a }, b))); s.value = v; return s; };
const statlar = bos => [['', bos], ...STAT.map(s => [s, `${s} (${STAT_TR[s]})`])];
const DERECE = [[0, 'Yok'], [.5, 'Yarım'], [1, 'Proficiency'], [2, 'Expertise']];
function duzenle(k, gizli = false) { taslak = { k: structuredClone(k), gizli }; $('zarlar').hidden = true; $('form').hidden = false; formCiz(); scrollTo(0, 0); }
function kapat() { taslak = null; $('zarlar').hidden = false; $('form').hidden = true; ciz(); scrollTo(0, 0); }
function formCiz() {
  const { k } = taslak, sil = (L, i) => el('button', { className: 'iki kucuk', onclick: () => { L.splice(i, 1); formCiz(); } }, 'Sil');
  $('alanlar').replaceChildren(
    el('div', { className: 'izgara2' }, alan('Ad', kutu(k.ad, v => { k.ad = v; }, { maxLength: 40 })), alan('Seviye', sayi(k.sv, v => { k.sv = v; }, 1, 20))),
    alan('Zar rengi', kutu(k.renk, v => { k.renk = v; }, { type: 'color' })),
    el('h2', {}, 'Statlar'), el('small', {}, 'Büyük sayıyı yaz (16 gibi), +3 kendiliğinden hesaplanır. Kutucuk: kurtarmada Proficiency var.'),
    el('div', { className: 'izgara3' }, ...STAT.map(s => el('div', {}, alan(`${s}, ${STAT_TR[s]}`, sayi(k.stat[s], v => { k.stat[s] = v; }, 1, 30)), tik('Kurtarma', k.kur.includes(s), v => { k.kur = v ? [...k.kur, s] : k.kur.filter(x => x !== s); })))),
    el('h2', {}, 'Beceriler'), el('div', { className: 'izgara2' }, ...BECERI.map(([b, s, tr]) => alan(`${b} (${s}), ${tr}`, secim(String(k.bec[b] || 0), DERECE, v => { if (+v) k.bec[b] = +v; else delete k.bec[b]; })))),
    el('h2', {}, 'Silahlar ve zar isteyen büyüler'),
    ...k.sal.map((a, i) => el('fieldset', {}, el('div', { className: 'izgara2' }, alan('Ad', kutu(a.ad, v => { a.ad = v; }, { placeholder: 'Longsword' })), alan('Stat', secim(a.stat, statlar('Yok'), v => { a.stat = v; })), alan('Hasar zarı', kutu(a.zar, v => { a.zar = v; }, { placeholder: '1d8' })), alan('Hasar türü', kutu(a.tur, v => { a.tur = v; }, { placeholder: 'Slashing' }))),
      tik('İsabete Proficiency ekle', a.us, v => { a.us = v; }), tik('Hasara stat ekle (büyülerde genelde kapalı)', a.hs, v => { a.hs = v; }),
      el('details', {}, el('summary', {}, 'Ek ayarlar'), el('div', { className: 'izgara2' }, alan('İsabet eki (+1 silah)', sayi(a.ek, v => { a.ek = v; })), alan('Hasar eki', sayi(a.hek, v => { a.hek = v; })), alan('Kritik kaçtan başlar', sayi(a.krit, v => { a.krit = v; }, 2, 20)), alan('Hasar zarı en az', sayi(a.min, v => { a.min = v; }, 1, 6)), alan('Hedef kurtarma atıyorsa', kutu(a.kurt || '', v => { a.kurt = v; }, { placeholder: 'DEX DC 13', maxLength: 20 })))), sil(k.sal, i))),
    el('button', { className: 'iki', onclick: () => { k.sal.push({ ad: '', stat: 'STR', us: true, ek: 0, zar: '1d8', hs: true, hek: 0, tur: '', krit: 20, min: 1 }); formCiz(); } }, '+ Silah ya da büyü'),
    alan('Büyü statı', secim(k.buyu, statlar('Büyü yok'), v => { k.buyu = v; })),
    el('h2', {}, 'Özel düğmeler'), el('small', {}, 'Özel yetenek ve alt sınıf için. Zara STR, DEX, CON, INT, WIS, CHA, PB ve SV (seviye) yazabilirsin: 1d10+SV ya da 1d20+CHA+PB.'),
    ...k.ozel.map((o, i) => el('fieldset', {}, el('div', { className: 'izgara2' }, alan('Ad', kutu(o.ad, v => { o.ad = v; }, { placeholder: 'Second Wind' })), alan('Zar', kutu(o.zar, v => { o.zar = v; }, { placeholder: '1d10+SV' }))), alan('Türü', secim(o.tur, [['diger', 'İyileşme ya da başka zar'], ['hasar', 'Hasar (kritikte zar iki kat)'], ['d20', 'd20 atışı (avantaj işler)']], v => { o.tur = v; })), sil(k.ozel, i))),
    el('button', { className: 'iki', onclick: () => { k.ozel.push({ ad: '', zar: '', tur: 'diger' }); formCiz(); } }, '+ Özel düğme'),
    el('h2', {}, 'Diğer'), el('div', { className: 'izgara2' }, alan('Kurtarma eki', sayi(k.kurEk, v => { k.kurEk = v; })), alan('Initiative eki', sayi(k.iniEk, v => { k.iniEk = v; }))),
    tik('Halfling şansı: d20 1 gelirse yeniden atılır', k.sans, v => { k.sans = v; }),
    dm ? alan('Kimin karakteri? Kağıdını o oyuncu ve sen görürsünüz', secim(k.shp || '', [['', 'Herkes görsün'], ...oyuncular.map(p => [p.id, p.name]), ...(k.shp && !oyuncular.some(p => p.id === k.shp) ? [[k.shp, 'Şu an odada olmayan oyuncu']] : [])], v => { k.shp = v; })) : '',
    dm ? tik('Yalnız bende dursun (düşman). Oyuncular listede görmez', taslak.gizli, v => { taslak.gizli = v; }) : null ?? '');
  $('kod').value = ''; $('sil').onclick = () => { $('sil').textContent = 'Emin misin? Silmek için yine bas'; $('sil').onclick = dene(silK); }; $('sil').textContent = 'Karakteri sil'; $('sil').hidden = !hepsi().some(x => x.id === k.id);
}
async function silK() { const id = taslak.k.id; yaz('gizli', oku('gizli', []).filter(x => x.id !== id)); if (oda[ONEK + id]) await OBR.room.setMetadata({ [ONEK + id]: undefined }); delete oda[ONEK + id]; sec = ''; yaz('sec', ''); kapat(); }
const bitir = dene(async () => {
  const k = duzelt(taslak.k); if (!k.ad) throw new Error('Karaktere ad ver');
  for (const a of k.sal) if (a.zar) try { coz(a.zar, k); } catch (e) { throw new Error(`${a.ad || 'Silah'}: ${e.message}`); }
  for (const o of k.ozel) try { coz(o.zar, k); } catch (e) { throw new Error(`${o.ad || 'Özel düğme'}: ${e.message}`); }
  if (!dm && !k.shp) k.shp = ben; await kaydet(k, taslak.gizli); oda = await OBR.room.getMetadata(); sec = k.id; yaz('sec', sec); kapat(); soyle(`${k.ad} kaydedildi`, 'SUCCESS');
});

// ---- D&D Beyond kagidi. Ayni adli karakter varsa yenilenir, yoksa yeni acilir.
const kagitAl = dene(async dosya => {
  if (!dosya) return; if (taslak) throw new Error('Önce düzenlemeyi kaydet ya da vazgeç');
  $('pdfDurum').textContent = 'Kağıt okunuyor...';
  try {
    const { oku: pdfOku } = await import(new URL(`pdf.js?v=${SURUM}`, import.meta.url).href), { k: y, d } = await pdfOku(dosya);
    oda = await OBR.room.getMetadata(); const e = eslesen(tum(), y), k = e ? birlestir(e, y) : y; if (!dm) k.shp = ben; k.kv = ayrintiKoy(k.id, d);
    await kaydet(k, !!e?.gizli); oda = await OBR.room.getMetadata(); sec = k.id; yaz('sec', sec); ciz(); hat().postMessage({ kagit: k.id });
    $('pdfDurum').textContent = e ? `${k.ad} güncellendi: ${fark(e, k)}` : `${k.ad} eklendi, seviye ${k.sv}`; soyle($('pdfDurum').textContent, 'SUCCESS');
  } catch (x) { $('pdfDurum').textContent = ''; throw x; } finally { $('pdf').value = ''; }
});

OBR.onReady(async () => {
  dm = await OBR.player.getRole() === 'GM'; ben = await OBR.player.getId(); oyuncular = await OBR.party.getPlayers(); OBR.party.onChange(p => { oyuncular = p; }); oda = await OBR.room.getMetadata(); sec = oku('sec', ''); const a = ayar();
  $('dm').hidden = !dm; $('gizli').checked = dm && !!a.gizli; $('gizli').onchange = e => { ayarla({ gizli: e.target.checked }); };
  $('sabit').checked = !!a.sabit; $('ek').value = a.sabit ? a.ek || '' : ''; $('sabit').onchange = e => ayarla({ sabit: e.target.checked, ek: $('ek').value }); $('ek').onchange = e => ayarla({ ek: e.target.value });
  $('hizli').checked = !a.hizli; $('hizli').onchange = e => ayarla({ hizli: !e.target.checked });
  for (const b of $('yon').children) b.onclick = () => { yon = +b.dataset.y; ciz(); };
  for (const b of $('ekler').querySelectorAll('button')) b.onclick = () => { $('ek').value = $('ek').value.trim() === b.textContent ? '' : b.textContent; ayarla({ ek: $('ek').value }); };
  $('kritikKutu').onchange = e => { krit = e.target.checked; ciz(); }; $('kim').onchange = e => { sec = e.target.value; yaz('sec', sec); krit = false; ciz(); };
  $('kagitAc').onclick = dene(async () => { await pencereAc(sec, { kucuk: true }); OBR.action.close(); }); $('duzenle').onclick = () => { const k = K(); duzenle(k, !!k.gizli); }; for (const b of document.querySelectorAll('.yeni')) b.onclick = () => duzenle(bosKarakter()); $('kaydet').onclick = bitir; $('vazgec').onclick = kapat;
  $('pdf').onchange = e => kagitAl(e.target.files[0]); addEventListener('dragover', e => { e.preventDefault(); document.body.classList.add('birakiliyor'); }); addEventListener('dragleave', e => { if (!e.relatedTarget) document.body.classList.remove('birakiliyor'); });
  addEventListener('drop', e => { e.preventDefault(); document.body.classList.remove('birakiliyor'); kagitAl(e.dataTransfer.files[0]); });
  $('kodVer').onclick = () => { $('kod').value = JSON.stringify(duzelt(taslak.k)); $('kod').select(); navigator.clipboard?.writeText($('kod').value).then(() => soyle('Kod kopyalandı', 'SUCCESS'), () => {}); };
  $('kodAl').onclick = dene(() => { let j; try { j = JSON.parse($('kod').value); } catch { throw new Error('Kod okunamadı, tamamını yapıştır'); } const k = duzelt(j); if (!k?.ad) throw new Error('Bu bir karakter kodu değil'); taslak.k = { ...k, id: taslak.k.id }; formCiz(); soyle('Kod yüklendi, şimdi Kaydet\'e bas', 'INFO'); });
  $('zarSec').replaceChildren(...[4, 6, 8, 10, 12, 20, 100].map(d => el('button', { onclick: () => atisYap(() => TARIF.serbest(K(), `1d${d}`)), title: `d${d}`, ariaLabel: `d${d}` }, zarSekli(d))));
  const s = () => atisYap(() => TARIF.serbest(K(), $('serbest').value)); $('serbestAt').onclick = s; $('serbest').onkeydown = e => { if (e.key === 'Enter') s(); };
  $('ilham').onclick = dene(async () => { const r = yenidenAt(sonAtis); if (r) { sonAtis = null; $('ilham').hidden = true; await yolla(r); } });
  OBR.room.onMetadataChange(m => { oda = m; if (!taslak) ciz(); }); OBR.player.onChange(p => { const y = p.role === 'GM'; if (y !== dm) location.reload(); });
  hat().onmessage = ({ data }) => { if (data === 'gecmis') setTimeout(() => { if (!taslak) ciz(); }, (ayar().hizli ? 0 : SURE + 600) + 30); };
  tipCiz(); ciz(); $('govde').hidden = false;
});
