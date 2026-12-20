"""Gera assets/fonts/dsb-icones.ttf a partir de tools/icones.txt (precisa de: pip install fonttools).

A fonte é colorida (COLR/CPAL): cada ícone é um desenho 16x16 em pixels, e cada cor vira uma camada.
No CSS ela entra como parte da família "VT323" só na faixa dos símbolos; por isso todo emoji do jogo,
na interface ou no canvas, sai em pixel sem mudar nenhum texto do código.

Uso:  python tools/gerar-icones.py [folha.png]     (a folha de conferência precisa de Pillow)
"""
import os, re, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
COR = dict(k="14031f", w="ffffff", y="ffd24a", o="ff9f43", r="ff2d55", d="a8102e", p="ff2bd6", P="ff9bd0", v="8a3cff", V="c9a0ff",
           b="3a9aff", B="1c4fa8", c="7af5e8", t="2fd4c4", g="3ddc97", G="1c7a4a", n="a06a34", N="5a3418", s="f0c49a", S="b87a50",
           e="d4cfee", E="8a84aa", D="4a3d6a", m="ffe9b0")
N = 16


def mix(a, b, t):
    A, B = [int(a[i:i + 2], 16) for i in (0, 2, 4)], [int(b[i:i + 2], 16) for i in (0, 2, 4)]
    return "".join("%02x" % round(x + (y - x) * t) for x, y in zip(A, B))


def ler():
    blocos, icones = {}, {}
    for ln in open(os.path.join(RAIZ, "tools", "icones.txt"), encoding="utf8"):
        ln = ln.strip()
        if not ln or ln[0] == "#":
            continue
        a, b = ln.split(" = ", 1)
        ops = []
        for o in b.split(";"):
            o = o.strip()
            ops += blocos[o] if o.startswith("@") else [o]
        if a.startswith("@"):
            blocos[a] = ops
            continue
        # sequências com ligador (ZWJ) ou VS16 explícito ficam juntas; o resto é um símbolo por caractere
        seq = [a] if "\u200d" in a else list(a.replace("\ufe0f", ""))
        for s in seq:
            if "\ufe0f" in a and len(seq) == 1 and "\u200d" not in a:
                s = a
            icones[s] = ops
    return icones


def dentro(pts, x, y):
    c, j = False, len(pts) - 1
    for i in range(len(pts)):
        (xi, yi), (xj, yj) = pts[i], pts[j]
        if (yi > y) != (yj > y) and x < (xj - xi) * (y - yi) / (yj - yi) + xi:
            c = not c
        j = i
    return c


def desenhar(ops):
    g = [[None] * N for _ in range(N)]
    mono = False
    for op in ops:
        luz = True
        esp = False
        while op[0] in "~*":
            luz, esp = luz and op[0] != "~", esp or op[0] == "*"
            op = op[1:]
        p = op.split()
        t, c, v = p[0], p[1], [float(q) for q in p[2:]]
        px = set()
        if t == "R":
            x, y, w, h = v
            px = {(i, j) for i in range(N) for j in range(N) if x - .5 <= i < x + w - .5 and y - .5 <= j < y + h - .5}
        elif t == "E":
            cx, cy, rx, ry = v
            px = {(i, j) for i in range(N) for j in range(N) if ((i - cx) / rx) ** 2 + ((j - cy) / ry) ** 2 <= 1.02}
        elif t == "P":
            pts = list(zip(v[::2], v[1::2]))
            px = {(i, j) for i in range(N) for j in range(N) if dentro(pts, i + .01, j + .01)}
            n = len(pts)
            for k in range(n):  # arestas, para pontas finas não sumirem
                px |= linha(*pts[k], *pts[(k + 1) % n], 1)
        elif t == "L":
            px = linha(*v[:4], int(v[4]) if len(v) > 4 else 1)
        elif t == "D":
            px = {(int(a), int(b)) for a, b in zip(v[::2], v[1::2])}
        if esp:
            px |= {(N - 1 - i, j) for i, j in px}
        px = {(i, j) for i, j in px if 0 <= i < N and 0 <= j < N}
        if c == "x":
            mono = True
        if c == "0":
            for i, j in px:
                g[j][i] = None
            continue
        base = "x" if c == "x" else COR[c]
        for i, j in px:
            k = base
            if luz and c not in "kx":
                cima, esq, baixo, dire = (i, j - 1) not in px, (i - 1, j) not in px, (i, j + 1) not in px, (i + 1, j) not in px
                if baixo or dire:
                    k = mix(base, "2a0b4e", .3)
                elif cima or esq:
                    k = mix(base, "ffffff", .42)
            g[j][i] = k
    if not mono:  # contorno de 1 px em volta de tudo
        viz = [(1, 0), (-1, 0), (0, 1), (0, -1)]
        fora = [(i, j) for j in range(N) for i in range(N) if g[j][i] is None and any(0 <= i + a < N and 0 <= j + b < N and g[j + b][i + a] not in (None, "ctn") for a, b in viz)]
        for i, j in fora:
            g[j][i] = "ctn"
        g = [[COR["k"] if q == "ctn" else q for q in r] for r in g]
    return g, mono


def linha(x0, y0, x1, y1, w):
    n = int(max(abs(x1 - x0), abs(y1 - y0)) * 2) + 1
    s = set()
    for k in range(n + 1):
        x, y = round(x0 + (x1 - x0) * k / n - .01), round(y0 + (y1 - y0) * k / n - .01)
        s |= {(x + a, y + b) for a in range(w) for b in range(w)}
    return s


