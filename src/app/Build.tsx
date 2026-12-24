"use client";
import { useEffect, useRef } from "react";
import { base, steps } from "./data";
import { seg, track } from "./scroll";

/** Cùng một góc nhà đi qua 4 trạng thái: nét vẽ, khối trắng, hoàn thiện, lên đèn. */
export function Build() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current!;
    const layers = [...el.querySelectorAll<HTMLElement>(".build-img")];
    const items = [...el.querySelectorAll<HTMLElement>("li")];
    const bars = [...el.querySelectorAll<HTMLElement>(".build-bars i")];
    const edge = el.querySelector<HTMLElement>(".build-edge")!;
    const n = layers.length;
    const draw = (p: number) => {
      let at = -1, active = 0;
      for (let i = 1; i < n; i++) {
        const a = i / n - 0.09, t = seg(p, a, a + 0.17);
        layers[i].style.visibility = "visible";
        layers[i].style.opacity = t ? "1" : "0.004"; // vẽ sẵn để không khựng
        layers[i].style.clipPath = t ? `inset(0 ${(1 - t) * 100}% 0 0)` : "none";
        if (t > 0 && t < 1) at = t;
        if (t > 0.5) active = i;
      }
      edge.style.opacity = at < 0 ? "0" : "1";
      edge.style.transform = `translate3d(${Math.max(0, at) * el.clientWidth}px,0,0)`;
      items.forEach((it, i) => { it.dataset.on = String(i === active); });
      bars.forEach((b, i) => { b.style.transform = `scaleX(${seg(p, i / n, (i + 1) / n)})`; });
    };
    return track(el, draw, () => [...layers, edge, ...bars].forEach((x) => x.removeAttribute("style")));
  }, []);
  return (
    <section className="build" ref={root}>
      <div className="build-pin">
        {steps.map((s, i) => (
          <picture key={s.name}>
            <source media="(max-aspect-ratio: 3/4)" srcSet={`${base}/img/buoc-${i + 1}-doc.webp`} />
            <img className="build-img" src={`${base}/img/buoc-${i + 1}-900.webp`} srcSet={`${base}/img/buoc-${i + 1}-900.webp 900w, ${base}/img/buoc-${i + 1}-1920.webp 1920w`}
              sizes="max(100vw, 178vh)" loading="lazy" decoding="async" alt="" />
          </picture>
        ))}
        <div className="build-edge" aria-hidden="true" />
        <div className="build-text wrap">
          <h2>Từ nét vẽ đến ngày lên đèn</h2>
          <div className="build-bars" aria-hidden="true">{steps.map((s) => <b key={s.name}><i /></b>)}</div>
          <ol>{steps.map((s, i) => <li key={s.name} data-on={i === 0}><h3>{s.name}</h3><p>{s.text}</p></li>)}</ol>
        </div>
      </div>
    </section>
  );
}
