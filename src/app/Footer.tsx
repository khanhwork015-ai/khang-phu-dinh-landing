"use client";
import { useEffect, useRef } from "react";
import { company } from "./data";

/** Tên công ty khổ lớn, như tấm biển chưa bật đèn. Ánh đèn đi theo chuột, hoặc theo nhịp cuộn trên màn hình chạm. */
export function Footer() {
  const sign = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = sign.current!;
    const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let raf = 0, x = 0.2, to = 0.2, seen = false;
    const frame = () => {
      x += (to - x) * 0.12;
      if (Math.abs(to - x) < 0.0005) x = to;
      el.style.setProperty("--x", `${(x * 100).toFixed(2)}%`);
      raf = x === to ? 0 : requestAnimationFrame(frame);
    };
    const aim = (v: number) => { to = Math.max(0, Math.min(1, v)); if (!raf && seen) raf = requestAnimationFrame(frame); };
    const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); aim((e.clientX - r.left) / r.width); };
    const roll = () => {
      if (!seen) return;
      const left = document.documentElement.scrollHeight - innerHeight - scrollY;
      aim(1 - left / (el.closest("footer")!.offsetHeight * 0.9));
    };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !mouse) roll(); });
    io.observe(el);
    if (mouse) addEventListener("pointermove", move, { passive: true });
    else addEventListener("scroll", roll, { passive: true });
    return () => { io.disconnect(); cancelAnimationFrame(raf); removeEventListener("pointermove", move); removeEventListener("scroll", roll); };
  }, []);
  return (
    <footer>
      <div className="foot-top">
        <div>
          <h2>Nhà mình bắt đầu<br />từ một cuộc gọi</h2>
          <div className="foot-cta">
            <a className="pill" href={`tel:${company.phone}`}>Gọi {company.phoneText}</a>
            <a className="pill" href={`mailto:${company.email}`}>Gửi email</a>
          </div>
        </div>
        <ul>
          <li><a href={company.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
          <li><a href={company.zalo} target="_blank" rel="noopener noreferrer">Zalo</a></li>
          <li><a href="#dau-trang">Về đầu trang</a></li>
        </ul>
      </div>
      <p className="sign" ref={sign}>Khang Phú Dinh</p>
      <div className="foot-end">
        <p>{company.legal}</p>
        <p>{company.address}</p>
        <p>Hình VAS&rsquo;s House và các bước xây dựng là phối cảnh 3D</p>
      </div>
    </footer>
  );
}
