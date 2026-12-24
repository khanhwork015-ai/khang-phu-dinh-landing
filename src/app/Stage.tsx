"use client";
import { useEffect, useRef } from "react";
import { ease, seg, track } from "./scroll";
import { base } from "./data";

// Điểm neo: mặt lò sưởi, thấy được ở cả ảnh sân lẫn ảnh phòng (tỉ lệ theo ảnh).
const A = { x: 0.49, y: 0.636 };
const B = { x: 0.5, y: 0.464 };
const RATIO = 3.88; // phòng trong ảnh nội thất lớn hơn trong ảnh sân bao nhiêu lần

// Độ mờ mắt không thấy: các lớp được vẽ sẵn lúc tải trang nên không khựng khi cuộn tới
const WARM = 0.004;

const LINES = ["Xem hết 25 góc nhìn", "của 8 không gian", "rồi mới xây"];
const HOUSE_SIZES = "max(102vw, 134vh)";

export function Stage() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    const q = (s: string) => el.querySelector<HTMLElement>(s)!;
    const head = q(".headline"), dusk = q(".dusk"), say = q(".say"), credit = q(".credit");
    const house = q(".house"), lamp = q(".lamp"), living = q(".living"), full = q(".living-full"), cap = q(".living-cap");
    const words = [...el.querySelectorAll<HTMLElement>(".say span span")];
    let H = 0, g = { ax: 0, ay: 0, bx: 0, by: 0, match: 1 };

    const measure = () => {
      [head, dusk, say, credit, house, lamp, living, full, cap, ...words].forEach((n) => { for (const k of ["transform", "opacity", "visibility"]) n.style.removeProperty(k); });
      H = q(".pin").clientHeight;
      const hw = house.offsetWidth, hh = house.offsetHeight, lw = living.offsetWidth, lh = living.offsetHeight;
      g = {
        ax: house.offsetLeft + A.x * hw, ay: house.offsetTop + A.y * hh,
        bx: living.offsetLeft + B.x * lw, by: living.offsetTop + B.y * lh,
        match: (RATIO * lw) / hw,
      };
    };

    const draw = (p: number) => {
      // Ngày sang tối, tiêu đề lặn sau mái ngói
      const d = ease(seg(p, 0.02, 0.2));
      dusk.style.opacity = String(Math.max(WARM, d));
      lamp.style.opacity = String(Math.max(WARM, ease(seg(p, 0.06, 0.24))));
      head.style.transform = `translate3d(0,${d * H * 0.26}px,0)`;
      head.style.opacity = String(1 - seg(p, 0.05, 0.16));

      // Từng chữ sáng lên như đèn
      const off = seg(p, 0.46, 0.54);
      words.forEach((w, i) => { w.style.opacity = String(seg(p, 0.17 + i * 0.014, 0.21 + i * 0.014)); });
      say.style.opacity = String(1 - off);
      say.style.transform = `translate3d(0,${-ease(off) * H * 0.14}px,0)`;
      credit.style.opacity = String(seg(p, 0.24, 0.3) * (1 - off));

      // Đi từ sân vào phòng
      const t = ease(seg(p, 0.45, 0.88));
      const z = Math.pow(g.match, t), lz = z / g.match;
      const x = g.ax + (g.bx - g.ax) * t, y = g.ay + (g.by - g.ay) * t;
      house.style.transform = `translate3d(${x - g.ax}px,${y - g.ay}px,0) scale(${z})`;
      const inside = seg(p, 0.5, 0.6);
      const move = `translate3d(${x - g.bx}px,${y - g.by}px,0) scale(${lz})`;
      // Ảnh nét của ô cửa hiện sớm để không bị mờ khi tiến gần, lớp toàn cảnh hiện khi đã tới nơi
      for (const [n, o] of [[living, inside], [full, ease(seg(lz, 0.84, 0.985))]] as const) {
        n.style.visibility = "visible";
        n.style.opacity = String(Math.max(WARM, o));
        n.style.transform = move;
      }

      const c = seg(p, 0.88, 0.94);
      cap.style.opacity = String(Math.max(WARM, c));
      cap.style.transform = `translate3d(0,${(1 - ease(c)) * 30}px,0)`;
      document.documentElement.dataset.nav = d > 0.55 ? "dark" : "light";
    };
    return track(el, draw, measure);
  }, []);

  return (
    <section className="stage" ref={root} id="dau-trang" aria-label="Giới thiệu">
      <div className="pin">
        <img className="sky" src={`${base}/img/sky-2000.webp`} srcSet={`${base}/img/sky-1000.webp 1000w, ${base}/img/sky-2000.webp 2000w`} sizes="100vw" alt="" />
        <div className="headline">
          <h1><span>Bước vào</span> <span>nhà mình</span></h1>
          <p>trước khi đặt viên gạch đầu tiên</p>
        </div>
        <img className="sky dusk" src={`${base}/img/sky-dusk-2000.webp`} srcSet={`${base}/img/sky-dusk-1000.webp 1000w, ${base}/img/sky-dusk-2000.webp 2000w`} sizes="100vw" alt="" />
        <p className="say">
          {LINES.map((l) => <span key={l}>{l.split(" ").map((w, i) => <span key={i}>{w} </span>)}</span>)}
        </p>
        <div className="house">
          <img src={`${base}/img/house-1400.webp`} srcSet={`${base}/img/house-1400.webp 1400w, ${base}/img/house-2224.webp 2224w`}
            sizes={HOUSE_SIZES} fetchPriority="high" alt="Ngôi nhà mái ngói quanh sân lát đá, phối cảnh 3D" />
          <img className="lamp" src={`${base}/img/house-night-1400.webp`} srcSet={`${base}/img/house-night-1400.webp 1400w, ${base}/img/house-night-2224.webp 2224w`}
            sizes={HOUSE_SIZES} alt="" />
        </div>
        <p className="credit">VAS&rsquo;s House ở Cà Mau, phối cảnh 3D của Khang Phú Dinh</p>
        <img className="living" src={`${base}/img/door-2219.webp`} srcSet={`${base}/img/door-1200.webp 1200w, ${base}/img/door-2219.webp 2219w`} sizes="max(110vw, 176vh)" alt="" />
        <img className="living living-full" src={`${base}/img/living-2219.webp`} srcSet={`${base}/img/living-1200.webp 1200w, ${base}/img/living-2219.webp 2219w`} sizes="max(110vw, 176vh)"
          alt="Phòng sinh hoạt chung sáng đèn với lò sưởi đá, phối cảnh 3D" />
        <div className="living-cap">
          <h2>Mời bạn vào nhà</h2>
          <p>Đi thẳng từ sân là phòng sinh hoạt chung, nơi cả nhà quây quần bên lò sưởi đá.</p>
        </div>
      </div>
    </section>
  );
}
