"use client";
import { useEffect, useRef, useState } from "react";
import { base, works } from "./data";
import { Pic } from "./Pic";
import { track } from "./scroll";
import { Arrow, Viewer } from "./Viewer";

const LAST = works.length - 1;
// Điện thoại, máy tính bảng: trang cuộn dọc bình thường, chuyển công trình bằng nút hoặc vuốt ngang.
// Máy tính: ghim màn hình, cuộn dọc để lướt ngang. Điều kiện này phải khớp @media cùng nội dung trong globals.css.
const FLAT = "(max-width: 1099px), (pointer: coarse), (prefers-reduced-motion: reduce)";
const flat = () => matchMedia(FLAT).matches;

export function Works() {
  const root = useRef<HTMLElement>(null);
  const flow = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const drag = useRef({ x: 0, on: false, moved: false });
  const want = useRef(0), flying = useRef(false); // công trình đang hướng tới khi bấm nút liên tiếp
  const w = works[i];

  useEffect(() => {
    const el = root.current!;
    const cards = [...flow.current!.children] as HTMLElement[];
    const doors = cards.map((c) => c.firstElementChild as HTMLElement);
    const pics = cards.map((c) => c.querySelector("img")!);
    const bars = [...el.querySelectorAll<HTMLElement>(".build-bars i")];

    // Giải mã ảnh trước khi khách tới nơi để không khựng lúc lướt
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      pics.forEach((p) => { p.loading = "eager"; p.decode().catch(() => {}); });
    }, { rootMargin: "200% 0px" });
    io.observe(el);

    const paint = (f: number) => {
      cards.forEach((c, n) => {
        const d = Math.max(-2, Math.min(2, n - f)), a = Math.min(1, Math.abs(d)), s = Math.sign(d);
        c.style.zIndex = String(10 - Math.round(Math.abs(d) * 4));
        doors[n].style.transform = `perspective(1400px) translate3d(${d * 86}%,0,0) rotateY(${-s * a * 42}deg) scale(${1 - a * 0.1})`;
        doors[n].style.opacity = String(1 - a * 0.6);
        pics[n].style.transform = `translateX(${-d * 7}%)`;
      });
      bars.forEach((b, n) => { b.style.transform = `scaleX(${Math.max(0, Math.min(1, f - n + 1))})`; });
    };

    // Ảnh chạy đều theo tay cuộn, không dừng ở từng công trình.
    // Chỉ khi tay đã ngừng, ảnh gần nhất mới nhẹ nhàng trôi về giữa.
    let raw = 0, before = 0, off = 0, slow = 0, last = 0, raf = 0;
    const tick = (now: number) => {
      const dt = Math.min(50, now - last || 16), was = before + off; last = now;
      slow = Math.abs(raw - before) / dt > 0.0003 ? 0 : slow + dt;
      before = raw;
      const idle = slow > 90, to = idle ? Math.round(raw) - raw : 0;
      off += (to - off) * (1 - Math.exp(-dt / (idle ? 170 : 260)));
      const done = idle && Math.abs(to - off) < 0.0005;
      if (done) off = to;
      const f = raw + off;
      paint(f);
      // Lướt nhanh thì chưa đổi chữ, chậm lại mới đổi
      if (done || Math.abs(f - was) / dt < 0.0035) setI(Math.round(f));
      if (done) flying.current = false;
      if (!flying.current) want.current = Math.round(f);
      raf = done ? 0 : requestAnimationFrame(tick);
    };
    const draw = (p: number) => {
      raw = p * LAST;
      if (!raf) { last = 0; slow = 0; raf = requestAnimationFrame(tick); }
    };
    const clear = () => {
      cancelAnimationFrame(raf); raf = 0; off = 0;
      [...cards, ...doors, ...bars].forEach((n) => n.removeAttribute("style"));
      pics.forEach((n) => { n.style.transform = ""; });
    };
    const mq = matchMedia(FLAT);
    let stop: (() => void) | undefined;
    const setup = () => {
      stop?.(); stop = undefined; clear();
      flow.current!.scrollLeft = 0; want.current = 0; setI(0);
      if (!mq.matches) stop = track(el, draw, clear, 120);
    };
    setup();
    mq.addEventListener("change", setup);
    return () => { io.disconnect(); mq.removeEventListener("change", setup); stop?.(); cancelAnimationFrame(raf); };
  }, []);

  const go = (n: number) => {
    const to = Math.max(0, Math.min(LAST, n)), el = root.current!;
    want.current = to;
    if (flat()) {
      const c = flow.current!.children[to] as HTMLElement;
      flow.current!.scrollTo({ left: c.offsetLeft - (flow.current!.clientWidth - c.offsetWidth) / 2, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      return;
    }
    flying.current = true;
    const top = el.getBoundingClientRect().top + scrollY;
    const run = el.offsetHeight - (el.firstElementChild as HTMLElement).offsetHeight;
    scrollTo({ top: top + (to / LAST) * run, behavior: "smooth" });
  };

  // Danh sách vuốt ngang: ảnh nào gần giữa nhất thì hiện chữ của ảnh đó
  const rest = useRef(0);
  const onFlow = () => {
    const el = flow.current!;
    if (!flat()) return;
    const n = Math.max(0, Math.min(LAST, Math.round(el.scrollLeft / ((el.scrollWidth - el.clientWidth) / LAST))));
    setI(n);
    clearTimeout(rest.current);
    rest.current = window.setTimeout(() => { want.current = n; }, 140);
  };

  // Vuốt hoặc kéo ngang cũng chuyển công trình
  const up = (e: React.PointerEvent) => {
    const d = drag.current, dx = e.clientX - d.x;
    if (!d.on) return;
    d.on = false;
    d.moved = Math.abs(dx) > 40;
    if (d.moved && !flat()) go(want.current - Math.sign(dx));
  };
  const click = (n: number) => {
    if (drag.current.moved) { drag.current.moved = false; return; }
    if (n === i) setOpen(n); else go(n);
  };

  return (
    <section className="works" id="cong-trinh" ref={root}>
      <div className="works-pin">
        <div className="works-glow" aria-hidden="true">
          {works.map((x, n) => <img key={x.name} src={`${base}/img/${x.shots[0].id}-glow.webp`} alt="" data-on={n === i} />)}
        </div>
        <h2>Từ Cà Mau đến Đà Lạt</h2>
        <div className="flow" ref={flow} onScroll={onFlow} onPointerDown={(e) => { drag.current = { x: e.clientX, on: true, moved: false }; }} onPointerUp={up} onPointerCancel={() => { drag.current.on = false; }}>
          {works.map((x, n) => (
            <button key={x.name} type="button" className="work" data-on={n === i} onClick={() => click(n)} aria-label={n === i ? `Xem ảnh ${x.name}` : `Chuyển đến ${x.name}`}>
              <span className="work-door"><Pic id={x.shots[0].id} alt="" sizes="(max-width: 700px) 90vw, 860px" focus={x.focus} /></span>
            </button>
          ))}
        </div>
        <div className="wrap works-nav">
          <button type="button" className="round" onClick={() => go(want.current - 1)} disabled={i === 0} aria-label="Công trình trước"><Arrow back /></button>
          <div className="works-info" aria-live="polite" key={w.name}>
            <h3>{w.name}</h3>
            <p>{w.place}</p>
            <p>{w.note}</p>
            <button type="button" className="btn btn-light" onClick={() => setOpen(i)}>Xem {w.shots.length} ảnh</button>
          </div>
          <button type="button" className="round" onClick={() => go(want.current + 1)} disabled={i === LAST} aria-label="Công trình kế tiếp"><Arrow /></button>
        </div>
        <div className="build-bars" aria-hidden="true">{works.map((x, n) => <b key={x.name} data-on={n <= i}><i /></b>)}</div>
      </div>
      {open !== null && <Viewer item={works[open]} onClose={() => setOpen(null)} />}
    </section>
  );
}
