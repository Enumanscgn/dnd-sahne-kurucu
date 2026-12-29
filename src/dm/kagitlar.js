// Odadaki karakterler ve bu tarayicidaki kagit ayrintilari (Zar Paneli ile ayni oda verisi, ayni depo)
import { duzelt } from '../zar/kural.js';
import { ONEK } from '../zar/arayuz.js';
import { ayrintiAl } from '../zar/paylas.js';
export const karakterler = oda => Object.entries(oda || {}).filter(([a]) => a.startsWith(ONEK)).map(([, v]) => duzelt(v)).filter(k => k?.ad).map(k => ({ id: k.id, ad: k.ad, kag: k.kag, kv: k.kv, d: ayrintiAl(k) }));
