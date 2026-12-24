"""Xuất ảnh web từ thư mục tài liệu khách.
Dùng: python -I tools/build_images.py "<thư mục KPD Projects>" "<public/img>"
"""
import sys, os
import numpy as np
from PIL import Image, ImageFilter, ImageDraw

root, out = sys.argv[1:3]
R = os.path.join(root, "250515_VAS'S HOUSE_Phối Cảnh 3D")
os.makedirs(out, exist_ok=True)

def save(im, name, widths, q=80):
    for w in widths:
        x = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        x.save(os.path.join(out, f"{name}-{w}.webp"), quality=q, method=6)

# Nhà tách nền trời
im = Image.open(os.path.join(R, "Trang_04_Anh_01.jpg")).convert("RGB")
a = np.asarray(im).astype(int)
sky = ((a[..., 0] - a[..., 2]) < 22) & (a.mean(2) > 95)
f = Image.fromarray((sky * 255).astype("uint8")).copy()
for x in range(0, f.width, 40):
    if f.getpixel((x, 0)) == 255:
        ImageDraw.floodfill(f, (x, 0), 128)
al = Image.fromarray(((np.asarray(f) != 128) * 255).astype("uint8"))
al = al.filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.8))
house = im.copy(); house.putalpha(al)
save(house, "house", [1400, 2224], 84)

p3 = Image.open(os.path.join(R, "Trang_03_Anh_02.jpg")).convert("RGB")
save(p3.crop((0, 0, p3.width, 610)), "sky", [1000, 2000], 74)

for p in [3, 4, 5, 6, 8, 9, 10, 12, 13, *range(15, 24), 25, 26, 27, 28, 30, 31, 32]:
    n = "02" if p == 3 else "01"
    save(Image.open(os.path.join(R, f"Trang_{p:02d}_Anh_{n}.jpg")).convert("RGB"), f"p{p:02d}", [800, 1600, 2200], 84)
for path, n in [("08 12 2026/812_1.jpg", "nha-pho"), ("08 12 2026/812_2.jpg", "san-vuon"), ("11 12 2026/1112_1.jpg", "quay-bar")]:
    save(Image.open(os.path.join(root, path)).convert("RGB"), n, [800, 1600])

# Logo: bản gốc và bản chữ sáng cho nền tối
lg = Image.open(os.path.join(R, "Logo Xoá nền KPD.png")).convert("RGBA")
lg = lg.crop(lg.getchannel("A").point(lambda v: 255 if v > 40 else 0).getbbox())
lg.resize((640, round(lg.height * 640 / lg.width)), Image.LANCZOS).save(os.path.join(out, "logo.png"), optimize=True)
l = np.asarray(lg).copy(); xs = int(l.shape[1] * .22); l[:, xs:, :3] = 255
lt = Image.fromarray(l)
lt.resize((640, round(lt.height * 640 / lt.width)), Image.LANCZOS).save(os.path.join(out, "logo-light.png"), optimize=True)
im.crop((420, 0, 2224 - 0, 947)).resize((1200, 630), Image.LANCZOS).save(os.path.join(out, "og.jpg"), quality=84)
