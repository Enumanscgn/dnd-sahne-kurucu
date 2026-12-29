#!/usr/bin/env python3
"""Zar Paneli'nin kitap dokulari: python3 arac/zar-doku.py  (numpy, scipy, pillow). Cikti docs/zar/doku/.
Kabartma yok: parsomen hafif lekeli, kenari yumusak yanik; deri duz. Resimler kutuya gerilir, lekeler yumusak oldugu icin bozulma gorunmez."""
import os, numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt as edt, gaussian_filter as G
from scipy.spatial import cKDTree
S = 2; C = os.path.join(os.path.dirname(__file__), '../docs/zar/doku/')
renk = lambda *c: np.array(c, np.float32) / 255
kar = lambda a, b, t: a + (b - a) * np.clip(t, 0, 1)[..., None]
def fbm(h, w, beta, seed):
    r = np.random.default_rng(seed); f = np.hypot(np.fft.fftfreq(h)[:, None], np.fft.rfftfreq(w)[None]); f[0, 0] = 1
    n = np.fft.irfft2(f ** (-beta / 2) * np.exp(2j * np.pi * r.random(f.shape)), s=(h, w)); n -= n.mean(); return (n / n.std()).astype(np.float32)
def zemin(w, h, p=0):
    H, W = (h + 2 * p) * S, (w + 2 * p) * S; Y, X = np.mgrid[0:H, 0:W].astype(np.float32); return X / S - p, Y / S - p
def yaz(ad, rgb, a, q=84):
    x = np.dstack([np.clip(rgb, 0, 1), np.clip(a, 0, 1)]) * 255; Image.fromarray((x + np.random.default_rng(1).random(x.shape) - .5).clip(0, 255).astype(np.uint8)).save(C + ad, quality=q, method=6)
def parsomen(x, y, x0, y0, x1, y1, to, kenar=.7, sirt=0, isik=(.3, -.1)):
    H, W = x.shape; w, h = x1 - x0, y1 - y0
    dd = np.maximum(np.maximum(x0 - x, x - x1), np.maximum(y0 - y, y - y1)) + fbm(H, W, 2.3, to) * kenar + .6; m = np.clip(.5 - dd * S * .7, 0, 1); ic = np.clip(-dd, 0, 999)
    n = fbm(H, W, 2.8, to + 1) * .8 + fbm(H, W, 2., to + 2) * .2; c = kar(renk(228, 206, 164), renk(210, 182, 135), np.clip(.42 + n * .24, 0, 1)) * (1 + fbm(H, W, 1., to + 3) * .007)[..., None]
    q = np.hypot((x - x0 - w * isik[0]) / w, (y - y0 - h * isik[1]) / h); c *= np.clip(1.05 - .15 * q ** 1.5, 0, 1.1)[..., None]
    k = np.clip(1 - ic / (24 + n * 6), 0, 1); c *= (1 - .28 * k ** 1.8)[..., None] ** np.array([.7, 1.05, 1.5], np.float32); c = kar(c, renk(70, 40, 20), np.clip(1 - ic / 1.8, 0, 1) * .6)
    if sirt: u = x1 - x if sirt > 0 else x - x0; c *= (1 - .42 * np.exp(-u / 9) - .16 * np.exp(-u / 34))[..., None]
    return c, m
def deri(x, y, x0, y0, x1, y1, r, c1, c2, to):
    H, W = x.shape; qx = np.abs(x - (x0 + x1) / 2) - (x1 - x0) / 2 + r; qy = np.abs(y - (y0 + y1) / 2) - (y1 - y0) / 2 + r
    dd = np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)) + np.minimum(np.maximum(qx, qy), 0) - r; m = np.clip(.5 - dd * S, 0, 1)
    R = np.random.default_rng(to); g = 9; gy, gx = np.mgrid[-1:H // g + 3, -1:W // g + 3]; p = np.stack([gy.ravel(), gx.ravel()], 1) * g + (R.random((gy.size, 2)) - .5) * g + g / 2
    d, _ = cKDTree(p).query(np.stack([(y * S + fbm(H, W, 2.4, to + 5) * 3).ravel(), (x * S + fbm(H, W, 2.4, to + 6) * 3).ravel()], 1), k=2, workers=-1); cat = np.clip((d[:, 1] - d[:, 0]) / 5, 0, 1).reshape(H, W).astype(np.float32)
    return kar(renk(*c2), renk(*c1), np.clip(.5 + fbm(H, W, 2.4, to + 1) * .25, 0, 1)) * (.90 + .10 * cat)[..., None] * (1 - .35 * np.clip(1 + dd / 3, 0, 1))[..., None], m
def ust(L): # ustteki kat, alttakine hafif golge dusurur
    rgb, A = L[0][0], L[0][1].copy()
    for c, m in L[1:]:
        g = G(np.roll(m, (2 * S, 1 * S), (0, 1)), 2.5 * S); rgb = kar(rgb * (1 - .35 * g * (1 - m))[..., None], c, m); A = np.maximum(A, m)
    return rgb, A
os.makedirs(C, exist_ok=True)
x, y = zemin(480, 420); yaz('kapak.webp', *deri(x, y, 0, 0, 480, 420, 10, (98, 52, 32), (76, 39, 25), 11))
x, y = zemin(120, 46); yaz('ayrac.webp', *deri(x, y, 0, 0, 120, 46, 8, (104, 64, 42), (84, 50, 33), 30)); yaz('ayrac-k.webp', *deri(x, y, 0, 0, 120, 46, 8, (146, 44, 32), (122, 35, 26), 31))
# sayfa: altindaki iki yapragin kenari disa ve asagi tasar (6 px)
for ad, sag, to in (('sol', 0, 100), ('sag', 1, 200)):
    x, y = zemin(460, 540); K = [parsomen(x, y, (0 if sag else 6 - d), 1, 460 - (6 - d if sag else 0), 534 + d, to + 50 + d, .5) for d in (6, 3)]
    yaz(f'sayfa-{ad}.webp', *ust(K + [parsomen(x, y, (0 if sag else 6), 0, (454 if sag else 460), 534, to, .7, -1 if sag else 1, (0, -.1) if sag else (.35, -.1))]))
x, y = zemin(360, 300); yaz('yaprak.webp', *parsomen(x, y, 0, 0, 360, 300, 300, .6))
# panel zemini: kenarsiz, yan yana dosenir
H = W = 512; n = fbm(H, W, 2.8, 401) * .8 + fbm(H, W, 2., 402) * .2; c = kar(renk(226, 204, 162), renk(212, 185, 139), np.clip(.42 + n * .22, 0, 1)) * (1 + fbm(H, W, 1., 403) * .007)[..., None]; yaz('zemin.webp', c, np.ones((H, W)), 80)
