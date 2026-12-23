# Zeichnet die vier App-Symbole: das goldene Sonnensiegel auf blauem Grund
# Aufruf:  python3 tests/icon-bauen.py [Zielordner]   (ohne Angabe: Hauptordner; braucht Pillow)
# Das Siegel ist ein Höhenrelief, das von links oben beleuchtet und auf acht Goldtöne gerundet wird.
import math, os, sys
from PIL import Image

def hx(s): return tuple(int(s[i:i + 2], 16) for i in (1, 3, 5))
def misch(a, b, t): return tuple(a[i] + (b[i] - a[i]) * t for i in range(3))
def verlauf(l, t):
    t = max(0, min(1, t))
    for (a, ca), (b, cb) in zip(l, l[1:]):
        if t <= b: return misch(hx(ca), hx(cb), (t - a) / (b - a))

GOLD = [hx(c) for c in ('#3a1408', '#6a2c0c', '#9a4c10', '#c87818', '#e8a028', '#f8c848', '#ffe488', '#fffbe0')]
BLAU = [hx(c) for c in ('#141a5c', '#2234a0', '#3450cc', '#5878ec')]
HIMMEL = [(0, '#1a0c3c'), (.55, '#3c1c66'), (1, '#7a3060')]
GRUND = 2.2  # Höhe der blauen Fläche

def strahl(x, y, dreh, r0, r1, breit):  # acht Zacken von r0 bis r1
    d = math.hypot(x, y); k = math.pi / 4; a = math.atan2(y, x) - dreh; a -= round(a / k) * k
    u, v = d * math.cos(a), abs(d * math.sin(a))
    return max(0, breit * (1 - (u - r0) / (r1 - r0)) - v) if r0 <= u <= r1 else 0

def hoehe(x, y):
    d = math.hypot(x, y); h = 0
    o = max(strahl(x, y, 0, 21, 31.5, 4.6), strahl(x, y, math.pi / 8, 21, 28, 3))
    if o > 0: h = .6 + o * .75
    if d < 23.5:
        h = GRUND
        if d > 18.5: h += 2.1 * math.sqrt(max(0, 1 - ((d - 21) / 2.5) ** 2))      # Ring
        s = max(strahl(x, y, 0, 5, 18.4, 4.4), strahl(x, y, math.pi / 8, 5, 15, 3))  # Stern
        if s > 0: h = GRUND + s * .95
        if d < 8.4: h = 1.6                                                          # Rille
        if d < 7.2: h = 2.4 + 3.2 * math.sqrt(max(0, 1 - (d / 7.2) ** 2))            # Sonne
    return h

def siegel(n):  # n = Raster; das Siegel selbst ist immer 63 Pixel breit
    im = Image.new('RGB', (n, n)); px = im.load(); e = .6
    for y in range(n):
        for x in range(n):
            X, Y = x + .5 - n / 2, y + .5 - n / 2; d = math.hypot(X, Y); di = .5 if (x + y) & 1 else 0
            c = verlauf(HIMMEL, math.floor(y / n * 14 + di) / 14)
            c = misch(c, hx('#ff9a40'), max(0, min(1, math.floor((1 - (d - 20) / 16) * 7 + di) / 7)) * .42)
            h = hoehe(X, Y)
            if h > 0:
                gx = (hoehe(X + e, Y) - hoehe(X - e, Y)) / (2 * e); gy = (hoehe(X, Y + e) - hoehe(X, Y - e)) / (2 * e)
                v = .12 + (gx * .5 + gy * .62 + .62) / math.sqrt(gx * gx + gy * gy + 1) * .88 - (X + Y) * .004
                k = int(max(0, min(7, v * 7.2 + di * .35)))
                c = GOLD[min(k, 1) if 6.9 < d < 8.2 else k]
                if 8 < d < 18.8 and h < GRUND + .01:
                    t = .5 - (X + Y) * .018 + (.28 if d > 17 and X + Y > 8 else -.35 if d > 17 and X + Y < 4 else 0)
                    if d < 17 and hoehe(X - 1, Y - 1) > GRUND + .01: t = 0  # Schatten des Sterns
                    c = BLAU[int(max(0, min(3, math.floor(t * 4 + di * .5))))]
            elif any(hoehe(X + a, Y + b) > 0 for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))): c = hx('#200a14')
            px[x, y] = tuple(int(v) for v in c)
    return im

ziel = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
s = siegel(64)
s.resize((512, 512), 0).save(os.path.join(ziel, 'icon-512.png'))
s.resize((192, 192), 0).save(os.path.join(ziel, 'icon-192.png'))
s.resize((1536, 1536), 0).resize((180, 180), Image.LANCZOS).save(os.path.join(ziel, 'apple-touch-icon.png'))
# Android schneidet daraus einen Kreis: mehr Rand, damit keine Zacke fehlt
siegel(80).resize((1600, 1600), 0).resize((512, 512), Image.LANCZOS).save(os.path.join(ziel, 'icon-maskable.png'))
