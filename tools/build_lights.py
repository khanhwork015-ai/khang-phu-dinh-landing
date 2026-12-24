"""Tách ánh sáng từng bóng đèn cho phần "Bật đèn": mỗi cảnh có một ảnh nền lúc tắt hết đèn
và mỗi đèn một lớp sáng trên nền đen, trang web cộng dồn các lớp lại.
Dùng: python -I tools/build_lights.py "<thư mục KPD Projects>" "<public/img>" [ảnh xem thử]
Tọa độ tính theo phần của ảnh (0..1), phải khớp với scenes trong src/app/data.ts.
"""
import sys, os
import numpy as np
from PIL import Image, ImageFilter, ImageDraw
root, out = sys.argv[1:3]
R = os.path.join(root, "250515_VAS'S HOUSE_Phối Cảnh 3D")
WARM = np.array([1.30, .93, .56], np.float32)

# đèn: (x, y, tầm sáng, độ mạnh, kiểu, cỡ bóng). chup = đèn chụp hắt lên và xuống, cau = bóng tròn, tran = đèn âm trần, cua = ô cửa sáng
SCENES = {
    "ngu": ("Trang_26_Anh_01.jpg", [[(.870, .475, .20, 1.25, "chup", (.0235, .019))], [(.563, .483, .15, 1.15, "chup", (.010, .013))],
                                    [(.301, .357, .15, 1.0, "chup", (.008, .024)), (.320, .352, .10, .5, "chup", (.007, .022))]]),
    "tam": ("Trang_28_Anh_01.jpg", [[(.037, .363, .34, .95, "cau", (.030, .022))], [(.302, .388, .34, .95, "cau", (.025, .018))]]),
    "quangia": ("Trang_31_Anh_01.jpg", [[(.050, .070, .34, .42, "tran", (.022, .013))], [(.370, .190, .30, .45, "tran", (.014, .010))], [(.597, .131, .30, .45, "tran", (.013, .010))],
                                        [(.285, .575, .10, .75, "chup", (0, 0)), (.655, .575, .10, .75, "chup", (0, 0))]]),
    "nha": ("Trang_04_Anh_01.jpg", [[(155, 708, 284, 890), (414, 735, 520, 890)], [(650, 728, 770, 915)], [(922, 698, 1248, 962)], [(1350, 728, 1518, 925)], [(1808, 716, 1935, 915)]]),
}

def field(shape, lamp):
    h, w = shape; x, y, r, k, kind, size = lamp
    X = (np.arange(w)[None] / w - x); Y = (np.arange(h)[:, None] / h - y) * h / w
    d = np.sqrt(X * X + Y * Y)
    f = 1 / (1 + (d / (r * .42)) ** 2) ** 1.25 + .16 / (1 + (d / (r * 2.4)) ** 2)   # phần sau: ánh sáng dội khắp phòng
    if kind == "chup":   # sáng mạnh theo hình nón phía trên và dưới chụp
        cone = np.exp(-(X / (np.abs(Y) * .75 + .016)) ** 2)
        f = f * (.42 + .75 * cone)
    if kind == "tran":   # đèn âm trần rọi xuống sàn
        down = np.clip(Y / r, 0, 1.6)
        f = f * .75 + .55 * np.exp(-(X / (.10 + down * r * .55)) ** 2) * np.exp(-((Y - r * .75) / (r * .8)) ** 2)
    bulb = np.zeros_like(d)
    if size[0]:
        sx, sy = size[0], size[1] * h / w
        q = (np.abs(X) / sx) ** (2 if kind != "chup" else 6) + (np.abs(Y) / sy) ** (2 if kind != "chup" else 6)
        bulb = 1 / (1 + np.exp(np.clip((q - 1) * 9, -50, 50)))
    halo = np.exp(-(d / (r * .30)) ** 2)
    return f * k, bulb, halo

def save(a, name):
    im = Image.fromarray((np.clip(a, 0, 1) * 255).astype("uint8"))
    for w in (1000, 1700):
        x = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        x.save(os.path.join(out, f"den-{name}-{w}.webp"), quality=88, method=6)

prev = []
for name, (src, lamps) in SCENES.items():
    im = Image.open(os.path.join(R, src)).convert("RGB")
    a = np.asarray(im).astype(np.float32) / 255; h, w = a.shape[:2]
    lum = a.mean(2, keepdims=True)
    layers, damp = [], np.ones((h, w, 1), np.float32)
    if name == "nha":
        for boxes in lamps:
            m = Image.new("L", im.size, 0); d = ImageDraw.Draw(m)
            for b in boxes: d.rectangle(b, fill=255)
            g = lambda r: np.asarray(m.filter(ImageFilter.GaussianBlur(r))).astype(np.float32)[..., None] / 255
            core, near, far = g(4), g(60), g(170)
            layers.append(a * WARM * (core * .95 + near * .5 * (1 - core) + far * .8 * (1 - core)) + near * np.array([.10, .05, .012]))
        base = (.15, .18, .29)
    else:
        for group in lamps:
            L = np.zeros_like(a)
            for l in group:
                f, bulb, halo = field((h, w), l)
                # Tường sát đèn vốn đã sáng sẵn trong ảnh: nén bớt để không cháy trắng
                alb = np.minimum(a, .80) ** .95
                L += alb * WARM * f[..., None] + bulb[..., None] * np.array([1.0, .80, .50]) + halo[..., None] * np.array([.13, .07, .02])
                damp *= 1 - .62 * np.exp(-(np.hypot(np.arange(w)[None] / w - l[0], (np.arange(h)[:, None] / h - l[1]) * h / w) / (l[2] * .45)) ** 2)[..., None] * (1 if l[5][0] else .4)
            layers.append(L)
        base = (.18, .215, .33)
    cold = (np.minimum(a, .86) * .55 + np.minimum(lum, .86) * .45) ** 1.25 * np.array(base, np.float32) * 1.05 * damp
    layers = [1 - np.exp(-1.25 * L) for L in layers]   # sáng dần tới ngưỡng như phim, không gãy
    save(cold, f"{name}-0")
    for i, L in enumerate(layers, 1): save(L, f"{name}-{i}")
    print(name, im.size, len(layers))
    prev.append([cold, np.clip(cold + sum(layers), 0, 1), np.clip(cold + layers[0], 0, 1)])

if len(sys.argv) > 3:
    W, H = 640, 540; s = Image.new("RGB", (W * 3, H * len(prev)))
    for j, r in enumerate(prev):
        for i, a in enumerate(r):
            x = Image.fromarray((np.clip(a, 0, 1) * 255).astype("uint8")); x.thumbnail((W, H)); s.paste(x, (i * W, j * H))
    s.save(sys.argv[3], quality=90)
