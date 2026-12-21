#!/usr/bin/env python3
"""
Generates the Bytewyn Lottie suite (bodymovin 5.7 schema) into
src/components/lottie/assets/. Every fill/stroke carries a token name in
`nm` ("color:primary", "color:mark-layer", ...) so <BrandLottie> can rebind
colours to the live CSS variables at runtime (light/dark, custom themes).

Run:  python3 scripts/generate-lottie.py
"""
import json
import math
import os

OUT = os.path.join(os.path.dirname(__file__), "..", "src", "components", "lottie", "assets")

# Brand fallbacks (used if tokens can't be resolved): light-theme values.
HEX = {
    "primary": "#0A58F5",
    "primary-foreground": "#FFFFFF",
    "mark-letter": "#0A58F5",
    "mark-layer": "#93B8FF",
    "mark-byte": "#0B132B",
    "brand-ice": "#DCE8FF",
    "border-strong": "#C9D4EA",
    "success": "#0B7A43",
}

EASE = {
    "standard": (0.4, 0, 0.2, 1),
    "out_expo": (0.16, 1, 0.3, 1),
    "out_quint": (0.22, 1, 0.36, 1),
    "in_out": (0.65, 0, 0.35, 1),
    "linear": (0.333, 0.333, 0.667, 0.667),
}


def rgba(token):
    h = HEX[token].lstrip("#")
    return [round(int(h[i : i + 2], 16) / 255, 4) for i in (0, 2, 4)] + [1]


def static(v):
    return {"a": 0, "k": v}


def anim(frames, ease="standard"):
    """frames: list of (t, value). value is a number or list."""
    x1, y1, x2, y2 = EASE[ease] if isinstance(ease, str) else ease
    keys = []
    for idx, (t, v) in enumerate(frames):
        s = v if isinstance(v, list) else [v]
        k = {"t": t, "s": s}
        if idx < len(frames) - 1:
            dims = len(s)
            k["o"] = {"x": [x1] * dims, "y": [y1] * dims}
            k["i"] = {"x": [x2] * dims, "y": [y2] * dims}
        keys.append(k)
    return {"a": 1, "k": keys}


def tr(p=(0, 0), a=(0, 0), s=(100, 100), r=0, o=100):
    def wrap(v):
        return v if isinstance(v, dict) else static(list(v) if isinstance(v, tuple) else v)

    return {
        "ty": "tr",
        "p": wrap(p),
        "a": wrap(a),
        "s": wrap(s),
        "r": wrap(r),
        "o": wrap(o),
        "sk": static(0),
        "sa": static(0),
        "nm": "Transform",
    }


def group(name, items, transform=None):
    return {"ty": "gr", "nm": name, "np": len(items), "it": items + [transform or tr()]}


def rect(w, h, cx, cy, r):
    return {"ty": "rc", "d": 1, "nm": "Rect", "s": static([w, h]), "p": static([cx, cy]), "r": static(r)}


def ellipse(w, h, cx=0, cy=0):
    return {"ty": "el", "d": 1, "nm": "Ellipse", "s": static([w, h]), "p": static([cx, cy])}


def path(vertices, closed=True, anim_shapes=None):
    """vertices: list of (v, in_tangent, out_tangent)."""
    shape = {
        "c": closed,
        "v": [list(v) for v, _, _ in vertices],
        "i": [list(i) for _, i, _ in vertices],
        "o": [list(o) for _, _, o in vertices],
    }
    ks = static(shape) if anim_shapes is None else anim_shapes
    return {"ty": "sh", "d": 1, "nm": "Path", "ks": ks}


def fill(token, opacity=100, evenodd=False):
    return {"ty": "fl", "nm": f"color:{token}", "c": static(rgba(token)), "o": static(opacity) if not isinstance(opacity, dict) else opacity, "r": 2 if evenodd else 1}


def stroke(token, width, opacity=100):
    return {
        "ty": "st",
        "nm": f"color:{token}",
        "c": static(rgba(token)),
        "o": static(opacity) if not isinstance(opacity, dict) else opacity,
        "w": static(width),
        "lc": 2,
        "lj": 2,
        "ml": 4,
    }


def trim(end_anim, start=0):
    return {"ty": "tm", "nm": "Trim", "s": static(start), "e": end_anim, "o": static(0), "m": 1}


