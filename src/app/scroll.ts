export const seg = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));
export const ease = (t: number) => t * t * (3 - 2 * t);

/** Theo dõi tiến độ cuộn qua một khối dài, làm mượt rồi gọi draw(0..1). Trả về hàm dọn dẹp. */
export function track(el: HTMLElement, draw: (p: number, rect: DOMRect) => void, onReset?: () => void, soft = 85) {
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  // Ngón tay vuốt đã có quán tính sẵn, làm mượt nhiều nữa sẽ thấy trễ
  if (matchMedia("(pointer: coarse)").matches) soft = Math.min(soft, 40);
  let cur = -1, raf = 0, last = 0;
  const frame = (now: number) => {
    const r = el.getBoundingClientRect();
    const target = seg(-r.top, 0, r.height - (el.firstElementChild as HTMLElement).offsetHeight);
    const dt = Math.min(50, now - last || 16); last = now;
    cur = cur < 0 ? target : cur + (target - cur) * (1 - Math.exp(-dt / soft));
    if (Math.abs(target - cur) < 0.0002) cur = target;
    draw(cur, r);
    raf = cur === target ? 0 : requestAnimationFrame(frame);
  };
  const kick = () => { if (!still.matches && !raf) { last = 0; raf = requestAnimationFrame(frame); } };
  const reset = () => { cancelAnimationFrame(raf); raf = 0; cur = -1; onReset?.(); kick(); };
  const ro = new ResizeObserver(reset);
  ro.observe(el.firstElementChild!);
  still.addEventListener("change", reset);
  addEventListener("scroll", kick, { passive: true });
  return () => { ro.disconnect(); cancelAnimationFrame(raf); removeEventListener("scroll", kick); still.removeEventListener("change", reset); };
}
