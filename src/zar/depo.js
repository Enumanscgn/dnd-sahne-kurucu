// Tarayici deposu + ayni tarayicidaki pencereler arasi haber
import OBR from '@owlbear-rodeo/sdk';
import { ANAHTAR } from './kural.js';
export const SURE = 2900; // zarlarin durmasi, ms
const K = a => `${ANAHTAR}/${OBR.room.id}/${a}`;
export const oku = (a, y) => { try { return JSON.parse(localStorage.getItem(K(a))) ?? y; } catch { return y; } };
export const yaz = (a, v) => { try { localStorage.setItem(K(a), JSON.stringify(v)); return true; } catch { return false; } };
export const hat = () => new BroadcastChannel(K('hat'));
