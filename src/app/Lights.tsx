"use client";
import { useEffect, useRef, useState } from "react";
import { base, scenes } from "./data";

const sizes = "(max-width: 900px) 160vw, 1360px";
const src = (id: string, n: number) => ({ src: `${base}/img/den-${id}-${n}-1000.webp`, srcSet: `${base}/img/den-${id}-${n}-1000.webp 1000w, ${base}/img/den-${id}-${n}-1700.webp 1700w`, sizes });

/** Phòng đang tối: cuộn tới thì đèn lần lượt sáng, chạm vào từng bóng để bật hoặc tắt. */
export function Lights() {
  const box = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const seen = useRef(false);
  const [k, setK] = useState(0);
  const [on, setOn] = useState<boolean[]>([]);
  const s = scenes[k], any = on.some(Boolean);

  const stop = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  const all = (v: boolean) => { stop(); setOn(s.lamps.map(() => v)); };
  const strike = (count: number, wait: number) => {
    stop();
    for (let n = 0; n < count; n++) timers.current.push(window.setTimeout(() => setOn((o) => { const c = [...o]; c[n] = true; return c; }), wait + n * 520));
  };
  const flip = (n: number) => { stop(); setOn((o) => { const c = [...o]; c[n] = !c[n]; return c; }); };
  const pick = (n: number) => { if (n === k) return; setOn([]); setK(n); strike(scenes[n].lamps.length, 700); };

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.intersectionRatio >= 0.55 && !seen.current) { seen.current = true; strike(scenes[k].lamps.length, 350); }
      // Đi khỏi thì tắt đèn, để lần sau quay lại đèn sáng lên lần nữa
      if (!e.isIntersecting && seen.current) { seen.current = false; stop(); setOn([]); }
    }, { threshold: [0, 0.55] });
    io.observe(box.current!);
    return () => io.disconnect();
  }, [k]);
  useEffect(() => stop, []);

  return (
    <section className="lights" id="bat-den">
      <div className="wrap">
        <div className="lights-head">
          <div>
            <h2>Bật đèn lên xem thử</h2>
            <p>Chạm vào từng bóng đèn để bật hoặc tắt.</p>
          </div>
          <button type="button" className="master" aria-pressed={any} onClick={() => all(!any)}><i />{any ? "Tắt hết" : "Bật hết"}</button>
        </div>
        <div className="lit" ref={box}>
          <div className="lit-room" key={s.id} style={{ "--r": s.w / s.h, "--fx": s.focus[0], "--fy": s.focus[1] } as React.CSSProperties}>
            <img {...src(s.id, 0)} alt={`${s.name} buổi tối, phối cảnh 3D`} loading="lazy" decoding="async" />
            {s.lamps.map((l, n) => <img key={l.name} className="glow" data-on={!!on[n]} {...src(s.id, n + 1)} alt="" loading="lazy" decoding="async" />)}
            {s.lamps.map((l, n) => <button key={l.name} type="button" className="bulb" style={{ left: `${l.at[0]}%`, top: `${l.at[1]}%` }} aria-pressed={!!on[n]} aria-label={l.name} onClick={() => flip(n)} />)}
          </div>
        </div>
        <div className="scenes">
          {scenes.map((x, n) => <button key={x.id} type="button" aria-pressed={n === k} onClick={() => pick(n)}>{x.name}</button>)}
        </div>
      </div>
    </section>
  );
}
