"use client";
import { useEffect } from "react";
import { base } from "./data";

/** Trong phần mở đầu thanh trên trong suốt. Sau đó tự ẩn khi cuộn xuống, hiện lại khi cuộn lên. */
export function Header() {
  useEffect(() => {
    const h = document.documentElement;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let prev = scrollY, turn = scrollY;
    const on = () => {
      const y = scrollY, stage = document.getElementById("dau-trang")!;
      const past = calm.matches ? y > innerHeight * 0.6 : stage.getBoundingClientRect().bottom < innerHeight * 0.55;
      h.dataset.past = String(past);
      // Viên gọi nhanh: ẩn khi cuộn xuống để xem cảnh trọn vẹn, chỉ hiện khi cuộn ngược lên.
      // Không hiện trong phần mở đầu và khi đã tới phần liên hệ.
      if (y > prev) turn = y; else if (y < prev) turn = Math.max(turn, prev);
      const room = past && document.getElementById("tu-van")!.getBoundingClientRect().top > innerHeight * 0.6;
      if (!room || y > prev + 2) h.dataset.call = "false";
      else if (turn - y > 36) h.dataset.call = "true";
      if (Math.abs(y - prev) > 6) { h.dataset.hide = String(past && y > prev); prev = y; }
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <header className="top">
      <a className="logo" href="#dau-trang" aria-label="Khang Phú Dinh, về đầu trang">
        <img className="logo-ink" src={`${base}/img/logo.png`} alt="" width="640" height="150" />
        <img className="logo-light" src={`${base}/img/logo-light.png`} alt="" width="640" height="150" />
      </a>
      <nav aria-label="Các phần chính">
        <a href="#xem-nha">Xem nhà</a>
        <a href="#dich-vu">Dịch vụ</a>
        <a href="#cong-trinh">Công trình</a>
        <a className="btn" href="#tu-van">Nhận tư vấn</a>
      </nav>
    </header>
  );
}