def layer(ind, name, shapes, op, p=(0, 0), a=(0, 0), s=(100, 100), o=100):
    def wrap(v, d3=True):
        if isinstance(v, dict):
            return v
        v = list(v) if isinstance(v, tuple) else v
        if isinstance(v, list) and d3 and len(v) == 2:
            v = v + [0 if v is not s else 100]
        return static(v)

    return {
        "ddd": 0,
        "ind": ind,
        "ty": 4,
        "nm": name,
        "sr": 1,
        "ks": {
            "o": o if isinstance(o, dict) else static(o),
            "r": static(0),
            "p": static(list(p) + [0]) if not isinstance(p, dict) else p,
            "a": static(list(a) + [0]),
            "s": static(list(s) + [100]) if not isinstance(s, dict) else s,
        },
        "ao": 0,
        "shapes": shapes,
        "ip": 0,
        "op": op,
        "st": 0,
        "bm": 0,
    }


def comp(name, w, h, op, layers, fr=60):
    for i, l in enumerate(layers, start=1):
        l["ind"] = i
    return {"v": "5.7.4", "fr": fr, "ip": 0, "op": op, "w": w, "h": h, "nm": name, "ddd": 0, "assets": [], "layers": layers, "markers": []}


# --------------------------------------------------------------------------
# Layered Byte letter "B" as Lottie paths (64-unit grid)
# --------------------------------------------------------------------------
K = 0.5523


def bowl(x0, y_top, x_arc, r, inner_x0, inner_r):
    """A D-shaped bowl with a D-shaped hole (evenodd)."""
    k, ki = K * r, K * inner_r
    cy = y_top + r
    outer = [
        ((x0, y_top), (0, 0), (0, 0)),
        ((x_arc, y_top), (0, 0), (k, 0)),
        ((x_arc + r, cy), (0, -k), (0, k)),
        ((x_arc, y_top + 2 * r), (k, 0), (0, 0)),
        ((x0, y_top + 2 * r), (0, 0), (0, 0)),
    ]
    iy = cy - inner_r
    inner = [
        ((inner_x0, iy), (0, 0), (0, 0)),
        ((x_arc, iy), (0, 0), (ki, 0)),
        ((x_arc + inner_r, cy), (0, -ki), (0, ki)),
        ((x_arc, iy + 2 * inner_r), (ki, 0), (0, 0)),
        ((inner_x0, iy + 2 * inner_r), (0, 0), (0, 0)),
    ]
    return [path(outer), path(inner)]


def letter_b(token, transform=None, name="B"):
    stem = group("stem", [rect(8, 48, 12, 32, 3), fill(token)])
    upper = group("upper bowl", bowl(11, 8, 31, 13, 16, 5) + [fill(token, evenodd=True)])
    lower = group("lower bowl", bowl(11, 26, 33, 15, 16, 7) + [fill(token, evenodd=True)])
    return group(name, [stem, upper, lower], transform)


def byte_block(token, transform=None):
    return group("byte", [rect(8, 8, 56, 8, 2), fill(token)], transform)


# --------------------------------------------------------------------------
# 1. brand-loader.json — layer lift + orbital pulse, 1.6 s loop
# --------------------------------------------------------------------------
def brand_loader():
    op, size = 96, 120
    cx = cy = size / 2
    mark_anchor = (34, 32)  # centre of the mark viewBox "4 2 60 60"
    scale = (130, 130)
    lift = anim([(0, [0, 0]), (34, [4, 4]), (48, [4, 4]), (82, [0, 0]), (96, [0, 0])], "standard")
    bob = anim([(0, [0, 0]), (34, [0, -3]), (48, [0, -3]), (82, [0, 0]), (96, [0, 0])], "standard")
    ring_scale = anim([(0, [62, 62]), (60, [100, 100]), (96, [100, 100])], "out_expo")
    ring_op = anim([(0, 0), (10, 40), (60, 0), (96, 0)], "out_quint")

    layers = [
        layer(0, "byte", [byte_block("mark-byte", tr(p=bob))], op, p=(cx, cy), a=mark_anchor, s=scale),
        layer(0, "letter", [letter_b("mark-letter")], op, p=(cx, cy), a=mark_anchor, s=scale),
        layer(0, "offset layer", [letter_b("mark-layer", tr(p=lift), name="B layer")], op, p=(cx, cy), a=mark_anchor, s=scale),
        layer(
            0,
            "orbital pulse",
            [group("ring", [ellipse(104, 104), stroke("mark-layer", 2)], tr(s=ring_scale, o=ring_op))],
            op,
            p=(cx, cy),
        ),
    ]
    return comp("Bytewyn · brand loader", size, size, op, layers)


