"""Tạo cảnh đêm cho phần mở đầu và 4 trạng thái (nét vẽ, khối trắng, hoàn thiện, lên đèn) cho phần quy trình.
Dùng: python -I tools/build_scenes.py "<thư mục KPD Projects>" "<public/img>"
"""
import sys, os
import numpy as np
from PIL import Image, ImageFilter, ImageDraw
root, out = sys.argv[1:3]
R = os.path.join(root, "250515_VAS'S HOUSE_Phối Cảnh 3D")
load = lambda n: Image.open(os.path.join(R, n)).convert("RGB")
arr = lambda im: np.asarray(im).astype(np.float32) / 255
img = lambda a: Image.fromarray((np.clip(a, 0, 1) * 255).astype("uint8"))
def blur(a, r): return arr(img(a).filter(ImageFilter.GaussianBlur(r)))
def save(im, name, widths, q=82):
    for w in widths:
        x = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        x.save(os.path.join(out, f"{name}-{w}.webp"), quality=q, method=6)
    if name.startswith("buoc"):  # bản cắt dọc cho điện thoại và máy tính bảng cầm dọc
        cw = round(im.height * .75); x0 = round((im.width - cw) * .48)
        im.crop((x0, 0, x0 + cw, im.height)).save(os.path.join(out, f"{name}-doc.webp"), quality=q, method=6)

def night(im, lamps, base=(.26, .25, .36), warm=(1.35, .98, .62)):
    """lamps: danh sách (đa giác, cường độ) của các ô cửa sáng đèn."""
    a = arr(im)
    lum = a.mean(2, keepdims=True)
    cold = (a * .75 + lum * .25) ** 1.15 * np.array(base, np.float32)
    m = Image.new("L", im.size, 0); d = ImageDraw.Draw(m)
    for poly, k in lamps: d.polygon(poly, fill=int(255 * k))
    core = arr(m.filter(ImageFilter.GaussianBlur(5)))[..., None]
    near = arr(m.filter(ImageFilter.GaussianBlur(60)))[..., None]
    far = arr(m.filter(ImageFilter.GaussianBlur(190)))[..., None]
    lit = a * np.array(warm, np.float32) + np.array([.07, .035, .01], np.float32)
    k = np.clip(core + near * .55 * (1 - core) + far * .5 * (1 - core), 0, 1)
    return img(cold * (1 - k) + lit * k + near * np.array([.10, .05, .012], np.float32))

box = lambda x0, y0, x1, y1: [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]

if __name__ == "__main__":
    p4 = load("Trang_04_Anh_01.jpg")
    n4 = night(p4, [(box(922, 698, 1248, 962), 1), (box(1350, 728, 1518, 925), .85), (box(650, 728, 770, 915), .85),
                    (box(155, 708, 284, 890), .8), (box(414, 735, 520, 890), .8), (box(1808, 716, 1935, 915), .75)])
    # Sàn trước cửa bị nắng gốc làm cháy sáng: đưa về màu gạch nung cho khớp ảnh phòng
    f = Image.new("L", n4.size, 0); ImageDraw.Draw(f).rectangle((925, 900, 1246, 966), fill=255)
    f = arr(f.filter(ImageFilter.GaussianBlur(7)))[..., None]; x = arr(n4)
    n4 = img(x * (1 - f) + x.mean(2, keepdims=True) ** .8 * np.array([.74, .44, .30], np.float32) * f)
    al = Image.open(os.path.join(out, "house-2224.webp")).getchannel("A").resize(n4.size)
    hn = n4.convert("RGB"); hn.putalpha(al)
    save(hn, "house-night", [1400, 2224], 84)

    s = load("Trang_20_Anh_01.jpg"); a = arr(s); g = a.mean(2)
    # Nét chì: chia cho bản làm mờ, chỉ còn đường biên
    line = np.clip(g / np.maximum(blur(np.repeat(g[..., None], 3, 2), 7).mean(2), .02), 0, 1) ** 1.9
    line = line[..., None]
    paper, ink = np.array([.93, .955, .975], np.float32), np.array([.17, .09, .035], np.float32)
    save(img(paper * line + ink * (1 - line)), "buoc-1", [900, 1920])
    # Khối trắng: giữ sáng tối, bỏ màu và bớt vân
    soft = arr(s.filter(ImageFilter.MedianFilter(7))).mean(2)
    clay = (.42 + .56 * (soft ** .62))[..., None] * np.array([1, .985, .965], np.float32)
    save(img(clay * (.72 + .28 * line)), "buoc-2", [900, 1920])
    save(s, "buoc-3", [900, 1920])
    save(night(s, [(box(870, 235, 1530, 760), .95), (box(600, 300, 720, 720), .5)], (.30, .29, .42)), "buoc-4", [900, 1920])

    # Phòng sinh hoạt buổi tối: trong nhà sáng đèn, tường ngoài tối
    p8 = load("Trang_08_Anh_01.jpg")
    room = night(p8, [(box(472, 205, 1747, 1125), 1)], (.36, .27, .25), (1.12, .97, .80))
    save(room, "living", [1200, 2219], 86)
    # Bản chỉ có phần trong ô cửa, mép dưới tan dần vào sàn
    w, h = room.size; X, Y = np.arange(w)[None] / w, np.arange(h)[:, None] / h
    ramp = lambda v, a, b: np.clip((v - a) / (b - a), 0, 1)
    m = ramp(X, .212, .216) * ramp(X, .788, .784) * ramp(Y, .150, .155) * ramp(Y, .87, .77)
    door = room.convert("RGB"); door.putalpha(Image.fromarray((m * 255).astype("uint8")))
    save(door, "door", [1200, 2219], 86)

    # Trời hoàng hôn: lấy mây của ảnh gốc, nhuộm theo dải màu gỗ và vàng của logo
    sky = load("Trang_03_Anh_02.jpg").crop((0, 0, 2219, 610))
    l = arr(sky.filter(ImageFilter.GaussianBlur(1.5))).mean(2)
    l = l - blur(np.repeat(l[..., None], 3, 2), 160).mean(2)
    ys = np.linspace(0, 1, 610); stops = [0, .35, .68, .9, 1]
    cols = np.array([[.10, .055, .075], [.23, .11, .085], [.52, .24, .11], [.86, .52, .24], [.95, .66, .36]])
    grad = np.stack([np.interp(ys, stops, cols[:, c]) for c in range(3)], 1)[:, None, :]
    save(img((grad * (1 + 2.1 * l[..., None])).astype(np.float32)), "sky-dusk", [1000, 2000], 80)

    F = os.path.join(os.path.dirname(os.path.abspath(__file__)), "anh-fanpage")
    crop = {"drinkery-1": (0, 0, 1072, 1350), "drinkery-2": (22, 22, 2026, 1130)}
    for f in sorted(os.listdir(F)):
        n = f[:-4]; x = Image.open(os.path.join(F, f)).convert("RGB")
        if n in crop: x = x.crop(crop[n])
        save(x, n, [800, 1600], 84)

    # Nền mờ cho carousel: ảnh rất nhỏ, trình duyệt tự phóng mượt, không phải chạy bộ lọc blur
    for n in ["mocmien-night", "drinkery-1", "nha-pho", "quay-bar", "bietthu-1", "longbinh-3"]:
        x = Image.open(os.path.join(out, n + "-800.webp")).convert("RGB").resize((48, 32), Image.LANCZOS)
        x.filter(ImageFilter.GaussianBlur(4)).save(os.path.join(out, n + "-glow.webp"), quality=90)