def retangulos(px):
    """une pixels vizinhos em retângulos grandes: menos pontos e nenhuma fresta"""
    px, out = set(px), []
    while px:
        x, y = min(px, key=lambda q: (q[1], q[0]))
        w = 1
        while (x + w, y) in px:
            w += 1
        h = 1
        while all((x + i, y + h) in px for i in range(w)):
            h += 1
        px -= {(x + i, y + j) for i in range(w) for j in range(h)}
        out.append((x, y, w, h))
    return out


def main():
    ic = ler()
    des = {s: desenhar(o) for s, o in ic.items()}
    if len(sys.argv) > 1:
        from PIL import Image
        Z, C = 3, 24
        im = Image.new("RGB", (C * 18 * Z, -(-len(des) // C) * 18 * Z), "#3a2060")
        for k, (g, m) in enumerate(des.values()):
            for j in range(N):
                for i in range(N):
                    if g[j][i]:
                        c = "ffffff" if g[j][i] == "x" else g[j][i]
                        X, Y = (k % C * 18 + 1 + i) * Z, (k // C * 18 + 1 + j) * Z
                        im.paste("#" + c, (X, Y, X + Z, Y + Z))
        im.save(sys.argv[1])
    from fontTools.fontBuilder import FontBuilder
    from fontTools.pens.ttGlyphPen import TTGlyphPen
    U, M = 64, 4  # unidades por pixel e margem lateral: em = 16 px
    EM, BASE = N * U, 3
    ordem, glifos, cmap, met, camadas, pal, lig = [".notdef"], {".notdef": TTGlyphPen(None).glyph()}, {}, {".notdef": (EM, 0)}, {}, [], []

    def por(nome, px, adv):
        pen = TTGlyphPen(None)
        for x, y, w, h in retangulos(px):
            X0, X1, Y1, Y0 = x * U + M * U // 4, (x + w) * U + M * U // 4, (N - BASE - y) * U, (N - BASE - y - h) * U
            pen.moveTo((X0, Y0)); pen.lineTo((X0, Y1)); pen.lineTo((X1, Y1)); pen.lineTo((X1, Y0)); pen.closePath()
        ordem.append(nome); glifos[nome] = pen.glyph(); met[nome] = (adv, 0)

    vistos = {}
    for n, (s, (g, mono)) in enumerate(des.items()):
        chave = str(g)
        if chave not in vistos:
            nome = vistos[chave] = "i%d" % n
            px = {(i, j) for j in range(N) for i in range(N) if g[j][i]}
            por(nome, px, EM + 2 * U)
            if not mono:
                cs = sorted({c for r in g for c in r if c}, key=lambda c: c != COR["k"])
                L = []
                for q, c in enumerate(cs):
                    # a primeira camada é a silhueta inteira no tom do contorno: o fundo nunca aparece entre as cores
                    por("%s.%d" % (nome, q), px if q == 0 else {(i, j) for j in range(N) for i in range(N) if g[j][i] == c}, EM + 2 * U)
                    if c not in pal:
                        pal.append(c)
                    L.append(("%s.%d" % (nome, q), pal.index(c)))
                camadas[nome] = L
        nome = vistos[chave]
        if len(s) == 1:
            cmap[ord(s)] = nome
        else:
            lig.append((s, nome))
    for c, nm in ((0xFE0F, "vs"), (0x200D, "zwj")):
        ordem.append(nm); glifos[nm] = TTGlyphPen(None).glyph(); met[nm] = (0, 0); cmap[c] = nm
    fb = FontBuilder(EM, isTTF=True)
    fb.setupGlyphOrder(ordem); fb.setupCharacterMap(cmap); fb.setupGlyf(glifos)
    fb.setupHorizontalMetrics({k: (a, getattr(glifos[k], "xMin", 0) or 0) for k, (a, _) in met.items()})
    fb.setupHorizontalHeader(ascent=(N - BASE) * U, descent=-BASE * U)
    fb.setupNameTable(dict(familyName="DSB Icones", styleName="Regular"))
    fb.setupOS2(sTypoAscender=(N - BASE) * U, sTypoDescender=-BASE * U, usWinAscent=(N - BASE) * U, usWinDescent=BASE * U); fb.setupPost()
    fb.setupCPAL([[tuple(int(c[i:i + 2], 16) / 255 for i in (0, 2, 4)) + (1.0,) for c in pal]])
    fb.setupCOLR(camadas, version=0)
    fea = "feature ccmp {\n" + "".join("  sub %s by %s;\n" % (" ".join(cmap[ord(c)] for c in q), nm) for s, nm in lig for q in {s, s.replace("\ufe0f", "")} if len(q) > 1 and all(ord(c) in cmap for c in q)) + "} ccmp;"
    fb.addOpenTypeFeatures(fea)
    sai = os.path.join(RAIZ, "assets", "fonts", "dsb-icones.ttf")
    os.makedirs(os.path.dirname(sai), exist_ok=True)
    fb.save(sai)
    print(len(cmap), "símbolos,", len(vistos), "desenhos,", os.path.getsize(sai) // 1024, "KB")
    # quem usa emoji no jogo e não tem desenho
    R = re.compile("[\U0001F000-\U0001FAFF\u2190-\u21ff\u2300-\u23ff\u2460-\u24ff\u25a0-\u27bf\u2b00-\u2bff\u3030]")
    falta = {}
    for d, _, fs in os.walk(os.path.join(RAIZ, "src")):
        for f in fs:
            for c in R.findall(open(os.path.join(d, f), encoding="utf8").read()):
                if ord(c) not in cmap:
                    falta[c] = falta.get(c, 0) + 1
    print("sem desenho:", " ".join(sorted(falta)) or "nenhum")


main()