# --------------------------------------------------------------------------
# 2. action-success.json — circle pop, check draw, byte burst (1 s, one-shot)
# --------------------------------------------------------------------------
def action_success():
    op, size = 60, 120
    c = size / 2
    circle_s = anim([(0, [0, 0]), (14, [108, 108]), (22, [100, 100])], "out_quint")
    ring_s = anim([(6, [100, 100]), (34, [150, 150])], "out_expo")
    ring_o = anim([(6, 0), (9, 60), (34, 0)], "out_quint")
    check_end = anim([(12, 0), (30, 100)], "out_expo")

    burst = []
    for i in range(8):
        ang = math.radians(i * 45 + 22.5)
        r0, r1 = 30, 50
        p0 = [round(math.cos(ang) * r0, 2), round(math.sin(ang) * r0, 2)]
        p1 = [round(math.cos(ang) * r1, 2), round(math.sin(ang) * r1, 2)]
        token = "mark-layer" if i % 2 == 0 else "mark-byte"
        burst.append(
            group(
                f"byte {i + 1}",
                [rect(7, 7, 0, 0, 2), fill(token)],
                tr(
                    p=anim([(10, p0), (36, p1)], "out_expo"),
                    s=anim([(10, [100, 100]), (36, [40, 40])], "out_quint"),
                    r=anim([(10, 0), (36, 90)], "out_quint"),
                    o=anim([(10, 0), (14, 100), (28, 100), (40, 0)], "out_quint"),
                ),
            )
        )

    check = group(
        "check",
        [
            path([((-13, 1), (0, 0), (0, 0)), ((-4, 10), (0, 0), (0, 0)), ((14, -9), (0, 0), (0, 0))], closed=False),
            trim(check_end),
            stroke("primary-foreground", 6.5),
        ],
    )
    layers = [
        layer(0, "check", [check], op, p=(c, c)),
        layer(0, "circle", [group("disc", [ellipse(68, 68), fill("primary")], tr(s=circle_s))], op, p=(c, c)),
        layer(0, "ring", [group("ring", [ellipse(68, 68), stroke("primary", 2.5)], tr(s=ring_s, o=ring_o))], op, p=(c, c)),
        layer(0, "burst", burst, op, p=(c, c)),
    ]
    return comp("Bytewyn · action success", size, size, op, layers)


# --------------------------------------------------------------------------
# 3. empty-state.json — floating layered byte over an open tray, 3 s loop
# --------------------------------------------------------------------------
def empty_state():
    op, w, h = 180, 200, 160
    bob = anim([(0, [0, 0]), (90, [0, -7]), (180, [0, 0])], "in_out")
    lag = anim([(0, [7, 7]), (90, [4, 4]), (180, [7, 7])], "in_out")
    shadow_s = anim([(0, [100, 100]), (90, [76, 76]), (180, [100, 100])], "in_out")
    shadow_o = anim([(0, 40), (90, 22), (180, 40)], "in_out")

    def sparkle(name, x, y, t0, token):
        return group(
            name,
            [rect(6, 6, 0, 0, 1.5), fill(token)],
            tr(
                p=(x, y),
                s=anim([(t0, [40, 40]), (t0 + 30, [100, 100]), (t0 + 60, [40, 40])], "in_out"),
                o=anim([(t0, 0), (t0 + 30, 100), (t0 + 60, 0)], "in_out"),
            ),
        )

    tray = group(
        "tray",
        [
            path(
                [
                    ((-62, -18), (0, 0), (0, 0)),
                    ((-62, 12), (0, 0), (0, 8)),
                    ((-48, 26), (-8, 0), (0, 0)),
                    ((48, 26), (0, 0), (8, 0)),
                    ((62, 12), (0, 8), (0, 0)),
                    ((62, -18), (0, 0), (0, 0)),
                ],
                closed=False,
            ),
            stroke("border-strong", 3),
        ],
        tr(p=(100, 116)),
    )
    lip = group("tray lip", [path([((-74, 0), (0, 0), (0, 0)), ((-50, 0), (0, 0), (0, 0))], closed=False), path([((50, 0), (0, 0), (0, 0)), ((74, 0), (0, 0), (0, 0))], closed=False), stroke("border-strong", 3)], tr(p=(100, 98)))

    layers = [
        layer(0, "sparkles", [sparkle("s1", 56, 46, 20, "mark-layer"), sparkle("s2", 146, 36, 80, "mark-byte"), sparkle("s3", 150, 74, 130, "mark-layer")], op),
        layer(0, "front byte", [group("front", [rect(30, 30, 0, 0, 7), fill("mark-letter")], tr(p=bob))], op, p=(100, 64)),
        layer(0, "back byte", [group("back", [rect(30, 30, 0, 0, 7), fill("mark-layer")], tr(p=lag))], op, p=(100, 64), ),
        layer(0, "tray", [tray, lip], op),
        layer(0, "shadow", [group("shadow", [ellipse(46, 7), fill("mark-layer")], tr(p=(100, 104), s=shadow_s, o=shadow_o))], op),
    ]
    # the back layer must follow the bob too: nest its lag inside a bobbing layer transform
    layers[2]["ks"]["p"] = {
        "a": 1,
        "k": [
            {"t": 0, "s": [100, 64, 0], "o": {"x": [0.65, 0.65, 0.65], "y": [0, 0, 0]}, "i": {"x": [0.35, 0.35, 0.35], "y": [1, 1, 1]}},
            {"t": 96, "s": [100, 57, 0], "o": {"x": [0.65, 0.65, 0.65], "y": [0, 0, 0]}, "i": {"x": [0.35, 0.35, 0.35], "y": [1, 1, 1]}},
            {"t": 180, "s": [100, 64, 0]},
        ],
    }
    return comp("Bytewyn · empty state", w, h, op, layers)


