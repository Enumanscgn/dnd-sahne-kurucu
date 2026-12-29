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
# 20: kizil balmumu muhur, icinde panel simgesindeki d20
def isikla(h, taban, parlak=.55, us=26, egim=1.):
    gy, gx = np.gradient(h); n = np.dstack([-gx * egim, -gy * egim, np.ones_like(h)]); n /= np.linalg.norm(n, axis=2, keepdims=True)
    l = np.array([-.5, -.62, .62], np.float32); l /= np.linalg.norm(l); d = np.clip((n * l).sum(2), 0, 1); y = l + np.array([0, 0, 1]); y /= np.linalg.norm(y); s = np.clip((n * y).sum(2), 0, 1) ** us
    return taban * (.34 + .92 * d)[..., None] + s[..., None] * parlak * renk(255, 214, 196)
def cizgi(x, y, a, b, k): # parcaya uzaklik
    a, b = np.array(a, float), np.array(b, float); d = b - a; t = np.clip(((x - a[0]) * d[0] + (y - a[1]) * d[1]) / (d @ d), 0, 1); return np.clip(k - np.hypot(x - a[0] - t * d[0], y - a[1] - t * d[1]) + .5, 0, 1)
x, y = zemin(132, 132); X, Y = x - 66, y - 66; H, W = x.shape; r = np.hypot(X, Y); t = np.arctan2(Y, X)
dis = 54 + 3.2 * np.sin(3 * t + .6) + 2.4 * np.sin(5 * t + 2.1) + 1.5 * np.sin(8 * t) + fbm(H, W, 3., 500) * .8; m = np.clip((dis - r) * S * .6 + .5, 0, 1)
h = np.sqrt(np.clip(1 - np.clip(1 - (dis - r) / 13, 0, 1) ** 2, 0, 1)) * 9; ic = np.clip((41 + fbm(H, W, 3., 501) * .5 - r) / 3.2, 0, 1); h -= ic * 4.6
V = lambda a, q: (q * np.cos(np.radians(a)), q * np.sin(np.radians(a))); A = [V(-90 + 60 * i, 31) for i in range(6)]; B_ = [V(-90 + 120 * i, 16.5) for i in range(3)]
K = [(A[i], A[(i + 1) % 6]) for i in range(6)] + [(B_[i], B_[(i + 1) % 3]) for i in range(3)] + [(A[0], B_[0]), (A[2], B_[1]), (A[4], B_[2]), (A[1], B_[0]), (A[1], B_[1]), (A[3], B_[1]), (A[3], B_[2]), (A[5], B_[2]), (A[5], B_[0])]
h += np.maximum.reduce([cizgi(X, Y, a, b, 1.5) for a, b in K]) * 2.6; h = G(h, 1.1 * S) + G(fbm(H, W, 2.6, 502), 1.) * .22
yaz('muhur.webp', isikla(h * S * .62, kar(renk(116, 18, 12), renk(158, 34, 24), np.clip(.5 + fbm(H, W, 2.6, 503) * .3, 0, 1))), m, 88)
# 1: yapragin kenarindan iceri yuruyen murekkep
x, y = zemin(360, 300); H, W = x.shape; _, m = parsomen(x, y, 0, 0, 360, 300, 300, .6); n = fbm(H, W, 2.7, 610); ince = fbm(H, W, 1.9, 611)
ust_ = y * .62; kn = np.minimum.reduce([ust_, x * 1.1, (360 - x) * 1.1, (300 - y) * 1.5]); u = 19 + n * 13 + ince * 2.2 - kn
R = np.random.default_rng(7)
for _i in range(9): # asagi suzulen damlalar
    cx = R.uniform(14, 346); q = R.uniform(28, 84) * (1.3 if cx < 60 or cx > 300 else .55); g = R.uniform(2.2, 4.4); u = np.maximum(u, np.where(y < q, g * (1 - .35 * y / q) - np.abs(x - cx - np.sin(y / 17 + _i) * 1.6), g * 1.25 - np.hypot(x - cx - np.sin(q / 17 + _i) * 1.6, y - q)))
for _i in range(46): cx, cy, g = R.uniform(0, 360), R.uniform(0, 300), R.uniform(.5, 2.4); u = np.maximum(u, np.where(np.minimum.reduce([cx, 360 - cx, cy * .8, 300 - cy]) < 46, g, -9) - np.hypot(x - cx, y - cy))
a = np.clip(u * 1.1 + .4, 0, 1) * .93 + np.clip(1 + u / 9, 0, 1) * .16; yaz('murekkep.webp', kar(renk(16, 11, 12), renk(30, 20, 19), np.clip(.5 + ince * .3, 0, 1)), np.clip(a, 0, 1) * m, 80)