# --------------------------------------------------------------------------
# 4. ai-processing.json — harmonic node wave with linked edges, 2 s loop
# --------------------------------------------------------------------------
def ai_processing():
    op, w, h = 120, 240, 80
    xs = [40, 80, 120, 160, 200]
    amp, step = 10, 10
    phase_frames = 14

    def y_at(i, t):
        return round(math.sin(2 * math.pi * (t - i * phase_frames) / op) * -amp, 3)

    def s_at(i, t):
        v = math.sin(2 * math.pi * (t - i * phase_frames) / op)
        return round(100 + max(0.0, v) * 28, 3)

    frames = list(range(0, op + 1, step))
    nodes, halos = [], []
    for i, x in enumerate(xs):
        pos = anim([(t, [x, 40 + y_at(i, t)]) for t in frames], "linear")
        scl = anim([(t, [s_at(i, t)] * 2) for t in frames], "linear")
        halo_o = anim([(t, round(max(0.0, math.sin(2 * math.pi * (t - i * phase_frames) / op)) * 45, 3)) for t in frames], "linear")
        nodes.append(group(f"node {i + 1}", [ellipse(13, 13), fill("mark-letter")], tr(p=pos, s=scl)))
        halos.append(group(f"halo {i + 1}", [ellipse(28, 28), fill("mark-layer")], tr(p=pos, s=scl, o=halo_o)))

    edges = []
    for i in range(len(xs) - 1):
        keys = []
        for idx, t in enumerate(frames):
            shape = {
                "c": False,
                "v": [[xs[i], 40 + y_at(i, t)], [xs[i + 1], 40 + y_at(i + 1, t)]],
                "i": [[0, 0], [0, 0]],
                "o": [[0, 0], [0, 0]],
            }
            k = {"t": t, "s": [shape]}
            if idx < len(frames) - 1:
                k["o"] = {"x": [0.333], "y": [0.333]}
                k["i"] = {"x": [0.667], "y": [0.667]}
            keys.append(k)
        edges.append(group(f"edge {i + 1}", [path([((0, 0), (0, 0), (0, 0))], closed=False, anim_shapes={"a": 1, "k": keys}), stroke("mark-layer", 2.5, 80)]))

    layers = [
        layer(0, "nodes", nodes, op),
        layer(0, "edges", edges, op),
        layer(0, "halos", halos, op),
    ]
    return comp("Bytewyn · AI processing", w, h, op, layers)


def main():
    os.makedirs(OUT, exist_ok=True)
    for name, fn in [
        ("brand-loader", brand_loader),
        ("action-success", action_success),
        ("empty-state", empty_state),
        ("ai-processing", ai_processing),
    ]:
        data = fn()
        with open(os.path.join(OUT, f"{name}.json"), "w") as f:
            json.dump(data, f, separators=(",", ":"))
        print(f"wrote {name}.json  ({os.path.getsize(os.path.join(OUT, name + '.json')) / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
